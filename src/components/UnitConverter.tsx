'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { MaterialFactorSlug } from '@/data/envFactors';
import {
  MATERIALS,
  MaterialItem,
  buildWhatsAppUrl,
  findMaterialSlug,
  formatInputPt,
  formatPtNumber,
  parsePtNumber
} from '@/data/materials';
import { formatBrl, getDiscountInfo } from '@/data/priceFormatting';
import { MaterialPriceTier } from '@/data/serverPrices';
import s from '@/styles/site.module.css';

type CalcMode = 'direct' | 'area';

const VOLUME_PRESETS = ['3', '5', '10', '15', '25', '50', '100'] as const;

const THICKNESS_PRESETS = [
  { cm: '5', label: '5 cm · Quintal/Jardim' },
  { cm: '8', label: '8 cm · Calçada/Contrapiso' },
  { cm: '10', label: '10 cm · Laje/Piso' },
  { cm: '15', label: '15 cm · Pátio/Estrada' }
] as const;

const MARGIN_OPTIONS = [
  { pct: 0, label: 'Sem margem (0%)' },
  { pct: 10, label: '+10% margem de obra' },
  { pct: 20, label: '+20% compactação' }
] as const;

function getTruckReference(m3: number): string {
  if (!Number.isFinite(m3) || m3 <= 0) return 'Informe o volume';
  if (m3 <= 2) return 'Carga leve (até 2 m³)';
  if (m3 <= 6.5) return '~1 caçamba toco (5 a 6 m³)';
  if (m3 <= 14.5) return '~1 caminhão truck (12 a 14 m³)';
  const trucks = Math.ceil(m3 / 13);
  return `~${trucks} viagens de truck (12 a 14 m³)`;
}

export function UnitConverter({
  idPrefix = 'calc',
  prices
}: {
  idPrefix?: string;
  prices?: Record<MaterialFactorSlug, MaterialPriceTier>;
}) {
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<CalcMode>('direct');
  const [slug, setSlug] = useState<MaterialItem['slug']>('po-de-pedra');
  const [m3Text, setM3Text] = useState('10');
  const [tonText, setTonText] = useState('15');
  const [lastEdited, setLastEdited] = useState<'m3' | 'ton'>('m3');

  // Estado do modo por Área (m² × cm)
  const [compText, setCompText] = useState('10');
  const [largText, setLargText] = useState('5');
  const [areaText, setAreaText] = useState('50');
  const [espCmText, setEspCmText] = useState('8');
  const [marginPct, setMarginPct] = useState<0 | 10 | 20>(10);

  const current = MATERIALS.find((m) => m.slug === slug) || MATERIALS[0];
  const currentPrices = prices ? prices[current.slug] : undefined;
  const hasPrice =
    Boolean(currentPrices) &&
    ((currentPrices?.avista !== null && (currentPrices?.avista ?? 0) > 0) ||
      (currentPrices?.cartao !== null && (currentPrices?.cartao ?? 0) > 0));

  useEffect(() => {
    const qMat = findMaterialSlug(searchParams.get('material'));
    if (qMat) {
      selectMaterial(qMat, m3Text, tonText, 'm3');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const applyComputedM3 = (nextM3: number, mat: MaterialItem = current) => {
    if (!Number.isFinite(nextM3) || nextM3 < 0) {
      setM3Text('');
      setTonText('');
      return;
    }
    // Arredonda para 2 casas decimais
    const roundedM3 = Math.round(nextM3 * 100) / 100;
    setM3Text(formatInputPt(roundedM3));
    setLastEdited('m3');
    if (mat.factor !== null) {
      setTonText(formatInputPt(roundedM3 * mat.factor));
    } else {
      setTonText('');
    }
  };

  const recomputeFromArea = (
    areaRaw: string,
    espRaw: string,
    margin: number,
    mat: MaterialItem = current
  ) => {
    const area = parsePtNumber(areaRaw);
    const esp = parsePtNumber(espRaw);
    if (Number.isFinite(area) && area >= 0 && Number.isFinite(esp) && esp >= 0) {
      const baseM3 = area * (esp / 100);
      const totalM3 = baseM3 * (1 + margin / 100);
      applyComputedM3(totalM3, mat);
    } else {
      setM3Text('');
      setTonText('');
    }
  };

  const selectMaterial = (
    nextSlug: MaterialItem['slug'],
    curM3 = m3Text,
    curTon = tonText,
    source = lastEdited
  ) => {
    const mat = MATERIALS.find((m) => m.slug === nextSlug) || MATERIALS[0];
    setSlug(mat.slug);

    if (mode === 'area') {
      const nextMargin: 0 | 10 | 20 = mat.slug === 'bica-corrida' ? 20 : marginPct;
      if (mat.slug === 'bica-corrida' && marginPct === 10) {
        setMarginPct(20);
      }
      recomputeFromArea(areaText, espCmText, nextMargin, mat);
      return;
    }

    if (mat.factor === null) {
      setTonText('');
      setLastEdited('m3');
      return;
    }

    if (source === 'ton' && curTon.trim() !== '') {
      const ton = parsePtNumber(curTon);
      setM3Text(Number.isFinite(ton) && ton >= 0 ? formatInputPt(ton / mat.factor) : '');
    } else {
      const m3 = parsePtNumber(curM3);
      setTonText(Number.isFinite(m3) && m3 >= 0 ? formatInputPt(m3 * mat.factor) : '');
    }
  };

  const handleModeSwitch = (nextMode: CalcMode) => {
    setMode(nextMode);
    if (nextMode === 'area') {
      const suggestedMargin: 0 | 10 | 20 = current.slug === 'bica-corrida' ? 20 : 10;
      setMarginPct(suggestedMargin);
      recomputeFromArea(areaText, espCmText, suggestedMargin, current);
    }
  };

  const handleM3Change = (val: string) => {
    setM3Text(val);
    setLastEdited('m3');
    const num = parsePtNumber(val);
    if (current.factor && Number.isFinite(num) && num >= 0) {
      setTonText(formatInputPt(num * current.factor));
    } else {
      setTonText('');
    }
  };

  const handleTonChange = (val: string) => {
    setTonText(val);
    setLastEdited('ton');
    const num = parsePtNumber(val);
    if (current.factor && Number.isFinite(num) && num >= 0) {
      setM3Text(formatInputPt(num / current.factor));
    } else {
      setM3Text('');
    }
  };

  const handleCompChange = (val: string) => {
    setCompText(val);
    const c = parsePtNumber(val);
    const l = parsePtNumber(largText);
    if (Number.isFinite(c) && c >= 0 && Number.isFinite(l) && l >= 0) {
      const nextArea = formatInputPt(c * l);
      setAreaText(nextArea);
      recomputeFromArea(nextArea, espCmText, marginPct);
    }
  };

  const handleLargChange = (val: string) => {
    setLargText(val);
    const c = parsePtNumber(compText);
    const l = parsePtNumber(val);
    if (Number.isFinite(c) && c >= 0 && Number.isFinite(l) && l >= 0) {
      const nextArea = formatInputPt(c * l);
      setAreaText(nextArea);
      recomputeFromArea(nextArea, espCmText, marginPct);
    }
  };

  const handleAreaDirectChange = (val: string) => {
    setAreaText(val);
    setCompText('');
    setLargText('');
    recomputeFromArea(val, espCmText, marginPct);
  };

  const handleEspChange = (val: string) => {
    setEspCmText(val);
    recomputeFromArea(areaText, val, marginPct);
  };

  const handleMarginChange = (nextMargin: 0 | 10 | 20) => {
    setMarginPct(nextMargin);
    recomputeFromArea(areaText, espCmText, nextMargin);
  };

  const m3Num = parsePtNumber(m3Text);
  const tonNum = parsePtNumber(tonText);
  const hasM3 = Number.isFinite(m3Num) && m3Num > 0;
  const hasZeroOrPositiveM3 = Number.isFinite(m3Num) && m3Num >= 0;
  const hasTon = current.factor !== null && Number.isFinite(tonNum) && tonNum >= 0;

  const totalAvista =
    hasM3 && currentPrices?.avista ? Math.round(m3Num * currentPrices.avista * 100) / 100 : null;
  const totalCartao =
    hasM3 && currentPrices?.cartao ? Math.round(m3Num * currentPrices.cartao * 100) / 100 : null;

  const waLines = [
    'Olá! Vim pela Calculadora do site da Brasil Terra e gostaria de solicitar cotação:',
    '',
    `• Material: ${current.name}`
  ];
  if (mode === 'area') {
    const areaVal = parsePtNumber(areaText);
    const espVal = parsePtNumber(espCmText);
    if (Number.isFinite(areaVal) && areaVal > 0 && Number.isFinite(espVal) && espVal > 0) {
      waLines.push(
        `• Medida da área: ${formatPtNumber(areaVal)} m² × ${formatPtNumber(espVal, 0)} cm (${
          marginPct > 0 ? `+${marginPct}% margem` : 'sem margem'
        })`
      );
    }
  }
  if (hasZeroOrPositiveM3) waLines.push(`• Volume estimado: ${formatPtNumber(m3Num)} m³`);
  if (hasTon) waLines.push(`• Peso estimado: ${formatPtNumber(tonNum)} toneladas`);
  if (totalAvista !== null) {
    waLines.push(`• Prévia à vista (retirada): ${formatBrl(totalAvista)}`);
  }
  if (totalCartao !== null) {
    waLines.push(`• Prévia no cartão (retirada): ${formatBrl(totalCartao)}`);
  }

  const formParams = new URLSearchParams();
  formParams.set('material', current.slug);
  if (hasM3) formParams.set('volume', formatInputPt(m3Num));

  return (
    <div className={s.calcShell}>
      <div className={s.calcInputs}>
        <div>
          <div className={s.calcLabel}>
            <span>01 · Selecione o agregado</span>
            <span>Fator operacional (t/m³)</span>
          </div>
          <div className={s.calcMaterials} role="group" aria-label="Selecionar agregado">
            {MATERIALS.map((mat) => (
              <button
                key={mat.slug}
                type="button"
                className={`${s.calcMatBtn} ${mat.slug === current.slug ? s.calcMatBtnActive : ''}`}
                aria-pressed={mat.slug === current.slug}
                onClick={() => selectMaterial(mat.slug)}
              >
                <strong>{mat.name}</strong>
                <span>{mat.factor ? `${formatPtNumber(mat.factor)} t/m³` : 'Sob consulta'}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className={s.calcLabel}>
            <span>02 · Escolha como calcular</span>
            <span>{mode === 'direct' ? 'Volume ⇄ Peso' : 'Área × Espessura'}</span>
          </div>
          <div className={s.calcModeTabs} role="tablist" aria-label="Modo da calculadora">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'direct'}
              className={`${s.calcModeTab} ${mode === 'direct' ? s.calcModeTabActive : ''}`}
              onClick={() => handleModeSwitch('direct')}
            >
              Converter m³ ↔ Toneladas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'area'}
              className={`${s.calcModeTab} ${mode === 'area' ? s.calcModeTabActive : ''}`}
              onClick={() => handleModeSwitch('area')}
            >
              Calcular por Área (m² × cm)
            </button>
          </div>
        </div>

        {mode === 'direct' ? (
          <>
            <div className={s.calcFieldsRow}>
              <div className={s.calcInputBox}>
                <label htmlFor={`${idPrefix}-m3`}>Volume em metros cúbicos</label>
                <div className={s.calcInputWrap}>
                  <input
                    id={`${idPrefix}-m3`}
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

              <div className={s.calcSwapBadge} aria-hidden="true">
                ⇄
              </div>

              <div className={s.calcInputBox}>
                <label htmlFor={`${idPrefix}-ton`}>Peso estimado em toneladas</label>
                <div className={s.calcInputWrap}>
                  <input
                    id={`${idPrefix}-ton`}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    disabled={current.factor === null}
                    placeholder={current.factor === null ? 'Sob consulta' : '0,00'}
                    value={tonText}
                    onChange={(e) => handleTonChange(e.target.value)}
                  />
                  <span className={s.calcInputUnit}>ton</span>
                </div>
              </div>
            </div>

            <div className={s.calcPresets}>
              <span className={s.calcPresetsLabel}>Volumes comuns:</span>
              {VOLUME_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`${s.calcPresetBtn} ${
                    m3Text.trim() === preset ? s.calcPresetBtnActive : ''
                  }`}
                  onClick={() => handleM3Change(preset)}
                >
                  {preset} m³
                </button>
              ))}
            </div>
          </>
        ) : (
          <div>
            <div className={s.calcAreaGrid}>
              <div className={s.calcInputBox}>
                <label htmlFor={`${idPrefix}-comp`}>Comprimento</label>
                <div className={`${s.calcInputWrap} ${s.calcAreaInputWrap}`}>
                  <input
                    id={`${idPrefix}-comp`}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="Ex: 10"
                    value={compText}
                    onChange={(e) => handleCompChange(e.target.value)}
                  />
                  <span className={s.calcInputUnit}>m</span>
                </div>
              </div>

              <div className={s.calcInputBox}>
                <label htmlFor={`${idPrefix}-larg`}>Largura</label>
                <div className={`${s.calcInputWrap} ${s.calcAreaInputWrap}`}>
                  <input
                    id={`${idPrefix}-larg`}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="Ex: 5"
                    value={largText}
                    onChange={(e) => handleLargChange(e.target.value)}
                  />
                  <span className={s.calcInputUnit}>m</span>
                </div>
              </div>

              <div className={s.calcInputBox}>
                <label htmlFor={`${idPrefix}-area`}>Ou área total</label>
                <div className={`${s.calcInputWrap} ${s.calcAreaInputWrap}`}>
                  <input
                    id={`${idPrefix}-area`}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="0"
                    value={areaText}
                    onChange={(e) => handleAreaDirectChange(e.target.value)}
                  />
                  <span className={s.calcInputUnit}>m²</span>
                </div>
              </div>

              <div className={s.calcInputBox}>
                <label htmlFor={`${idPrefix}-esp`}>Espessura</label>
                <div className={`${s.calcInputWrap} ${s.calcAreaInputWrap}`}>
                  <input
                    id={`${idPrefix}-esp`}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="8"
                    value={espCmText}
                    onChange={(e) => handleEspChange(e.target.value)}
                  />
                  <span className={s.calcInputUnit}>cm</span>
                </div>
              </div>
            </div>

            <div className={s.calcPresets} style={{ marginTop: '0.75rem' }}>
              <span className={s.calcPresetsLabel}>Espessuras usuais:</span>
              {THICKNESS_PRESETS.map((item) => (
                <button
                  key={item.cm}
                  type="button"
                  className={`${s.calcPresetBtn} ${
                    espCmText.trim() === item.cm ? s.calcPresetBtnActive : ''
                  }`}
                  onClick={() => handleEspChange(item.cm)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className={s.calcMarginRow}>
              <span className={s.calcPresetsLabel}>Margem recomendada:</span>
              {MARGIN_OPTIONS.map((opt) => (
                <button
                  key={opt.pct}
                  type="button"
                  className={`${s.calcPresetBtn} ${
                    marginPct === opt.pct ? s.calcPresetBtnActive : ''
                  }`}
                  onClick={() => handleMarginChange(opt.pct as 0 | 10 | 20)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className={s.calcFactorBar}>
          <div className={s.calcFactorInfo}>
            <strong>Fator operacional ({current.name})</strong>
            <span>
              {current.factor
                ? 'Massa unitária solta utilizada na expedição da pedreira'
                : 'Fator sob consulta — comercialização direta em m³'}
            </span>
          </div>
          <div className={s.calcFactorBadge} aria-label="Fator operacional fixo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>{current.factor ? `${formatPtNumber(current.factor)} t/m³` : 'Sob consulta'}</span>
          </div>
        </div>
      </div>

      <aside className={s.calcResult} aria-live="polite">
        <div>
          <div className={s.calcResultTag}>
            <span>Resultado Estimado</span>
            <span>PEDREIRA BR 496</span>
          </div>
          <div className={s.calcResultMaterial}>{current.name}</div>
          <span className={s.calcResultSub}>{current.otherShortSpec}</span>

          <div className={s.calcReadoutGrid}>
            <div className={s.calcReadout}>
              <small>Volume</small>
              <strong>{hasZeroOrPositiveM3 ? `${formatPtNumber(m3Num)} m³` : '—'}</strong>
            </div>
            <div className={s.calcReadout}>
              <small>Peso Estimado</small>
              <strong>
                {current.factor === null
                  ? 'Sob consulta'
                  : hasTon
                  ? `${formatPtNumber(tonNum)} t`
                  : '—'}
              </strong>
            </div>
          </div>

          <div className={s.calcLogisticsRow}>
            <small>Porte de carga</small>
            <strong>{getTruckReference(m3Num)}</strong>
          </div>

          {hasPrice && currentPrices && (
            <div className={s.calcPriceBox}>
              {(() => {
                const totDisc = getDiscountInfo(totalAvista, totalCartao);
                const unitDisc = getDiscountInfo(currentPrices.avista, currentPrices.cartao);
                if (totDisc.hasDiscount && totalCartao !== null && totalAvista !== null) {
                  return (
                    <>
                      <div className={s.calcPriceHead}>
                        <span>Prévia Retirada · Desconto À Vista</span>
                        <span className={s.discountPillDark}>
                          -{totDisc.discountPct}% OFF
                        </span>
                      </div>
                      <div className={s.offerBoxDark}>
                        <div className={s.offerTopRow}>
                          <span style={{ color: 'var(--slate-300)' }}>
                            De{' '}
                            <s className={s.priceStrikeDark}>{formatBrl(totalCartao)}</s>{' '}
                            (a prazo)
                          </span>
                        </div>
                        <div className={s.offerMainRowDark}>
                          <strong>{formatBrl(totalAvista)}</strong>
                          <span>no Pix ou Dinheiro</span>
                        </div>
                        <div className={s.offerSubRowDark}>
                          Economia de {formatBrl(totDisc.savings)} · No cartão:{' '}
                          {formatBrl(totalCartao)}
                        </div>
                      </div>
                    </>
                  );
                }
                if (unitDisc.hasDiscount && currentPrices.cartao && currentPrices.avista) {
                  return (
                    <>
                      <div className={s.calcPriceHead}>
                        <span>Valor Unitário · Retirada</span>
                        <span className={s.discountPillDark}>-{unitDisc.discountPct}% OFF</span>
                      </div>
                      <div className={s.offerBoxDark}>
                        <div className={s.offerTopRow}>
                          <span style={{ color: 'var(--slate-300)' }}>
                            De{' '}
                            <s className={s.priceStrikeDark}>
                              {formatBrl(currentPrices.cartao)}/m³
                            </s>
                          </span>
                        </div>
                        <div className={s.offerMainRowDark}>
                          <strong>{formatBrl(currentPrices.avista)}/m³</strong>
                          <span>à vista (Pix ou Dinheiro)</span>
                        </div>
                      </div>
                    </>
                  );
                }
                return (
                  <div className={s.offerBoxDark}>
                    <div className={s.offerMainRowDark}>
                      <strong>
                        {totalAvista !== null
                          ? formatBrl(totalAvista)
                          : currentPrices.avista
                          ? `${formatBrl(currentPrices.avista)}/m³`
                          : 'Sob consulta'}
                      </strong>
                      <span>retirada na pedreira</span>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          <p className={s.calcResultNote}>
            {hasPrice
              ? 'Prévia válida para retirada na pedreira (BR 496, Km 4,5). Para entrega na obra ou múltiplos materiais, avance para o orçamento.'
              : 'Cálculo baseado na massa unitária solta operacional. O peso real pode variar conforme umidade natural e conferência na expedição.'}
          </p>
        </div>

        <div className={s.calcResultActions}>
          <Link
            className={`${s.btn} ${s.btnPrimary}`}
            href={`/contato?${formParams.toString()}#cotacao`}
          >
            Levar para o orçamento completo →
          </Link>
          <a
            className={`${s.btn} ${s.btnGhostLight}`}
            href={buildWhatsAppUrl(waLines.join('\n'))}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enviar cálculo no WhatsApp
          </a>
        </div>
      </aside>
    </div>
  );
}
