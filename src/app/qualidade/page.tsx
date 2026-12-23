import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { TechChatTriggerButton } from '@/components/TechChatTriggerButton';
import { MATERIAL_FACTORS, formatFactorLabel } from '@/data/envFactors';
import { MATERIALS, buildWhatsAppUrl } from '@/data/materials';
import s from '@/styles/site.module.css';

export const metadata: Metadata = {
  title: 'Qualidade, Laudos Técnicos & Traços de Concreto | Brasil Terra',
  description:
    'Consulte os indicadores dos 4 estudos laboratoriais (Qualytec, Sotec Minas STM 0597/26, Solocap e IFNMG/UFV) dos agregados da Brasil Terra: Equivalente de Areia 91,2%, Abrasão Los Angeles e traços fck 15 a 30 MPa.',
  keywords: [
    'laudo técnico brita Pirapora',
    'abrasão Los Angeles brita 1',
    'equivalente de areia pó de pedra',
    'traço concreto brita Pirapora ABNT NBR 7211'
  ],
  alternates: { canonical: '/qualidade' }
};

const LAB_KPIS = [
  {
    code: 'Pureza Mineral',
    title: '91,2% Equiv. Areia',
    desc: 'Pó de Pedra ultra-limpo (DNER-ME 054), muito acima do mínimo de 55% exigido pelo DNIT.'
  },
  {
    code: 'Cubicidade Dupla',
    title: '0,78–0,83 · 1,9–2,2',
    desc: 'Aprovada pelos métodos DNIT (crivos ≥ 0,50) e ABNT (paquímetro ≤ 3,0, c/ ≤ 1% alongados).'
  },
  {
    code: 'Limpeza Superficial',
    title: '< 0,40% Pulverulento',
    desc: 'Apenas 0,31% a 0,39% de finos aderidos e 0,03% a 0,08% de torrões (limite NBR 7211 ≤ 1,0%).'
  },
  {
    code: 'Concreto Bombeável',
    title: '15 a 30+ MPa',
    desc: 'Dosagens ensaiadas com rupturas reais de 18,1 a 35,4 MPa (e curva experimental até 38,8 MPa).'
  }
] as const;

const STUDIES = [
  {
    meta: 'Estudo 01 · Abr/2024',
    title: 'Qualytec Engenharia',
    desc: 'Granulometria, Abrasão Los Angeles (36,6% e 38,4%), Índice de Forma por crivos DNIT (0,78 e 0,83) e Equivalente de Areia do Pó de Pedra (91,2%).'
  },
  {
    meta: 'Estudo 02 · Fev/2026',
    title: 'Sotec Minas (STM 0597/26)',
    desc: 'Caracterização completa ABNT NBR 7211 (massa específica, absorção, paquímetro, limpeza) e dosagem de concreto bombeável fck 15 a 30 MPa.'
  },
  {
    meta: 'Estudo 03 · Rocha Matriz',
    title: 'Solocap Geotecnologia',
    desc: 'Ensaios tecnológicos no Arenito Arcósio: massa específica aparente (2,680 g/cm³), baixíssima absorção hídrica (0,67%) e perda ao choque de 4,2%.'
  },
  {
    meta: 'Estudo 04 · Pesquisa Regional',
    title: 'IFNMG Pirapora / UFV',
    desc: 'Avaliação acadêmica do Arenito Arcósio da BR 496 em Pirapora/MG frente ao gnaisse para aplicação em concretos estruturais de 25 MPa.'
  }
] as const;

const CONCRETE_TRACES = [
  {
    fck: 'fck 15 MPa',
    ac: '0,81',
    cement: '278 kg',
    sand: '870 kg',
    b0: '420 kg',
    b1: '524 kg',
    water: '226 L',
    fc28: '18,14 MPa',
    use: 'Contrapisos, lastros e concreto simples'
  },
  {
    fck: 'fck 20 MPa',
    ac: '0,70',
    cement: '312 kg',
    sand: '808 kg',
    b0: '446 kg',
    b1: '552 kg',
    water: '219 L',
    fc28: '27,12 MPa',
    use: 'Estruturas leves, calçadas e fundações'
  },
  {
    fck: 'fck 25 MPa',
    ac: '0,63',
    cement: '330 kg',
    sand: '774 kg',
    b0: '456 kg',
    b1: '588 kg',
    water: '209 L',
    fc28: '32,66 MPa',
    use: 'Concreto armado: pilares, vigas e lajes'
  },
  {
    fck: 'fck 30 MPa',
    ac: '0,58',
    cement: '350 kg',
    sand: '764 kg',
    b0: '460 kg',
    b1: '594 kg',
    water: '202 L',
    fc28: '35,40 MPa',
    use: 'Estrutural pesado, pisos industriais e obras CAA II'
  }
] as const;

const APPLICATION_GUIDES = [
  {
    tag: 'ABNT NBR 7211',
    title: 'Concreto Estrutural & Bombeado',
    desc: 'A combinação Brita 1 + Brita 0 oferece empacotamento denso, baixa demanda de água de amassamento e excelente aderência pasta-agregado.',
    materials: 'Brita 1 · Brita 0 · Pó de Pedra'
  },
  {
    tag: 'DNIT 031 / 141',
    title: 'Asfalto (CBUQ / PMF) & Bases',
    desc: 'Alta cubicidade (0,78–0,83), desgaste Los Angeles < 40% e finos não plásticos (EA 91,2%). Para ligantes betuminosos, validar adesividade com o CAP da obra.',
    materials: 'Brita 1 · Brita 0 · Pó · Bica Corrida'
  },
  {
    tag: 'Pré-Moldados',
    title: 'Blocos, Pavers & Artefatos',
    desc: 'Isenção de argila plástica e granulometria controlada proporcionam desforma limpa, arestas firmes e ganho rápido de resistência inicial.',
    materials: 'Pó de Pedra (EA 91,2%) · Brita 0'
  },
  {
    tag: 'Geotecnia & Hidráulica',
    title: 'Gabiões, Contenções & Drenos',
    desc: 'Rocha matriz com densidade de 2,68 g/cm³ (≥ 2,40 g/cm³), absorção de apenas 0,67% e alta resistência mecânica ao impacto e intemperismo.',
    materials: 'Pedra de Mão · Brita 1'
  }
] as const;

export default function QualidadePage() {
  const fPo = formatFactorLabel(MATERIAL_FACTORS['po-de-pedra']);
  const fB0 = formatFactorLabel(MATERIAL_FACTORS['brita-0']);
  const fB1 = formatFactorLabel(MATERIAL_FACTORS['brita-1']);
  const fBC = formatFactorLabel(MATERIAL_FACTORS['bica-corrida']);

  const unifiedRows = [
    {
      prop: 'Dimensão Máx. Característica (DMC)',
      norm: 'ABNT NBR 17054',
      b0: '12,5 mm',
      b1: '19,5 mm (19 nom.)',
      other: 'Pó < 4,8 mm · Bica graduada',
      status: '✓ Faixas padronizadas'
    },
    {
      prop: 'Módulo de Finura (MF)',
      norm: 'ABNT NBR 17054',
      b0: '6,1 (24) · 5,47 (26)',
      b1: '7,0 (24) · 6,92 (26)',
      other: '—',
      status: '✓ Estabilidade de lote'
    },
    {
      prop: 'Massa Específica Real / Aparente',
      norm: 'NBR 16917 / 7418',
      b0: '2,678 g/cm³',
      b1: '2,704 g/cm³',
      other: 'Rocha matriz: 2,680 g/cm³',
      status: '✓ ≥ 2,40 g/cm³'
    },
    {
      prop: 'Absorção de Água',
      norm: 'NBR 16917 / 7418',
      b0: '1,79%',
      b1: '1,69%',
      other: 'Pedra de Mão: 0,67%',
      status: '✓ Rocha sã (< 1,0%)'
    },
    {
      prop: 'Índice de Forma — Paquímetro (C/E)',
      norm: 'ABNT NBR 7809',
      b0: '1,9 (0,5% > 5)',
      b1: '2,2 (1,0% > 5)',
      other: '—',
      status: '✓ Limite NBR 7211 ≤ 3,0'
    },
    {
      prop: 'Índice de Forma — Crivos Redutores',
      norm: 'DNIT ME 424',
      b0: '0,83',
      b1: '0,78',
      other: '—',
      status: '✓ Mínimo DNIT ≥ 0,50'
    },
    {
      prop: 'Abrasão "Los Angeles"',
      norm: 'ABNT NBR 16974',
      b0: '38,4% (Grad. C)',
      b1: '36,6% (Grad. B)',
      other: 'Ref. acadêmica 2016: 15%',
      status: '✓ Limite NBR 7211 < 50%'
    },
    {
      prop: 'Material Pulverulento (< 75 µm)',
      norm: 'ABNT NBR 16973',
      b0: '0,39%',
      b1: '0,31%',
      other: '—',
      status: '✓ Limite NBR 7211 ≤ 1,0%'
    },
    {
      prop: 'Argila em Torrões e Friáveis',
      norm: 'ABNT NBR 7218',
      b0: '0,08%',
      b1: '0,03%',
      other: '—',
      status: '✓ Limite severo ≤ 1,0%'
    },
    {
      prop: 'Equivalente de Areia / Choque',
      norm: 'DNER 054 / NBR 8938',
      b0: '—',
      b1: '—',
      other: 'Pó: EA 91,2% · Rocha: 4,2%',
      status: '✓ Mín. DNIT EA ≥ 55%'
    },
    {
      prop: 'Fator Operacional de Expedição',
      norm: 'Conversão Site BT',
      b0: fB0,
      b1: fB1,
      other: `Pó: ${fPo} · Bica: ${fBC}`,
      status: '✓ Venda direta em m³'
    }
  ];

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
              Qualidade &amp; Laudos · ABNT / DNIT
            </div>
            <h1>Desempenho físico e estrutural comprovado em 4 estudos.</h1>
            <p>
              Parâmetros reais de granulometria, cubicidade, pureza mineral, desgaste Los Angeles e
              cartas traço de concreto para especificação segura na sua obra.
            </p>
            <div className={s.aboutHeroActions}>
              <TechChatTriggerButton
                label="Consultar laudos e traços no Chat"
                variant="primary"
                fullWidth={false}
              />
              <Link className={`${s.btn} ${s.btnGhostLight}`} href="/contato#cotacao">
                Montar orçamento →
              </Link>
              <Link className={`${s.btn} ${s.btnGhostLight}`} href="/calculadora">
                Calculadora m³ ↔ ton
              </Link>
            </div>
          </div>

          <aside className={s.aboutHeroCard} aria-label="Conformidade normativa">
            <div className={s.aboutHeroCardTag}>
              <span>Acervo Laboratorial</span>
              <span>● 04 Estudos</span>
            </div>
            <div className={s.aboutHeroCardRow}>
              <small>Concreto</small>
              <strong>ABNT NBR 7211 · 15 a 30+ MPa</strong>
            </div>
            <div className={s.aboutHeroCardRow}>
              <small>Pavimentação</small>
              <strong>Metodologias DNIT &amp; DNER</strong>
            </div>
            <div className={s.aboutHeroCardRow}>
              <small>Rocha Matriz</small>
              <strong>Arenito Arcósio (2,68 g/cm³)</strong>
            </div>
          </aside>
        </div>
      </section>

      <section className={s.aboutOverviewSection}>
        <div className={s.container}>
          <div className={s.aboutKpiWrap}>
            <div className={s.aboutKpiGrid}>
              {LAB_KPIS.map((kpi) => (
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
              <div className={s.eyebrow}>Matriz Unificada de Ensaios</div>
              <h2 className={s.aboutIntroTitle}>
                Indicadores físicos, geométricos e de pureza por agregado.
              </h2>
            </div>
            <div className={s.qualMatPills} aria-label="Fichas individuais por material">
              {MATERIALS.map((mat) => (
                <Link className={s.qualMatPill} href={`/materiais/${mat.slug}`} key={mat.slug}>
                  {mat.name} →
                </Link>
              ))}
            </div>
          </div>

          <div className={s.tableCard}>
            <div className={s.tableScroll}>
              <table className={`${s.specTable} ${s.qualSpecTable}`}>
                <thead>
                  <tr>
                    <th>Propriedade Ensaiada</th>
                    <th>Norma</th>
                    <th>Brita 0 (Pedrisco)</th>
                    <th>Brita 1</th>
                    <th>Pó de Pedra / Rocha / Bica</th>
                    <th>Enquadramento</th>
                  </tr>
                </thead>
                <tbody>
                  {unifiedRows.map((row) => (
                    <tr key={row.prop}>
                      <td className={s.specTableProduct}>{row.prop}</td>
                      <td className={s.qualNormCode}>{row.norm}</td>
                      <td className={s.specTableMono}>{row.b0}</td>
                      <td className={s.specTableMono}>{row.b1}</td>
                      <td className={s.specTableMono}>{row.other}</td>
                      <td>
                        <span className={s.qualBadgeOk}>{row.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={s.qualStudiesGrid}>
            {STUDIES.map((study) => (
              <article className={s.qualStudyCard} key={study.title}>
                <span className={s.qualStudyMeta}>{study.meta}</span>
                <strong>{study.title}</strong>
                <p>{study.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${s.aboutSectionCompact} ${s.sectionNavy}`}>
        <div className={s.container}>
          <div className={s.aboutSectionHeadCompact}>
            <div className={s.sectionHeaderMain}>
              <div className={`${s.eyebrow} ${s.eyebrowLight}`}>
                Dosagem Experimental · Concreto Estrutural
              </div>
              <h2 className={s.hSection}>
                Desempenho real de 15 a 30 MPa com Brita 0 e Brita 1.
              </h2>
            </div>
            <p className={s.sectionHeaderAside} style={{ color: 'var(--slate-300)' }}>
              Consumos por m³ de concreto bombeável ensaiados com cimento CP III 32 RS e abatimento
              (slump) de 110 ± 30 mm.
            </p>
          </div>

          <div className={s.qualConcreteLayout}>
            <div className={s.qualDarkTableCard}>
              <div className={s.qualDarkTableHead}>
                <span>REFERÊNCIA: SOTEC MINAS · RELATÓRIO STM 0597/26</span>
                <span>RUPTURAS AOS 28 DIAS</span>
              </div>
              <div className={s.tableScroll}>
                <table className={s.qualDarkTable}>
                  <thead>
                    <tr>
                      <th>Classe</th>
                      <th>a/c</th>
                      <th>Cimento</th>
                      <th>Areia</th>
                      <th>Brita 0</th>
                      <th>Brita 1</th>
                      <th>Água</th>
                      <th>28 Dias</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CONCRETE_TRACES.map((tr) => (
                      <tr key={tr.fck}>
                        <td className={s.qualDarkClass}>{tr.fck}</td>
                        <td>{tr.ac}</td>
                        <td>{tr.cement}</td>
                        <td>{tr.sand}</td>
                        <td>{tr.b0}</td>
                        <td>{tr.b1}</td>
                        <td>{tr.water}</td>
                        <td className={s.qualDarkMpa}>{tr.fc28}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className={s.qualDarkFoot}>
                Na curva experimental de dosagem (relação a/c 0,57), os agregados da pedreira
                atingiram resistências entre <strong>37,9 e 38,8 MPa</strong> aos 28 dias. Quer a
                medida por saco de 50 kg ou em latas de 18L? Peça no Chat Técnico.
              </div>
            </div>

            <aside className={s.qualSandCard}>
              <span className={s.qualSandTag}>Dica Técnica Regional · Pirapora/MG</span>
              <h3>Como o Pó de Pedra corrige a areia fina do Rio São Francisco.</h3>
              <p>
                A areia natural disponível na região costuma ser muito fina (Módulo de Finura ~1,59),
                o que aumenta a necessidade de água e cimento. A adição controlada de{' '}
                <strong>20% a 30% de Pó de Pedra</strong> melhora a curva granulométrica, reduz
                vazios e eleva o rendimento em concretos, blocos e pavers.
              </p>

              <div className={s.qualSandCompare}>
                <div className={s.qualSandBox}>
                  <small>Pó de Pedra BT</small>
                  <strong>EA 91,2% (limpo)</strong>
                </div>
                <div className={s.qualSandBox}>
                  <small>Areia Natural Ref.</small>
                  <strong>EA 73,9% · MF 1,59</strong>
                </div>
              </div>

              <div style={{ marginTop: 'auto', paddingTop: '0.35rem' }}>
                <TechChatTriggerButton
                  materialSlug="po-de-pedra"
                  label="Perguntar sobre mistura com Pó de Pedra"
                  variant="primary"
                  fullWidth={true}
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className={`${s.aboutSectionCompact} ${s.sectionMist}`}>
        <div className={s.container}>
          <div className={s.aboutSectionHeadCompact}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Guia de Especificação</div>
              <h2 className={s.hSection}>Enquadramento técnico por tipo de obra.</h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Recomendações práticas fundamentadas nos ensaios ABNT e DNIT do nosso acervo.
            </p>
          </div>

          <div className={s.aboutSectorsGrid}>
            {APPLICATION_GUIDES.map((guide) => (
              <article className={s.aboutSectorCard} key={guide.title}>
                <span className={s.aboutSectorTag}>{guide.tag}</span>
                <h3>{guide.title}</h3>
                <p>{guide.desc}</p>
                <div className={s.aboutSectorMaterials}>{guide.materials}</div>
              </article>
            ))}
          </div>

          <div className={s.aboutUnitBar}>
            <div>
              <div className={s.eyebrow} style={{ marginBottom: '0.5rem' }}>
                Suporte à Sua Obra &amp; Engenharia
              </div>
              <h3 className={s.hCard}>
                Precisa escolher a pedra certa, calcular traço na betoneira ou cotar volume?
              </h3>
              <p style={{ color: 'var(--slate-600)', fontSize: '0.9rem', marginTop: '0.45rem' }}>
                Nosso consultor virtual responde tanto dúvidas simples do dia a dia da obra quanto
                consultas normativas dos 4 estudos — e você já pode simular valores à vista ou no
                cartão na página de orçamento.
              </p>
            </div>

            <div className={s.aboutUnitActions} style={{ marginTop: 0, justifyContent: 'flex-end' }}>
              <TechChatTriggerButton
                label="Abrir Chat Tira-Dúvidas"
                variant="primary"
                fullWidth={false}
              />
              <Link className={`${s.btn} ${s.btnOutline}`} href="/contato#cotacao">
                Orçamento com prévia →
              </Link>
              <a
                className={`${s.btn} ${s.contactQuickWa}`}
                href={buildWhatsAppUrl(
                  'Olá! Vim pela página de Qualidade & Laudos da Brasil Terra e gostaria de falar com o comercial.'
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Comercial
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
