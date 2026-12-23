'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { TechChatTriggerButton } from '@/components/TechChatTriggerButton';
import { MaterialFactorSlug } from '@/data/envFactors';
import { MATERIALS } from '@/data/materials';
import { formatBrl, getDiscountInfo } from '@/data/priceFormatting';
import { MaterialPriceTier } from '@/data/serverPrices';
import s from '@/styles/site.module.css';

const FILTERS = [
  { key: 'all', label: 'Todos (05)' },
  { key: 'concreto', label: 'Concreto, Pilares & Lajes' },
  { key: 'pavimentacao', label: 'Pátios, Bases & Estradas' },
  { key: 'premoldados', label: 'Calçadas, Blocos & Pavers' },
  { key: 'contencao', label: 'Contenções, Quintal & Drenos' }
] as const;

type FilterKey = (typeof FILTERS)[number]['key'];

export function MaterialCatalog({
  variant = 'home',
  prices,
  overlapFilter = false
}: {
  variant?: 'home' | 'catalog';
  prices?: Record<MaterialFactorSlug, MaterialPriceTier>;
  overlapFilter?: boolean;
}) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  return (
    <>
      <div
        className={`${s.filterBar} ${overlapFilter ? s.matOverlapFilter : ''}`}
        role="toolbar"
        aria-label="Filtrar materiais por aplicação"
      >
        <span className={s.filterLabel}>Filtrar uso:</span>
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

          const tier = prices ? prices[mat.slug] : undefined;
          const showPrice =
            Boolean(tier) &&
            ((tier?.avista !== null && (tier?.avista ?? 0) > 0) ||
              (tier?.cartao !== null && (tier?.cartao ?? 0) > 0));
          const discount = getDiscountInfo(tier?.avista, tier?.cartao);

          return (
            <article key={mat.slug} className={`${s.materialCard} ${cardStateClass}`}>
              <Link
                href={`/materiais/${mat.slug}`}
                className={s.materialMedia}
                aria-label={`Ver ficha técnica de ${mat.name}`}
              >
                <div className={s.materialBadgeRow}>
                  <span className={s.materialCat}>{mat.category}</span>
                  {discount.hasDiscount && (
                    <span className={s.discountPillLight}>
                      -{discount.discountPct}% à vista
                    </span>
                  )}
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
              <div
                className={`${s.materialBody} ${
                  variant === 'catalog' ? s.materialBodyCompact : ''
                }`}
              >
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

                {showPrice && tier && (
                  <div className={s.offerBoxLight} aria-label="Valores por m³ na pedreira">
                    {discount.hasDiscount && tier.cartao && tier.avista ? (
                      <>
                        <div className={s.offerTopRow}>
                          <span>
                            De{' '}
                            <s className={s.priceStrikeLight}>
                              {formatBrl(tier.cartao, true)}/m³
                            </s>
                          </span>
                          <span className={s.discountPillLight}>
                            -{discount.discountPct}% OFF
                          </span>
                        </div>
                        <div className={s.offerMainRow}>
                          <strong>{formatBrl(tier.avista, true)}/m³</strong>
                          <span>à vista (Pix/Dinheiro)</span>
                        </div>
                        <div className={s.offerSubRow}>
                          A prazo no cartão: {formatBrl(tier.cartao, true)}/m³ · Retirada
                        </div>
                      </>
                    ) : (
                      <div className={s.offerMainRow}>
                        <strong>
                          {tier.avista
                            ? `${formatBrl(tier.avista, true)}/m³`
                            : tier.cartao
                            ? `${formatBrl(tier.cartao, true)}/m³`
                            : 'Sob consulta'}
                        </strong>
                        <span>{tier.avista ? 'à vista na pedreira' : 'no cartão'}</span>
                      </div>
                    )}
                  </div>
                )}

                {variant === 'catalog' ? (
                  <div className={s.materialCardActions}>
                    <Link
                      className={`${s.btn} ${s.btnOutline}`}
                      href={`/materiais/${mat.slug}`}
                    >
                      Ver ficha
                    </Link>
                    <Link
                      className={`${s.btn} ${s.btnPrimary}`}
                      href={`/contato?material=${mat.slug}#cotacao`}
                    >
                      Cotar →
                    </Link>
                  </div>
                ) : (
                  <Link
                    className={s.materialLink}
                    href={`/materiais/${mat.slug}`}
                    aria-label={`Acessar ficha técnica de ${mat.name}`}
                  >
                    <span>Acessar ficha técnica</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                )}
              </div>
            </article>
          );
        })}

        <article className={`${s.materialCard} ${s.materialCardConsult}`}>
          <div>
            <div className={`${s.eyebrow} ${s.eyebrowLight}`}>Ajuda na Escolha</div>
            <h3 className={s.materialTitle}>
              {variant === 'home'
                ? 'Especificação sob medida para o seu cronograma'
                : 'Em dúvida sobre qual pedra ou volume pedir?'}
            </h3>
            <p className={s.materialDesc}>
              {variant === 'home'
                ? 'Nossa equipe apoia engenheiros, compradores e construtoras na confirmação de volumes em m³, disponibilidade atual e faixas granulométricas eventuais sob consulta.'
                : 'Nosso Chat explica de forma simples qual agregado usar na sua obra e nossa calculadora estima m³, peso e desconto à vista na hora.'}
            </p>
          </div>
          <div style={{ display: 'grid', gap: '0.65rem', marginTop: '1.25rem' }}>
            {variant === 'catalog' ? (
              <TechChatTriggerButton
                label="Perguntar no Chat Tira-Dúvidas"
                variant="primary"
                fullWidth={true}
              />
            ) : (
              <Link className={`${s.btn} ${s.btnPrimary}`} href="/contato#cotacao">
                Montar solicitação de cotação →
              </Link>
            )}
            <Link
              className={`${s.btn} ${s.btnGhostLight}`}
              href={variant === 'catalog' ? '#calculadora' : '/calculadora'}
            >
              Calcular m³, área e valor
            </Link>
          </div>
        </article>
      </div>
    </>
  );
}
