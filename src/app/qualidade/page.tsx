import type { Metadata } from 'next';
import Link from 'next/link';
import { MATERIALS, buildWhatsAppUrl } from '@/data/materials';
import s from '@/styles/site.module.css';

export const metadata: Metadata = {
  title: 'Qualidade & Laudos Técnicos (ABNT, DNIT e DNER)',
  description:
    'Laudos laboratoriais Qualytec Engenharia e Solocap dos agregados de Arenito Arcósio da Brasil Terra Mineração: Equivalente de Areia 91,2%, Abrasão Los Angeles e Índice de Forma.',
  keywords: [
    'laudo técnico brita Pirapora',
    'abrasão Los Angeles brita 1',
    'equivalente de areia pó de pedra',
    'ensaio agregados ABNT DNIT'
  ],
  alternates: { canonical: '/qualidade' }
};

export default function QualidadePage() {
  return (
    <>
      <section className={s.pageHero}>
        <div className={`${s.container} ${s.pageHeroInner}`}>
          <h1 className={s.hDisplay}>Qualidade física e dados técnicos documentados.</h1>
          <p className={s.lead}>
            Parâmetros laboratoriais consolidados com referências normativas ABNT, DNIT e DNER para
            apoiar engenheiros, laboratoristas e compradores na especificação segura de agregados.
          </p>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.container}>
          <div className={s.sectionHeader}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Resumo Laboratorial</div>
              <h2 className={s.hSection}>Matriz consolidada de ensaios técnicos.</h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Indicadores extraídos diretamente dos laudos laboratoriais realizados sobre amostras
              da Pedreira Brasil Terra.
            </p>
          </div>

          <div className={s.tableCard}>
            <div className={s.tableScroll}>
              <table className={s.specTable}>
                <thead>
                  <tr>
                    <th>Material</th>
                    <th>Classificação</th>
                    <th>DMC / Composição</th>
                    <th>Módulo de Finura</th>
                    <th>Índice de Forma</th>
                    <th>Desgaste / Pureza / Densidade</th>
                    <th>Fonte Documentada</th>
                  </tr>
                </thead>
                <tbody>
                  {MATERIALS.map((mat) => (
                    <tr key={mat.slug}>
                      <td className={s.specTableProduct}>
                        <Link href={`/materiais/${mat.slug}`}>{mat.name}</Link>
                      </td>
                      <td>{mat.category}</td>
                      <td className={s.specTableMono}>{mat.comparativeSummary.qualityDmc}</td>
                      <td className={s.specTableMono}>{mat.comparativeSummary.qualityMf}</td>
                      <td className={s.specTableMono}>{mat.comparativeSummary.qualityShape}</td>
                      <td className={s.specTableMono}>{mat.comparativeSummary.qualityMetric}</td>
                      <td className={s.specTableSource}>{mat.comparativeSummary.qualitySource}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionMist}`}>
        <div className={`${s.container} ${s.splitGrid}`}>
          <div>
            <div className={s.eyebrow}>Referências de Controle</div>
            <h2 className={s.hSection}>Ensaios alinhados às metodologias ABNT, DNIT e DNER.</h2>
            <p className={s.lead} style={{ marginTop: '1rem' }}>
              Os ensaios laboratoriais disponíveis no acervo técnico da Brasil Terra contemplam
              metodologias normativas da ABNT, DNIT e DNER aplicáveis a cada categoria de agregado e
              finalidade construtiva.
            </p>
          </div>

          <div className={s.corporateBox}>
            <div className={s.eyebrow}>Suporte à Especificação</div>
            <h3 className={s.hCard} style={{ marginBottom: '0.75rem' }}>
              Converse com quem conhece o material de origem.
            </h3>
            <p style={{ color: 'var(--slate-600)', fontSize: '0.92rem', marginBottom: '1.35rem' }}>
              Relacione a exigência do seu traço de concreto, base viária ou projeto de drenagem ao
              agregado mais adequado do nosso portfólio e confirme a disponibilidade atual em m³.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a
                className={`${s.btn} ${s.btnPrimary}`}
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar com especialista via WhatsApp
              </a>
              <Link className={`${s.btn} ${s.btnOutline}`} href="/contato#cotacao">
                Solicitar atendimento
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
