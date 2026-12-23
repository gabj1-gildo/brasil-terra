import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { TechChatTriggerButton } from '@/components/TechChatTriggerButton';
import { COMPANY, MATERIALS, buildWhatsAppUrl } from '@/data/materials';
import s from '@/styles/site.module.css';

export const metadata: Metadata = {
  title: 'A Brasil Terra | Pedreira de Arenito Arcósio na BR 496 em Pirapora/MG',
  description:
    'Conheça a Brasil Terra Mineração na Rodovia BR 496, Km 4,5 em Pirapora/MG: extração própria de Arenito Arcósio, britagem em 5 estágios, laudos ABNT/DNIT e fornecimento direto em m³.',
  keywords: [
    'Brasil Terra Mineração Pirapora',
    'pedreira BR 496 Pirapora',
    'britagem Arenito Arcósio MG',
    'fornecedor agregados Norte de Minas'
  ],
  alternates: { canonical: '/empresa' }
};

const KPI_HIGHLIGHTS = [
  {
    code: 'Jazida Própria',
    title: 'Arenito Arcósio',
    desc: 'Rocha sã de alta densidade (2,68 g/cm³) e baixíssima absorção hídrica (0,67%).'
  },
  {
    code: 'Planta Industrial',
    title: '05 Estágios',
    desc: 'Lavra, britagem primária, cônica, rebritagem e peneiramento classificatório.'
  },
  {
    code: 'Controle Técnico',
    title: '04 Estudos & Laudos',
    desc: 'Parâmetros ensaiados (Qualytec, Sotec Minas, Solocap e pesquisa acadêmica).'
  },
  {
    code: 'Comercialização',
    title: 'Direto em m³',
    desc: 'Sem intermediários: retirada ágil na BR 496 (Km 4,5) ou entrega programada.'
  }
] as const;

const OPERATIONAL_PILLARS = [
  {
    num: '01',
    title: 'Fornecimento direto da pedreira, sem atravessadores',
    text: 'Negociação direta com quem extrai e beneficia: medição transparente em m³, pronta conferência na expedição e valores claros à vista (Pix/Dinheiro) ou no cartão.'
  },
  {
    num: '02',
    title: 'Limpeza mineral que economiza cimento na obra',
    text: 'Equivalente de Areia de 91,2% no Pó de Pedra e grãos cúbicos (forma 0,78 a 0,83) nas britas, garantindo melhor trabalhabilidade e resistência em concretos e pré-moldados.'
  },
  {
    num: '03',
    title: 'Escala para grandes contratos e agilidade para sua obra',
    text: 'Atendemos desde reformas e construções residenciais até concreteiras, usinas de asfalto, loteamentos e obras rodoviárias no Norte de Minas.'
  }
] as const;

const ROCK_METRICS = [
  { label: 'Massa Específica', value: '2,68 a 2,70 g/cm³' },
  { label: 'Absorção de Água', value: '0,67% (rocha sã)' },
  { label: 'Índice de Forma', value: '0,78 a 0,83' },
  { label: 'Equiv. de Areia (Pó)', value: '91,2% de pureza' }
] as const;

const PROCESS_STEPS = [
  {
    num: '01 · JAZIDA',
    title: 'Extração Própria',
    desc: 'Lavra seletiva de Arenito Arcósio com controle de frente de rocha para manter uniformidade mineral.',
    output: 'Rocha sã selecionada'
  },
  {
    num: '02 · PRIMÁRIO',
    title: 'Britagem Primária',
    desc: 'Redução mecânica inicial dos blocos extraídos na jazida e separação de fragmentos densos.',
    output: 'Pedra de Mão & pulmão'
  },
  {
    num: '03 · SECUNDÁRIO',
    title: 'Britagem Cônica',
    desc: 'Cominuição controlada que corrige a lamelaridade e entrega grãos cúbicos de alto travamento.',
    output: 'Cubicidade 0,78–0,83'
  },
  {
    num: '04 · TERCIÁRIO',
    title: 'Rebritagem',
    desc: 'Refino granulométrico para produção de agregados finos isentos de torrões de argila e barro.',
    output: 'Brita 0 & Pó limpo'
  },
  {
    num: '05 · SELEÇÃO',
    title: 'Peneiramento Vibratório',
    desc: 'Classificação final em peneiras vibratórias multi-decks que padroniza cada faixa comercial.',
    output: '5 agregados em m³'
  }
] as const;

const SECTORS = [
  {
    tag: 'Setor 01',
    title: 'Concreteiras & Pré-Moldados',
    desc: 'Constância granulométrica lote a lote para concreto usinado, bombeado, blocos estruturais, pavers e artefatos cimentícios.',
    materials: 'Brita 1 · Brita 0 · Pó de Pedra'
  },
  {
    tag: 'Setor 02',
    title: 'Construção Civil & Residencial',
    desc: 'Fornecimento rápido do alicerce à cobertura: fundações, pilares, vigas, lajes, contrapisos, calçadas, drenos e quintais.',
    materials: 'Linha completa em m³'
  },
  {
    tag: 'Setor 03',
    title: 'Pavimentação & Infraestrutura',
    desc: 'Agregados para bases e sub-bases compactadas, misturas asfálticas, gabiões, enrocamentos e drenagem rodoviária.',
    materials: 'Bica Corrida · Britas · Pedra de Mão'
  },
  {
    tag: 'Setor 04',
    title: 'Agronegócio & Estradas Rurais',
    desc: 'Revestimento primário e reforço estrutural de estradas vicinais, pátios de máquinas pesadas, silos, currais e passagens molhadas.',
    materials: 'Bica Corrida · Pedra de Mão'
  }
] as const;

const REGIONAL_CITIES = [
  'Pirapora/MG',
  'Buritizeiro',
  'Várzea da Palma',
  'Lassance',
  'Norte de Minas Gerais'
] as const;

export default function EmpresaPage() {
  return (
    <>
      <section className={s.aboutHero}>
        <div className={s.aboutHeroMedia} aria-hidden="true">
          <Image
            src="/assets/images/hero-infrastructure.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            quality={68}
          />
          <div className={s.aboutHeroOverlay} />
        </div>

        <div className={`${s.container} ${s.aboutHeroInner}`}>
          <div className={s.aboutHeroCopy}>
            <div className={`${s.eyebrow} ${s.eyebrowLight}`}>
              A Brasil Terra · Pirapora/MG
            </div>
            <h1>Pedreira própria e britagem industrial na BR 496.</h1>
            <p>
              Extraímos, britamos e fornecemos agregados de Arenito Arcósio direto da jazida em
              Pirapora/MG, unindo pureza mineral comprovada em laudo e agilidade comercial em m³.
            </p>
            <div className={s.aboutHeroActions}>
              <Link className={`${s.btn} ${s.btnPrimary}`} href="/contato#cotacao">
                Montar orçamento com prévia →
              </Link>
              <Link className={`${s.btn} ${s.btnGhostLight}`} href="/materiais">
                Ver os 5 materiais
              </Link>
              <a
                className={`${s.btn} ${s.btnGhostLight}`}
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Localização no Maps ↗
              </a>
            </div>
          </div>

          <aside className={s.aboutHeroCard} aria-label="Resumo da unidade">
            <div className={s.aboutHeroCardTag}>
              <span>Unidade Pirapora/MG</span>
              <span>● Operação Própria</span>
            </div>
            <div className={s.aboutHeroCardRow}>
              <small>Localização</small>
              <strong>Rod. BR 496 · Km 4,5</strong>
            </div>
            <div className={s.aboutHeroCardRow}>
              <small>Logística</small>
              <strong>Retirada na pedreira ou entrega</strong>
            </div>
            <div className={s.aboutHeroCardRow}>
              <small>Condições</small>
              <strong>À vista (Pix/Dinheiro) e Cartão</strong>
            </div>
          </aside>
        </div>
      </section>

      <section className={s.aboutOverviewSection}>
        <div className={s.container}>
          <div className={s.aboutKpiWrap}>
            <div className={s.aboutKpiGrid}>
              {KPI_HIGHLIGHTS.map((kpi) => (
                <div className={s.aboutKpiCard} key={kpi.code}>
                  <span className={s.aboutKpiCode}>{kpi.code}</span>
                  <strong className={s.aboutKpiTitle}>{kpi.title}</strong>
                  <span className={s.aboutKpiDesc}>{kpi.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={s.aboutOverviewGrid}>
            <div>
              <div className={s.eyebrow}>Quem Somos &amp; Como Operamos</div>
              <h2 className={s.aboutIntroTitle}>
                Verticalização mineral da frente de lavra até a caçamba do caminhão.
              </h2>
              <p className={s.aboutIntroText}>
                Instalada na Rodovia BR 496 (Km 4,5, Margem Esquerda) em Pirapora/MG, a{' '}
                <strong>Brasil Terra Mineração</strong> controla todas as etapas produtivas dos seus
                agregados. Isso elimina variações indesejadas entre cargas e garante rastreabilidade
                física para engenheiros, mestres de obras e compradores.
              </p>

              <div className={s.aboutPillarList}>
                {OPERATIONAL_PILLARS.map((pillar) => (
                  <div className={s.aboutPillarItem} key={pillar.num}>
                    <span className={s.aboutPillarNum}>{pillar.num}</span>
                    <div>
                      <strong>{pillar.title}</strong>
                      <p>{pillar.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={s.aboutRockCard}>
              <div className={s.aboutRockHead}>
                <div>
                  <small>Geologia &amp; Desempenho</small>
                  <h3>Rocha Matriz: Arenito Arcósio</h3>
                </div>
                <span className={s.aboutRockBadge}>Laudos ABNT / DNIT</span>
              </div>

              <div className={s.aboutRockMetrics}>
                {ROCK_METRICS.map((metric) => (
                  <div className={s.aboutRockMetricBox} key={metric.label}>
                    <span>{metric.label}</span>
                    <strong>{metric.value}</strong>
                  </div>
                ))}
              </div>

              <div className={s.aboutProductsDivider}>
                <span>Linha produzida na planta</span>
                <Link href="/qualidade">Ver laudos completos →</Link>
              </div>

              <div className={s.aboutProductsStrip}>
                {MATERIALS.map((mat) => (
                  <Link
                    className={s.aboutProductRow}
                    href={`/materiais/${mat.slug}`}
                    key={mat.slug}
                  >
                    <span className={s.aboutProductThumb}>
                      <Image
                        src={mat.image}
                        alt={mat.imageAlt}
                        fill
                        sizes="44px"
                        quality={65}
                      />
                    </span>
                    <span className={s.aboutProductMeta}>
                      <strong>{mat.name}</strong>
                      <span>{mat.otherShortSpec}</span>
                    </span>
                    <span className={s.aboutProductArrow} aria-hidden="true">
                      →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${s.aboutSectionCompact} ${s.sectionNavy}`}>
        <div className={s.container}>
          <div className={s.aboutSectionHeadCompact}>
            <div className={s.sectionHeaderMain}>
              <div className={`${s.eyebrow} ${s.eyebrowLight}`}>Planta de Beneficiamento</div>
              <h2 className={s.hSection}>Circuito industrial em 5 estágios.</h2>
            </div>
            <p className={s.sectionHeaderAside} style={{ color: 'var(--slate-300)' }}>
              Quatro etapas mecânicas após a lavra garantem controle dimensional desde fragmentos
              para gabião até o pó de pedra limpo.
            </p>
          </div>

          <div className={`${s.processGrid} ${s.aboutProcessGrid}`}>
            {PROCESS_STEPS.map((step) => (
              <div className={s.processStep} key={step.num}>
                <div className={s.processNum}>{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                <div className={s.aboutProcessOut}>{step.output}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${s.aboutSectionCompact} ${s.sectionMist}`}>
        <div className={s.container}>
          <div className={s.aboutSectionHeadCompact}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Aplicações &amp; Abrangência</div>
              <h2 className={s.hSection}>Quem atendemos em Pirapora e região.</h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Logística facilitada pelo acesso direto à margem esquerda da Rodovia BR 496.
            </p>
          </div>

          <div className={s.aboutSectorsGrid}>
            {SECTORS.map((sector) => (
              <article className={s.aboutSectorCard} key={sector.tag}>
                <span className={s.aboutSectorTag}>{sector.tag}</span>
                <h3>{sector.title}</h3>
                <p>{sector.desc}</p>
                <div className={s.aboutSectorMaterials}>{sector.materials}</div>
              </article>
            ))}
          </div>

          <div className={s.aboutUnitBar}>
            <div>
              <div className={s.eyebrow} style={{ marginBottom: '0.55rem' }}>
                Unidade Operacional &amp; Rotas
              </div>
              <h3 className={s.hCard}>Acesso rodoviário rápido na BR 496 (Km 4,5).</h3>
              <p style={{ color: 'var(--slate-600)', fontSize: '0.9rem', marginTop: '0.55rem' }}>
                Carregamento ágil para caminhões basculantes na pedreira ou programação de entrega
                com o nosso setor comercial nos principais polos da região:
              </p>

              <div className={s.aboutCityChips}>
                {REGIONAL_CITIES.map((city) => (
                  <span className={s.aboutCityChip} key={city}>
                    {city}
                  </span>
                ))}
              </div>

              <div className={s.aboutUnitActions}>
                <a
                  className={`${s.btn} ${s.contactQuickWa}`}
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Falar no WhatsApp
                </a>
                <Link className={`${s.btn} ${s.btnPrimary}`} href="/contato#cotacao">
                  Simular valores →
                </Link>
                <TechChatTriggerButton
                  label="Tirar dúvida no Chat"
                  variant="outline"
                  fullWidth={false}
                />
              </div>
            </div>

            <div className={s.datasheetTable} style={{ marginTop: 0 }}>
              <div className={s.datasheetHead}>
                <span>Ficha da Unidade</span>
                <span>PIRAPORA · MG</span>
              </div>
              <div className={s.datasheetRow}>
                <span>Razão / Nome</span>
                <strong>{COMPANY.name}</strong>
              </div>
              <div className={s.datasheetRow}>
                <span>Rodovia / Acesso</span>
                <strong>
                  <a
                    href={COMPANY.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}
                  >
                    {COMPANY.addressLine1} ↗
                  </a>
                </strong>
              </div>
              <div className={s.datasheetRow}>
                <span>Município / CEP</span>
                <strong>{COMPANY.addressLine2}</strong>
              </div>
              <div className={s.datasheetRow}>
                <span>WhatsApp / Telefone</span>
                <strong>
                  <a href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>
                </strong>
              </div>
              <div className={s.datasheetRow}>
                <span>E-mail Comercial</span>
                <strong>
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
