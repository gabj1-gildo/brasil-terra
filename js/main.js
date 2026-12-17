/**
 * Brasil Terra Mineração — Interações Corporativas & Utilitários B2B
 */
(function () {
  'use strict';

  // 1. Elevação do Header ao rolar a página
  const header = document.querySelector('.header');
  if (header) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  // 2. Menu Mobile Acessível (Drawer)
  const menuBtn = document.querySelector('[data-menu-open]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  const closeTargets = document.querySelectorAll('[data-menu-close]');

  if (menuBtn && drawer) {
    const openMenu = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-open');
      const closeBtn = drawer.querySelector('.mobile-drawer__close');
      if (closeBtn) closeBtn.focus();
    };

    const closeMenu = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
      menuBtn.focus();
    };

    menuBtn.addEventListener('click', openMenu);
    closeTargets.forEach((el) => el.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeMenu();
      }
    });
  }

  // 3. Scroll Reveal Sutil
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Filtro Técnico de Materiais por Aplicação
  const filterBtns = document.querySelectorAll('[data-filter]');
  const materialCards = document.querySelectorAll('[data-material-apps]');

  if (filterBtns.length > 0 && materialCards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-filter');

        filterBtns.forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });

        materialCards.forEach((card) => {
          if (target === 'all') {
            card.classList.remove('is-dimmed', 'is-highlighted');
            return;
          }
          const apps = (card.getAttribute('data-material-apps') || '').split(',');
          const match = apps.includes(target);
          card.classList.toggle('is-highlighted', match);
          card.classList.toggle('is-dimmed', !match);
        });
      });
    });
  }

  // 5. Gerador Estruturado de Solicitação Comercial (WhatsApp & E-mail)
  const quoteForm = document.querySelector('[data-quote-form]');
  if (quoteForm) {
    // Pré-seleciona material via querystring (?material=Brita%201) se existir
    const params = new URLSearchParams(window.location.search);
    const preselectedMaterial = params.get('material');
    if (preselectedMaterial) {
      const select = quoteForm.querySelector('[name="material"]');
      if (select) {
        Array.from(select.options).forEach((opt) => {
          if (opt.value.toLowerCase() === preselectedMaterial.toLowerCase()) {
            select.value = opt.value;
          }
        });
      }
    }

    const buildMessage = () => {
      const fd = new FormData(quoteForm);
      const nome = (fd.get('nome') || '').toString().trim();
      const empresa = (fd.get('empresa') || '').toString().trim();
      const material = (fd.get('material') || '').toString().trim();
      const volume = (fd.get('volume') || '').toString().trim();
      const logistica = (fd.get('logistica') || '').toString().trim();
      const cidade = (fd.get('cidade') || '').toString().trim();
      const detalhes = (fd.get('detalhes') || '').toString().trim();

      const lines = [
        'Olá, equipe comercial da Brasil Terra Mineração.',
        'Gostaria de consultar disponibilidade e condições de fornecimento:',
        ''
      ];

      if (nome) lines.push(`• Solicitante: ${nome}${empresa ? ' (' + empresa + ')' : ''}`);
      if (material) lines.push(`• Material de interesse: ${material}`);
      if (volume) lines.push(`• Volume estimado: ${volume} m³`);
      if (logistica) lines.push(`• Modalidade: ${logistica}`);
      if (cidade) lines.push(`• Local da obra / Cidade: ${cidade}`);
      if (detalhes) lines.push(`• Observações: ${detalhes}`);

      return lines.join('\n');
    };

    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = buildMessage();
      const waUrl = 'https://wa.me/5538997381090?text=' + encodeURIComponent(msg);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });

    const emailBtn = quoteForm.querySelector('[data-send-email]');
    if (emailBtn) {
      emailBtn.addEventListener('click', () => {
        const msg = buildMessage();
        const fd = new FormData(quoteForm);
        const mat = (fd.get('material') || 'Agregados Minerais').toString();
        const subject = `Consulta Comercial — ${mat} | Brasil Terra Mineração`;
        window.location.href =
          'mailto:brasilterramg16@yahoo.com?subject=' +
          encodeURIComponent(subject) +
          '&body=' +
          encodeURIComponent(msg);
      });
    }
  }
})();
