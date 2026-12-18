import type { Metadata } from 'next';
import Link from 'next/link';
import { COMPANY } from '@/data/materials';
import s from '@/styles/site.module.css';

export const metadata: Metadata = {
  title: 'A Brasil Terra | Pedreira de Arenito Arcósio na BR 496 em Pirapora/MG',
  description:
    'Conheça a Brasil Terra Mineração na Rodovia BR 496, Km 4,5 em Pirapora/MG: extração própria de Arenito Arcósio, britagem primária, cônica, rebritagem e peneiramento classificatório.',
  keywords: [
    'Brasil Terra Mineração Pirapora',
    'pedreira BR 496 Pirapora',
    'britagem Arenito Arcósio MG',
    'fornecedor agregados Norte de Minas'
  ],
  alternates: { canonical: '/empresa' }
};

export default function EmpresaPage() {
  return (
    <>
      <section className={s.pageHero}>
        <div className={`${s.container} ${s.pageHeroInner}`}>
          <h1 className={s.hDisplay}>
            Extração própria, engenharia de britagem e relações duradouras.
          </h1>
          <p className={s.lead}>
            Localizada estrategicamente na Rodovia BR 496 (Km 4,5) em Pirapora/MG, a Brasil Terra
            Mineração fornece agregados minerais de Arenito Arcósio para obras civis, pavimentação e
            infraestrutura regional.
          </p>
        </div>
      </section>

      <section className={s.section}>
        <div className={`${s.container} ${s.splitGrid}`}>
          <div>
            <div className={s.eyebrow}>Quem Somos</div>
            <h2 className={s.hSection}>
              Presença técnica e comercial confiável em cada fase da obra.
            </h2>
            <p className={s.lead} style={{ marginTop: '1.1rem' }}>
              A Brasil Terra Mineração atua de ponta a ponta na extração própria, no beneficiamento
              industrial e no fornecimento direto de agregados minerais.
            </p>
            <p style={{ color: 'var(--slate-600)', marginTop: '1rem' }}>
              Atendemos construtoras, concreteiras, empresas de pavimentação, obras de
              terraplenagem, drenagem e empreendimentos de infraestrutura em Pirapora e região.
            </p>
          </div>

          <div className={s.corporateBox}>
            <div className={s.eyebrow}>Compromisso Corporativo</div>
            <h3 className={s.hCard} style={{ marginBottom: '0.85rem' }}>
              Solidez mineral aliada à transparência comercial.
            </h3>
            <p style={{ color: 'var(--slate-600)', fontSize: '0.94rem' }}>
              Mantemos parâmetros laboratoriais documentados e comunicação direta sobre
              disponibilidade, prazos e condições de retirada ou fornecimento.
            </p>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionNavy}`}>
        <div className={s.container}>
          <div className={s.sectionHeader}>
            <div className={s.sectionHeaderMain}>
              <div className={`${s.eyebrow} ${s.eyebrowLight}`}>Infraestrutura Industrial</div>
              <h2 className={s.hSection}>
                Circuito completo de cominuição e classificação granulométrica.
              </h2>
            </div>
            <p className={s.sectionHeaderAside} style={{ color: 'var(--slate-300)' }}>
              Nossa unidade operacional integra quatro etapas mecânicas após a lavra, assegurando
              controle dimensional desde fragmentos graúdos até o agregado miúdo britado.
            </p>
          </div>

          <div className={s.processGrid}>
            <div className={s.processStep}>
              <div className={s.processNum}>01 · JAZIDA</div>
              <h3>Extração Própria</h3>
              <p>Lavra de Arenito Arcósio com controle de frente de rocha para manter uniformidade litológica.</p>
            </div>
            <div className={s.processStep}>
              <div className={s.processNum}>02 · PRIMÁRIO</div>
              <h3>Britagem Primária</h3>
              <p>Desmonte mecânico inicial dos blocos de rocha e geração controlada de fragmentos graúdos.</p>
            </div>
            <div className={s.processStep}>
              <div className={s.processNum}>03 · SECUNDÁRIO</div>
              <h3>Britagem Cônica</h3>
              <p>Estágio essencial para regularidade geométrica e elevados índices de forma (0,78 a 0,83).</p>
            </div>
            <div className={s.processStep}>
              <div className={s.processNum}>04 · TERCIÁRIO</div>
              <h3>Rebritagem</h3>
              <p>Ajuste fino de granulometria para produção de Brita 0 e Pó de Pedra limpo.</p>
            </div>
            <div className={s.processStep}>
              <div className={s.processNum}>05 · SELEÇÃO</div>
              <h3>Peneiramento Vibratório</h3>
              <p>Peneiramento vibratório classificatório que separa com precisão cada faixa em m³.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionMist}`}>
        <div className={`${s.container} ${s.splitGrid}`}>
          <div>
            <div className={s.eyebrow}>Unidade Operacional</div>
            <h2 className={s.hSection}>Localização logística estratégica na BR 496.</h2>
            <p className={s.lead} style={{ marginTop: '1rem' }}>
              Nossa pedreira e planta de britagem estão situadas na Rodovia BR 496, Km 4,5 (Margem
              Esquerda), facilitando o escoamento rodoviário para Pirapora e região.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.75rem' }}>
              <Link className={`${s.btn} ${s.btnPrimary}`} href="/contato">
                Falar com nossa equipe comercial →
              </Link>
              <a
                className={`${s.btn} ${s.btnOutline}`}
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir localização no Maps ↗
              </a>
            </div>
          </div>

          <div className={s.datasheetTable} style={{ marginTop: 0 }}>
            <div className={s.datasheetHead}>
              <span>Dados Cadastrais &amp; Operacionais</span>
              <span>MG · BRASIL</span>
            </div>
            <div className={s.datasheetRow}>
              <span>Empresa</span>
              <strong>{COMPANY.name}</strong>
            </div>
            <div className={s.datasheetRow}>
              <span>Endereço da Unidade</span>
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
              <span>Município / UF / CEP</span>
              <strong>{COMPANY.addressLine2}</strong>
            </div>
            <div className={s.datasheetRow}>
              <span>Telefone / WhatsApp Comercial</span>
              <strong>{COMPANY.phoneDisplay}</strong>
            </div>
            <div className={s.datasheetRow}>
              <span>E-mail Comercial</span>
              <strong>{COMPANY.email}</strong>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
