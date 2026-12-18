import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { QuoteForm } from '@/components/QuoteForm';
import { COMPANY, buildWhatsAppUrl } from '@/data/materials';
import s from '@/styles/site.module.css';

export const metadata: Metadata = {
  title: 'Contato & Orçamento de Brita e Agregados em Pirapora/MG',
  description:
    'Solicite orçamento multi-materiais em m³ e toneladas com a Brasil Terra Mineração. WhatsApp comercial (38) 99738-1090 · Rodovia BR 496 Km 4,5, Pirapora/MG.',
  keywords: [
    'orçamento brita Pirapora',
    'telefone Brasil Terra Mineração',
    'WhatsApp pedreira Pirapora MG',
    'cotação pó de pedra e bica corrida'
  ],
  alternates: { canonical: '/contato' }
};

export default function ContatoPage() {
  return (
    <>
      <section className={s.pageHero}>
        <div className={`${s.container} ${s.pageHeroInner}`}>
          <h1 className={s.hDisplay}>Fale diretamente com o comercial da Brasil Terra.</h1>
          <p className={s.lead}>
            Informe os materiais, volumes em m³ ou peso em toneladas e a aplicação da sua obra.
            Nossa equipe retorna com disponibilidade atual e condições de fornecimento.
          </p>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionMist}`} id="cotacao">
        <div className={`${s.container} ${s.splitGrid} ${s.splitGridStart}`}>
          <div>
            <div className={s.eyebrow}>Canais Oficiais</div>
            <h2 className={s.hSection}>Atendimento objetivo para sua programação de obra.</h2>
            <p style={{ color: 'var(--slate-600)', margin: '0.85rem 0 1.75rem' }}>
              O WhatsApp é nosso canal prioritário para respostas rápidas sobre estoque em pátio,
              retirada na unidade da BR 496 e cotações comerciais.
            </p>

            <div className={s.contactCards}>
              <div className={s.contactChannel}>
                <div className={s.contactIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <small>WhatsApp &amp; Telefone Comercial</small>
                  <strong>
                    <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                      {COMPANY.phoneDisplay}
                    </a>
                  </strong>
                  <p>Canal direto para consulta de disponibilidade, volumes e prazos.</p>
                </div>
              </div>

              <div className={s.contactChannel}>
                <div className={s.contactIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <small>E-mail Comercial</small>
                  <strong>
                    <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                  </strong>
                  <p>Envio de cotações formais, especificações de edital e cadastros.</p>
                </div>
              </div>

              <div className={s.contactChannel}>
                <div className={s.contactIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <small>Endereço da Pedreira / Britagem</small>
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
                  <p>
                    {COMPANY.addressLine2} ·{' '}
                    <a
                      href={COMPANY.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--navy-800)', fontWeight: 600 }}
                    >
                      Abrir rota no Google Maps
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={s.quoteCard}>
            <div className={s.eyebrow}>Solicitação Estruturada</div>
            <h3 className={s.hCard} style={{ marginBottom: '0.4rem' }}>
              Montar pedido de cotação
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--slate-600)', marginBottom: '1.5rem' }}>
              Adicione um ou mais materiais com conversão automática entre m³ e toneladas e envie
              diretamente ao WhatsApp ou e-mail comercial.
            </p>
            <Suspense fallback={null}>
              <QuoteForm />
            </Suspense>
          </div>
        </div>
      </section>

      <section className={s.ctaBanner}>
        <div className={`${s.container} ${s.ctaInner}`}>
          <div className={s.ctaCopy}>
            <div className={`${s.eyebrow} ${s.eyebrowLight}`}>Catálogo Técnico</div>
            <h2 className={s.hSection}>
              Deseja conferir as especificações de cada agregado antes de cotar?
            </h2>
            <p>
              Explore nosso catálogo completo com aplicações recomendadas e indicadores laboratoriais.
            </p>
          </div>
          <div className={s.ctaActions}>
            <Link className={`${s.btn} ${s.btnGhostLight} ${s.btnLg}`} href="/materiais">
              Ver catálogo de materiais →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
