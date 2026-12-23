'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { COMPANY, MATERIALS, buildWhatsAppUrl } from '@/data/materials';
import s from '@/styles/site.module.css';

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <div className={s.topbar}>
        <div className={`${s.container} ${s.topbarInner}`}>
          <div className={s.topbarGroup}>
            <span className={`${s.topbarItem} ${s.topbarBadge}`}>
              <span className={s.topbarDot} aria-hidden="true" />
              Extração Própria · {COMPANY.rockType}
            </span>
            <span className={s.topbarItem}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Abrir localização no Google Maps"
              >
                {COMPANY.addressShort}
              </a>
            </span>
          </div>
          <div className={s.topbarGroup}>
            <span className={s.topbarItem}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp comercial ${COMPANY.phoneDisplay}`}
              >
                {COMPANY.phoneDisplay}
              </a>
            </span>
            <span className={s.topbarItem}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </span>
          </div>
        </div>
      </div>

      <header className={`${s.header} ${scrolled ? s.headerScrolled : ''}`}>
        <div className={`${s.container} ${s.headerInner}`}>
          <Link className={s.brand} href="/" aria-label="Brasil Terra Mineração — Página inicial">
            <Image
              className={s.brandLogo}
              src="/assets/logo.png"
              alt={COMPANY.name}
              width={204}
              height={26}
              priority
              sizes="204px"
            />
          </Link>

          <nav className={s.nav} aria-label="Navegação principal">
            <Link className={`${s.navLink} ${isActive('/') ? s.navLinkActive : ''}`} href="/">
              Início
            </Link>

            <div className={s.navDropdownWrap}>
              <Link
                className={`${s.navLink} ${isActive('/materiais') ? s.navLinkActive : ''}`}
                href="/materiais"
                aria-haspopup="true"
              >
                Materiais
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </Link>
              <div className={s.navDropdown} role="menu">
                {MATERIALS.map((mat) => (
                  <Link
                    key={mat.slug}
                    className={s.dropdownLink}
                    href={`/materiais/${mat.slug}`}
                  >
                    <span className={s.dropdownMeta}>
                      <span className={s.dropdownTitle}>{mat.name}</span>
                      <span className={s.dropdownSub}>{mat.dropdownSubtitle}</span>
                    </span>
                    <span className={s.dropdownCode} aria-hidden="true">→</span>
                  </Link>
                ))}
                <div className={s.dropdownFooter}>
                  <Link href="/materiais">
                    <span>Ver catálogo técnico completo</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>

            <Link
              className={`${s.navLink} ${isActive('/calculadora') ? s.navLinkActive : ''}`}
              href="/calculadora"
            >
              Calculadora
            </Link>
            <Link
              className={`${s.navLink} ${isActive('/qualidade') ? s.navLinkActive : ''}`}
              href="/qualidade"
            >
              Qualidade &amp; Laudos
            </Link>
            <Link
              className={`${s.navLink} ${isActive('/empresa') ? s.navLinkActive : ''}`}
              href="/empresa"
            >
              A Brasil Terra
            </Link>
            <Link
              className={`${s.navLink} ${isActive('/contato') ? s.navLinkActive : ''}`}
              href="/contato"
            >
              Contato
            </Link>
          </nav>

          <div className={s.headerActions}>
            <Link
              className={`${s.btn} ${s.btnOutline} ${s.btnSm} ${s.headerHideTablet}`}
              href="/contato#cotacao"
            >
              Solicitar Cotação
            </Link>
            <a
              className={`${s.btn} ${s.btnPrimary} ${s.btnSm} ${s.headerHideMobile}`}
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar no WhatsApp
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <button
              className={s.menuToggle}
              type="button"
              aria-label="Abrir menu de navegação"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`${s.mobileDrawer} ${drawerOpen ? s.mobileDrawerOpen : ''}`}
        aria-hidden={!drawerOpen}
      >
        <div className={s.mobileBackdrop} onClick={() => setDrawerOpen(false)} />
        <div className={s.mobilePanel} role="dialog" aria-modal="true" aria-label="Menu principal">
          <div className={s.mobileHead}>
            <Image
              src="/assets/logo.png"
              alt={COMPANY.name}
              width={156}
              height={20}
              sizes="156px"
            />
            <button
              className={s.mobileClose}
              type="button"
              aria-label="Fechar menu"
              onClick={() => setDrawerOpen(false)}
            >
              ✕
            </button>
          </div>
          <div className={s.mobileBody}>
            <nav className={s.mobileNav} aria-label="Navegação móvel">
              <Link
                className={`${s.mobileNavLink} ${isActive('/') ? s.mobileNavLinkActive : ''}`}
                href="/"
              >
                Início
              </Link>
              <Link
                className={`${s.mobileNavLink} ${
                  isActive('/materiais') ? s.mobileNavLinkActive : ''
                }`}
                href="/materiais"
              >
                Catálogo de Materiais
              </Link>
              <div className={s.mobileSubnav}>
                {MATERIALS.map((mat) => (
                  <Link key={mat.slug} href={`/materiais/${mat.slug}`}>
                    {pathname === `/materiais/${mat.slug}` ? (
                      <strong>{mat.name}</strong>
                    ) : (
                      mat.name
                    )}
                    <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
              <Link
                className={`${s.mobileNavLink} ${
                  isActive('/calculadora') ? s.mobileNavLinkActive : ''
                }`}
                href="/calculadora"
              >
                Calculadora m³ ↔ t
              </Link>
              <Link
                className={`${s.mobileNavLink} ${
                  isActive('/qualidade') ? s.mobileNavLinkActive : ''
                }`}
                href="/qualidade"
              >
                Qualidade &amp; Laudos
              </Link>
              <Link
                className={`${s.mobileNavLink} ${
                  isActive('/empresa') ? s.mobileNavLinkActive : ''
                }`}
                href="/empresa"
              >
                A Brasil Terra
              </Link>
              <Link
                className={`${s.mobileNavLink} ${
                  isActive('/contato') ? s.mobileNavLinkActive : ''
                }`}
                href="/contato"
              >
                Contato &amp; Cotação
              </Link>
            </nav>
          </div>
          <div className={s.mobileFoot}>
            <div className={s.mobileContact}>
              <span>Atendimento Comercial Direto</span>
              <strong>{COMPANY.phoneDisplay}</strong>
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}
              >
                {COMPANY.addressShort} ↗
              </a>
            </div>
            <a
              className={`${s.btn} ${s.btnPrimary}`}
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Atendimento via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
