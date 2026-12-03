/**
 * nav.js — Barre latérale unique du portail CNFPC · COIP (CSS pur)
 * À placer à la racine du site (/nav.js)
 */
(function () {
  const STORAGE_KEY = 'calip_coip_validated_v2';

  const CAMIP_COMPETENCES = [
    // ORAL — BA
    { id: 'CAMIP_O_BA1', volet: 'ORAL', level: 'BA', slug: 'oral-ba1', title: 'Écouter un interlocuteur' },
    { id: 'CAMIP_O_BA2', volet: 'ORAL', level: 'BA', slug: 'oral-ba2', title: 'Comprendre des consignes ou des énoncés simples' },
    { id: 'CAMIP_O_BA3', volet: 'ORAL', level: 'BA', slug: 'oral-ba3', title: "Comprendre le sens de l'information délivrée" },
    { id: 'CAMIP_O_BA4', volet: 'ORAL', level: 'BA', slug: 'oral-ba4', title: 'Formuler des questions de compréhension' },
    { id: 'CAMIP_O_BA5', volet: 'ORAL', level: 'BA', slug: 'oral-ba5', title: 'Réagir de manière intelligible' },
    { id: 'CAMIP_O_BA6', volet: 'ORAL', level: 'BA', slug: 'oral-ba6', title: 'Expliciter un problème rencontré' },
    { id: 'CAMIP_O_BA7', volet: 'ORAL', level: 'BA', slug: 'oral-ba7', title: 'Reformuler une situation' },
    { id: 'CAMIP_O_BA8', volet: 'ORAL', level: 'BA', slug: 'oral-ba8', title: 'Reformuler correctement une consigne' },
    { id: 'CAMIP_O_BA9', volet: 'ORAL', level: 'BA', slug: 'oral-ba9', title: 'Exprimer ses opinions, désirs, appréhensions, sentiments' },

    // ORAL — EL
    { id: 'CAMIP_O_EL1', volet: 'ORAL', level: 'EL', slug: 'oral-el1', title: 'Interagir avec un débit lent et bien articulé' },
    { id: 'CAMIP_O_EL2', volet: 'ORAL', level: 'EL', slug: 'oral-el2', title: "Se positionner d'une manière compréhensible par rapport à des propos ou par rapport à un texte lu" },
    { id: 'CAMIP_O_EL3', volet: 'ORAL', level: 'EL', slug: 'oral-el3', title: 'Produire des phrases simples et grammaticalement valables' },

    // ORAL — AV
    { id: 'CAMIP_O_AV1', volet: 'ORAL', level: 'AV', slug: 'oral-av1', title: 'Reformuler correctement un ensemble de consignes' },
    { id: 'CAMIP_O_AV2', volet: 'ORAL', level: 'AV', slug: 'oral-av2', title: 'Parler en interaction et en continu de sujets discutés et travaillés auparavant' },

    // ÉCRIT — BA
    { id: 'CAMIP_E_BA1', volet: 'ECRIT', level: 'BA', slug: 'ecrit-ba1', title: "Comprendre le sens et les informations d'un document" },
    { id: 'CAMIP_E_BA2', volet: 'ECRIT', level: 'BA', slug: 'ecrit-ba2', title: 'Rédiger un document professionnel ou non avec guidance' },
    { id: 'CAMIP_E_BA3', volet: 'ECRIT', level: 'BA', slug: 'ecrit-ba3', title: 'Employer un vocabulaire adéquat' },
    { id: 'CAMIP_E_BA4', volet: 'ECRIT', level: 'BA', slug: 'ecrit-ba4', title: "Engager une démarche de recherche si nécessaire (s'appuyer sur des méthodes de travail)" },

    // ÉCRIT — EL
    { id: 'CAMIP_E_EL1', volet: 'ECRIT', level: 'EL', slug: 'ecrit-el1', title: 'Produire des phrases simples en respectant la syntaxe et la grammaire' },
    { id: 'CAMIP_E_EL2', volet: 'ECRIT', level: 'EL', slug: 'ecrit-el2', title: 'Écrire des textes simples et variés' },

    // ÉCRIT — AV
    { id: 'CAMIP_E_AV1', volet: 'ECRIT', level: 'AV', slug: 'ecrit-av1', title: "Utiliser différentes stratégies de lecture (lecture globale, sélective et détaillée) afin de trouver et de comprendre des informations spécifiques et générales" },
    { id: 'CAMIP_E_AV2', volet: 'ECRIT', level: 'AV', slug: 'ecrit-av2', title: "Comprendre l'implicite au niveau linguistique et lexical" }
  ];

  const TICIP_COMPETENCES = [
    { id: 'TICIP_BA1', level: 'BA', slug: 'ba1', title: 'Adopter une attitude responsable dans l’utilisation des outils interactifs' },
    { id: 'TICIP_BA2', level: 'BA', slug: 'ba2', title: 'S’approprier l’outil informatique' },
    { id: 'TICIP_BA3', level: 'BA', slug: 'ba3', title: 'Maîtriser les bases du traitement de texte' },
    { id: 'TICIP_EL1', level: 'EL', slug: 'el1', title: 'S’informer, se documenter' },
    { id: 'TICIP_AV1', level: 'AV', slug: 'av1', title: 'Communiquer, échanger' }
  ];

  const LUXEM_COMPETENCES = [
    { id: 'LUXEM_BA1', level: 'BA', slug: 'ba1', title: 'Comprendre et utiliser des expressions (mots isolés et phrases simples) familières, quotidiennes et relatives à tout ce qui concerne l’apprenant de près' },
    { id: 'LUXEM_BA2', level: 'BA', slug: 'ba2', title: 'Arriver à formuler une série d’énoncés très simples visant à satisfaire des besoins concrets' },
    { id: 'LUXEM_BA3', level: 'BA', slug: 'ba3', title: 'Maîtriser les formules de politesse' },
    { id: 'LUXEM_BA4', level: 'BA', slug: 'ba4', title: 'Se présenter ou présenter quelqu’un de façon simple' },
    { id: 'LUXEM_BA5', level: 'BA', slug: 'ba5', title: 'Poser et répondre à des questions simples' },
    { id: 'LUXEM_BA6', level: 'BA', slug: 'ba6', title: 'Communiquer de façon simple (débit lent et clair)' },
    { id: 'LUXEM_EL1', level: 'EL', slug: 'el1', title: 'Décrire des personnes, ses conditions de vie et sa situation professionnelle' },
    { id: 'LUXEM_EL2', level: 'EL', slug: 'el2', title: 'Lire et comprendre une courte note, un texte court et simple, une petite annonce' },
    { id: 'LUXEM_AV1', level: 'AV', slug: 'av1', title: 'Rédiger d’une façon compréhensible une courte note, un message' }
  ];

  const COIP_DISCIPLINES = [
    {
      id: 'camip',
      sigle: 'CAMIP',
      nom: 'Communication / Langues',
      ready: true,
      hasVolets: true,
      competences: CAMIP_COMPETENCES
    },
    {
      id: 'calip',
      sigle: 'CALIP',
      nom: 'Calcul / Mathématiques',
      ready: true,
      hasVolets: false,
      competences: [
        { id: 'BA1', level: 'BA', slug: 'ba1', title: 'Utiliser les opérations fondamentales' },
        { id: 'BA2', level: 'BA', slug: 'ba2', title: 'Se situer dans le temps' },
        { id: 'BA3', level: 'BA', slug: 'ba3', title: 'Utiliser des unités appropriées pour représenter des grandeurs' },
        { id: 'BA4', level: 'BA', slug: 'ba4', title: 'Dessiner un plan, des manipulations géométriques simples' },
        { id: 'BA5', level: 'BA', slug: 'ba5', title: "Calculer le périmètre et l'aire (carré, rectangle)" },
        { id: 'BA6', level: 'BA', slug: 'ba6', title: 'Lire des représentations graphiques' },
        { id: 'BA7', level: 'BA', slug: 'ba7', title: 'Résoudre des problèmes simples' },
        { id: 'BA8', level: 'BA', slug: 'ba8', title: 'Concevoir et utiliser la notion de fraction simple' },
        { id: 'EL1', level: 'EL', slug: 'el1', title: 'Comparer les nombres (entiers, décimaux)' },
        { id: 'EL2', level: 'EL', slug: 'el2', title: 'Calculer mentalement (+, −, ×)' },
        { id: 'EL3', level: 'EL', slug: 'el3', title: 'Utiliser des unités pour représenter ou comparer des grandeurs' },
        { id: 'EL4', level: 'EL', slug: 'el4', title: 'Transformer une fraction simple en nombre décimal et réciproquement' },
        { id: 'EL5', level: 'EL', slug: 'el5', title: 'Appliquer les règles de proportionnalité au quotidien' },
        { id: 'EL6', level: 'EL', slug: 'el6', title: 'Résoudre une équation à une inconnue' },
        { id: 'EL7', level: 'EL', slug: 'el7', title: 'Connaître les angles (nul, aigu, droit, obtus, plat, plein)' },
        { id: 'EL8', level: 'EL', slug: 'el8', title: "Construire des figures planes à l'équerre et au compas" },
        { id: 'EL9', level: 'EL', slug: 'el9', title: 'Calculer le volume des solides simples (prismes, cylindres)' },
        { id: 'EL10', level: 'EL', slug: 'el10', title: 'Interpréter des représentations graphiques' },
        { id: 'AV1', level: 'AV', slug: 'av1', title: 'Construire des représentations graphiques' },
        { id: 'AV2', level: 'AV', slug: 'av2', title: 'Résoudre des problèmes complexes combinant différentes connaissances' }
      ]
    },
    {
      id: 'ticip',
      sigle: 'TICIP',
      nom: 'Technologies de l’information (TI1 - BA)',
      ready: true,
      hasVolets: false,
      competences: TICIP_COMPETENCES
    },
    { id: 'ecsip', sigle: 'ECSIP', nom: 'Éducation civique et sociale', ready: false, competences: [] },
    {
      id: 'luxem',
      sigle: 'LUXEM',
      nom: 'Luxembourgeois / LUXIP (LU1 - FN)',
      ready: true,
      hasVolets: false,
      competences: LUXEM_COMPETENCES
    },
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

  const VOLET_LABELS = {
    ORAL: '🗣️ Oral',
    ECRIT: '✍️ Écrit'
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
      // ignore storage errors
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
    if (!confirm('Réinitialiser toute votre progression ?')) return;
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

  function getBadgeCode(c) {
    if (c.volet) return (c.volet === 'ORAL' ? 'O·' : 'E·') + c.level;
    const parts = String(c.id).split('_');
    return parts.length > 1 ? parts[parts.length - 1] : c.id;
  }

  function renderCompList(disc, items, validated) {
    return `
      <ul class="sb-comp-list">
        ${items
          .map(function (c) {
            const slug = String(c.slug || c.id || '').toLowerCase();
            const isPageActive = ACTIVE_DISC === disc.id && ACTIVE_PAGE === slug;
            const done = validated.has(c.id);
            const codeLabel = getBadgeCode(c);
            return `
              <li>
                <a href="${ROOT}${disc.id}/${slug}.html" class="sb-comp-link ${isPageActive ? 'is-active' : ''}">
                  <span class="sb-comp-code lvl-${c.level}">${codeLabel}</span>
                  <span class="sb-comp-title" title="${c.title}">${c.title}</span>
                  ${done ? '<span class="sb-check" title="Validée">✓</span>' : ''}
                </a>
              </li>`;
          })
          .join('')}
      </ul>`;
  }

  function renderDisciplineBody(disc, validated) {
    const comps = Array.isArray(disc.competences) ? disc.competences : [];
    if (disc.hasVolets) {
      return ['ORAL', 'ECRIT']
        .map(function (volet) {
          const voletComps = comps.filter(function (c) { return c.volet === volet; });
          const levelsHtml = ['BA', 'EL', 'AV']
            .filter(function (lvl) { return activeFilter === 'ALL' || activeFilter === lvl; })
            .map(function (lvl) {
              const items = voletComps.filter(function (c) { return c.level === lvl; });
              if (!items.length) return '';
              return `
                <li>
                  <div class="sb-level-title">${LEVEL_LABELS[lvl]}</div>
                  ${renderCompList(disc, items, validated)}
                </li>`;
            })
            .join('');

          if (!levelsHtml) return '';
          return `
            <li>
              <div class="sb-level-title" style="padding-top:0.45rem;font-weight:800;">${VOLET_LABELS[volet]}</div>
              <ul class="sb-comp-list">${levelsHtml}</ul>
            </li>`;
        })
        .join('');
    }

    return ['BA', 'EL', 'AV']
      .filter(function (lvl) { return activeFilter === 'ALL' || activeFilter === lvl; })
      .map(function (lvl) {
        const items = comps.filter(function (c) { return c.level === lvl; });
        if (!items.length) return '';
        return `
          <li>
            <div class="sb-level-title">${LEVEL_LABELS[lvl]}</div>
            ${renderCompList(disc, items, validated)}
          </li>`;
      })
      .join('');
  }

  function renderSidebar() {
    const aside = document.getElementById('coip-sidebar');
    if (!aside) return;

    const validated = new Set(getValidated());
    const allComps = COIP_DISCIPLINES.reduce(function (acc, d) {
      return acc.concat(Array.isArray(d.competences) ? d.competences : []);
    }, []);
    const baTotal = allComps.filter(function (c) { return c.level === 'BA'; }).length;
    const baDone = allComps.filter(function (c) { return c.level === 'BA' && validated.has(c.id); }).length;
    const allTotal = allComps.length;
    const allDone = allComps.filter(function (c) { return validated.has(c.id); }).length;
    const baPct = baTotal > 0 ? Math.round((baDone / baTotal) * 100) : 0;
    const coursePassed = baTotal > 0 && baDone === baTotal;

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
            <span class="sb-progress-label">Socle obligatoire (BA)</span>
            <span class="sb-progress-pill ${coursePassed ? 'is-passed' : ''}">
              ${coursePassed ? '✓ Socle BA validé !' : `${baDone} / ${baTotal} BA`}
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
            const hasComps = Array.isArray(disc.competences) && disc.competences.length > 0;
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

                    <ul class="sb-comp-list">
                      ${renderDisciplineBody(disc, validated)}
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