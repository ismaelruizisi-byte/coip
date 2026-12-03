/**
 * nav.js — Barre latérale unique du portail CNFPC · COIP (CSS pur)
 * À placer à la racine du site (/nav.js)
 */
(function () {
  const STORAGE_KEY = 'calip_coip_validated_v2';

  const COIP_DISCIPLINES = [
    { id: 'camip', sigle: 'CAMIP', nom: 'Communication / Langues', ready: false, competences: [] },
    {
      id: 'calip',
      sigle: 'CALIP',
      nom: 'Calcul / Mathématiques',
      ready: true,
      competences: [
        { id: 'BA1', level: 'BA', title: 'Utiliser les opérations fondamentales' },
        { id: 'BA2', level: 'BA', title: 'Se situer dans le temps' },
        { id: 'BA3', level: 'BA', title: 'Utiliser des unités appropriées pour représenter des grandeurs' },
        { id: 'BA4', level: 'BA', title: 'Dessiner un plan, des manipulations géométriques simples' },
        { id: 'BA5', level: 'BA', title: "Calculer le périmètre et l'aire (carré, rectangle)" },
        { id: 'BA6', level: 'BA', title: 'Lire des représentations graphiques' },
        { id: 'BA7', level: 'BA', title: 'Résoudre des problèmes simples' },
        { id: 'BA8', level: 'BA', title: 'Concevoir et utiliser la notion de fraction simple' },
        { id: 'EL1', level: 'EL', title: 'Comparer les nombres (entiers, décimaux)' },
        { id: 'EL2', level: 'EL', title: 'Calculer mentalement (+, −, ×)' },
        { id: 'EL3', level: 'EL', title: 'Utiliser des unités pour représenter ou comparer des grandeurs' },
        { id: 'EL4', level: 'EL', title: 'Transformer une fraction simple en nombre décimal et réciproquement' },
        { id: 'EL5', level: 'EL', title: 'Appliquer les règles de proportionnalité au quotidien' },
        { id: 'EL6', level: 'EL', title: 'Résoudre une équation à une inconnue' },
        { id: 'EL7', level: 'EL', title: 'Connaître les angles (nul, aigu, droit, obtus, plat, plein)' },
        { id: 'EL8', level: 'EL', title: "Construire des figures planes à l'équerre et au compas" },
        { id: 'EL9', level: 'EL', title: 'Calculer le volume des solides simples (prismes, cylindres)' },
        { id: 'EL10', level: 'EL', title: 'Interpréter des représentations graphiques' },
        { id: 'AV1', level: 'AV', title: 'Construire des représentations graphiques' },
        { id: 'AV2', level: 'AV', title: 'Résoudre des problèmes complexes combinant différentes connaissances' }
      ]
    },
    { id: 'ticip', sigle: 'TICIP', nom: 'Technologies de l’information', ready: false, competences: [] },
    { id: 'ecsip', sigle: 'ECSIP', nom: 'Éducation civique et sociale', ready: false, competences: [] },
    { id: 'luxem', sigle: 'LUXEM', nom: 'Luxembourgeois', ready: false, competences: [] },
    { id: 'opact', sigle: 'OPACT', nom: 'Orientation professionnelle', ready: false, competences: [] },
    { id: 'tupre', sigle: 'TUPRE', nom: 'Tutorat / Préparation', ready: false, competences: [] },
    { id: 'apmet', sigle: 'APMET', nom: 'Atelier pratique — Métal', ready: false, competences: [] },
    { id: 'apeco', sigle: 'APECO', nom: 'Atelier pratique — Économie / Commerce', ready: false, competences: [] },
    { id: 'apcou', sigle: 'APCOU', nom: 'Atelier pratique — Couture / Cuisine', ready: false, competences: [] }
  ];

  const LEVEL_LABELS = {
    BA: 'BA — Base (Obligatoire)',
    EL: 'EL — Élémentaire',
    AV: 'AV — Avancé'
  };

  const currentScript = document.currentScript;
  const ROOT = (currentScript && currentScript.dataset.root) || './';
  const ACTIVE_DISC = ((currentScript && currentScript.dataset.discipline) || '').toLowerCase();
  const ACTIVE_PAGE = ((currentScript && currentScript.dataset.page) || '').toLowerCase();

  let activeFilter = 'ALL';
  const openAccordions = new Set(ACTIVE_DISC ? [ACTIVE_DISC] : []);
  let toastTimer = null;

  function getValidated() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveValidated(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      // ignore storage errors in restricted environments
    }
    window.dispatchEvent(new CustomEvent('coip:progress-updated', { detail: { validated: list } }));
  }

  function toggleValidated(id) {
    const list = getValidated();
    const idx = list.indexOf(id);
    const added = idx < 0;
    if (added) list.push(id);
    else list.splice(idx, 1);
    saveValidated(list);
    renderSidebar();
    showToast(added ? '✓ Compétence ' + id + ' validée !' : 'Compétence ' + id + ' retirée des validations.');
    return added;
  }

  function resetProgress() {
    if (!confirm('Réinitialiser toute votre progression CALIP ?')) return;
    saveValidated([]);
    renderSidebar();
    showToast('Progression réinitialisée.');
  }

  function showToast(message) {
    let el = document.getElementById('coip-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'coip-toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2600);
  }

  function renderSidebar() {
    const aside = document.getElementById('coip-sidebar');
    if (!aside) return;

    const validated = new Set(getValidated());
    const calip = COIP_DISCIPLINES.find(function (d) { return d.id === 'calip'; });
    const baTotal = calip.competences.filter(function (c) { return c.level === 'BA'; }).length;
    const baDone = calip.competences.filter(function (c) { return c.level === 'BA' && validated.has(c.id); }).length;
    const allTotal = calip.competences.length;
    const allDone = calip.competences.filter(function (c) { return validated.has(c.id); }).length;
    const baPct = Math.round((baDone / baTotal) * 100);
    const coursePassed = baDone === baTotal;

    aside.innerHTML = `
      <div class="sb-header">
        <div class="sb-brand-row">
          <a href="${ROOT}index.html" class="sb-brand">
            <div class="sb-logo">COIP</div>
            <div>
              <div class="sb-title">CNFPC · Classe COIP</div>
              <div class="sb-subtitle">Portail des disciplines</div>
            </div>
          </a>
          <button id="coip-close-sidebar" type="button" class="sb-close" aria-label="Fermer le menu">✕</button>
        </div>

        <div class="sb-progress">
          <div class="sb-progress-top">
            <span class="sb-progress-label">Réussite CALIP (BA)</span>
            <span class="sb-progress-pill ${coursePassed ? 'is-passed' : ''}">
              ${coursePassed ? '✓ Cours réussi !' : `${baDone} / ${baTotal} BA`}
            </span>
          </div>
          <div class="sb-bar-track">
            <div class="sb-bar-fill ${coursePassed ? 'is-passed' : ''}" style="width: ${baPct}%"></div>
          </div>
          <div class="sb-progress-bottom">
            <span>Progression globale</span>
            <strong>${allDone} / ${allTotal}</strong>
          </div>
        </div>
      </div>

      <nav class="sb-nav" aria-label="Navigation COIP">
        <ul class="sb-list">
          <li>
            <a href="${ROOT}index.html" class="sb-home-link ${!ACTIVE_DISC ? 'is-active' : ''}">
              <span>🏠</span>
              <span>Accueil COIP</span>
            </a>
          </li>

          <li class="sb-section-label">Disciplines</li>

          ${COIP_DISCIPLINES.map(function (disc) {
            const isDiscActive = ACTIVE_DISC === disc.id;
            const isOpen = openAccordions.has(disc.id);
            const hasComps = disc.competences.length > 0;
            const rowClass =
              isDiscActive && ACTIVE_PAGE === 'index'
                ? 'is-active'
                : isDiscActive
                ? 'is-parent'
                : '';

            return `
              <li class="sb-disc-item ${isOpen ? 'is-open' : ''}">
                <div class="sb-disc-row ${rowClass}">
                  <a href="${ROOT}${disc.id}/index.html" class="sb-disc-link">
                    <span>${disc.sigle}</span>
                    ${!disc.ready ? '<span class="sb-soon">Bientôt</span>' : ''}
                  </a>
                  ${
                    hasComps
                      ? `<button type="button" class="sb-chevron-btn" data-toggle-disc="${disc.id}" aria-expanded="${isOpen}" title="Afficher les compétences">
                           <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                           </svg>
                         </button>`
                      : ''
                  }
                </div>

                ${
                  hasComps && isOpen
                    ? `
                  <div class="sb-sub">
                    <div class="sb-filters">
                      ${['ALL', 'BA', 'EL', 'AV']
                        .map(function (lvl) {
                          return `
                        <button type="button" class="sb-filter-btn ${activeFilter === lvl ? 'is-active' : ''}" data-filter-lvl="${lvl}">
                          ${lvl === 'ALL' ? 'Tous' : lvl}
                        </button>`;
                        })
                        .join('')}
                    </div>

                    <ul>
                      ${['BA', 'EL', 'AV']
                        .filter(function (lvl) { return activeFilter === 'ALL' || activeFilter === lvl; })
                        .map(function (lvl) {
                          const items = disc.competences.filter(function (c) { return c.level === lvl; });
                          return `
                            <li>
                              <div class="sb-level-title">${LEVEL_LABELS[lvl]}</div>
                              <ul class="sb-comp-list">
                                ${items
                                  .map(function (c) {
                                    const isPageActive = isDiscActive && ACTIVE_PAGE === c.id.toLowerCase();
                                    const done = validated.has(c.id);
                                    return `
                                      <li>
                                        <a href="${ROOT}${disc.id}/${c.id.toLowerCase()}.html" class="sb-comp-link ${isPageActive ? 'is-active' : ''}">
                                          <span class="sb-comp-code lvl-${lvl}">${c.id}</span>
                                          <span class="sb-comp-title" title="${c.title}">${c.title}</span>
                                          ${done ? '<span class="sb-check" title="Validée">✓</span>' : ''}
                                        </a>
                                      </li>`;
                                  })
                                  .join('')}
                              </ul>
                            </li>`;
                        })
                        .join('')}
                    </ul>
                  </div>`
                    : ''
                }
              </li>`;
          }).join('')}
        </ul>
      </nav>

      <div class="sb-footer">
        <span>Sauvegarde auto active</span>
        <button id="coip-reset-btn" type="button" class="sb-reset-btn">Réinitialiser</button>
      </div>
    `;

    aside.querySelectorAll('[data-toggle-disc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.dataset.toggleDisc;
        if (openAccordions.has(id)) openAccordions.delete(id);
        else openAccordions.add(id);
        renderSidebar();
      });
    });

    aside.querySelectorAll('[data-filter-lvl]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.dataset.filterLvl;
        renderSidebar();
      });
    });

    const resetBtn = aside.querySelector('#coip-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', resetProgress);

    const closeBtn = aside.querySelector('#coip-close-sidebar');
    if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);
  }

  function ensureOverlay() {
    let overlay = document.getElementById('coip-sidebar-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'coip-sidebar-overlay';
      overlay.addEventListener('click', closeMobileMenu);
      document.body.appendChild(overlay);
    }
    return overlay;
  }

  function openMobileMenu() {
    const aside = document.getElementById('coip-sidebar');
    const overlay = ensureOverlay();
    if (aside) aside.classList.add('is-open');
    overlay.classList.add('is-open');
  }

  function closeMobileMenu() {
    const aside = document.getElementById('coip-sidebar');
    const overlay = document.getElementById('coip-sidebar-overlay');
    if (aside) aside.classList.remove('is-open');
    if (overlay) overlay.classList.remove('is-open');
  }

  function initTabs() {
    const buttons = document.querySelectorAll('[data-tab-target]');
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.dataset.tabTarget;
        buttons.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        document.querySelectorAll('.tab-panel').forEach(function (panel) {
          panel.classList.toggle('is-active', panel.id === target);
        });
      });
    });
  }

  window.COIPNav = {
    disciplines: COIP_DISCIPLINES,
    getValidated: getValidated,
    isValidated: function (id) { return getValidated().includes(id); },
    toggleValidated: toggleValidated,
    refresh: renderSidebar,
    showToast: showToast,
    openMobileMenu: openMobileMenu,
    closeMobileMenu: closeMobileMenu
  };

  document.addEventListener('DOMContentLoaded', function () {
    renderSidebar();
    initTabs();
    const openBtn = document.getElementById('coip-open-sidebar');
    if (openBtn) openBtn.addEventListener('click', openMobileMenu);
  });
})();
