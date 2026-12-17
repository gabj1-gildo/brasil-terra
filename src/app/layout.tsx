import type { Metadata } from 'next';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import s from '@/styles/site.module.css';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Brasil Terra Mineração | Agregados Minerais para Infraestrutura e Construção Civil',
    template: '%s | Brasil Terra Mineração'
  },
  description:
    'Extração própria de Arenito Arcósio e beneficiamento em múltiplos estágios em Pirapora/MG. Pó de Pedra, Brita 0, Brita 1, Bica Corrida e Pedra de Mão com parâmetros técnicos documentados.',
  icons: {
    icon: '/assets/favicon.svg'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
      </head>
      <body>
        <a className={s.skipLink} href="#conteudo">
          Pular para o conteúdo principal
        </a>
        <SiteHeader />
        <main id="conteudo">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
