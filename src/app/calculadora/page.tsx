import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { UnitConverter } from '@/components/UnitConverter';
import { MATERIALS, formatPtNumber } from '@/data/materials';
import s from '@/styles/site.module.css';

export const metadata: Metadata = {
  title: 'Calculadora m³ ↔ Toneladas',
  description:
    'Converta metros cúbicos (m³) em toneladas e vice-versa para Pó de Pedra, Brita 0, Brita 1, Bica Corrida e Pedra de Mão com os fatores operacionais fixos da Brasil Terra Mineração.'
};

export default function CalculadoraPage() {
  return (
    <>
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
    </>
  );
}
