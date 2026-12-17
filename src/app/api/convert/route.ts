import { NextRequest, NextResponse } from 'next/server';
import { getMaterialBySlug } from '@/data/materials';

export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin');
  const host = req.headers.get('host');

  // Proteção contra chamadas externas (cross-origin) fora do próprio domínio
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        return NextResponse.json({ error: 'Origem não autorizada.' }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: 'Origem inválida.' }, { status: 400 });
    }
  }

  try {
    const body = (await req.json()) as {
      material?: string;
      direction?: 'm3-to-ton' | 'ton-to-m3';
      value?: number;
    };

    const item = getMaterialBySlug(body.material || '');
    if (!item) {
      return NextResponse.json({ error: 'Material não encontrado.' }, { status: 404 });
    }

    if (item.factor === null) {
      return NextResponse.json({
        material: item.slug,
        name: item.name,
        factor: null,
        m3: body.direction === 'm3-to-ton' ? body.value ?? null : null,
        ton: null,
        status: 'sob-consulta'
      });
    }

    const val = Number(body.value);
    if (!Number.isFinite(val) || val < 0) {
      return NextResponse.json({ error: 'Valor numérico inválido.' }, { status: 400 });
    }

    const m3 = body.direction === 'ton-to-m3' ? val / item.factor : val;
    const ton = body.direction === 'ton-to-m3' ? val : val * item.factor;

    return NextResponse.json({
      material: item.slug,
      name: item.name,
      factor: item.factor,
      m3: Math.round(m3 * 100) / 100,
      ton: Math.round(ton * 100) / 100,
      status: 'ok'
    });
  } catch {
    return NextResponse.json({ error: 'Payload inválido.' }, { status: 400 });
  }
}
