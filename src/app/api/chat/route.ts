import { NextRequest, NextResponse } from 'next/server';
import { MaterialFactorSlug } from '@/data/envFactors';
import { MATERIALS, buildWhatsAppUrl } from '@/data/materials';
import {
  MaterialPriceTier,
  getConfiguredMaterialPrices,
  hasAnyPriceTier
} from '@/data/serverPrices';
import {
  answerTechnicalQuestion,
  buildCommercialQuoteResponse
} from '@/lib/technicalChat/engine';
import { analyzeQuery } from '@/lib/technicalChat/normalizer';
import { buildTechnicalSystemPrompt } from '@/lib/technicalChat/systemPrompt';
import {
  CanonicalMaterialEntity,
  ChatActionLink,
  ChatResponsePayload
} from '@/lib/technicalChat/types';

interface ClientHistoryMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface LlmStructuredOutput {
  reply: string;
  source?: string;
  suggestions?: string[];
  ctaMaterialSlug?: MaterialFactorSlug | null;
}

function sanitizeEnvApiKey(raw: string | undefined): string {
  if (!raw) return '';
  return raw.trim().replace(/^['"\s]+|['"\s]+$/g, '').trim();
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 30;
const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  if (ipBuckets.size > 500) {
    for (const [k, v] of ipBuckets.entries()) {
      if (v.resetAt <= now) ipBuckets.delete(k);
    }
  }
  const existing = ipBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  existing.count += 1;
  return true;
}

function inferContextMaterialFromHistory(
  history: ClientHistoryMessage[]
): Exclude<CanonicalMaterialEntity, 'rocha-matriz'> | undefined {
  for (let i = history.length - 1; i >= 0; i--) {
    const analyzed = analyzeQuery(history[i].content);
    const found = analyzed.materials.find(
      (m): m is Exclude<CanonicalMaterialEntity, 'rocha-matriz'> => m !== 'rocha-matriz'
    );
    if (found) return found;
  }
  return undefined;
}

/**
 * Higieniza o texto da IA para manter 100% do padrão institucional da Brasil Terra:
 * - Remove bullets duplicados em 1ª pessoa ("• Quero saber...", "• Preciso de...")
 * - Substitui "depósito" por "pedreira"
 * - Remove códigos internos BT-01..BT-05 caso algum modelo tente citá-los
 */
function sanitizeReplyText(rawReply: string): string {
  const lines = rawReply
    .replace(/\b(nosso|no|do)\s+dep[oó]sito\b/gi, (_, prep: string) => {
      const lower = prep.toLowerCase();
      if (lower === 'nosso') return 'nossa pedreira';
      if (lower === 'no') return 'na pedreira';
      return 'da pedreira';
    })
    .replace(/\s*\(?\bBT-0[1-5]\b\)?/gi, '')
    .split('\n');

  const cleanedLines = lines.filter((line) => {
    const trimmed = line.trim();
    if (
      /^[•\-*]\s*(quero\s+|preciso\s+|gostaria\s+|solicitar\s+or[cç]amento|comparar\s+brita|calcular\s+volume)/i.test(
        trimmed
      )
    ) {
      return false;
    }
    return true;
  });

  return cleanedLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function filterSuggestions(
  suggestions: string[],
  hasAnyConfiguredPrice: boolean
): string[] {
  return suggestions
    .map((s) => s.replace(/\s*\(?\bBT-0[1-5]\b\)?/gi, '').trim())
    .filter((s) => {
      if (!s) return false;
      if (
        !hasAnyConfiguredPrice &&
        /\b(pre[cç]os?|quanto\s+custa|qual\s+o\s+valor|valor\s+do\s+m)/i.test(s)
      ) {
        return false;
      }
      return true;
    })
    .slice(0, 3);
}

function containsUnconfiguredCurrencyHallucination(
  reply: string,
  configuredPrices: Record<MaterialFactorSlug, MaterialPriceTier>
): boolean {
  const hasCurrencyMention =
    /\bR\$\s*\d+/i.test(reply) || /\b\d+(?:[.,]\d+)?\s*reais\b/i.test(reply);
  if (!hasCurrencyMention) return false;

  const allowedValues: number[] = [];
  for (const tier of Object.values(configuredPrices)) {
    if (tier.avista && tier.avista > 0) allowedValues.push(tier.avista);
    if (tier.cartao && tier.cartao > 0) allowedValues.push(tier.cartao);
  }

  if (allowedValues.length === 0) {
    return true;
  }

  const matches = Array.from(reply.matchAll(/\bR\$\s*(\d+(?:[.,]\d+)?)/gi));
  for (const m of matches) {
    const val = Number(m[1].replace(/\./g, '').replace(',', '.'));
    const plainVal = Number(m[1].replace(',', '.'));
    const matchesAllowed = allowedValues.some(
      (allowed) =>
        Math.abs(plainVal - allowed) < 0.05 ||
        Math.abs(val - allowed) < 0.05 ||
        (val > allowed && Math.abs(val / allowed - Math.round(val / allowed)) < 0.02) ||
        (plainVal > allowed &&
          Math.abs(plainVal / allowed - Math.round(plainVal / allowed)) < 0.02)
    );
    if (!matchesAllowed) return true;
  }

  return false;
}

function parseLlmJson(rawText: string): LlmStructuredOutput | null {
  let cleaned = rawText
    .trim()
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }

  try {
    const parsed = JSON.parse(cleaned) as Partial<LlmStructuredOutput>;
    if (typeof parsed.reply === 'string' && parsed.reply.trim().length > 0) {
      const validSlugs = new Set<string>([
        'po-de-pedra',
        'brita-0',
        'brita-1',
        'bica-corrida',
        'pedra-de-mao'
      ]);
      const slug =
        typeof parsed.ctaMaterialSlug === 'string' && validSlugs.has(parsed.ctaMaterialSlug)
          ? (parsed.ctaMaterialSlug as MaterialFactorSlug)
          : null;

      return {
        reply: parsed.reply.trim(),
        source: typeof parsed.source === 'string' ? parsed.source.trim() : undefined,
        suggestions: Array.isArray(parsed.suggestions)
          ? parsed.suggestions.filter(
              (s): s is string => typeof s === 'string' && s.trim().length > 0
            )
          : [],
        ctaMaterialSlug: slug
      };
    }
  } catch {
    if (cleaned.length > 15 && !cleaned.startsWith('{')) {
      return { reply: cleaned, suggestions: [] };
    }
  }
  return null;
}

async function callSingleGroqModel(
  apiKey: string,
  model: string,
  systemPrompt: string,
  history: ClientHistoryMessage[],
  message: string
): Promise<LlmStructuredOutput | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 11_000);

  try {
    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.map((m) => ({ role: m.role, content: m.content })),
      { role: 'user', content: message }
    ];

    const payload: Record<string, unknown> = {
      model,
      messages,
      temperature: 0.25,
      max_completion_tokens: 900,
      response_format: { type: 'json_object' }
    };

    if (model.startsWith('openai/gpt-oss')) {
      payload.reasoning_effort = 'low';
    }

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    if (!res.ok) {
      console.warn(`[api/chat] Groq (${model}) status:`, res.status);
      return null;
    }
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content;
    return content ? parseLlmJson(content) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function callSingleGeminiModel(
  apiKey: string,
  model: string,
  systemPrompt: string,
  history: ClientHistoryMessage[],
  message: string
): Promise<LlmStructuredOutput | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12_000);

  try {
    const contents = [
      ...history.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      })),
      {
        role: 'user',
        parts: [{ text: message }]
      }
    ];

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        },
        contents,
        generationConfig: {
          temperature: 0.25,
          maxOutputTokens: 900,
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'OBJECT',
            properties: {
              reply: { type: 'STRING' },
              source: { type: 'STRING' },
              suggestions: { type: 'ARRAY', items: { type: 'STRING' } },
              ctaMaterialSlug: { type: 'STRING', nullable: true }
            },
            required: ['reply', 'suggestions']
          }
        }
      }),
      signal: controller.signal
    });

    if (!res.ok) {
      console.warn(`[api/chat] Gemini (${model}) status:`, res.status);
      return null;
    }
    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    return text ? parseLlmJson(text) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function callFreeReasoningPool(
  groqKey: string,
  geminiKey: string,
  systemPrompt: string,
  history: ClientHistoryMessage[],
  message: string
): Promise<LlmStructuredOutput | null> {
  const customGroq = sanitizeEnvApiKey(process.env.GROQ_MODEL);
  const customGemini = sanitizeEnvApiKey(process.env.GEMINI_MODEL);

  const attempts: (() => Promise<LlmStructuredOutput | null>)[] = [];

  if (groqKey) {
    attempts.push(() =>
      callSingleGroqModel(
        groqKey,
        customGroq || 'openai/gpt-oss-120b',
        systemPrompt,
        history,
        message
      )
    );
  }

  if (geminiKey) {
    attempts.push(() =>
      callSingleGeminiModel(
        geminiKey,
        customGemini || 'gemini-3.5-flash-lite',
        systemPrompt,
        history,
        message
      )
    );
  }

  if (groqKey && !customGroq) {
    attempts.push(() =>
      callSingleGroqModel(groqKey, 'qwen/qwen3.8-27b', systemPrompt, history, message)
    );
    attempts.push(() =>
      callSingleGroqModel(groqKey, 'openai/gpt-oss-20b', systemPrompt, history, message)
    );
  }

  if (geminiKey && !customGemini) {
    attempts.push(() =>
      callSingleGeminiModel(
        geminiKey,
        'gemini-flash-lite-latest',
        systemPrompt,
        history,
        message
      )
    );
  }

  for (const tryProvider of attempts) {
    const result = await tryProvider();
    if (result) return result;
  }

  return null;
}

function buildPayloadFromLlm(
  llm: LlmStructuredOutput,
  userMessage: string,
  hasAnyConfiguredPrice: boolean
): ChatResponsePayload {
  const sanitizedText = sanitizeReplyText(llm.reply);
  const paragraphs = sanitizedText
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const actions: ChatActionLink[] = [];
  if (llm.ctaMaterialSlug) {
    const mat = MATERIALS.find((m) => m.slug === llm.ctaMaterialSlug);
    if (mat) {
      actions.push({
        label: `Cotar ${mat.name} no WhatsApp`,
        href: buildWhatsAppUrl(mat.whatsappConsultText),
        variant: 'whatsapp',
        external: true
      });
      actions.push({
        label: `Ver ${mat.name}`,
        href: `/materiais/${mat.slug}`,
        variant: 'outline'
      });
    }
  } else if (
    /\b(pre[cç]o|frete|cota[cç][aã]o|or[cç]amento|whatsapp|comprar|retirada)\b/i.test(
      `${userMessage} ${sanitizedText}`
    )
  ) {
    actions.push({
      label: 'Falar com Comercial no WhatsApp',
      href: buildWhatsAppUrl(
        `Olá! Vim pelo Chat do site da Brasil Terra e gostaria de atendimento sobre: "${userMessage.slice(
          0,
          140
        )}"`
      ),
      variant: 'whatsapp',
      external: true
    });
  }

  return {
    id: `ai-${Date.now()}`,
    title: '',
    answerParagraphs: paragraphs.length > 0 ? paragraphs : [sanitizedText],
    sources: llm.source ? [{ study: llm.source }] : undefined,
    followUpQuestions: filterSuggestions(llm.suggestions ?? [], hasAnyConfiguredPrice),
    actions: actions.length > 0 ? actions : undefined,
    confidence: 'high'
  };
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin');
  const host = req.headers.get('host');

  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.json({ error: 'Origem não autorizada.' }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: 'Origem inválida.' }, { status: 400 });
    }
  }

  try {
    const body = (await req.json()) as {
      message?: string;
      history?: ClientHistoryMessage[];
    };

    const message = (body.message ?? '').trim().slice(0, 600);
    if (!message) {
      return NextResponse.json({ error: 'Mensagem vazia.' }, { status: 400 });
    }

    const sanitizedHistory: ClientHistoryMessage[] = Array.isArray(body.history)
      ? body.history
          .filter(
            (m): m is ClientHistoryMessage =>
              (m?.role === 'user' || m?.role === 'assistant') &&
              typeof m.content === 'string' &&
              m.content.trim().length > 0
          )
          .slice(-6)
          .map((m) => ({
            role: m.role,
            content: m.content.trim().slice(0, 900)
          }))
      : [];

    const analyzed = analyzeQuery(message);
    const contextMaterialSlug = inferContextMaterialFromHistory(sanitizedHistory);
    const configuredPrices = getConfiguredMaterialPrices();
    const hasAnyConfiguredPrice = Object.values(configuredPrices).some((t) =>
      hasAnyPriceTier(t)
    );

    // 1. BLOQUEIO COMERCIAL DETERMINÍSTICO: preços à vista (Pix/Dinheiro) e Cartão lidos direto da .env!
    if (analyzed.isCommercialPriceOrFreight) {
      return NextResponse.json({
        mode: 'commercial-guardrail',
        payload: buildCommercialQuoteResponse(
          analyzed,
          contextMaterialSlug,
          configuredPrices
        )
      });
    }

    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'local';

    const groqKey = sanitizeEnvApiKey(process.env.GROQ_API_KEY);
    const geminiKey = sanitizeEnvApiKey(process.env.GEMINI_API_KEY);

    if ((groqKey || geminiKey) && checkRateLimit(ip)) {
      const systemPrompt = buildTechnicalSystemPrompt();
      const llmRes = await callFreeReasoningPool(
        groqKey,
        geminiKey,
        systemPrompt,
        sanitizedHistory,
        message
      );

      if (llmRes) {
        // 2. FIREWALL DE SAÍDA: se a IA tentar inventar qualquer preço em R$ não configurado na .env, barra na hora!
        if (containsUnconfiguredCurrencyHallucination(llmRes.reply, configuredPrices)) {
          const targetSlug =
            llmRes.ctaMaterialSlug ??
            analyzed.materials.find(
              (m): m is Exclude<CanonicalMaterialEntity, 'rocha-matriz'> => m !== 'rocha-matriz'
            ) ??
            contextMaterialSlug;

          return NextResponse.json({
            mode: 'commercial-firewall',
            payload: buildCommercialQuoteResponse(analyzed, targetSlug, configuredPrices)
          });
        }

        return NextResponse.json({
          mode: 'ai',
          payload: buildPayloadFromLlm(llmRes, message, hasAnyConfiguredPrice)
        });
      }
    }

    const lastUserContext = sanitizedHistory
      .filter((m) => m.role === 'user')
      .slice(-1)[0]?.content;
    const contextualQuery =
      lastUserContext && message.split(/\s+/).length <= 6
        ? `${lastUserContext} ${message}`
        : message;

    const localPayload = answerTechnicalQuestion(contextualQuery);
    return NextResponse.json({
      mode: 'local',
      payload: localPayload
    });
  } catch {
    return NextResponse.json({ error: 'Falha ao processar mensagem.' }, { status: 400 });
  }
}
