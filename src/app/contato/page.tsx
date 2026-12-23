import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { QuoteForm } from '@/components/QuoteForm';
import { COMPANY, buildWhatsAppUrl } from '@/data/materials';
import { getConfiguredMaterialPrices } from '@/data/serverPrices';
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

const HOW_IT_WORKS = [
  {
    title: 'Monte seu pedido',
    text: 'Escolha os materiais e informe o volume em m³ ou o peso em toneladas.'
  },
  {
    title: 'Veja a prévia de valores',
    text: 'O total estimado à vista (Pix/Dinheiro) e no cartão aparece na hora, antes de enviar.'
  },
  {
    title: 'Confirme com o comercial',
    text: 'Enviamos tudo pronto ao WhatsApp para confirmar estoque, frete e condições.'
  }
];

export default function ContatoPage() {
  const materialPrices = getConfiguredMaterialPrices();

  return (
    <>
      <section className={s.contactHero}>
        <div className={`${s.container} ${s.contactHeroInner}`}>
          <div className={s.contactHeroCopy}>
            <div className={s.eyebrow}>Contato &amp; Orçamento</div>
            <h1>Peça seu orçamento em poucos minutos.</h1>
            <p>
              Monte o pedido, confira a prévia de valores e envie direto ao comercial da pedreira.
            </p>
          </div>

          <div className={s.contactQuick}>
            <a
              className={`${s.btn} ${s.contactQuickWa}`}
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chamar no WhatsApp
            </a>
            <a className={`${s.btn} ${s.btnGhostLight}`} href={COMPANY.phoneHref}>
              Ligar
            </a>
            <a className={`${s.btn} ${s.btnGhostLight}`} href={`mailto:${COMPANY.email}`}>
              E-mail
            </a>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionMist} ${s.contactSection}`} id="cotacao">
        <div className={`${s.container} ${s.contactLayout}`}>
          <aside className={s.contactAside}>
            <div className={s.contactSteps}>
              <div className={s.contactAsideTitle}>Como funciona</div>
              <ol>
                {HOW_IT_WORKS.map((step, idx) => (
                  <li key={step.title}>
                    <span className={s.contactStepNum}>{idx + 1}</span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className={s.contactInfoCard}>
              <div className={s.contactAsideTitle}>Onde estamos</div>

              <a
                className={s.contactInfoRow}
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={s.contactInfoIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>
                  <small>Pedreira / Britagem</small>
                  <strong>{COMPANY.addressLine1}</strong>
                  <em>{COMPANY.addressLine2} · Abrir rota no Maps ↗</em>
                </span>
              </a>

              <a className={s.contactInfoRow} href={COMPANY.phoneHref}>
                <span className={s.contactInfoIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span>
                  <small>Telefone &amp; WhatsApp</small>
                  <strong>{COMPANY.phoneDisplay}</strong>
                  <em>Disponibilidade, volumes e prazos</em>
                </span>
              </a>

              <a className={s.contactInfoRow} href={`mailto:${COMPANY.email}`}>
                <span className={s.contactInfoIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <span>
                  <small>E-mail comercial</small>
                  <strong>{COMPANY.email}</strong>
                  <em>Cotações formais e cadastros</em>
                </span>
              </a>
            </div>
          </aside>

          <div className={s.quoteCard}>
            <div className={s.quoteCardHead}>
              <div>
                <div className={s.eyebrow}>Pedido de cotação</div>
                <h2 className={s.hCard}>Monte seu orçamento</h2>
              </div>
              <span className={s.quoteCardBadge}>Prévia de valores na hora</span>
            </div>
            <Suspense fallback={null}>
              <QuoteForm prices={materialPrices} />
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
              Explore nosso catálogo completo com aplicações recomendadas e indicadores
              laboratoriais.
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
