import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { ProductQuickSimulator } from '@/components/ProductQuickSimulator';
import { MATERIALS, getMaterialBySlug } from '@/data/materials';
import { formatBrl, getDiscountInfo } from '@/data/priceFormatting';
import { buildProductSchema } from '@/data/seo';
import { getConfiguredMaterialPrices, hasAnyPriceTier } from '@/data/serverPrices';
import s from '@/styles/site.module.css';

export function generateStaticParams() {
  return MATERIALS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mat = getMaterialBySlug(slug);
  if (!mat) return { title: 'Material não encontrado' };
  const extraKeywordsBySlug: Record<string, string[]> = {
    'po-de-pedra': ['pó de pedra', 'pó de pedra Pirapora', 'areia industrial Pirapora'],
    'brita-0': ['brita 0', 'brita 0 Pirapora', 'pedrisco', 'pedrisco Pirapora', 'brita Pirapora'],
    'brita-1': ['brita 1', 'brita 1 Pirapora', 'brita Pirapora', 'pedra britada Pirapora'],
    'bica-corrida': [
      'bica corrida',
      'bica corrida Pirapora',
      'cascalho',
      'cascalho Pirapora',
      'cascalho para estrada Pirapora',
      'cascalho para obra'
    ],
    'pedra-de-mao': ['pedra de mão', 'pedra de mão Pirapora', 'rachão Pirapora', 'pedra para gabião']
  };

  return {
    title: `${mat.name} em Pirapora/MG — Preço por m³, Ficha Técnica e Usos`,
    description: `${mat.name} (${mat.category}) direto da Pedreira Brasil Terra em Pirapora/MG. ${mat.heroLead}`,
    keywords: [
      mat.name,
      `${mat.name} Pirapora`,
      `${mat.name} Norte de Minas`,
      `${mat.name} preço m3`,
      `${mat.name} ficha técnica`,
      'brita Pirapora',
      'cascalho Pirapora',
      'Brasil Terra Mineração',
      ...(extraKeywordsBySlug[mat.slug] ?? [])
    ],
    alternates: { canonical: `/materiais/${mat.slug}` },
    openGraph: {
      title: `${mat.name} | Brasil Terra Mineração`,
      description: mat.heroLead,
      images: [{ url: mat.image, width: 1200, height: 900, alt: mat.imageAlt }]
    }
  };
}

function formatBrlPerM3(val: number | null | undefined): string {
  if (!val || val <= 0) return 'Sob consulta';
  const isWhole = Number.isInteger(val);
  return `${val.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2
  })}/m³`;
}

export default async function MaterialDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mat = getMaterialBySlug(slug);
  if (!mat) notFound();

  const others = MATERIALS.filter((m) => m.slug !== mat.slug);
  const allPrices = getConfiguredMaterialPrices();
  const tier = allPrices[mat.slug];
  const showPrice = hasAnyPriceTier(tier);

  return (
    <>
      <JsonLd data={buildProductSchema(mat)} />

      <section className={s.prodHero}>
        <div className={s.container}>
          <div className={s.prodTopBar}>
            <Link className={s.prodBackLink} href="/materiais">
              ← Voltar ao catálogo
            </Link>
            <nav className={s.prodSwitcher} aria-label="Alternar entre agregados">
              {MATERIALS.map((item) => (
                <Link
                  key={item.slug}
                  href={`/materiais/${item.slug}`}
                  className={`${s.prodSwitchPill} ${
                    item.slug === mat.slug ? s.prodSwitchPillActive : ''
                  }`}
                  aria-current={item.slug === mat.slug ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className={s.prodHeroGrid}>
            <div className={s.prodHeroCopy}>
              <div className={`${s.eyebrow} ${s.eyebrowLight}`} style={{ marginBottom: '0.35rem' }}>
                {mat.category}
              </div>
              <h1>{mat.name}</h1>
              <p>{mat.heroLead}</p>

              <div className={s.prodHeroChips}>
                {mat.cardSpecs.map((spec) => (
                  <span className={s.prodHeroChip} key={spec.label}>
                    {spec.label}: <strong>{spec.value}</strong>
                  </span>
                ))}
                <span className={s.prodHeroChip}>
                  Venda: <strong>Metro cúbico (m³)</strong>
                </span>
              </div>
            </div>

            <aside className={s.prodHeroPriceCard} aria-label="Valores por m³ para retirada">
              {(() => {
                const discount = getDiscountInfo(tier?.avista, tier?.cartao);
                if (showPrice && discount.hasDiscount && tier.cartao && tier.avista) {
                  return (
                    <>
                      <div className={s.prodHeroPriceTag}>
                        <span>Retirada na Pedreira · BR 496</span>
                        <span className={s.discountPillDark}>
                          -{discount.discountPct}% À VISTA
                        </span>
                      </div>
                      <div className={s.offerBoxDark}>
                        <div className={s.offerTopRow}>
                          <span style={{ color: 'var(--slate-300)' }}>
                            De{' '}
                            <s className={s.priceStrikeDark}>
                              {formatBrl(tier.cartao)}/m³
                            </s>{' '}
                            (a prazo)
                          </span>
                        </div>
                        <div className={s.offerMainRowDark}>
                          <strong>{formatBrl(tier.avista)}/m³</strong>
                          <span>no Pix ou Dinheiro</span>
                        </div>
                        <div className={s.offerSubRowDark}>
                          Economia de {formatBrl(discount.savings)} por m³ · Cartão:{' '}
                          {formatBrl(tier.cartao)}/m³
                        </div>
                      </div>
                    </>
                  );
                }
                if (showPrice) {
                  return (
                    <>
                      <div className={s.prodHeroPriceTag}>
                        <span>Retirada na Pedreira · BR 496 Km 4,5</span>
                        <span>● Sem frete</span>
                      </div>
                      <div className={s.prodHeroPriceCol}>
                        <small>À Vista (Pix / Dinheiro)</small>
                        <strong>{formatBrlPerM3(tier.avista ?? tier.cartao)}</strong>
                      </div>
                    </>
                  );
                }
                return (
                  <div className={s.prodHeroPriceCol}>
                    <small>Disponibilidade &amp; Valores</small>
                    <strong>Sob consulta comercial</strong>
                  </div>
                );
              })()}
            </aside>
          </div>
        </div>
      </section>

      <section className={s.aboutSectionCompact}>
        <div className={`${s.container} ${s.prodMainGrid}`}>
          <div className={s.prodColStack}>
            <div className={s.prodPhotoCard}>
              <div className={s.prodPhotoWrap}>
                <Image
                  src={mat.image}
                  alt={mat.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 560px"
                  quality={80}
                />
              </div>
              <div className={s.productVisualBar}>
                <span>EXTRAÇÃO PRÓPRIA · ARENITO ARCÓSIO</span>
                <span>
                  {mat.isOriginalPhoto
                    ? 'Amostra original · Brasil Terra'
                    : 'Ref. visual ilustrativa'}
                </span>
              </div>
            </div>

            <div className={s.prodPracticalCard}>
              <span className={s.prodPracticalTag}>
                Guia Prático da Obra · Em Linguagem Simples
              </span>
              <div className={s.prodPracticalRow}>
                <strong>Como é conhecido na obra:</strong>
                <p>{mat.practicalGuide.popularName}</p>
              </div>
              <div className={s.prodPracticalRow}>
                <strong>Onde usar sem erro:</strong>
                <p>{mat.practicalGuide.idealFor}</p>
              </div>
              <div className={`${s.prodPracticalRow} ${s.prodPracticalAlt}`}>
                <strong>Quando escolher outro material:</strong>
                <p>{mat.practicalGuide.whenPickOther}</p>
              </div>
            </div>

            <div className={s.prodOverviewCard}>
              <h2>{mat.overviewTitle}</h2>
              <p>{mat.overviewText}</p>
              <Link className={s.prodOverviewLink} href="/qualidade">
                Ver matriz completa dos 4 estudos e laudos →
              </Link>
            </div>
          </div>

          <div className={s.prodColStack}>
            <ProductQuickSimulator
              slug={mat.slug}
              name={mat.name}
              factor={mat.factor}
              tier={tier}
            />

            <div
              className={`${s.datasheetTable} ${s.prodDatasheetCompact}`}
              style={{ marginTop: 0 }}
            >
              <div className={s.datasheetHead}>
                <span>Ficha Técnica Consolidada</span>
                <span>ABNT / DNIT</span>
              </div>
              {mat.datasheet.map((row) => (
                <div key={row.label} className={s.datasheetRow}>
                  <span>{row.label}</span>
                  <strong>{row.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`${s.aboutSectionCompact} ${s.sectionMist}`}>
        <div className={s.container}>
          <div className={s.aboutSectionHeadCompact}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Aplicações Recomendadas</div>
              <h2 className={s.aboutIntroTitle}>Principais usos de {mat.name}.</h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Valide sempre a dosagem e a especificação técnica exigida pelo responsável da obra.
            </p>
          </div>

          <div className={s.cardsGrid3}>
            {mat.applications.map((app) => (
              <article key={app.tag} className={`${s.infoCard} ${s.infoCardCompact}`}>
                <span className={s.infoCardTag}>{app.tag}</span>
                <h3>{app.title}</h3>
                <p style={{ marginBottom: 0 }}>{app.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={s.aboutSectionCompact}>
        <div className={s.container}>
          <div className={s.aboutSectionHeadCompact}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Comparar Outras Faixas</div>
              <h2 className={s.aboutIntroTitle}>Outros agregados da Pedreira Brasil Terra.</h2>
            </div>
            <Link className={`${s.btn} ${s.btnOutline} ${s.btnSm}`} href="/materiais">
              Ver comparativo completo →
            </Link>
          </div>

          <div className={s.otherMaterials}>
            {others.map((o) => {
              const oTier = allPrices[o.slug];
              const oDisc = getDiscountInfo(oTier?.avista, oTier?.cartao);
              return (
                <Link key={o.slug} className={s.otherMatCardRich} href={`/materiais/${o.slug}`}>
                  <span className={s.otherMatThumb}>
                    <Image src={o.image} alt={o.imageAlt} fill sizes="56px" quality={65} />
                  </span>
                  <span className={s.otherMatBody}>
                    <small>
                      {oDisc.hasDiscount && oTier?.cartao && oTier?.avista ? (
                        <>
                          <s className={s.priceStrikeLight} style={{ marginRight: '0.3rem' }}>
                            {formatBrl(oTier.cartao, true)}
                          </s>
                          <span style={{ color: '#065f46', fontWeight: 700 }}>
                            {formatBrl(oTier.avista, true)}/m³ à vista
                          </span>
                        </>
                      ) : oTier?.avista ? (
                        `À vista ${formatBrlPerM3(oTier.avista)}`
                      ) : (
                        o.category
                      )}
                    </small>
                    <strong>{o.name}</strong>
                    <span>{o.otherShortSpec}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
