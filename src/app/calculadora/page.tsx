import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { TechChatTriggerButton } from '@/components/TechChatTriggerButton';
import { UnitConverter } from '@/components/UnitConverter';
import { MATERIALS, formatPtNumber } from '@/data/materials';
import { CALCULATOR_FAQS, buildCalculatorSchema, buildFactorsInlineList } from '@/data/seo';
import { getConfiguredMaterialPrices } from '@/data/serverPrices';
import s from '@/styles/site.module.css';

export const metadata: Metadata = {
  title: 'Calculadora m³ ↔ Toneladas e Área da Obra | Brasil Terra Mineração',
  description: `Calcule quantos m³ sua obra precisa (m² × espessura) ou converta m³ ↔ toneladas para ${buildFactorsInlineList('t/m³')} com prévia de valores.`,
  keywords: [
    'calculadora m3 para toneladas brita',
    'calcular m3 de brita por m2',
    'quanto pesa 1 m3 de brita 1',
    'quanto pesa 1 m3 de brita 0',
    'quanto pesa 1 m3 de pó de pedra',
    'quanto pesa 1 m3 de bica corrida'
  ],
  alternates: { canonical: '/calculadora' }
};

export default function CalculadoraPage() {
  const materialPrices = getConfiguredMaterialPrices();

  return (
    <>
      <JsonLd data={buildCalculatorSchema()} />

      <section className={s.contactHero}>
        <div className={`${s.container} ${s.contactHeroInner}`}>
          <div className={s.contactHeroCopy}>
            <div className={`${s.eyebrow} ${s.eyebrowLight}`}>
              Calculadora da Obra · m³ ↔ Toneladas
            </div>
            <h1>Calcule o volume em m³, o peso e a prévia de valor.</h1>
            <p>
              Converta metros cúbicos e toneladas ou descubra quantos m³ sua área precisa (m² ×
              espessura) antes de pedir seu orçamento.
            </p>
          </div>

          <div className={s.contactQuick}>
            <TechChatTriggerButton
              label="Ajuda p/ calcular concreto no Chat"
              variant="primary"
              fullWidth={false}
            />
            <Link className={`${s.btn} ${s.btnGhostLight}`} href="/contato#cotacao">
              Orçamento multi-materiais →
            </Link>
          </div>
        </div>
      </section>

      <section className={`${s.sectionMist} ${s.calcOverlapSection}`}>
        <div className={s.container}>
          <div className={s.calcOverlapWrap}>
            <Suspense fallback={null}>
              <UnitConverter idPrefix="page-calc" prices={materialPrices} />
            </Suspense>
          </div>
        </div>
      </section>

      <section className={s.aboutSectionCompact}>
        <div className={s.container}>
          <div className={s.aboutSectionHeadCompact}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Tabela Rápida de Expedição</div>
              <h2 className={s.aboutIntroTitle}>
                Equivalência prática por caçamba e tonelada.
              </h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Referência rápida dos fatores operacionais da Brasil Terra para dimensionar caminhões
              toco (6 m³) e truck (12 m³).
            </p>
          </div>

          <div className={s.tableCard}>
            <div className={s.tableScroll}>
              <table className={`${s.specTable} ${s.qualSpecTable}`}>
                <thead>
                  <tr>
                    <th>Material</th>
                    <th>Fator (t/m³)</th>
                    <th>Caçamba Toco (6 m³)</th>
                    <th>Caçamba Truck (12 m³)</th>
                    <th>10 Toneladas em m³</th>
                    <th>Ação Rápida</th>
                  </tr>
                </thead>
                <tbody>
                  {MATERIALS.map((mat) => (
                    <tr key={mat.slug}>
                      <td className={s.specTableProduct}>
                        <Link href={`/materiais/${mat.slug}`}>{mat.name}</Link>
                      </td>
                      <td className={s.specTableMono}>
                        {mat.factor ? `${formatPtNumber(mat.factor)} t/m³` : 'Sob consulta'}
                      </td>
                      <td className={s.specTableMono}>
                        {mat.factor ? `~${formatPtNumber(6 * mat.factor)} t` : 'Sob consulta'}
                      </td>
                      <td className={s.specTableMono}>
                        {mat.factor ? `~${formatPtNumber(12 * mat.factor)} t` : 'Sob consulta'}
                      </td>
                      <td className={s.specTableMono}>
                        {mat.factor ? `${formatPtNumber(10 / mat.factor)} m³` : 'Consultar equipe'}
                      </td>
                      <td>
                        <Link
                          className={`${s.btn} ${s.btnOutline} ${s.btnSm}`}
                          href={`/contato?material=${mat.slug}#cotacao`}
                        >
                          Cotar {mat.name} →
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
        compact
      />
    </>
  );
}
