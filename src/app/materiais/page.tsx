import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { MaterialCatalog } from '@/components/MaterialCatalog';
import { UnitConverter } from '@/components/UnitConverter';
import { MATERIALS, buildWhatsAppUrl } from '@/data/materials';
import { CATALOG_FAQS, buildItemListSchema } from '@/data/seo';
import s from '@/styles/site.module.css';

export const metadata: Metadata = {
  title: 'Brita 0, Brita 1, Pó de Pedra, Bica Corrida e Cascalho em Pirapora/MG',
  description:
    'Catálogo técnico de brita, cascalho e agregados minerais em Pirapora/MG: Pó de Pedra, Brita 0 (pedrisco), Brita 1, Bica Corrida e Pedra de Mão em m³ com laudos Qualytec e Solocap.',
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

export default function MateriaisPage() {
  return (
    <>
      <JsonLd data={buildItemListSchema()} />
      <section className={s.pageHero}>
        <div className={`${s.container} ${s.pageHeroInner}`}>
          <h1 className={s.hDisplay}>Catálogo técnico de agregados minerais.</h1>
          <p className={s.lead}>
            Cinco agregados padronizados em nossa linha principal para concreto estrutural,
            pré-moldados, pavimentação, terraplenagem, contenções e drenagem pesada.
          </p>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionMist}`}>
        <div className={s.container}>
          <div className={s.sectionHeader}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Linha Principal</div>
              <h2 className={s.hSection}>Selecione o agregado ideal para sua especificação.</h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Todos os materiais são comercializados em metros cúbicos (m³), com disponibilidade e
              logística consultadas diretamente junto à equipe comercial.
            </p>
          </div>
          <MaterialCatalog variant="catalog" />
        </div>
      </section>

      <section className={s.section} id="calculadora">
        <div className={s.container}>
          <div className={s.sectionHeader}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Conversão Rápida</div>
              <h2 className={s.hSection}>Calculadora de m³ para toneladas (e vice-versa).</h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Simule o volume ou o peso da sua obra utilizando os fatores operacionais fixos da
              Brasil Terra e envie a estimativa diretamente para cotação.
            </p>
          </div>
          <Suspense fallback={null}>
            <UnitConverter idPrefix="mat-calc" />
          </Suspense>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionMist}`} id="comparativo">
        <div className={s.container}>
          <div className={s.sectionHeader}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Comparativo Técnico</div>
              <h2 className={s.hSection}>Parâmetros lado a lado para especificação rápida.</h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Dados documentados conforme laudos Qualytec Engenharia (abril/2024) e Solocap.
            </p>
          </div>

          <div className={s.tableCard}>
            <div className={s.tableScroll}>
              <table className={s.specTable}>
                <thead>
                  <tr>
                    <th>Agregado</th>
                    <th>Unid.</th>
                    <th>Parâmetro Principal</th>
                    <th>Indicadores de Ensaio</th>
                    <th>Aplicações Típicas</th>
                    <th>Cotação</th>
                  </tr>
                </thead>
                <tbody>
                  {MATERIALS.map((mat) => (
                    <tr key={mat.slug}>
                      <td className={s.specTableProduct}>
                        <Link href={`/materiais/${mat.slug}`}>{mat.name}</Link>
                      </td>
                      <td className={s.specTableMono}>m³</td>
                      <td className={s.specTableMono}>{mat.comparativeSummary.mainParam}</td>
                      <td className={s.specTableMono}>{mat.comparativeSummary.testIndicators}</td>
                      <td>{mat.comparativeSummary.typicalUses}</td>
                      <td>
                        <Link
                          className={`${s.btn} ${s.btnOutline} ${s.btnSm}`}
                          href={`/contato?material=${mat.slug}#cotacao`}
                        >
                          Cotar
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        eyebrow="Dúvidas Frequentes"
        title="Perguntas técnicas e comerciais sobre nossos agregados."
        aside="Respostas diretas sobre especificações, ensaios laboratoriais e fornecimento em Pirapora e Norte de Minas."
        faqs={CATALOG_FAQS}
      />

      <section className={s.ctaBanner}>
        <div className={`${s.container} ${s.ctaInner}`}>
          <div className={s.ctaCopy}>
            <div className={`${s.eyebrow} ${s.eyebrowLight}`}>Consulta de Disponibilidade</div>
            <h2 className={s.hSection}>Solicite cotação comercial para o volume da sua obra.</h2>
            <p>
              Atendimento ágil via WhatsApp ou formulário estruturado para construtoras,
              concreteiras e obras em Pirapora e região.
            </p>
          </div>
          <div className={s.ctaActions}>
            <a
              className={`${s.btn} ${s.btnPrimary} ${s.btnLg}`}
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar no WhatsApp →
            </a>
            <Link className={`${s.btn} ${s.btnGhostLight} ${s.btnLg}`} href="/contato#cotacao">
              Montar pedido online
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
