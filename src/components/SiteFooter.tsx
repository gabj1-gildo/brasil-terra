import Image from 'next/image';
import Link from 'next/link';
import { COMPANY, MATERIALS, buildWhatsAppUrl } from '@/data/materials';
import s from '@/styles/site.module.css';

export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.container}>
        <div className={s.footerGrid}>
          <div>
            <Link href="/" aria-label={COMPANY.name}>
              <Image
                className={s.footerLogo}
                src="/assets/logo-dark.png"
                alt={COMPANY.name}
                width={186}
                height={24}
                sizes="186px"
              />
            </Link>
            <p className={s.footerAbout}>
              Extração própria de Arenito Arcósio, britagem em múltiplos estágios e fornecimento
              confiável de agregados minerais para construção civil e infraestrutura.
            </p>
          </div>

          <div>
            <h3 className={s.footerHeading}>Institucional</h3>
            <ul className={s.footerList}>
              <li><Link href="/">Início</Link></li>
              <li><Link href="/materiais">Catálogo de Materiais</Link></li>
              <li><Link href="/calculadora">Calculadora m³ ↔ t</Link></li>
              <li><Link href="/qualidade">Qualidade &amp; Laudos Técnicos</Link></li>
              <li><Link href="/empresa">A Brasil Terra</Link></li>
              <li><Link href="/contato">Contato &amp; Cotação</Link></li>
            </ul>
          </div>

          <div>
            <h3 className={s.footerHeading}>Linha Principal</h3>
            <ul className={s.footerList}>
              {MATERIALS.map((mat) => (
                <li key={mat.slug}>
                  <Link href={`/materiais/${mat.slug}`}>{mat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={s.footerHeading}>Canais Comerciais</h3>
            <div className={s.footerContactList}>
              <div>
                <small>Telefone &amp; WhatsApp</small>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp comercial ${COMPANY.phoneDisplay}`}
                >
                  {COMPANY.phoneDisplay}
                </a>
              </div>
              <div>
                <small>E-mail Corporativo</small>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </div>
              <div>
                <small>Unidade Operacional</small>
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Ver localização no Google Maps"
                >
                  {COMPANY.addressLine1}
                  <br />
                  {COMPANY.addressLine2} · Ver no mapa ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className={s.footerBottom}>
          <span>© 2026 {COMPANY.name}. Todos os direitos reservados.</span>
          <span>Pirapora · Minas Gerais · Comercialização em m³ sob consulta comercial.</span>
        </div>
      </div>
    </footer>
  );
}
