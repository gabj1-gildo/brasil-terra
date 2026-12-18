'use client';

import { useSearchParams } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import {
  COMPANY,
  MATERIALS,
  buildWhatsAppUrl,
  findMaterialSlug,
  formatInputPt,
  formatPtNumber,
  parsePtNumber
} from '@/data/materials';
import s from '@/styles/site.module.css';

interface QuoteOption {
  key: string;
  name: string;
  label: string;
  factor: number | null;
}

const QUOTE_OPTIONS: QuoteOption[] = [
  ...MATERIALS.map((m) => ({
    key: m.slug,
    name: m.name,
    label: m.factor ? `${m.name} · ${formatPtNumber(m.factor)} t/m³` : `${m.name} · Sob consulta`,
    factor: m.factor
  })),
  {
    key: 'outro',
    name: 'Outra faixa sob consulta',
    label: 'Outra faixa sob consulta',
    factor: null
  }
];

interface QuoteRow {
  id: number;
  materialKey: string;
  m3: string;
  ton: string;
  lastEdited: 'm3' | 'ton';
}

export function QuoteForm() {
  const searchParams = useSearchParams();
  const [nome, setNome] = useState('');
  const [nomeError, setNomeError] = useState(false);
  const [empresa, setEmpresa] = useState('');
  const [logistica, setLogistica] = useState('Consultar retirada e entrega');
  const [cidade, setCidade] = useState('');
  const [detalhes, setDetalhes] = useState('');
  const [rows, setRows] = useState<QuoteRow[]>([
    { id: 1, materialKey: 'po-de-pedra', m3: '', ton: '', lastEdited: 'm3' }
  ]);

  useEffect(() => {
    const qMat = findMaterialSlug(searchParams.get('material'));
    const qVol = (searchParams.get('volume') || '').trim();
    if (qMat || qVol) {
      const targetKey = qMat || 'po-de-pedra';
      const opt = QUOTE_OPTIONS.find((o) => o.key === targetKey);
      const m3Num = parsePtNumber(qVol);
      const computedTon =
        opt?.factor && Number.isFinite(m3Num) && m3Num >= 0
          ? formatInputPt(m3Num * opt.factor)
          : '';
      setRows([{ id: 1, materialKey: targetKey, m3: qVol, ton: computedTon, lastEdited: 'm3' }]);
    }
  }, [searchParams]);

  const selectedKeys = rows.map((r) => r.materialKey);
  const nextAvailable = QUOTE_OPTIONS.find((o) => !selectedKeys.includes(o.key));

  const updateRowMaterial = (id: number, newKey: string) => {
    const opt = QUOTE_OPTIONS.find((o) => o.key === newKey);
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        if (!opt || opt.factor === null) {
          return { ...row, materialKey: newKey, ton: '', lastEdited: 'm3' };
        }
        if (row.lastEdited === 'ton' && row.ton.trim() !== '') {
          const ton = parsePtNumber(row.ton);
          return {
            ...row,
            materialKey: newKey,
            m3: Number.isFinite(ton) && ton >= 0 ? formatInputPt(ton / opt.factor) : ''
          };
        }
        const m3 = parsePtNumber(row.m3);
        return {
          ...row,
          materialKey: newKey,
          ton: Number.isFinite(m3) && m3 >= 0 ? formatInputPt(m3 * opt.factor) : ''
        };
      })
    );
  };

  const updateRowM3 = (id: number, val: string) => {
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        const opt = QUOTE_OPTIONS.find((o) => o.key === row.materialKey);
        const m3 = parsePtNumber(val);
        const ton =
          opt?.factor && Number.isFinite(m3) && m3 >= 0 ? formatInputPt(m3 * opt.factor) : '';
        return { ...row, m3: val, ton, lastEdited: 'm3' };
      })
    );
  };

  const updateRowTon = (id: number, val: string) => {
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        const opt = QUOTE_OPTIONS.find((o) => o.key === row.materialKey);
        const ton = parsePtNumber(val);
        const m3 =
          opt?.factor && Number.isFinite(ton) && ton >= 0 ? formatInputPt(ton / opt.factor) : '';
        return { ...row, ton: val, m3, lastEdited: 'ton' };
      })
    );
  };

  const addRow = () => {
    if (!nextAvailable) return;
    setRows((prev) => [
      ...prev,
      {
        id: Math.max(...prev.map((r) => r.id)) + 1,
        materialKey: nextAvailable.key,
        m3: '',
        ton: '',
        lastEdited: 'm3'
      }
    ]);
  };

  const removeRow = (id: number) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const totalM3 = rows.reduce((acc, r) => {
    const v = parsePtNumber(r.m3);
    return Number.isFinite(v) && v > 0 ? acc + v : acc;
  }, 0);

  const totalTon = rows.reduce((acc, r) => {
    const v = parsePtNumber(r.ton);
    return Number.isFinite(v) && v > 0 ? acc + v : acc;
  }, 0);

  const buildMessage = (formatted: boolean) => {
    const b = (text: string) => (formatted ? `*${text}*` : text);
    const pad1 = formatted ? '\u00A0\u00A0' : '  ';
    const pad2 = formatted ? '\u00A0\u00A0\u00A0\u00A0' : '    ';

    const lines = [
      'Olá! Vim pelo site da Brasil Terra e gostaria de solicitar cotação para os materiais abaixo:',
      ''
    ];
    if (nome.trim()) {
      lines.push(
        b(`Solicitante: ${nome.trim()}${empresa.trim() ? ` (${empresa.trim()})` : ''}`)
      );
    }
    lines.push(`${pad1}❖ ${b('Materiais solicitados:')}`);
    rows.forEach((row) => {
      const opt = QUOTE_OPTIONS.find((o) => o.key === row.materialKey);
      const m3 = parsePtNumber(row.m3);
      const ton = parsePtNumber(row.ton);
      let qty = 'volume a definir';
      if (Number.isFinite(m3) && m3 > 0) {
        qty = `${formatPtNumber(m3)} m³`;
        if (opt?.factor && Number.isFinite(ton) && ton > 0) {
          qty += ` (≈ ${formatPtNumber(ton)} t)`;
        }
      }
      lines.push(`${pad2}➢ ${opt?.name || row.materialKey} — ${qty}`);
    });
    if (rows.length > 1 && totalM3 > 0) {
      let tot = `${pad1}❖ ${b('Total consolidado:')} ${formatPtNumber(totalM3)} m³`;
      if (totalTon > 0) tot += ` (≈ ${formatPtNumber(totalTon)} t)`;
      lines.push(tot);
    }
    if (logistica) lines.push(`${pad1}❖ ${b('Modalidade:')} ${logistica}`);
    if (cidade.trim()) lines.push(`${pad1}❖ ${b('Local da obra / Cidade:')} ${cidade.trim()}`);
    if (detalhes.trim()) lines.push(`${pad1}❖ ${b('Observações:')} ${detalhes.trim()}`);
    lines.push('', 'Aguardo o retorno com os valores e as condições comerciais. Obrigado!');
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nome.trim()) {
      setNomeError(true);
      const input = document.getElementById('q-nome');
      if (input) {
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input.focus();
      }
      return;
    }
    setNomeError(false);
    const url = buildWhatsAppUrl(buildMessage(true));
    const popup = window.open(url, '_blank');
    if (popup) {
      popup.opener = null;
    } else {
      window.location.href = url;
    }
  };

  const handleEmail = () => {
    const subject = 'Solicitação de Cotação — Brasil Terra Mineração';
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildMessage(false))}`;
  };

  return (
    <form className={s.formGrid} onSubmit={handleSubmit} noValidate>
      <div className={s.formField}>
        <label htmlFor="q-nome">Seu nome *</label>
        <input
          id="q-nome"
          type="text"
          placeholder="Ex.: Eng. Carlos Silva"
          required
          aria-invalid={nomeError}
          style={nomeError ? { borderColor: 'var(--red-500)' } : undefined}
          value={nome}
          onChange={(e) => {
            setNome(e.target.value);
            if (nomeError && e.target.value.trim()) setNomeError(false);
          }}
        />
        {nomeError && (
          <span style={{ color: 'var(--red-600)', fontSize: '0.8rem', fontWeight: 600 }}>
            Informe seu nome para solicitar a cotação.
          </span>
        )}
      </div>

      <div className={s.formField}>
        <label htmlFor="q-empresa">Empresa / Construtora</label>
        <input
          id="q-empresa"
          type="text"
          placeholder="Opcional"
          value={empresa}
          onChange={(e) => setEmpresa(e.target.value)}
        />
      </div>

      <div className={s.quoteItemsBlock}>
        <div className={s.quoteItemsHead}>
          <strong>Materiais do orçamento *</strong>
          <span>m³ ↔ ton vinculado</span>
        </div>

        <div className={s.quoteItemsList}>
          {rows.map((row) => {
            const opt = QUOTE_OPTIONS.find((o) => o.key === row.materialKey);
            const hasFactor = Boolean(opt?.factor);

            return (
              <div key={row.id} className={s.quoteItemRow}>
                <div className={s.formField}>
                  <label htmlFor={`qi-mat-${row.id}`}>Material</label>
                  <select
                    id={`qi-mat-${row.id}`}
                    value={row.materialKey}
                    onChange={(e) => updateRowMaterial(row.id, e.target.value)}
                    required
                  >
                    {QUOTE_OPTIONS.map((o) => (
                      <option
                        key={o.key}
                        value={o.key}
                        disabled={o.key !== row.materialKey && selectedKeys.includes(o.key)}
                      >
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={s.formField}>
                  <label htmlFor={`qi-m3-${row.id}`}>Volume (m³)</label>
                  <input
                    id={`qi-m3-${row.id}`}
                    className={s.quoteItemMono}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="0,00"
                    value={row.m3}
                    onChange={(e) => updateRowM3(row.id, e.target.value)}
                  />
                </div>

                <div className={s.formField}>
                  <label htmlFor={`qi-ton-${row.id}`}>Peso (ton)</label>
                  <input
                    id={`qi-ton-${row.id}`}
                    className={s.quoteItemMono}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    disabled={!hasFactor}
                    placeholder={hasFactor ? '0,00' : 'Sob consulta'}
                    value={row.ton}
                    onChange={(e) => updateRowTon(row.id, e.target.value)}
                  />
                </div>

                {rows.length > 1 && (
                  <button
                    className={s.quoteItemRemove}
                    type="button"
                    title="Remover material"
                    aria-label="Remover material"
                    onClick={() => removeRow(row.id)}
                  >
                    ✕
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className={s.quoteItemsFooter}>
          <button
            className={s.btnAddItem}
            type="button"
            disabled={!nextAvailable}
            onClick={addRow}
          >
            {nextAvailable ? '+ Adicionar outro material' : 'Todos os materiais já incluídos'}
          </button>
          <div className={s.quoteTotals} aria-live="polite">
            <span>
              Total: <strong>{formatPtNumber(totalM3)} m³</strong>
            </span>
            <span>
              Peso est.: <strong>{formatPtNumber(totalTon)} t</strong>
            </span>
          </div>
        </div>
      </div>

      <div className={s.formField}>
        <label htmlFor="q-logistica">Modalidade de atendimento</label>
        <select
          id="q-logistica"
          value={logistica}
          onChange={(e) => setLogistica(e.target.value)}
        >
          <option value="Consultar retirada e entrega">Consultar retirada e entrega</option>
          <option value="Retirada na unidade (BR 496 Km 4,5)">
            Retirada na unidade (BR 496 Km 4,5)
          </option>
          <option value="Consultar entrega na obra">Consultar entrega na obra</option>
        </select>
      </div>

      <div className={s.formField}>
        <label htmlFor="q-cidade">Município / Local da obra</label>
        <input
          id="q-cidade"
          type="text"
          placeholder="Ex.: Pirapora / MG"
          value={cidade}
          onChange={(e) => setCidade(e.target.value)}
        />
      </div>

      <div className={`${s.formField} ${s.formFieldFull}`}>
        <label htmlFor="q-detalhes">Aplicação ou observações técnicas</label>
        <textarea
          id="q-detalhes"
          rows={3}
          placeholder="Ex.: Concreto estrutural fck 30 MPa, cronograma de entrega semanal, etc."
          value={detalhes}
          onChange={(e) => setDetalhes(e.target.value)}
        />
      </div>

      <div className={s.formActions}>
        <button className={`${s.btn} ${s.btnPrimary}`} type="submit">
          Solicitar cotação →
        </button>
        <button className={`${s.btn} ${s.btnOutline}`} type="button" onClick={handleEmail}>
          Enviar por E-mail
        </button>
      </div>
    </form>
  );
}
