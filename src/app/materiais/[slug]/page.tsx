import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { MATERIALS, buildWhatsAppUrl, getMaterialBySlug } from '@/data/materials';
import { buildProductSchema } from '@/data/seo';
import s from '@/styles/site.module.css';

export function generateStaticParams() {
  return MATERIALS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mat = getMaterialBySlug(slug);
  if (!mat) return { title: 'Material não encontrado' };
  const extraKeywordsBySlug: Record<string, string[]> = {
    'po-de-pedra': ['pó de pedra', 'pó de pedra Pirapora', 'areia industrial Pirapora'],
    'brita-0': ['brita 0', 'brita 0 Pirapora', 'pedrisco', 'pedrisco Pirapora', 'brita Pirapora'],
    'brita-1': ['brita 1', 'brita 1 Pirapora', 'brita Pirapora', 'pedra britada Pirapora'],
    'bica-corrida': [
      'bica corrida',
      'bica corrida Pirapora',
      'cascalho',
      'cascalho Pirapora',
      'cascalho para estrada Pirapora',
      'cascalho para obra'
    ],
    'pedra-de-mao': ['pedra de mão', 'pedra de mão Pirapora', 'rachão Pirapora', 'pedra para gabião']
  };

  return {
    title: `${mat.name} em Pirapora/MG — Especificações Técnicas e Cotação em m³`,
    description: `${mat.name} (${mat.category}) de Arenito Arcósio da Brasil Terra Mineração em Pirapora/MG. ${mat.heroLead}`,
    keywords: [
      mat.name,
      `${mat.name} Pirapora`,
      `${mat.name} Norte de Minas`,
      `${mat.name} preço m3`,
      `${mat.name} ficha técnica`,
      'brita Pirapora',
      'cascalho Pirapora',
      'Brasil Terra Mineração',
      ...(extraKeywordsBySlug[mat.slug] ?? [])
    ],
    alternates: { canonical: `/materiais/${mat.slug}` },
    openGraph: {
      title: `${mat.name} | Brasil Terra Mineração`,
      description: mat.heroLead,
      images: [{ url: mat.image, width: 1200, height: 900, alt: mat.imageAlt }]
    }
  };
}

export default async function MaterialDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mat = getMaterialBySlug(slug);
  if (!mat) notFound();

  const others = MATERIALS.filter((m) => m.slug !== mat.slug);

  return (
    <>
      <JsonLd data={buildProductSchema(mat)} />
      <section className={s.pageHero}>
        <div className={`${s.container} ${s.pageHeroInner}`}>
          <h1 className={s.hDisplay}>{mat.name}</h1>
          <p className={s.lead}>{mat.heroLead}</p>
        </div>
      </section>

      <section className={s.section}>
        <div className={`${s.container} ${s.productLayout}`}>
          <div className={s.productVisual}>
            <div className={s.productImgWrap}>
              <Image
                src={mat.image}
                alt={mat.imageAlt}
                fill
                priority
                sizes="(max-width: 1020px) 100vw, 560px"
                quality={80}
              />
            </div>
            <div className={s.productVisualBar}>
              <span>{mat.code} · ARENITO ARCÓSIO</span>
              <span>
                {mat.isOriginalPhoto
                  ? 'Amostra original · Brasil Terra'
                  : 'Ref. visual ilustrativa'}
              </span>
            </div>
          </div>

          <div>
            <div className={s.eyebrow}>Ficha de Especificação</div>
            <h2 className={s.hSection}>{mat.overviewTitle}</h2>
            <p className={s.lead} style={{ marginTop: '1rem' }}>
              {mat.overviewText}
            </p>

            <div className={s.datasheetTable}>
              <div className={s.datasheetHead}>
                <span>Parâmetros Físicos Documentados</span>
                <span>UNID.: m³</span>
              </div>
              {mat.datasheet.map((row) => (
                <div key={row.label} className={s.datasheetRow}>
                  <span>{row.label}</span>
                  <strong>{row.value}</strong>
                </div>
              ))}
            </div>

            <div className={s.productCtaBox}>
              <div className={s.productCtaText}>
                <strong>Consultar disponibilidade e volume em m³</strong>
                <span>Atendimento comercial direto — Pirapora e região</span>
              </div>
              <div className={s.productCtaActions}>
                <a
                  className={`${s.btn} ${s.btnPrimary} ${s.productCtaPrimary}`}
                  href={buildWhatsAppUrl(mat.whatsappConsultText)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar no WhatsApp →
                </a>
                <Link
                  className={`${s.btn} ${s.btnOutline}`}
                  href={`/calculadora?material=${mat.slug}`}
                >
                  Calcular m³ ↔ t
                </Link>
                <Link
                  className={`${s.btn} ${s.btnOutline}`}
                  href={`/contato?material=${mat.slug}#cotacao`}
                >
                  Cotar por formulário
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.sectionMist}`}>
        <div className={s.container}>
          <div className={s.sectionHeader}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Aplicações Recomendadas</div>
              <h2 className={s.hSection}>Onde utilizar {mat.name}.</h2>
            </div>
            <p className={s.sectionHeaderAside}>
              Valide sempre a dosagem e a especificação técnica exigida pelo responsável da obra.
            </p>
          </div>

          <div className={s.cardsGrid3}>
            {mat.applications.map((app) => (
              <article key={app.tag} className={s.infoCard}>
                <span className={s.infoCardTag}>{app.tag}</span>
                <h3>{app.title}</h3>
                <p>{app.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.container}>
          <div className={s.sectionHeader}>
            <div className={s.sectionHeaderMain}>
              <div className={s.eyebrow}>Portfólio Completo</div>
              <h2 className={s.hSection}>Outros agregados da linha principal.</h2>
            </div>
          </div>
          <div className={s.otherMaterials}>
            {others.map((o) => (
              <Link key={o.slug} className={s.otherMatLink} href={`/materiais/${o.slug}`}>
                <small>{o.code}</small>
                <strong>{o.name}</strong>
                <span>{o.otherShortSpec}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
