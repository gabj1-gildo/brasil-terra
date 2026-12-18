import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { UnitConverter } from '@/components/UnitConverter';
import { MATERIALS, formatPtNumber } from '@/data/materials';
import { CALCULATOR_FAQS, buildCalculatorSchema } from '@/data/seo';
import s from '@/styles/site.module.css';

export const metadata: Metadata = {
  title: 'Calculadora m³ para Toneladas de Brita, Pó de Pedra e Bica Corrida',
  description:
    'Calcule quanto pesa 1 m³ de Pó de Pedra (1,50 t), Brita 0 (1,44 t), Brita 1 (1,43 t) e Bica Corrida (1,60 t). Conversor gratuito m³ ↔ toneladas da Brasil Terra Mineração.',
  keywords: [
    'calculadora m3 para toneladas brita',
    'quanto pesa 1 m3 de brita 1',
    'quanto pesa 1 m3 de brita 0',
    'quanto pesa 1 m3 de pó de pedra',
    'quanto pesa 1 m3 de bica corrida',
    'converter toneladas em m3 agregado'
  ],
  alternates: { canonical: '/calculadora' }
};

export default function CalculadoraPage() {
  return (
    <>
      <JsonLd data={buildCalculatorSchema()} />
      <section className={s.pageHero}>
        <div className={`${s.container} ${s.pageHeroInner}`}>
          <h1 className={s.hDisplay}>Calculadora de conversão m³ ↔ Toneladas.</h1>
          <p className={s.lead}>
            Converta instantaneamente volumes em metros cúbicos (m³) para toneladas (t) — ou
            vice-versa — utilizando os fatores operacionais de massa unitária solta da Brasil Terra
            Mineração.
          </p>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionMist}`}>
        <div className={s.container}>
          <Suspense fallback={null}>
            <UnitConverter idPrefix="page-calc" />
          </Suspense>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.container}>
          <div className={s.sectionHeader}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Referência Operacional</div>
              <h2 className={s.hSection}>Tabela de fatores utilizados na Brasil Terra.</h2>
            </div>
            <p className={s.sectionHeaderAside}>
              A comercialização é realizada em metros cúbicos (m³). Utilize os fatores abaixo como
              referência para dimensionamento logístico e orçamentário.
            </p>
          </div>

          <div className={s.tableCard}>
            <div className={s.tableScroll}>
              <table className={s.specTable}>
                <thead>
                  <tr>
                    <th>Material</th>
                    <th>Fator (t/m³)</th>
                    <th>1 m³ equivale a</th>
                    <th>10 toneladas equivalem a</th>
                    <th>Ficha Técnica</th>
                  </tr>
                </thead>
                <tbody>
                  {MATERIALS.map((mat) => (
                    <tr key={mat.slug}>
                      <td className={s.specTableProduct}>{mat.name}</td>
                      <td className={s.specTableMono}>
                        {mat.factor ? `${formatPtNumber(mat.factor)} t/m³` : 'Sob consulta'}
                      </td>
                      <td className={s.specTableMono}>
                        {mat.factor ? `${formatPtNumber(mat.factor)} t` : 'Sob consulta'}
                      </td>
                      <td className={s.specTableMono}>
                        {mat.factor ? `${formatPtNumber(10 / mat.factor)} m³` : 'Consultar equipe'}
                      </td>
                      <td>
                        <Link
                          className={`${s.btn} ${s.btnOutline} ${s.btnSm}`}
                          href={`/materiais/${mat.slug}`}
                        >
                          Ver {mat.name}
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
        eyebrow="Dúvidas sobre Conversão"
        title="Como funciona o cálculo de m³ para toneladas."
        aside="Referências práticas de massa unitária solta aplicadas à programação de obras e logística."
        faqs={CALCULATOR_FAQS}
        mist
      />
    </>
  );
}
