import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { MaterialCatalog } from '@/components/MaterialCatalog';
import { COMPANY, buildWhatsAppUrl } from '@/data/materials';
import { buildItemListSchema } from '@/data/seo';
import s from '@/styles/site.module.css';

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildItemListSchema()} />
      <section className={s.hero}>
        <div className={s.heroMedia} aria-hidden="true">
          <Image
            src="/assets/images/hero-infrastructure.jpg"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            quality={72}
          />
          <div className={s.heroOverlay} />
          <div className={s.heroGridlines} />
        </div>

        <div className={`${s.container} ${s.heroInner}`}>
          <div className={s.heroContent}>
            <div className={`${s.eyebrow} ${s.eyebrowLight}`}>
              Brasil Terra Mineração · Pirapora/MG
            </div>
            <h1 className={s.hDisplay}>
              Agregados minerais com rigor técnico para obras de alta exigência.
            </h1>
            <p className={s.heroLead}>
              Extração própria de Arenito Arcósio, beneficiamento em múltiplos estágios e
              fornecimento direto para concreteiras, pavimentação, terraplenagem e grandes obras de
              infraestrutura.
            </p>
            <div className={s.heroActions}>
              <Link className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`} href="/materiais">
                Explorar catálogo técnico →
              </Link>
              <Link className={`${s.btn} ${s.btnGhostLight} ${s.btnLg}`} href="/contato#cotacao">
                Solicitar orçamento em m³
              </Link>
            </div>
          </div>

          <aside className={s.heroPanel} aria-label="Resumo operacional">
            <div className={s.heroPanelTag}>
              <span>Parâmetros da Operação</span>
              <span>BR-496 · KM 4,5</span>
            </div>
            <div className={s.heroSpecs}>
              <div className={s.heroSpecItem}>
                <span className={s.heroSpecLabel}>Origem Mineral</span>
                <span className={s.heroSpecValue}>Jazida própria de Arenito Arcósio</span>
              </div>
              <div className={s.heroSpecItem}>
                <span className={s.heroSpecLabel}>Planta de Beneficiamento</span>
                <span className={s.heroSpecValue}>
                  Britagem primária, cônica, rebritagem e peneiramento classificatório
                </span>
              </div>
              <div className={s.heroSpecItem}>
                <span className={s.heroSpecLabel}>Controle Laboratorial</span>
                <span className={s.heroSpecValue}>
                  Parâmetros ensaiados (referências ABNT, DNIT e DNER)
                </span>
              </div>
              <div className={s.heroSpecItem}>
                <span className={s.heroSpecLabel}>Comercialização</span>
                <span className={s.heroSpecValue}>Fornecimento em m³ · Atendimento direto</span>
              </div>
            </div>
          </aside>
        </div>
        <span className={s.heroCaption}>Imagem conceitual de aplicação em infraestrutura</span>
      </section>

      <section className={s.metricsBar} aria-label="Diferenciais operacionais">
        <div className={`${s.container} ${s.metricsGrid}`}>
          <div className={s.metricCell}>
            <span className={s.metricCode}>01 / Portfólio Principal</span>
            <strong className={s.metricTitle}>05 Agregados Padronizados</strong>
            <span className={s.metricDesc}>
              Pó de Pedra, Brita 0, Brita 1, Bica Corrida e Pedra de Mão.
            </span>
          </div>
          <div className={s.metricCell}>
            <span className={s.metricCode}>02 / Processo Industrial</span>
            <strong className={s.metricTitle}>Múltiplos Estágios</strong>
            <span className={s.metricDesc}>
              Regularidade granulométrica e controle do índice de forma.
            </span>
          </div>
          <div className={s.metricCell}>
            <span className={s.metricCode}>03 / Rastreabilidade</span>
            <strong className={s.metricTitle}>Laudos Documentados</strong>
            <span className={s.metricDesc}>
              Ensaios realizados por laboratórios especializados (Qualytec e Solocap).
            </span>
          </div>
          <div className={s.metricCell}>
            <span className={s.metricCode}>04 / Logística Regional</span>
            <strong className={s.metricTitle}>Pirapora e Região</strong>
            <a
              className={s.metricDesc}
              href={COMPANY.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}
            >
              Rodovia BR 496 — Km 4,5 Margem Esquerda ↗
            </a>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionMist}`} id="materiais">
        <div className={s.container}>
          <div className={s.sectionHeader}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Linha Principal de Fornecimento</div>
              <h2 className={s.hSection}>O agregado dimensionado para cada etapa do seu projeto.</h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Filtre pela aplicação da sua obra para identificar rapidamente os materiais indicados
              e consulte as fichas técnicas individuais.
            </p>
          </div>
          <MaterialCatalog variant="home" />
        </div>
      </section>

      <section className={s.section} id="operacao">
        <div className={`${s.container} ${s.splitGrid}`}>
          <div>
            <div className={s.eyebrow}>A Brasil Terra Mineração</div>
            <h2 className={s.hSection}>Força mineral na origem. Clareza e seriedade na entrega.</h2>
            <p className={s.lead} style={{ marginTop: '1.15rem' }}>
              Atuamos na extração própria e no beneficiamento industrial de Arenito Arcósio em
              Pirapora/MG, atendendo obras que exigem regularidade física, constância de
              fornecimento e interlocução comercial direta.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.85rem' }}>
              <Link className={`${s.btn} ${s.btnNavy}`} href="/empresa">
                Conhecer estrutura operacional →
              </Link>
              <Link className={`${s.btn} ${s.btnOutline}`} href="/qualidade">
                Ver dados de controle técnico
              </Link>
            </div>
          </div>

          <div className={s.featureList}>
            <div className={s.featureItem}>
              <span className={s.featureIcon}>01</span>
              <div>
                <strong>Extração Própria de Arenito Arcósio</strong>
                <span>
                  Controle direto desde a lavra na Rodovia BR 496 (Km 4,5), garantindo
                  rastreabilidade geológica do agregado.
                </span>
              </div>
            </div>
            <div className={s.featureItem}>
              <span className={s.featureIcon}>02</span>
              <div>
                <strong>Circuito Completo de Britagem e Rebrita</strong>
                <span>
                  Britagem primária, britagem cônica, rebritagem e peneiramento vibratório
                  classificatório para controle de granulometria e forma.
                </span>
              </div>
            </div>
            <div className={s.featureItem}>
              <span className={s.featureIcon}>03</span>
              <div>
                <strong>Atendimento Comercial Sem Intermediários</strong>
                <span>
                  Contato ágil pelo WhatsApp e canais corporativos para consulta de volumes em m³,
                  retirada ou programação de fornecimento.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionNavy}`}>
        <div className={s.container}>
          <div className={s.sectionHeader}>
            <div className={s.sectionHeaderMain}>
              <div className={`${s.eyebrow} ${s.eyebrowLight}`}>Planta de Beneficiamento</div>
              <h2 className={s.hSection}>
                Beneficiamento em múltiplos estágios para consistência granulométrica.
              </h2>
            </div>
            <p className={s.sectionHeaderAside} style={{ color: 'var(--slate-300)' }}>
              Cada etapa do circuito industrial foi configurada para entregar geometria adequada dos
              grãos, limpeza do material fino e separação precisa por faixa.
            </p>
          </div>

          <div className={s.processGrid}>
            <div className={s.processStep}>
              <div className={s.processNum}>ETAPA 01</div>
              <h3>Lavra Própria</h3>
              <p>Extração controlada de Arenito Arcósio com seleção de rocha sã de alta densidade (2,680 g/cm³).</p>
            </div>
            <div className={s.processStep}>
              <div className={s.processNum}>ETAPA 02</div>
              <h3>Britagem Primária</h3>
              <p>Redução inicial dos blocos brutos provenientes da frente de lavra para alimentação contínua.</p>
            </div>
            <div className={s.processStep}>
              <div className={s.processNum}>ETAPA 03</div>
              <h3>Britagem Cônica</h3>
              <p>Cominuição secundária focada em ganho de cubicidade e estabilidade mecânica.</p>
            </div>
            <div className={s.processStep}>
              <div className={s.processNum}>ETAPA 04</div>
              <h3>Rebritagem</h3>
              <p>Refinamento controlado para produção de Brita 0 e Pó de Pedra com EA de 91,2%.</p>
            </div>
            <div className={s.processStep}>
              <div className={s.processNum}>ETAPA 05</div>
              <h3>Peneiramento Vibratório</h3>
              <p>Classificação final em peneiras vibratórias e pilhas padronizadas para expedição em m³.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={s.section} id="estudos">
        <div className={s.container}>
          <div className={s.sectionHeader}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Controle Técnico &amp; Ensaios</div>
              <h2 className={s.hSection}>Dados laboratoriais que respaldam decisões de engenharia.</h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Consulte os resultados documentados de abrasão, índice de forma, equivalente de areia
              e massa específica dos nossos agregados.
            </p>
          </div>

          <div className={s.cardsGrid3}>
            <article className={s.infoCard}>
              <span className={s.infoCardTag}>Laudo Qualytec · Abr/2024</span>
              <h3>Desempenho físico da Brita 0 e Brita 1</h3>
              <p>
                Ensaios demonstram índice de forma de 0,83 e abrasão Los Angeles de 38,4% na Brita
                0; e índice de forma de 0,78 com abrasão de 36,6% na Brita 1.
              </p>
              <Link className={s.infoCardFooter} href="/qualidade">
                <span>Analisar parâmetros completos</span>
                <span aria-hidden="true">→</span>
              </Link>
            </article>

            <article className={s.infoCard}>
              <span className={s.infoCardTag}>Pavimentação &amp; Artefatos</span>
              <h3>Pureza do Pó de Pedra: Equivalente de Areia de 91,2%</h3>
              <p>
                Indicador elevado de limpeza e baixa presença de finos plásticos nocivos,
                favorecendo aderência em misturas asfálticas, pré-moldados e assentamento.
              </p>
              <Link className={s.infoCardFooter} href="/materiais/po-de-pedra">
                <span>Ver ficha do Pó de Pedra</span>
                <span aria-hidden="true">→</span>
              </Link>
            </article>

            <article className={s.infoCard}>
              <span className={s.infoCardTag}>Laudo Solocap · Rocha Sã</span>
              <h3>Densidade e integridade da Pedra de Mão</h3>
              <p>
                Massa específica aparente de 2,680 g/cm³, absorção de água de apenas 0,67% e perda
                ao choque de 4,2% para obras pesadas de contenção e drenagem.
              </p>
              <Link className={s.infoCardFooter} href="/materiais/pedra-de-mao">
                <span>Ver ficha da Pedra de Mão</span>
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className={s.ctaBanner}>
        <div className={`${s.container} ${s.ctaInner}`}>
          <div className={s.ctaCopy}>
            <div className={`${s.eyebrow} ${s.eyebrowLight}`}>Atendimento Comercial Direto</div>
            <h2 className={s.hSection}>
              Precisa programar fornecimento ou validar o agregado ideal para sua obra?
            </h2>
            <p>
              Fale diretamente com o setor comercial da Brasil Terra Mineração para consultar
              disponibilidade atual, volumes em m³ e logística em Pirapora e região.
            </p>
          </div>
          <div className={s.ctaActions}>
            <a
              className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Conversar no WhatsApp →
            </a>
            <Link className={`${s.btn} ${s.btnGhostLight} ${s.btnLg}`} href="/contato#cotacao">
              Formulário de Cotação
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
