import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { buildLocalBusinessSchema, getSiteUrl } from '@/data/seo';
import s from '@/styles/site.module.css';
import './globals.css';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Brasil Terra Mineração | Brita, Pó de Pedra e Agregados Minerais em Pirapora/MG',
    template: '%s | Brasil Terra Mineração'
  },
  description:
    'Pedreira e fornecimento de agregados minerais de Arenito Arcósio em Pirapora/MG (BR 496 Km 4,5). Pó de Pedra, Brita 0, Brita 1, Bica Corrida e Pedra de Mão com laudos técnicos.',
  keywords: [
    'Brasil Terra Mineração',
    'pedreira em Pirapora MG',
    'agregados minerais Pirapora',
    'brita em Pirapora',
    'pó de pedra Pirapora',
    'brita 0 Pirapora',
    'brita 1 Pirapora',
    'bica corrida Pirapora',
    'pedra de mão Pirapora',
    'arenito arcósio',
    'fornecedor de brita Norte de Minas',
    'BR 496 Pirapora'
  ],
  alternates: {
    canonical: '/'
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'Brasil Terra Mineração',
    title: 'Brasil Terra Mineração | Agregados Minerais em Pirapora/MG',
    description:
      'Extração própria de Arenito Arcósio e beneficiamento em múltiplos estágios. Pó de Pedra, Brita 0, Brita 1, Bica Corrida e Pedra de Mão com parâmetros laboratoriais documentados.',
    images: [
      {
        url: '/assets/images/hero-infrastructure.jpg',
        width: 1344,
        height: 756,
        alt: 'Brasil Terra Mineração — Agregados Minerais para Infraestrutura'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brasil Terra Mineração | Agregados Minerais em Pirapora/MG',
    description:
      'Pó de Pedra, Brita 0, Brita 1, Bica Corrida e Pedra de Mão de Arenito Arcósio com atendimento comercial direto.',
    images: ['/assets/images/hero-infrastructure.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1
    }
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: '/assets/favicon.svg'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="preload"
          href="/fonts/plus-jakarta-sans-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/inter-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <JsonLd data={buildLocalBusinessSchema()} />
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
