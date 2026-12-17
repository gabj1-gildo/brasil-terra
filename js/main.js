/**
 * Brasil Terra Mineração — Interações Corporativas, Calculadora & Cotação B2B
 */
(function () {
  'use strict';

  // Tabela oficial de fatores operacionais (massa unitária solta - t/m³)
  const BT_MATERIALS = {
    'po-de-pedra': { name: 'Pó de Pedra', factor: 1.5, code: 'BT-01' },
    'brita-0': { name: 'Brita 0', factor: 1.44, code: 'BT-02' },
    'brita-1': { name: 'Brita 1', factor: 1.43, code: 'BT-03' },
    'bica-corrida': { name: 'Bica Corrida', factor: 1.6, code: 'BT-04' },
    'pedra-de-mao': { name: 'Pedra de Mão', factor: null, code: 'BT-05' },
    outro: { name: 'Outra faixa sob consulta', factor: null, code: 'CONSULTA' }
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

  const findMaterialKey = (raw) => {
    const q = (raw || '').trim().toLowerCase();
    if (!q) return null;
    return (
      Object.keys(BT_MATERIALS).find(
        (k) => k === q || BT_MATERIALS[k].name.toLowerCase() === q
      ) || null
    );
  };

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

  // 5. Calculadora Bidirecional m³ ↔ Toneladas (Fator Operacional Fixo)
  const calcWidgets = document.querySelectorAll('[data-converter]');
  if (calcWidgets.length > 0) {
    calcWidgets.forEach((root) => {
      const matBtns = root.querySelectorAll('[data-calc-mat]');
      const m3Input = root.querySelector('[data-calc-m3]');
      const tonInput = root.querySelector('[data-calc-ton]');
      const factorDisplayEl = root.querySelector('[data-calc-factor-display]');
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

      const updateOutputs = () => {
        const mat = BT_MATERIALS[currentKey];
        const factor = mat.factor;
        const m3Val = parsePtNumber(m3Input.value);
        const tonVal = parsePtNumber(tonInput.value);

        if (outName) outName.textContent = mat.name;
        if (outCode) outCode.textContent = mat.code;
        if (outFactor) {
          outFactor.textContent = factor ? `${formatPt(factor, 2)} t/m³` : 'Sob consulta';
        }
        if (factorDisplayEl) {
          factorDisplayEl.textContent = factor ? `${formatPt(factor, 2)} t/m³` : 'Sob consulta';
        }
        if (factorStatusEl) {
          factorStatusEl.textContent = factor
            ? 'Fator fixo operacional Brasil Terra'
            : 'Fator operacional em definição — consulte nossa equipe';
        }

        const hasM3 = Number.isFinite(m3Val) && m3Val >= 0;
        const hasTon = factor !== null && Number.isFinite(tonVal) && tonVal >= 0;

        if (outM3) outM3.textContent = hasM3 ? `${formatPt(m3Val, 2)} m³` : '—';
        if (outTon) {
          outTon.textContent =
            factor === null ? 'Sob consulta' : hasTon ? `${formatPt(tonVal, 2)} t` : '—';
        }

        if (outNote) {
          outNote.textContent =
            factor === null
              ? 'O fator de conversão da Pedra de Mão está em confirmação. Informe o volume desejado em m³ e consulte nossa equipe comercial.'
              : 'Cálculo estimativo baseado na massa unitária solta operacional. O peso real pode variar conforme umidade, compactação e conferência na expedição.';
        }

        const msgLines = [
          'Olá! Vim pelo site da Brasil Terra Mineração (Calculadora m³ ↔ ton) e gostaria de solicitar cotação:',
          '',
          `• Material: ${mat.name}`
        ];
        if (hasM3) msgLines.push(`• Volume estimado: ${formatPt(m3Val, 2)} m³`);
        if (hasTon) msgLines.push(`• Peso estimado: ${formatPt(tonVal, 2)} toneladas`);
        if (factor) msgLines.push(`• Fator operacional: ${formatPt(factor, 2)} t/m³`);

        if (waBtn) {
          waBtn.href =
            'https://wa.me/5538997381090?text=' + encodeURIComponent(msgLines.join('\n'));
        }
        if (formBtn) {
          const qs = new URLSearchParams();
          qs.set('material', currentKey);
          if (hasM3 && m3Val > 0) qs.set('volume', formatInputPt(m3Val));
          formBtn.href = `/contato?${qs.toString()}#cotacao`;
        }
      };

      const recalcFromM3 = () => {
        lastEdited = 'm3';
        const factor = BT_MATERIALS[currentKey].factor;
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
        const factor = BT_MATERIALS[currentKey].factor;
        const ton = parsePtNumber(tonInput.value);
        if (factor && Number.isFinite(ton) && ton >= 0) {
          m3Input.value = formatInputPt(ton / factor);
        } else {
          m3Input.value = '';
        }
        updateOutputs();
      };

      const selectMaterial = (key) => {
        if (!BT_MATERIALS[key]) return;
        currentKey = key;
        const mat = BT_MATERIALS[key];

        matBtns.forEach((btn) => {
          const active = btn.getAttribute('data-calc-mat') === key;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        if (mat.factor === null) {
          tonInput.disabled = true;
          tonInput.value = '';
          tonInput.placeholder = 'Sob consulta';
          lastEdited = 'm3';
          updateOutputs();
        } else {
          tonInput.disabled = false;
          tonInput.placeholder = '0,00';
          if (lastEdited === 'ton' && tonInput.value.trim() !== '') {
            recalcFromTon();
          } else {
            recalcFromM3();
          }
        }
      };

      matBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          selectMaterial(btn.getAttribute('data-calc-mat'));
        });
      });

      m3Input.addEventListener('input', recalcFromM3);
      tonInput.addEventListener('input', recalcFromTon);

      presetBtns.forEach((pBtn) => {
        pBtn.addEventListener('click', () => {
          m3Input.value = pBtn.getAttribute('data-calc-preset');
          recalcFromM3();
        });
      });

      const params = new URLSearchParams(window.location.search);
      const initialKey = findMaterialKey(params.get('material')) || 'po-de-pedra';

      m3Input.value = '10';
      selectMaterial(initialKey);
    });
  }

  // 6. Formulário Estruturado de Cotação Multi-Materiais (m³ ↔ ton vinculado)
  const quoteForm = document.querySelector('[data-quote-form]');
  if (quoteForm) {
    const itemsContainer = quoteForm.querySelector('[data-quote-items]');
    const addItemBtn = quoteForm.querySelector('[data-add-quote-item]');
    const totalM3El = quoteForm.querySelector('[data-quote-total-m3]');
    const totalTonEl = quoteForm.querySelector('[data-quote-total-ton]');
    let rowCounter = 0;

    const MATERIAL_ORDER = [
      'po-de-pedra',
      'brita-0',
      'brita-1',
      'bica-corrida',
      'pedra-de-mao',
      'outro'
    ];

    const syncMaterialAvailability = () => {
      if (!itemsContainer) return;
      const selects = Array.from(itemsContainer.querySelectorAll('[data-item-material]'));
      const selectedValues = selects.map((s) => s.value);

      selects.forEach((selectEl) => {
        const ownVal = selectEl.value;
        Array.from(selectEl.options).forEach((opt) => {
          const usedElsewhere = opt.value !== ownVal && selectedValues.includes(opt.value);
          opt.disabled = usedElsewhere;
        });
      });

      if (addItemBtn) {
        const hasRemaining = MATERIAL_ORDER.some((k) => !selectedValues.includes(k));
        addItemBtn.disabled = !hasRemaining;
        addItemBtn.textContent = hasRemaining
          ? '+ Adicionar outro material'
          : 'Todos os materiais já incluídos';
      }
    };

    const updateRemoveButtonsAndTotals = () => {
      const rows = itemsContainer.querySelectorAll('[data-quote-row]');
      let sumM3 = 0;
      let sumTon = 0;
      let hasAnyM3 = false;
      let hasAnyTon = false;

      rows.forEach((row) => {
        const rmBtn = row.querySelector('[data-remove-item]');
        if (rmBtn) rmBtn.hidden = rows.length <= 1;

        const m3Val = parsePtNumber(row.querySelector('[data-item-m3]').value);
        const tonVal = parsePtNumber(row.querySelector('[data-item-ton]').value);
        if (Number.isFinite(m3Val) && m3Val > 0) {
          sumM3 += m3Val;
          hasAnyM3 = true;
        }
        if (Number.isFinite(tonVal) && tonVal > 0) {
          sumTon += tonVal;
          hasAnyTon = true;
        }
      });

      if (totalM3El) totalM3El.textContent = hasAnyM3 ? `${formatPt(sumM3, 2)} m³` : '0,00 m³';
      if (totalTonEl) totalTonEl.textContent = hasAnyTon ? `${formatPt(sumTon, 2)} t` : '0,00 t';
      syncMaterialAvailability();
    };

    const createQuoteRow = (initialKey = 'po-de-pedra', initialM3 = '') => {
      rowCounter += 1;
      const idx = rowCounter;
      const row = document.createElement('div');
      row.className = 'quote-item-row';
      row.setAttribute('data-quote-row', '');

      row.innerHTML = `
        <div class="form-field">
          <label for="qi-mat-${idx}">Material</label>
          <select id="qi-mat-${idx}" data-item-material required>
            <option value="po-de-pedra">Pó de Pedra · 1,50 t/m³</option>
            <option value="brita-0">Brita 0 · 1,44 t/m³</option>
            <option value="brita-1">Brita 1 · 1,43 t/m³</option>
            <option value="bica-corrida">Bica Corrida · 1,60 t/m³</option>
            <option value="pedra-de-mao">Pedra de Mão · Sob consulta</option>
            <option value="outro">Outra faixa sob consulta</option>
          </select>
        </div>
        <div class="form-field">
          <label for="qi-m3-${idx}">Volume (m³)</label>
          <input id="qi-m3-${idx}" type="text" inputmode="decimal" autocomplete="off" placeholder="0,00" data-item-m3>
        </div>
        <div class="form-field">
          <label for="qi-ton-${idx}">Peso (ton)</label>
          <input id="qi-ton-${idx}" type="text" inputmode="decimal" autocomplete="off" placeholder="0,00" data-item-ton>
        </div>
        <button class="quote-item-remove" type="button" title="Remover material" aria-label="Remover material" data-remove-item>✕</button>
      `;

      const selectEl = row.querySelector('[data-item-material]');
      const m3El = row.querySelector('[data-item-m3]');
      const tonEl = row.querySelector('[data-item-ton]');
      const removeBtn = row.querySelector('[data-remove-item]');

      let rowLastEdited = 'm3';

      const syncFromM3 = () => {
        rowLastEdited = 'm3';
        const mat = BT_MATERIALS[selectEl.value];
        const m3 = parsePtNumber(m3El.value);
        if (mat && mat.factor && Number.isFinite(m3) && m3 >= 0) {
          tonEl.value = formatInputPt(m3 * mat.factor);
        } else {
          tonEl.value = '';
        }
        updateRemoveButtonsAndTotals();
      };

      const syncFromTon = () => {
        rowLastEdited = 'ton';
        const mat = BT_MATERIALS[selectEl.value];
        const ton = parsePtNumber(tonEl.value);
        if (mat && mat.factor && Number.isFinite(ton) && ton >= 0) {
          m3El.value = formatInputPt(ton / mat.factor);
        } else {
          m3El.value = '';
        }
        updateRemoveButtonsAndTotals();
      };

      const handleMaterialChange = () => {
        const mat = BT_MATERIALS[selectEl.value];
        if (!mat || mat.factor === null) {
          tonEl.disabled = true;
          tonEl.value = '';
          tonEl.placeholder = 'Sob consulta';
          rowLastEdited = 'm3';
          updateRemoveButtonsAndTotals();
        } else {
          tonEl.disabled = false;
          tonEl.placeholder = '0,00';
          if (rowLastEdited === 'ton' && tonEl.value.trim() !== '') {
            syncFromTon();
          } else {
            syncFromM3();
          }
        }
      };

      selectEl.value = BT_MATERIALS[initialKey] ? initialKey : 'brita-1';
      if (initialM3) m3El.value = initialM3;

      selectEl.addEventListener('change', handleMaterialChange);
      m3El.addEventListener('input', syncFromM3);
      tonEl.addEventListener('input', syncFromTon);
      removeBtn.addEventListener('click', () => {
        row.remove();
        updateRemoveButtonsAndTotals();
      });

      itemsContainer.appendChild(row);
      handleMaterialChange();
    };

    if (itemsContainer) {
      const params = new URLSearchParams(window.location.search);
      const initKey = findMaterialKey(params.get('material')) || 'po-de-pedra';
      const initVol = (params.get('volume') || '').trim();
      createQuoteRow(initKey, initVol);

      if (addItemBtn) {
        addItemBtn.addEventListener('click', () => {
          const usedKeys = Array.from(
            itemsContainer.querySelectorAll('[data-item-material]')
          ).map((el) => el.value);
          const nextKey = MATERIAL_ORDER.find((k) => !usedKeys.includes(k));
          if (!nextKey) return;
          createQuoteRow(nextKey, '');
        });
      }
    }

    const buildMessage = () => {
      const fd = new FormData(quoteForm);
      const nome = (fd.get('nome') || '').toString().trim();
      const empresa = (fd.get('empresa') || '').toString().trim();
      const logistica = (fd.get('logistica') || '').toString().trim();
      const cidade = (fd.get('cidade') || '').toString().trim();
      const detalhes = (fd.get('detalhes') || '').toString().trim();

      const lines = [
        'Olá! Vim pelo site da Brasil Terra Mineração (Formulário de Cotação) e gostaria de solicitar cotação para os materiais abaixo:',
        ''
      ];

      if (nome) lines.push(`• Solicitante: ${nome}${empresa ? ' (' + empresa + ')' : ''}`);

      if (itemsContainer) {
        const rows = itemsContainer.querySelectorAll('[data-quote-row]');
        lines.push('• Materiais solicitados:');
        let sumM3 = 0;
        let sumTon = 0;

        rows.forEach((row, i) => {
          const key = row.querySelector('[data-item-material]').value;
          const mat = BT_MATERIALS[key] || { name: key, factor: null };
          const m3 = parsePtNumber(row.querySelector('[data-item-m3]').value);
          const ton = parsePtNumber(row.querySelector('[data-item-ton]').value);

          let qtyText = 'volume a definir';
          if (Number.isFinite(m3) && m3 > 0) {
            sumM3 += m3;
            qtyText = `${formatPt(m3, 2)} m³`;
            if (mat.factor && Number.isFinite(ton) && ton > 0) {
              sumTon += ton;
              qtyText += ` (≈ ${formatPt(ton, 2)} t)`;
            }
          }
          lines.push(`  ${i + 1}. ${mat.name} — ${qtyText}`);
        });

        if (rows.length > 1 && sumM3 > 0) {
          let totLine = `• Total consolidado: ${formatPt(sumM3, 2)} m³`;
          if (sumTon > 0) totLine += ` (≈ ${formatPt(sumTon, 2)} t)`;
          lines.push(totLine);
        }
      }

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
        const subject = 'Solicitação de Cotação — Brasil Terra Mineração';
        window.location.href =
          'mailto:brasilterramg16@yahoo.com?subject=' +
          encodeURIComponent(subject) +
          '&body=' +
          encodeURIComponent(msg);
      });
    }
  }
})();
