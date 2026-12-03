/**
 * nav.js — Navigation latérale commune du portail CNFPC · COIP
 * Usage dans chaque page HTML :
 *   <aside id="coip-sidebar"></aside>
 *   <script src="../nav.js" data-root="../" data-discipline="calip" data-page="ba1"></script>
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

  const LEVEL_META = {
    BA: { label: 'BA — Base (Obligatoire)', badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30', active: 'bg-blue-600 text-white' },
    EL: { label: 'EL — Élémentaire', badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30', active: 'bg-amber-500 text-slate-950' },
    AV: { label: 'AV — Avancé', badge: 'bg-red-500/20 text-red-300 border-red-500/30', active: 'bg-red-600 text-white' }
  };

  // Récupération des paramètres du script
  const currentScript = document.currentScript;
  const ROOT = (currentScript && currentScript.dataset.root) || './';
  const ACTIVE_DISC = ((currentScript && currentScript.dataset.discipline) || '').toLowerCase();
  const ACTIVE_PAGE = ((currentScript && currentScript.dataset.page) || '').toLowerCase();

  let activeFilter = 'ALL';
  const openAccordions = new Set(ACTIVE_DISC ? [ACTIVE_DISC] : []);

  // Gestion localStorage
  function getValidated() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveValidated(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent('coip:progress-updated', { detail: { validated: list } }));
  }

  function toggleValidated(id) {
    const list = getValidated();
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);
    saveValidated(list);
    renderSidebar();
    return idx < 0;
  }

  function resetProgress() {
    if (!confirm('Réinitialiser toute votre progression CALIP ?')) return;
    saveValidated([]);
    renderSidebar();
  }

  // Rendu de la barre latérale
  function renderSidebar() {
    const aside = document.getElementById('coip-sidebar');
    if (!aside) return;

    const validated = new Set(getValidated());
    const calip = COIP_DISCIPLINES.find((d) => d.id === 'calip');
    const baTotal = calip.competences.filter((c) => c.level === 'BA').length;
    const baDone = calip.competences.filter((c) => c.level === 'BA' && validated.has(c.id)).length;
    const allTotal = calip.competences.length;
    const allDone = calip.competences.filter((c) => validated.has(c.id)).length;
    const baPct = Math.round((baDone / baTotal) * 100);
    const coursePassed = baDone === baTotal;

    aside.className =
      'no-print fixed inset-y-0 left-0 z-40 w-72 bg-slate-900 text-slate-100 flex flex-col border-r border-slate-800 transform -translate-x-full lg:translate-x-0 lg:static transition-transform duration-200 ease-out';

    aside.innerHTML = `
      <!-- En-tête -->
      <div class="p-4 border-b border-slate-800">
        <div class="flex items-center justify-between">
          <a href="${ROOT}index.html" class="flex items-center gap-2.5 group">
            <div class="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white text-sm shadow">COIP</div>
            <div>
              <div class="text-sm font-extrabold tracking-tight text-white group-hover:text-blue-300 transition">CNFPC · Classe COIP</div>
              <div class="text-[11px] text-slate-400">Portail des disciplines</div>
            </div>
          </a>
          <button id="coip-close-sidebar" class="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white" aria-label="Fermer le menu">✕</button>
        </div>

        <!-- Bloc progression CALIP -->
        <div class="mt-3 p-3 rounded-xl bg-slate-800/90 border border-slate-700 space-y-2">
          <div class="flex items-center justify-between text-xs">
            <span class="font-semibold text-slate-300">Réussite CALIP (BA)</span>
            <span class="px-2 py-0.5 rounded-full font-bold ${coursePassed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-blue-600/30 text-blue-200'}">
              ${coursePassed ? '✓ Cours réussi !' : `${baDone} / ${baTotal} BA`}
            </span>
          </div>
          <div class="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
            <div class="h-full ${coursePassed ? 'bg-emerald-500' : 'bg-blue-500'} transition-all duration-300" style="width: ${baPct}%"></div>
          </div>
          <div class="flex items-center justify-between text-[11px] text-slate-400">
            <span>Progression globale</span>
            <span class="font-bold text-slate-200">${allDone} / ${allTotal}</span>
          </div>
        </div>
      </div>

      <!-- Navigation principale <ul><li> -->
      <nav class="flex-1 overflow-y-auto p-3" aria-label="Navigation COIP">
        <ul class="space-y-1">
          <li>
            <a href="${ROOT}index.html"
               class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold transition ${
                 !ACTIVE_DISC ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
               }">
              <span>🏠</span>
              <span>Accueil COIP</span>
            </a>
          </li>

          <li class="pt-3 pb-1 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">Disciplines</li>

          ${COIP_DISCIPLINES.map((disc) => {
            const isDiscActive = ACTIVE_DISC === disc.id;
            const isOpen = openAccordions.has(disc.id);
            const hasComps = disc.competences.length > 0;
            const discHref = `${ROOT}${disc.id}/index.html`;

            return `
              <li class="rounded-lg ${isDiscActive ? 'bg-slate-800/70' : ''}">
                <div class="flex items-center justify-between rounded-lg transition ${
                  isDiscActive && ACTIVE_PAGE === 'index'
                    ? 'bg-blue-600 text-white'
                    : isDiscActive
                    ? 'text-white font-semibold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }">
                  <a href="${discHref}" class="flex-1 flex items-center justify-between px-3 py-2 text-sm font-semibold">
                    <span>${disc.sigle}</span>
                    ${!disc.ready ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-normal">Bientôt</span>' : ''}
                  </a>
                  ${
                    hasComps
                      ? `<button type="button" data-toggle-disc="${disc.id}" class="px-2.5 py-2 text-slate-400 hover:text-white transition" aria-expanded="${isOpen}" title="Afficher les compétences">
                           <svg class="w-4 h-4 transform transition-transform ${isOpen ? 'rotate-90' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                           </svg>
                         </button>`
                      : ''
                  }
                </div>

                ${
                  hasComps && isOpen
                    ? `
                  <div class="px-2 pb-2 pt-1.5 space-y-2">
                    <!-- Filtres par niveau -->
                    <div class="grid grid-cols-4 gap-1 px-1">
                      ${['ALL', 'BA', 'EL', 'AV']
                        .map(
                          (lvl) => `
                        <button type="button" data-filter-lvl="${lvl}"
                          class="py-1 rounded text-[11px] font-bold transition ${
                            activeFilter === lvl
                              ? 'bg-slate-100 text-slate-900'
                              : 'bg-slate-800 text-slate-400 hover:text-white'
                          }">
                          ${lvl === 'ALL' ? 'Tous' : lvl}
                        </button>`
                        )
                        .join('')}
                    </div>

                    <!-- Liste des compétences -->
                    <ul class="space-y-1">
                      ${['BA', 'EL', 'AV']
                        .filter((lvl) => activeFilter === 'ALL' || activeFilter === lvl)
                        .map((lvl) => {
                          const items = disc.competences.filter((c) => c.level === lvl);
                          return `
                            <li class="pt-1.5">
                              <div class="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">${LEVEL_META[lvl].label}</div>
                              <ul class="space-y-0.5">
                                ${items
                                  .map((c) => {
                                    const isPageActive = isDiscActive && ACTIVE_PAGE === c.id.toLowerCase();
                                    const done = validated.has(c.id);
                                    return `
                                      <li>
                                        <a href="${ROOT}${disc.id}/${c.id.toLowerCase()}.html"
                                           class="flex items-center gap-2 px-2 py-1.5 rounded-md text-xs transition ${
                                             isPageActive
                                               ? 'bg-blue-600 text-white font-bold shadow-sm'
                                               : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                           }">
                                          <span class="shrink-0 px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                                            isPageActive ? 'bg-white/20 text-white border-white/30' : LEVEL_META[lvl].badge
                                          }">${c.id}</span>
                                          <span class="truncate flex-1" title="${c.title}">${c.title}</span>
                                          ${done ? '<span class="text-emerald-400 font-bold shrink-0" title="Validée">✓</span>' : ''}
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

      <!-- Pied de sidebar -->
      <div class="p-3 border-t border-slate-800 bg-slate-950/60 text-[11px] text-slate-400 flex items-center justify-between">
        <span>Sauvegarde auto active</span>
        <button id="coip-reset-btn" type="button" class="text-slate-400 hover:text-red-400 font-semibold underline">Réinitialiser</button>
      </div>
    `;

    // Événements accordéon, filtres et réinitialisation
    aside.querySelectorAll('[data-toggle-disc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleDisc;
        if (openAccordions.has(id)) openAccordions.delete(id);
        else openAccordions.add(id);
        renderSidebar();
      });
    });

    aside.querySelectorAll('[data-filter-lvl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filterLvl;
        renderSidebar();
      });
    });

    const resetBtn = aside.querySelector('#coip-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', resetProgress);

    const closeBtn = aside.querySelector('#coip-close-sidebar');
    if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);
  }

  // Gestion du tiroir mobile
  function ensureOverlay() {
    let overlay = document.getElementById('coip-sidebar-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'coip-sidebar-overlay';
      overlay.className = 'no-print fixed inset-0 bg-slate-950/60 z-30 hidden lg:hidden';
      overlay.addEventListener('click', closeMobileMenu);
      document.body.appendChild(overlay);
    }
    return overlay;
  }

  function openMobileMenu() {
    const aside = document.getElementById('coip-sidebar');
    const overlay = ensureOverlay();
    if (aside) aside.classList.remove('-translate-x-full');
    overlay.classList.remove('hidden');
  }

  function closeMobileMenu() {
    const aside = document.getElementById('coip-sidebar');
    const overlay = document.getElementById('coip-sidebar-overlay');
    if (aside) aside.classList.add('-translate-x-full');
    if (overlay) overlay.classList.add('hidden');
  }

  // API publique pour les pages de compétences
  window.COIPNav = {
    disciplines: COIP_DISCIPLINES,
    getValidated,
    isValidated: (id) => getValidated().includes(id),
    toggleValidated,
    refresh: renderSidebar,
    openMobileMenu,
    closeMobileMenu
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderSidebar();
    const openBtn = document.getElementById('coip-open-sidebar');
    if (openBtn) openBtn.addEventListener('click', openMobileMenu);
  });
})();