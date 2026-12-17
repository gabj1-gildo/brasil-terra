'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  MATERIALS,
  MaterialItem,
  buildWhatsAppUrl,
  findMaterialSlug,
  formatInputPt,
  formatPtNumber,
  parsePtNumber
} from '@/data/materials';
import s from '@/styles/site.module.css';

export function UnitConverter({ idPrefix = 'calc' }: { idPrefix?: string }) {
  const searchParams = useSearchParams();
  const [slug, setSlug] = useState<MaterialItem['slug']>('po-de-pedra');
  const [m3Text, setM3Text] = useState('10');
  const [tonText, setTonText] = useState('15');
  const [lastEdited, setLastEdited] = useState<'m3' | 'ton'>('m3');

  const current = MATERIALS.find((m) => m.slug === slug) || MATERIALS[0];

  useEffect(() => {
    const qMat = findMaterialSlug(searchParams.get('material'));
    if (qMat) {
      selectMaterial(qMat, m3Text, tonText, 'm3');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const selectMaterial = (
    nextSlug: MaterialItem['slug'],
    curM3 = m3Text,
    curTon = tonText,
    source = lastEdited
  ) => {
    const mat = MATERIALS.find((m) => m.slug === nextSlug) || MATERIALS[0];
    setSlug(mat.slug);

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

  const m3Num = parsePtNumber(m3Text);
  const tonNum = parsePtNumber(tonText);
  const hasM3 = Number.isFinite(m3Num) && m3Num >= 0;
  const hasTon = current.factor !== null && Number.isFinite(tonNum) && tonNum >= 0;

  const waLines = [
    'Olá! Vim pelo site da Brasil Terra Mineração (Calculadora m³ ↔ ton) e gostaria de solicitar cotação:',
    '',
    `• Material: ${current.name}`
  ];
  if (hasM3) waLines.push(`• Volume estimado: ${formatPtNumber(m3Num)} m³`);
  if (hasTon) waLines.push(`• Peso estimado: ${formatPtNumber(tonNum)} toneladas`);
  if (current.factor) waLines.push(`• Fator operacional: ${formatPtNumber(current.factor)} t/m³`);

  const formParams = new URLSearchParams();
  formParams.set('material', current.slug);
  if (hasM3 && m3Num > 0) formParams.set('volume', formatInputPt(m3Num));

  return (
    <div className={s.calcShell}>
      <div className={s.calcInputs}>
        <div>
          <div className={s.calcLabel}>
            <span>01 · Selecione o agregado</span>
            <span>Fatores Brasil Terra</span>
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
            <span>02 · Digite em qualquer campo</span>
            <span>Conversão bidirecional</span>
          </div>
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
        </div>

        <div className={s.calcPresets}>
          <span className={s.calcPresetsLabel}>Atalhos rápidos:</span>
          {['10', '25', '50', '100', '250'].map((preset) => (
            <button
              key={preset}
              type="button"
              className={s.calcPresetBtn}
              onClick={() => handleM3Change(preset)}
            >
              {preset} m³
            </button>
          ))}
        </div>

        <div className={s.calcFactorBar}>
          <div className={s.calcFactorInfo}>
            <strong>Fator de conversão operacional</strong>
            <span>
              {current.factor
                ? 'Fator fixo operacional Brasil Terra'
                : 'Fator operacional em definição — consulte nossa equipe'}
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
            <span>Resumo da Conversão</span>
            <span>{current.code}</span>
          </div>
          <div className={s.calcResultMaterial}>{current.name}</div>

          <div className={s.calcReadoutGrid}>
            <div className={s.calcReadout}>
              <small>Volume</small>
              <strong>{hasM3 ? `${formatPtNumber(m3Num)} m³` : '—'}</strong>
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

          <div className={s.calcReadout} style={{ marginBottom: '1.15rem' }}>
            <small>Fator Aplicado (Massa Unitária Solta)</small>
            <strong style={{ fontSize: '1.1rem' }}>
              {current.factor ? `${formatPtNumber(current.factor)} t/m³` : 'Sob consulta'}
            </strong>
          </div>

          <p className={s.calcResultNote}>
            {current.factor === null
              ? 'O fator de conversão da Pedra de Mão está em confirmação. Informe o volume desejado em m³ e consulte nossa equipe comercial.'
              : 'Cálculo estimativo baseado na massa unitária solta operacional. O peso real pode variar conforme umidade, compactação e conferência na expedição.'}
          </p>
        </div>

        <div className={s.calcResultActions}>
          <a
            className={`${s.btn} ${s.btnPrimary}`}
            href={buildWhatsAppUrl(waLines.join('\n'))}
            target="_blank"
            rel="noopener noreferrer"
          >
            Cotar este volume no WhatsApp →
          </a>
          <Link
            className={`${s.btn} ${s.btnGhostLight}`}
            href={`/contato?${formParams.toString()}#cotacao`}
          >
            Levar para o formulário de cotação
          </Link>
        </div>
      </aside>
    </div>
  );
}
