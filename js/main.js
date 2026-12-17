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
    // Pré-seleciona material e volume via querystring (?material=Brita%201&volume=50) se existirem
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
    const preselectedVolume = params.get('volume');
    if (preselectedVolume) {
      const volInput = quoteForm.querySelector('[name="volume"]');
      if (volInput) volInput.value = preselectedVolume;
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

  // 6. Calculadora Bidirecional m³ ↔ Toneladas (Fatores Operacionais Brasil Terra)
  const calcWidgets = document.querySelectorAll('[data-converter]');
  if (calcWidgets.length > 0) {
    const MATERIALS = {
      'brita-0': {
        name: 'Brita 0',
        factor: 1.44,
        status: 'Fator operacional Brasil Terra',
        code: 'BT-01'
      },
      'brita-1': {
        name: 'Brita 1',
        factor: 1.43,
        status: 'Fator operacional Brasil Terra',
        code: 'BT-02'
      },
      'po-de-pedra': {
        name: 'Pó de Pedra',
        factor: 1.5,
        status: 'Fator operacional Brasil Terra',
        code: 'BT-03'
      },
      'bica-corrida': {
        name: 'Bica Corrida',
        factor: 1.6,
        status: 'Fator operacional Brasil Terra',
        code: 'BT-04'
      },
      'pedra-de-mao': {
        name: 'Pedra de Mão',
        factor: null,
        status: 'Fator sob consulta — informe um fator manual para simular',
        code: 'BT-05'
      }
    };

    const parsePtNumber = (val) => {
      if (val === null || val === undefined) return NaN;
      const cleaned = val.toString().trim().replace(/\s+/g, '').replace(',', '.');
      if (cleaned === '') return NaN;
      return Number(cleaned);
    };

    const formatPt = (num, decimals = 2) => {
      if (!Number.isFinite(num)) return '—';
      return num.toLocaleString('pt-BR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });
    };

    const formatInputPt = (num) => {
      if (!Number.isFinite(num)) return '';
      const rounded = Math.round(num * 100) / 100;
      return rounded.toString().replace('.', ',');
    };

    calcWidgets.forEach((root) => {
      const matBtns = root.querySelectorAll('[data-calc-mat]');
      const m3Input = root.querySelector('[data-calc-m3]');
      const tonInput = root.querySelector('[data-calc-ton]');
      const factorInput = root.querySelector('[data-calc-factor]');
      const resetFactorBtn = root.querySelector('[data-calc-reset-factor]');
      const factorStatusEl = root.querySelector('[data-calc-factor-status]');
      const presetBtns = root.querySelectorAll('[data-calc-preset]');

      const outName = root.querySelector('[data-out-name]');
      const outCode = root.querySelector('[data-out-code]');
      const outFactor = root.querySelector('[data-out-factor]');
      const outM3 = root.querySelector('[data-out-m3]');
      const outTon = root.querySelector('[data-out-ton]');
      const outNote = root.querySelector('[data-out-note]');
      const waBtn = root.querySelector('[data-calc-wa]');
      const formBtn = root.querySelector('[data-calc-form]');

      let currentKey = 'brita-1';
      let lastEdited = 'm3';

      const getActiveFactor = () => {
        const custom = parsePtNumber(factorInput.value);
        return Number.isFinite(custom) && custom > 0 ? custom : null;
      };

      const updateOutputs = () => {
        const mat = MATERIALS[currentKey];
        const factor = getActiveFactor();
        const m3Val = parsePtNumber(m3Input.value);
        const tonVal = parsePtNumber(tonInput.value);

        if (outName) outName.textContent = mat.name;
        if (outCode) outCode.textContent = mat.code;
        if (outFactor) {
          outFactor.textContent = factor ? `${formatPt(factor, 2)} t/m³` : 'Sob consulta';
        }

        const isCustom =
          mat.factor !== null && factor !== null && Math.abs(factor - mat.factor) > 0.001;
        if (resetFactorBtn) resetFactorBtn.hidden = !isCustom;

        if (factorStatusEl) {
          if (mat.factor === null && !factor) {
            factorStatusEl.textContent = mat.status;
          } else if (mat.factor === null && factor) {
            factorStatusEl.textContent = 'Simulação utilizando fator manual informado';
          } else if (isCustom) {
            factorStatusEl.textContent = `Fator personalizado (padrão BT: ${formatPt(mat.factor, 2)} t/m³)`;
          } else {
            factorStatusEl.textContent = mat.status;
          }
        }

        const hasM3 = Number.isFinite(m3Val) && m3Val >= 0;
        const hasTon = Number.isFinite(tonVal) && tonVal >= 0;

        if (outM3) outM3.textContent = hasM3 ? `${formatPt(m3Val, 2)} m³` : '—';
        if (outTon) outTon.textContent = hasTon ? `${formatPt(tonVal, 2)} t` : '—';

        if (outNote) {
          if (mat.factor === null && !factor) {
            outNote.textContent =
              'O fator operacional da Pedra de Mão está em confirmação. Informe um fator manual em t/m³ ao lado para simular ou consulte diretamente nossa equipe comercial.';
          } else {
            outNote.textContent =
              'Cálculo estimativo baseado na massa unitária solta. O peso real pode variar conforme umidade, compactação e conferência na expedição.';
          }
        }

        // Atualiza links de cotação (WhatsApp e Formulário /contato)
        const msgLines = [
          'Olá, equipe comercial da Brasil Terra Mineração.',
          'Fiz uma estimativa na calculadora do site e gostaria de solicitar cotação:',
          '',
          `• Material: ${mat.name}`
        ];
        if (hasM3) msgLines.push(`• Volume estimado: ${formatPt(m3Val, 2)} m³`);
        if (hasTon) msgLines.push(`• Peso estimado: ${formatPt(tonVal, 2)} toneladas`);
        if (factor) msgLines.push(`• Fator considerado: ${formatPt(factor, 2)} t/m³`);

        if (waBtn) {
          waBtn.href =
            'https://wa.me/5538997381090?text=' + encodeURIComponent(msgLines.join('\n'));
        }
        if (formBtn) {
          const qs = new URLSearchParams();
          qs.set('material', mat.name);
          if (hasM3 && m3Val > 0) qs.set('volume', formatInputPt(m3Val));
          formBtn.href = `/contato?${qs.toString()}#cotacao`;
        }
      };

      const recalcFromM3 = () => {
        lastEdited = 'm3';
        const factor = getActiveFactor();
        const m3 = parsePtNumber(m3Input.value);
        if (factor && Number.isFinite(m3) && m3 >= 0) {
          tonInput.value = formatInputPt(m3 * factor);
        } else {
          tonInput.value = '';
        }
        updateOutputs();
      };

      const recalcFromTon = () => {
        lastEdited = 'ton';
        const factor = getActiveFactor();
        const ton = parsePtNumber(tonInput.value);
        if (factor && Number.isFinite(ton) && ton >= 0) {
          m3Input.value = formatInputPt(ton / factor);
        } else {
          m3Input.value = '';
        }
        updateOutputs();
      };

      const selectMaterial = (key) => {
        if (!MATERIALS[key]) return;
        currentKey = key;
        const mat = MATERIALS[key];

        matBtns.forEach((btn) => {
          const active = btn.getAttribute('data-calc-mat') === key;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        factorInput.value = mat.factor !== null ? formatInputPt(mat.factor) : '';
        factorInput.placeholder = mat.factor !== null ? formatInputPt(mat.factor) : 'Ex.: 1,50';

        if (lastEdited === 'ton' && tonInput.value.trim() !== '') {
          recalcFromTon();
        } else {
          recalcFromM3();
        }
      };

      matBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          selectMaterial(btn.getAttribute('data-calc-mat'));
        });
      });

      m3Input.addEventListener('input', recalcFromM3);
      tonInput.addEventListener('input', recalcFromTon);
      factorInput.addEventListener('input', () => {
        if (lastEdited === 'ton') {
          recalcFromTon();
        } else {
          recalcFromM3();
        }
      });

      if (resetFactorBtn) {
        resetFactorBtn.addEventListener('click', () => {
          const mat = MATERIALS[currentKey];
          if (mat.factor !== null) {
            factorInput.value = formatInputPt(mat.factor);
            if (lastEdited === 'ton') recalcFromTon();
            else recalcFromM3();
          }
        });
      }

      presetBtns.forEach((pBtn) => {
        pBtn.addEventListener('click', () => {
          m3Input.value = pBtn.getAttribute('data-calc-preset');
          recalcFromM3();
        });
      });

      // Pré-seleção via querystring (?material=brita-0 ou ?material=Brita%200)
      const params = new URLSearchParams(window.location.search);
      const qMat = (params.get('material') || '').trim().toLowerCase();
      let initialKey = 'brita-1';
      if (qMat) {
        const found = Object.keys(MATERIALS).find(
          (k) => k === qMat || MATERIALS[k].name.toLowerCase() === qMat
        );
        if (found) initialKey = found;
      }

      m3Input.value = '10';
      selectMaterial(initialKey);
    });
  }
})();
