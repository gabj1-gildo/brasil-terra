import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { MaterialCatalog } from '@/components/MaterialCatalog';
import { TechChatTriggerButton } from '@/components/TechChatTriggerButton';
import { UnitConverter } from '@/components/UnitConverter';
import { MATERIALS, formatPtNumber } from '@/data/materials';
import { formatBrl, getDiscountInfo } from '@/data/priceFormatting';
import { CATALOG_FAQS, buildItemListSchema } from '@/data/seo';
import { getConfiguredMaterialPrices } from '@/data/serverPrices';
import s from '@/styles/site.module.css';

export const metadata: Metadata = {
  title: 'Brita 0, Brita 1, Pó de Pedra, Bica Corrida e Pedra de Mão | Pirapora/MG',
  description:
    'Catálogo de brita, cascalho e agregados minerais em Pirapora/MG: Pó de Pedra, Brita 0 (pedrisco), Brita 1, Bica Corrida e Pedra de Mão em m³ direto da pedreira com prévia de valores.',
  keywords: [
    'brita Pirapora',
    'brita 0',
    'brita 0 Pirapora',
    'brita 1 Pirapora',
    'cascalho',
    'cascalho Pirapora',
    'pedra britada Pirapora',
    'pedrisco Pirapora',
    'catálogo de brita Pirapora',
    'comprar pó de pedra MG',
    'brita 0 e brita 1 preço m3',
    'bica corrida pavimentação Pirapora',
    'pedra de mão gabião'
  ],
  alternates: { canonical: '/materiais' }
};

const QUICK_JOBSITE_GUIDE = [
  {
    context: 'Estrutura · Concreto Armado',
    title: 'Pilares, Vigas, Sapatas e Laje Maciça',
    desc: 'Concreto resistente de 20 a 30+ MPa com ótimo preenchimento entre as ferragens.',
    rec: 'Brita 1 (ou Brita 1 + Brita 0)',
    href: '/materiais/brita-1'
  },
  {
    context: 'Pisos & Peças Estreitas',
    title: 'Contrapiso, Calçada, Vergas e Laje Pré',
    desc: 'Pedra miúda fácil de sarrafear na régua e que desce sem travar em canaletas.',
    rec: 'Brita 0 (Pedrisco)',
    href: '/materiais/brita-0'
  },
  {
    context: 'Assentamento & Fábricas',
    title: 'Colchão de Bloquetes (Pavers) e Blocos',
    desc: 'Fino de britagem ultra-limpo (EA 91,2%), sem barro, para nivelamento firme.',
    rec: 'Pó de Pedra',
    href: '/materiais/po-de-pedra'
  },
  {
    context: 'Tráfego Pesado & Compactação',
    title: 'Pátio de Caminhões, Garagem e Estrada',
    desc: 'Mistura de britas + finos que trava quando compactada e aguenta peso sem afundar.',
    rec: 'Bica Corrida (Cascalho)',
    href: '/materiais/bica-corrida'
  },
  {
    context: 'Área Externa & Drenagem',
    title: 'Forrar Quintal Limpo, Jardim e Drenos',
    desc: 'Pedra lavada sem pó fino: elimina lama e poeira no quintal e escoa a chuva rápido.',
    rec: 'Brita 1 ou Brita 0',
    href: '/materiais/brita-1'
  },
  {
    context: 'Obras Pesadas & Contenção',
    title: 'Muro de Arrimo, Gabião e Fundação Ciclópica',
    desc: 'Blocos densos de Arenito Arcósio (2,68 g/cm³) com apenas 0,67% de absorção de água.',
    rec: 'Pedra de Mão',
    href: '/materiais/pedra-de-mao'
  }
] as const;

function formatPriceCell(val: number | null | undefined): string {
  if (!val || val <= 0) return 'Sob consulta';
  return `${val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}/m³`;
}

export default function MateriaisPage() {
  const materialPrices = getConfiguredMaterialPrices();

  return (
    <>
      <JsonLd data={buildItemListSchema()} />

      <section className={s.contactHero}>
        <div className={`${s.container} ${s.contactHeroInner}`}>
          <div className={s.contactHeroCopy}>
            <div className={`${s.eyebrow} ${s.eyebrowLight}`}>
              Catálogo Direto da Pedreira · BR 496
            </div>
            <h1>Agregados minerais padronizados em m³.</h1>
            <p>
              Compare os 5 materiais extraídos e beneficiados na Brasil Terra, confira valores para
              retirada na pedreira e escolha a pedra ideal para sua obra.
            </p>
          </div>

          <div className={s.contactQuick}>
            <TechChatTriggerButton
              label="Qual pedra usar? Pergunte no Chat"
              variant="primary"
              fullWidth={false}
            />
            <Link className={`${s.btn} ${s.btnGhostLight}`} href="/contato#cotacao">
              Montar orçamento →
            </Link>
            <a className={`${s.btn} ${s.btnGhostLight}`} href="#calculadora">
              Calcular m³ ↓
            </a>
          </div>
        </div>
      </section>

      <section className={`${s.sectionMist} ${s.matCatalogSection}`}>
        <div className={s.container}>
          <MaterialCatalog variant="catalog" prices={materialPrices} overlapFilter />
        </div>
      </section>

      <section className={s.aboutSectionCompact}>
        <div className={s.container}>
          <div className={s.aboutSectionHeadCompact}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Guia Prático de Obra</div>
              <h2 className={s.aboutIntroTitle}>Qual material escolher para cada serviço?</h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Atalho direto para as aplicações mais comuns na construção civil e pavimentação.
            </p>
          </div>

          <div className={s.matGuideGrid}>
            {QUICK_JOBSITE_GUIDE.map((item) => (
              <Link className={s.matGuideCard} href={item.href} key={item.title}>
                <small>{item.context}</small>
                <strong>{item.title}</strong>
                <p>{item.desc}</p>
                <span className={s.matGuideRec}>
                  <span>Usar: {item.rec}</span>
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`${s.aboutSectionCompact} ${s.sectionMist}`} id="comparativo">
        <div className={s.container}>
          <div className={s.aboutSectionHeadCompact}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Comparativo Técnico &amp; Comercial</div>
              <h2 className={s.aboutIntroTitle}>
                Especificações, peso por m³ e valores para retirada.
              </h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Valores por m³ para retirada na pedreira (Rod. BR 496, Km 4,5). Para entrega na obra,
              consulte o frete no orçamento.
            </p>
          </div>

          <div className={s.tableCard}>
            <div className={s.tableScroll}>
              <table className={`${s.specTable} ${s.qualSpecTable}`}>
                <thead>
                  <tr>
                    <th>Material</th>
                    <th>Parâmetro / Laudo</th>
                    <th>Fator (t/m³)</th>
                    <th>Valor Retirada (Desconto À Vista)</th>
                    <th>Aplicações Principais</th>
                    <th>Cotação</th>
                  </tr>
                </thead>
                <tbody>
                  {MATERIALS.map((mat) => {
                    const tier = materialPrices[mat.slug];
                    const discount = getDiscountInfo(tier?.avista, tier?.cartao);
                    return (
                      <tr key={mat.slug}>
                        <td className={s.specTableProduct}>
                          <Link href={`/materiais/${mat.slug}`}>{mat.name}</Link>
                        </td>
                        <td className={s.specTableMono}>
                          {mat.comparativeSummary.testIndicators}
                        </td>
                        <td className={s.specTableMono}>
                          {mat.factor ? `${formatPtNumber(mat.factor)} t/m³` : 'Sob consulta'}
                        </td>
                        <td>
                          {discount.hasDiscount && tier?.cartao && tier?.avista ? (
                            <div className={s.tableOfferWrap}>
                              <span className={s.tableOfferTop}>
                                <s className={s.priceStrikeLight}>{formatBrl(tier.cartao)}</s>
                                <span className={s.discountPillLight}>
                                  -{discount.discountPct}% à vista
                                </span>
                              </span>
                              <span className={s.tableOfferMain}>
                                {formatBrl(tier.avista)}/m³ (Pix/Din.)
                              </span>
                            </div>
                          ) : (
                            <span className={s.specTableMono}>{formatPriceCell(tier?.avista)}</span>
                          )}
                        </td>
                        <td>{mat.comparativeSummary.typicalUses}</td>
                        <td>
                          <Link
                            className={`${s.btn} ${s.btnOutline} ${s.btnSm}`}
                            href={`/contato?material=${mat.slug}#cotacao`}
                          >
                            Cotar →
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className={s.aboutSectionCompact} id="calculadora">
        <div className={s.container}>
          <div className={s.aboutSectionHeadCompact}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Simulador Rápido</div>
              <h2 className={s.aboutIntroTitle}>
                Calcule quantos m³ você precisa e veja a prévia de valor.
              </h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Converta m³ ↔ toneladas ou calcule pela medida da sua área (m² × espessura).
            </p>
          </div>
          <Suspense fallback={null}>
            <UnitConverter idPrefix="mat-calc" prices={materialPrices} />
          </Suspense>
        </div>
      </section>

      <FaqSection
        eyebrow="Dúvidas Frequentes"
        title="Perguntas sobre nossos materiais, laudos e fornecimento."
        aside="Respostas diretas sobre especificações e compra direta na pedreira em Pirapora/MG."
        faqs={CATALOG_FAQS}
        mist
        compact
      />
    </>
  );
}
