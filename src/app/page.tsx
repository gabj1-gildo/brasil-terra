import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { MaterialCatalog } from '@/components/MaterialCatalog';
import { TechChatTriggerButton } from '@/components/TechChatTriggerButton';
import { COMPANY, MATERIALS, buildWhatsAppUrl, formatPtNumber } from '@/data/materials';
import { formatBrl, getDiscountInfo } from '@/data/priceFormatting';
import { buildItemListSchema } from '@/data/seo';
import { getConfiguredMaterialPrices } from '@/data/serverPrices';
import s from '@/styles/site.module.css';

const HOME_KPIS = [
  {
    code: 'Jazida Própria',
    title: 'Arenito Arcósio',
    desc: 'Rocha sã de alta densidade (2,68 g/cm³), apenas 0,67% de absorção e britagem em 5 estágios.'
  },
  {
    code: 'Pureza Mineral',
    title: '91,2% Equiv. Areia',
    desc: 'Agregados limpos (< 0,4% pulverulento) que aumentam a resistência e economizam cimento.'
  },
  {
    code: 'Concreto & Asfalto',
    title: '15 a 30+ MPa',
    desc: 'Desempenho comprovado em 4 estudos técnicos segundo normas ABNT NBR 7211 e DNIT.'
  },
  {
    code: 'Acesso Direto',
    title: 'BR 496 · Km 4,5',
    desc: 'Retirada ágil na pedreira em Pirapora/MG ou entrega programada · Pix, dinheiro e cartão.'
  }
] as const;

const HOME_QUICK_GUIDE = [
  {
    tag: 'Concreto Estrutural',
    title: 'Pilares, Vigas, Sapatas e Laje Maciça',
    desc: 'Alta resistência estrutural (20 a 30+ MPa) com ótimo travamento entre as ferragens.',
    rec: 'Brita 1 (ou Brita 1 + Brita 0)',
    href: '/materiais/brita-1'
  },
  {
    tag: 'Pisos & Canaletas',
    title: 'Contrapiso, Calçada, Vergas e Laje Pré',
    desc: 'Pedra miúda fácil de sarrafear na régua e que preenche lugares estreitos.',
    rec: 'Brita 0 (Pedrisco)',
    href: '/materiais/brita-0'
  },
  {
    tag: 'Assentamento & Blocos',
    title: 'Bloquetes (Pavers) e Pré-Moldados',
    desc: 'Fino de britagem com 91,2% de pureza, sem barro, para nivelamento firme.',
    rec: 'Pó de Pedra',
    href: '/materiais/po-de-pedra'
  },
  {
    tag: 'Tráfego Pesado',
    title: 'Pátio de Caminhões, Garagem e Estrada',
    desc: 'Britas + finos que fecham os vazios na compactação e não afundam sob carga.',
    rec: 'Bica Corrida (Cascalho)',
    href: '/materiais/bica-corrida'
  },
  {
    tag: 'Área Externa Limpa',
    title: 'Forrar Quintal sem Lama, Jardim e Dreno',
    desc: 'Pedra limpa sem pó solto: acaba com o barro na chuva e drena a água rápido.',
    rec: 'Brita 1 ou Brita 0',
    href: '/materiais/brita-1'
  },
  {
    tag: 'Contenção Pesada',
    title: 'Muro de Arrimo, Gabião e Enrocamento',
    desc: 'Blocos densos de rocha sã (2,68 g/cm³) para estruturas de gravidade e drenagem.',
    rec: 'Pedra de Mão',
    href: '/materiais/pedra-de-mao'
  }
] as const;

export default function HomePage() {
  const materialPrices = getConfiguredMaterialPrices();

  return (
    <>
      <JsonLd data={buildItemListSchema()} />

      <section className={s.homeHero}>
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

        <div className={`${s.container} ${s.homeHeroInner}`}>
          <div className={s.homeHeroCopy}>
            <div className={`${s.eyebrow} ${s.eyebrowLight}`}>
              Brasil Terra Mineração · Pedreira na BR 496 (Pirapora/MG)
            </div>
            <h1>Brita, cascalho e pó de pedra direto da pedreira em m³.</h1>
            <p className={s.homeHeroLead}>
              Extração própria de Arenito Arcósio no Km 4,5 da BR 496: fornecimento sem
              intermediários da construção residencial às concreteiras, pré-moldados e pavimentação
              no Norte de Minas.
            </p>
            <div className={s.homeHeroActions}>
              <Link className={`${s.btn} ${s.btnPrimary}`} href="/contato#cotacao">
                Montar orçamento com prévia →
              </Link>
              <TechChatTriggerButton
                label="Qual pedra usar? Pergunte no Chat"
                variant="ghostLight"
                fullWidth={false}
              />
              <Link className={`${s.btn} ${s.btnGhostLight}`} href="/calculadora">
                Calcular m³ e área
              </Link>
            </div>
          </div>

          <aside className={s.homeHeroHub} aria-label="Tabela rápida de materiais e valores">
            <div className={s.homeHeroHubHead}>
              <span>Retirada na Pedreira · BR 496</span>
              <span>● Desconto À Vista</span>
            </div>

            <div className={s.homeHeroHubList}>
              {MATERIALS.map((mat) => {
                const tier = materialPrices[mat.slug];
                const discount = getDiscountInfo(tier?.avista, tier?.cartao);
                return (
                  <Link
                    className={s.homeHeroHubRow}
                    href={`/contato?material=${mat.slug}#cotacao`}
                    key={mat.slug}
                  >
                    <span className={s.homeHeroThumb}>
                      <Image src={mat.image} alt={mat.imageAlt} fill sizes="36px" quality={60} />
                    </span>
                    <span className={s.homeHeroMatInfo}>
                      <strong>{mat.name}</strong>
                      <small>
                        {mat.factor
                          ? `Fator ${formatPtNumber(mat.factor)} t/m³`
                          : mat.otherShortSpec}
                      </small>
                    </span>
                    <span className={s.homeHeroMatPrice}>
                      <strong>
                        {discount.hasDiscount && tier?.cartao ? (
                          <>
                            <s className={s.priceStrikeDark} style={{ marginRight: '0.35rem', fontSize: '0.72rem' }}>
                              {formatBrl(tier.cartao, true)}
                            </s>
                            {formatBrl(tier.avista!, true)}/m³
                          </>
                        ) : tier?.avista ? (
                          `${formatBrl(tier.avista, true)}/m³`
                        ) : (
                          'Sob consulta'
                        )}
                      </strong>
                      <small>
                        {discount.hasDiscount
                          ? `À vista (-${discount.discountPct}% Pix/Din.)`
                          : tier?.avista
                          ? 'À vista na pedreira'
                          : 'Cotar volume →'}
                      </small>
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className={s.homeHeroHubFoot}>
              <span>Clique em um material para simular seu pedido.</span>
              <Link href="/materiais">Ver catálogo →</Link>
            </div>
          </aside>
        </div>
      </section>

      <section className={`${s.aboutOverviewSection} ${s.sectionMist}`} id="materiais">
        <div className={s.container}>
          <div className={s.aboutKpiWrap}>
            <div className={s.aboutKpiGrid}>
              {HOME_KPIS.map((kpi) => (
                <div className={s.aboutKpiCard} key={kpi.code}>
                  <span className={s.aboutKpiCode}>{kpi.code}</span>
                  <strong className={s.aboutKpiTitle}>{kpi.title}</strong>
                  <span className={s.aboutKpiDesc}>{kpi.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={s.aboutSectionHeadCompact}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Linha Principal de Fornecimento</div>
              <h2 className={s.aboutIntroTitle}>
                Escolha o agregado ideal para a sua etapa de obra.
              </h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Amostras reais produzidas na nossa planta em Pirapora/MG, vendidas em m³ com valores
              claros para retirada à vista ou no cartão.
            </p>
          </div>

          <MaterialCatalog variant="catalog" prices={materialPrices} />
        </div>
      </section>

      <section className={`${s.aboutSectionCompact} ${s.sectionNavy}`}>
        <div className={s.container}>
          <div className={s.aboutSectionHeadCompact}>
            <div className={s.sectionHeaderMain}>
              <div className={`${s.eyebrow} ${s.eyebrowLight}`}>Guia Rápido de Escolha</div>
              <h2 className={s.hSection}>Qual pedra usar em cada serviço?</h2>
            </div>
            <p className={s.sectionHeaderAside} style={{ color: 'var(--slate-300)' }}>
              Consulte as indicações mais frequentes ou tire sua dúvida na hora pelo nosso Chat.
            </p>
          </div>

          <div className={s.homeDarkGuideGrid}>
            {HOME_QUICK_GUIDE.map((item) => (
              <Link className={s.homeDarkGuideCard} href={item.href} key={item.title}>
                <small>{item.tag}</small>
                <strong>{item.title}</strong>
                <p>{item.desc}</p>
                <span className={s.homeDarkGuideRec}>
                  <span>Indicada: {item.rec}</span>
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>

          <div className={s.homeToolsBar}>
            <div className={s.homeToolItem}>
              <div>
                <small>Ferramenta 01</small>
                <strong>Calcular área (m² × cm) e peso</strong>
              </div>
              <Link className={`${s.btn} ${s.btnGhostLight} ${s.btnSm}`} href="/calculadora">
                Calculadora →
              </Link>
            </div>

            <div className={s.homeToolItem}>
              <div>
                <small>Ferramenta 02</small>
                <strong>Tira-dúvidas da obra e laudos</strong>
              </div>
              <TechChatTriggerButton
                label="Abrir Chat"
                variant="primary"
                fullWidth={false}
              />
            </div>

            <div className={s.homeToolItem}>
              <div>
                <small>Ferramenta 03</small>
                <strong>Simular pedido à vista e cartão</strong>
              </div>
              <Link className={`${s.btn} ${s.btnGhostLight} ${s.btnSm}`} href="/contato#cotacao">
                Orçamento →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={s.aboutSectionCompact} id="operacao">
        <div className={s.container}>
          <div className={s.aboutSectionHeadCompact}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Estrutura &amp; Confiança</div>
              <h2 className={s.aboutIntroTitle}>
                Por que comprar direto da Pedreira Brasil Terra?
              </h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Rastreabilidade desde a frente de lavra até o carregamento em metros cúbicos.
            </p>
          </div>

          <div className={s.cardsGrid3}>
            <article className={`${s.infoCard} ${s.infoCardCompact}`}>
              <span className={s.infoCardTag}>Operação Verticalizada</span>
              <h3>Pedreira própria e britagem em 5 estágios</h3>
              <p>
                Lavra própria de Arenito Arcósio, britagem primária, cônica, rebritagem e
                peneiramento classificatório garantindo constância lote a lote.
              </p>
              <Link className={s.infoCardFooter} href="/empresa">
                <span>Conhecer a estrutura na BR 496</span>
                <span aria-hidden="true">→</span>
              </Link>
            </article>

            <article className={`${s.infoCard} ${s.infoCardCompact}`}>
              <span className={s.infoCardTag}>04 Estudos Documentados</span>
              <h3>Laudos ABNT &amp; DNIT e traços até 30+ MPa</h3>
              <p>
                Cubicidade dupla (0,78–0,83 DNIT e 1,9–2,2 ABNT), Equivalente de Areia de 91,2% no
                Pó de Pedra e dosagens reais de concreto bombeável.
              </p>
              <Link className={s.infoCardFooter} href="/qualidade">
                <span>Ver matriz completa de ensaios</span>
                <span aria-hidden="true">→</span>
              </Link>
            </article>

            <article className={`${s.infoCard} ${s.infoCardCompact}`}>
              <span className={s.infoCardTag}>Logística Norte de Minas</span>
              <h3>Retirada rápida ou entrega programada</h3>
              <p>
                Localização estratégica no Km 4,5 da BR 496 para atender Pirapora, Buritizeiro,
                Várzea da Palma, Lassance e obras em toda a região.
              </p>
              <a
                className={s.infoCardFooter}
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Abrir rota no Google Maps</span>
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>

          <div className={s.aboutUnitBar}>
            <div>
              <div className={s.eyebrow} style={{ marginBottom: '0.45rem' }}>
                Atendimento Direto da Pedreira
              </div>
              <h3 className={s.hCard}>
                Pronto para simular valores ou agendar carregamento em m³?
              </h3>
              <p style={{ color: 'var(--slate-600)', fontSize: '0.9rem', marginTop: '0.4rem' }}>
                {COMPANY.addressLine1} · {COMPANY.addressLine2} · Tel./WhatsApp{' '}
                <strong>{COMPANY.phoneDisplay}</strong>
              </p>
            </div>

            <div className={s.aboutUnitActions} style={{ marginTop: 0, justifyContent: 'flex-end' }}>
              <a
                className={`${s.btn} ${s.contactQuickWa}`}
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar no WhatsApp
              </a>
              <Link className={`${s.btn} ${s.btnPrimary}`} href="/contato#cotacao">
                Montar orçamento →
              </Link>
              <a className={`${s.btn} ${s.btnOutline}`} href={COMPANY.phoneHref}>
                Ligar {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
