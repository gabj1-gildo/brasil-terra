'use client';

import Link from 'next/link';
import { useState } from 'react';
import { TechChatTriggerButton } from '@/components/TechChatTriggerButton';
import {
  MaterialItem,
  buildWhatsAppUrl,
  formatInputPt,
  formatPtNumber,
  parsePtNumber
} from '@/data/materials';
import { formatBrl, getDiscountInfo } from '@/data/priceFormatting';
import { MaterialPriceTier } from '@/data/serverPrices';
import s from '@/styles/site.module.css';

const QUICK_VOLUMES = [
  { m3: '3', label: '3 m³' },
  { m3: '6', label: '6 m³ (Toco)' },
  { m3: '10', label: '10 m³' },
  { m3: '12', label: '12 m³ (Truck)' },
  { m3: '25', label: '25 m³' }
] as const;

function getTruckLabel(m3: number): string {
  if (!Number.isFinite(m3) || m3 <= 0) return 'Digite o volume';
  if (m3 <= 2) return 'Carga leve (até 2 m³)';
  if (m3 <= 6.5) return '~1 caçamba toco (5–6 m³)';
  if (m3 <= 14.5) return '~1 caminhão truck (12–14 m³)';
  return `~${Math.ceil(m3 / 13)} viagens de truck`;
}

export function ProductQuickSimulator({
  slug,
  name,
  factor,
  tier
}: {
  slug: MaterialItem['slug'];
  name: string;
  factor: number | null;
  tier?: MaterialPriceTier;
}) {
  const [m3Text, setM3Text] = useState('6');
  const [tonText, setTonText] = useState(() =>
    factor !== null ? formatInputPt(6 * factor) : ''
  );

  const handleM3Change = (val: string) => {
    setM3Text(val);
    const num = parsePtNumber(val);
    if (factor !== null && Number.isFinite(num) && num >= 0) {
      setTonText(formatInputPt(num * factor));
    } else {
      setTonText('');
    }
  };

  const handleTonChange = (val: string) => {
    setTonText(val);
    const num = parsePtNumber(val);
    if (factor !== null && Number.isFinite(num) && num >= 0) {
      setM3Text(formatInputPt(num / factor));
    } else {
      setM3Text('');
    }
  };

  const m3Num = parsePtNumber(m3Text);
  const tonNum = parsePtNumber(tonText);
  const validM3 = Number.isFinite(m3Num) && m3Num > 0;
  const validTon = factor !== null && Number.isFinite(tonNum) && tonNum > 0;

  const showPrices =
    Boolean(tier) &&
    ((tier?.avista !== null && (tier?.avista ?? 0) > 0) ||
      (tier?.cartao !== null && (tier?.cartao ?? 0) > 0));

  const totalAvista =
    validM3 && tier?.avista ? Math.round(m3Num * tier.avista * 100) / 100 : null;
  const totalCartao =
    validM3 && tier?.cartao ? Math.round(m3Num * tier.cartao * 100) / 100 : null;

  const waLines = [
    `Olá! Vim pela página de *${name}* no site da Brasil Terra e gostaria de cotar:`,
    '',
    `• Material: ${name}`
  ];
  if (validM3) waLines.push(`• Volume: ${formatPtNumber(m3Num)} m³`);
  if (validTon) waLines.push(`• Peso aprox.: ${formatPtNumber(tonNum)} toneladas`);
  if (totalAvista !== null) {
    waLines.push(`• Prévia à vista (retirada): ${formatBrl(totalAvista)}`);
  }
  if (totalCartao !== null) {
    waLines.push(`• Prévia no cartão (retirada): ${formatBrl(totalCartao)}`);
  }

  const quoteParams = new URLSearchParams();
  quoteParams.set('material', slug);
  if (validM3) quoteParams.set('volume', formatInputPt(m3Num));

  return (
    <div className={s.prodSimCard}>
      <div className={s.prodSimHead}>
        <div>
          <span className={s.prodSimTag}>Simulador Rápido · {name}</span>
          <h3>Quanto vai precisar na obra?</h3>
        </div>
        <span className={s.prodSimTruck}>{getTruckLabel(m3Num)}</span>
      </div>

      <div className={s.prodSimPresets} role="group" aria-label="Volumes rápidos">
        {QUICK_VOLUMES.map((item) => (
          <button
            key={item.m3}
            type="button"
            className={`${s.calcPresetBtn} ${
              m3Text.trim() === item.m3 ? s.calcPresetBtnActive : ''
            }`}
            onClick={() => handleM3Change(item.m3)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className={s.prodSimInputs}>
        <div className={s.calcInputBox}>
          <label htmlFor={`prod-m3-${slug}`}>Volume em m³</label>
          <div className={`${s.calcInputWrap} ${s.prodSimInputWrap}`}>
            <input
              id={`prod-m3-${slug}`}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder="0,00"
              value={m3Text}
              onChange={(e) => handleM3Change(e.target.value)}
            />
            <span className={s.calcInputUnit}>m³</span>
          </div>
        </div>

        <div className={s.calcInputBox}>
          <label htmlFor={`prod-ton-${slug}`}>
            {factor !== null ? `Peso (${formatPtNumber(factor)} t/m³)` : 'Peso em toneladas'}
          </label>
          <div className={`${s.calcInputWrap} ${s.prodSimInputWrap}`}>
            <input
              id={`prod-ton-${slug}`}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              disabled={factor === null}
              placeholder={factor === null ? 'Sob consulta' : '0,00'}
              value={tonText}
              onChange={(e) => handleTonChange(e.target.value)}
            />
            <span className={s.calcInputUnit}>ton</span>
          </div>
        </div>
      </div>

      {showPrices && tier && (
        <div className={s.offerBoxLight} style={{ marginBottom: 0 }}>
          {(() => {
            const unitDisc = getDiscountInfo(tier.avista, tier.cartao);
            const totDisc = getDiscountInfo(totalAvista, totalCartao);
            if (totDisc.hasDiscount && totalCartao !== null && totalAvista !== null) {
              return (
                <>
                  <div className={s.offerTopRow}>
                    <span>
                      A prazo (cartão):{' '}
                      <s className={s.priceStrikeLight}>{formatBrl(totalCartao)}</s>
                    </span>
                    <span className={s.discountPillLight}>
                      Economize {formatBrl(totDisc.savings)} (-{totDisc.discountPct}%)
                    </span>
                  </div>
                  <div className={s.offerMainRow}>
                    <strong>{formatBrl(totalAvista)}</strong>
                    <span>à vista no Pix ou Dinheiro</span>
                  </div>
                  <div className={s.offerSubRow}>
                    Unitário: de {formatBrl(tier.cartao!)} por {formatBrl(tier.avista!)}/m³ à vista
                  </div>
                </>
              );
            }
            if (unitDisc.hasDiscount && tier.cartao && tier.avista) {
              return (
                <>
                  <div className={s.offerTopRow}>
                    <span>
                      De <s className={s.priceStrikeLight}>{formatBrl(tier.cartao)}/m³</s>
                    </span>
                    <span className={s.discountPillLight}>-{unitDisc.discountPct}% à vista</span>
                  </div>
                  <div className={s.offerMainRow}>
                    <strong>{formatBrl(tier.avista)}/m³</strong>
                    <span>à vista (Pix ou Dinheiro)</span>
                  </div>
                </>
              );
            }
            return (
              <div className={s.offerMainRow}>
                <strong>
                  {totalAvista !== null
                    ? formatBrl(totalAvista)
                    : totalCartao !== null
                    ? formatBrl(totalCartao)
                    : 'Sob consulta'}
                </strong>
                <span>{totalAvista !== null ? 'à vista na pedreira' : 'no cartão'}</span>
              </div>
            );
          })()}
        </div>
      )}

      <p className={s.prodSimNote}>
        Valores estimados para <strong>retirada na pedreira</strong> (Rod. BR 496, Km 4,5 —
        Pirapora/MG). Para entrega na obra ou pedido com mais materiais, avance abaixo:
      </p>

      <div className={s.prodSimActions}>
        <a
          className={`${s.btn} ${s.contactQuickWa} ${s.productCtaPrimary}`}
          href={buildWhatsAppUrl(waLines.join('\n'))}
          target="_blank"
          rel="noopener noreferrer"
        >
          Pedir {validM3 ? `${formatPtNumber(m3Num)} m³ de ` : ''}
          {name} no WhatsApp →
        </a>
        <Link
          className={`${s.btn} ${s.btnPrimary}`}
          href={`/contato?${quoteParams.toString()}#cotacao`}
        >
          Adicionar ao orçamento →
        </Link>
        <Link
          className={`${s.btn} ${s.btnOutline}`}
          href={`/calculadora?material=${slug}`}
        >
          Calcular por área (m²)
        </Link>
        <TechChatTriggerButton
          materialSlug={slug}
          label={`Tirar dúvida sobre ${name} no Chat`}
          variant="outline"
          fullWidth={true}
        />
      </div>
    </div>
  );
}
