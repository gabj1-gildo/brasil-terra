'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { MATERIALS } from '@/data/materials';
import s from '@/styles/site.module.css';

const FILTERS = [
  { key: 'all', label: 'Todos (05)' },
  { key: 'concreto', label: 'Concreto & Estruturas' },
  { key: 'pavimentacao', label: 'Pavimentação & Bases' },
  { key: 'premoldados', label: 'Pré-Moldados & Assentamento' },
  { key: 'contencao', label: 'Contenções & Drenagem' }
] as const;

type FilterKey = (typeof FILTERS)[number]['key'];

export function MaterialCatalog({ variant = 'home' }: { variant?: 'home' | 'catalog' }) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  return (
    <>
      <div className={s.filterBar} role="toolbar" aria-label="Filtrar materiais por aplicação">
        <span className={s.filterLabel}>Aplicação:</span>
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={`${s.filterChip} ${activeFilter === f.key ? s.filterChipActive : ''}`}
            aria-pressed={activeFilter === f.key}
            onClick={() => setActiveFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className={s.materialsGrid}>
        {MATERIALS.map((mat) => {
          const isMatch = activeFilter === 'all' || mat.apps.includes(activeFilter);
          const cardStateClass =
            activeFilter === 'all'
              ? ''
              : isMatch
              ? s.materialCardHighlighted
              : s.materialCardDimmed;

          return (
            <article key={mat.slug} className={`${s.materialCard} ${cardStateClass}`}>
              <Link
                href={`/materiais/${mat.slug}`}
                className={s.materialMedia}
                aria-label={`Ver ficha técnica de ${mat.name}`}
              >
                <div className={s.materialBadgeRow}>
                  <span className={s.materialIndex}>{mat.index}</span>
                  <span className={s.materialCat}>{mat.category}</span>
                </div>
                <Image
                  src={mat.image}
                  alt={mat.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1120px) 50vw, 400px"
                  quality={75}
                />
                {!mat.isOriginalPhoto && (
                  <span className={s.materialRefNote}>Ref. visual ilustrativa</span>
                )}
              </Link>
              <div className={s.materialBody}>
                <h3 className={s.materialTitle}>
                  <Link href={`/materiais/${mat.slug}`}>{mat.name}</Link>
                </h3>
                <p className={s.materialDesc}>{mat.shortDesc}</p>
                <div className={s.materialSpecs}>
                  {mat.cardSpecs.map((sp) => (
                    <div key={sp.label}>
                      <span className={s.miniSpecLabel}>{sp.label}</span>
                      <span className={s.miniSpecVal}>{sp.value}</span>
                    </div>
                  ))}
                </div>
                <Link
                  className={s.materialLink}
                  href={`/materiais/${mat.slug}`}
                  aria-label={`${
                    variant === 'home'
                      ? 'Acessar ficha técnica'
                      : 'Ver especificações e aplicações'
                  } de ${mat.name}`}
                >
                  <span>
                    {variant === 'home'
                      ? 'Acessar ficha técnica'
                      : 'Ver especificações e aplicações'}
                  </span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          );
        })}

        <article className={`${s.materialCard} ${s.materialCardConsult}`}>
          <div>
            <div className={`${s.eyebrow} ${s.eyebrowLight}`}>Atendimento Técnico-Comercial</div>
            <h3 className={s.materialTitle}>
              {variant === 'home'
                ? 'Especificação sob medida para o seu cronograma'
                : 'Demandas específicas de projeto?'}
            </h3>
            <p className={s.materialDesc}>
              Nossa equipe apoia engenheiros, compradores e construtoras na confirmação de volumes
              em m³, disponibilidade atual e faixas granulométricas eventuais sob consulta.
            </p>
          </div>
          <div style={{ display: 'grid', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Link className={`${s.btn} ${s.btnPrimary}`} href="/contato#cotacao">
              Montar solicitação de cotação →
            </Link>
            <Link className={`${s.btn} ${s.btnGhostLight}`} href="/calculadora">
              Abrir calculadora m³ ↔ t
            </Link>
          </div>
        </article>
      </div>
    </>
  );
}
