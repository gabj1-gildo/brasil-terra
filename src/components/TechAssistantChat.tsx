'use client';

import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import {
  answerTechnicalQuestion,
  buildWelcomeResponse
} from '@/lib/technicalChat/engine';
import { CanonicalMaterialEntity, ChatResponsePayload } from '@/lib/technicalChat/types';
import s from '@/styles/site.module.css';

interface ChatThreadItem {
  uid: string;
  role: 'user' | 'assistant';
  userText?: string;
  payload?: ChatResponsePayload;
}

export interface OpenTechChatEventDetail {
  material?: CanonicalMaterialEntity;
  prompt?: string;
}

export const OPEN_TECH_CHAT_EVENT = 'bt:open-tech-chat';

function renderFormattedLine(line: string, lineKey: string): React.ReactNode {
  const parts = line.split(/(\*\*[^*]+\*\*|~~[^~]+~~|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={`${lineKey}-b-${idx}`}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('~~') && part.endsWith('~~') && part.length > 4) {
      return (
        <s key={`${lineKey}-s-${idx}`} className={s.chatStrike}>
          {part.slice(2, -2)}
        </s>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={`${lineKey}-i-${idx}`}>{part.slice(1, -1)}</em>;
    }
    return <React.Fragment key={`${lineKey}-t-${idx}`}>{part}</React.Fragment>;
  });
}

function FormattedParagraph({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <p className={s.chatBotText}>
      {lines.map((line, i) => (
        <React.Fragment key={`ln-${i}`}>
          {i > 0 ? <br /> : null}
          {renderFormattedLine(line, `ln-${i}`)}
        </React.Fragment>
      ))}
    </p>
  );
}

function AssistantMessageBubble({
  payload,
  isLatest,
  onSelectQuestion,
  onNavigate
}: {
  payload: ChatResponsePayload;
  isLatest: boolean;
  onSelectQuestion: (q: string) => void;
  onNavigate: () => void;
}) {
  return (
    <div className={s.chatMsgBotWrap}>
      <div className={s.chatBotBubble}>
        {payload.answerParagraphs.map((paragraph, idx) => (
          <FormattedParagraph key={`${payload.id}-p-${idx}`} text={paragraph} />
        ))}

        {payload.highlights && payload.highlights.length > 0 ? (
          <div className={s.chatHighlights}>
            {payload.highlights.map((hl) => (
              <div key={`${payload.id}-hl-${hl.label}`} className={s.chatHighlightItem}>
                <small>{hl.label}</small>
                <strong>{hl.value}</strong>
              </div>
            ))}
          </div>
        ) : null}

        {payload.table ? (
          <div className={s.chatTableWrap}>
            {payload.table.caption ? (
              <div className={s.chatTableCaption}>{payload.table.caption}</div>
            ) : null}
            <table className={s.chatTable}>
              <thead>
                <tr>
                  {payload.table.headers.map((header) => (
                    <th key={header}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {payload.table.rows.map((row, rIdx) => (
                  <tr key={`${payload.id}-r-${rIdx}`}>
                    {row.map((cell, cIdx) => (
                      <td key={`${payload.id}-c-${rIdx}-${cIdx}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {payload.technicalNote ? (
          <div className={s.chatNote}>{payload.technicalNote}</div>
        ) : null}

        {payload.sources && payload.sources.length > 0 ? (
          <div className={s.chatSources}>
            {payload.sources.map((src) => (
              <span key={`${src.study}-${src.norm ?? ''}`} className={s.chatSourceTag}>
                {src.study}
                {src.norm ? ` · ${src.norm}` : ''}
              </span>
            ))}
          </div>
        ) : null}

        {payload.actions && payload.actions.length > 0 ? (
          <div className={s.chatActionsRow}>
            {payload.actions.map((act) => {
              const btnClass =
                act.variant === 'whatsapp'
                  ? `${s.btn} ${s.btnSm} ${s.chatActionWhatsapp}`
                  : act.variant === 'primary'
                  ? `${s.btn} ${s.btnPrimary} ${s.btnSm}`
                  : `${s.btn} ${s.btnOutline} ${s.btnSm}`;

              if (act.external) {
                return (
                  <a
                    key={act.label}
                    className={btnClass}
                    href={act.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {act.label} ↗
                  </a>
                );
              }
              return (
                <Link
                  key={act.label}
                  className={btnClass}
                  href={act.href}
                  onClick={onNavigate}
                >
                  {act.label}
                </Link>
              );
            })}
          </div>
        ) : null}
      </div>

      {isLatest && payload.followUpQuestions.length > 0 ? (
        <div className={s.chatFollowUpChips}>
          {payload.followUpQuestions.map((q) => (
            <button
              key={q}
              type="button"
              className={s.chatFollowUpBtn}
              onClick={() => onSelectQuestion(q)}
            >
              {q}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function TechChatFloatingWidget({ children }: { children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatThreadItem[]>(() => [
    {
      uid: 'init-welcome',
      role: 'assistant',
      payload: buildWelcomeResponse()
    }
  ]);

  const messagesBoxRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const messagesRef = useRef<ChatThreadItem[]>(messages);
  messagesRef.current = messages;

  useEffect(() => {
    const el = messagesBoxRef.current;
    if (el && open) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isSending, open]);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const submitQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || isSending) return;

    const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const priorHistory = messagesRef.current
      .slice(-6)
      .map((m) => ({
        role: m.role,
        content:
          m.role === 'user'
            ? m.userText ?? ''
            : m.payload?.answerParagraphs.join('\n') ?? ''
      }))
      .filter((m) => m.content.length > 0);

    setMessages((prev) => [
      ...prev,
      { uid: `u-${stamp}`, role: 'user', userText: trimmed }
    ]);
    setInputText('');
    setIsSending(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: priorHistory
        })
      });

      if (res.ok) {
        const data = (await res.json()) as { payload?: ChatResponsePayload };
        if (data?.payload) {
          setMessages((prev) => [
            ...prev,
            { uid: `a-${stamp}`, role: 'assistant', payload: data.payload }
          ]);
          return;
        }
      }

      // Fallback offline / erro de rede
      const fallback = answerTechnicalQuestion(trimmed);
      setMessages((prev) => [
        ...prev,
        { uid: `a-${stamp}`, role: 'assistant', payload: fallback }
      ]);
    } catch {
      const fallback = answerTechnicalQuestion(trimmed);
      setMessages((prev) => [
        ...prev,
        { uid: `a-${stamp}`, role: 'assistant', payload: fallback }
      ]);
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    const onOpenCustom = (event: Event) => {
      const custom = event as CustomEvent<OpenTechChatEventDetail | undefined>;
      const detail = custom.detail;
      setOpen(true);

      if (detail?.prompt) {
        void submitQuestion(detail.prompt);
      } else if (detail?.material) {
        setMessages([
          {
            uid: `ctx-${detail.material}-${Date.now()}`,
            role: 'assistant',
            payload: buildWelcomeResponse(detail.material)
          }
        ]);
      }

      window.setTimeout(() => inputRef.current?.focus(), 80);
    };

    window.addEventListener(OPEN_TECH_CHAT_EVENT, onOpenCustom);
    return () => window.removeEventListener(OPEN_TECH_CHAT_EVENT, onOpenCustom);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOpen = () => {
    setOpen(true);
    window.setTimeout(() => inputRef.current?.focus(), 80);
  };

  const resetChat = () => {
    setMessages([
      {
        uid: `reset-${Date.now()}`,
        role: 'assistant',
        payload: buildWelcomeResponse()
      }
    ]);
    inputRef.current?.focus();
  };

  return (
    <>
      <div className={s.floatingDock}>
        <button
          type="button"
          className={s.techFloatBtn}
          onClick={handleOpen}
          aria-label="Abrir Chat Técnico de Materiais e Laudos"
        >
          <span className={s.techFloatDot} aria-hidden="true" />
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <path d="M8 9h8" />
            <path d="M8 13h5" />
          </svg>
          <span>Chat Técnico · Laudos</span>
        </button>
        {children}
      </div>

      {open ? (
        <div
          className={s.chatDrawerRoot}
          role="dialog"
          aria-modal="true"
          aria-label="Consultor Técnico Brasil Terra"
        >
          <div
            className={s.chatDrawerBackdrop}
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <aside className={s.chatDrawerPanel}>
            <header className={s.chatHead}>
              <div className={s.chatHeadBrand}>
                <div className={s.chatAvatar} aria-hidden="true">
                  BT
                </div>
                <div className={s.chatHeadInfo}>
                  <h3 className={s.chatHeadTitle}>Tira-Dúvidas · Brasil Terra</h3>
                  <span className={s.chatHeadStatus}>
                    <span className={s.chatLiveDot} aria-hidden="true" />
                    Ajuda simples p/ sua obra &amp; laudos
                  </span>
                </div>
              </div>

              <div className={s.chatHeadActions}>
                {messages.length > 1 ? (
                  <button
                    type="button"
                    className={s.chatHeaderBtn}
                    onClick={resetChat}
                    title="Reiniciar conversa"
                    aria-label="Reiniciar conversa"
                  >
                    Nova
                  </button>
                ) : null}
                <button
                  type="button"
                  className={s.chatCloseBtn}
                  onClick={() => setOpen(false)}
                  aria-label="Fechar chat"
                >
                  ✕
                </button>
              </div>
            </header>

            <div className={s.chatMessages} ref={messagesBoxRef} aria-live="polite">
              {messages.map((msg, index) =>
                msg.role === 'user' ? (
                  <div key={msg.uid} className={s.chatMsgUser}>
                    <div className={s.chatMsgUserBubble}>{msg.userText}</div>
                  </div>
                ) : msg.payload ? (
                  <AssistantMessageBubble
                    key={msg.uid}
                    payload={msg.payload}
                    isLatest={!isSending && index === messages.length - 1}
                    onSelectQuestion={(q) => void submitQuestion(q)}
                    onNavigate={() => setOpen(false)}
                  />
                ) : null
              )}

              {isSending ? (
                <div className={s.chatMsgBotWrap} aria-label="Consultando base técnica">
                  <div className={s.chatTypingBubble}>
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              ) : null}
            </div>

            <form
              className={s.chatForm}
              onSubmit={(e) => {
                e.preventDefault();
                void submitQuestion(inputText);
              }}
            >
              <input
                ref={inputRef}
                type="text"
                className={s.chatInput}
                placeholder="Ex.: Qual pedra uso no quintal? Qual brita pro contrapiso?"
                aria-label="Digite sua dúvida técnica"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isSending}
              />
              <button
                type="submit"
                className={s.chatSubmitBtn}
                disabled={isSending || inputText.trim().length === 0}
                aria-label="Enviar mensagem"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>
          </aside>
        </div>
      ) : null}
    </>
  );
}
