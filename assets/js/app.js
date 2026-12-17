/**
 * Application statique du portail Maître du Jeu — Projet DREAMER
 * Zéro build, 100 % compatible GitHub Pages (racine ou sous-dossier).
 */
(function () {
  "use strict";

  const BASE_PATH = String(window.DREAMER_BASE_PATH || ".").replace(/\/+$/, "");

  const CONFIG = Object.assign(
    {
      siteTitle: "Projet DREAMER",
      siteSubtitle: "Guide Maître du Jeu & Kit Pédagogique EMI",
      lockedTabTitle: "Espace Maître du Jeu (MJ) — Accès restreint",
      accessCode: "DREAMER-MJ",
      accessHint: "",
      githubRepoUrl: "",
      githubBranch: "main",
      institutionLabel: "Éducation aux Médias & Citoyenneté numérique (FWB) • Ateliers jeunes & tout public"
    },
    window.DREAMER_CONFIG || {}
  );

  const STORAGE_KEYS = {
    UNLOCKED_SESSION: "dreamer_mj_unlocked_session_v1",
    UNLOCKED_LOCAL: "dreamer_mj_unlocked_local_v1",
    THEME: "dreamer_mj_theme_v1",
    TASK_PREFIX: "dreamer_mj_tasks_v1_",
    SIDEBAR_COLLAPSED: "dreamer_mj_sidebar_collapsed_v1",
    NAV_SECTIONS: "dreamer_mj_nav_sections_v1"
  };

  const state = {
    manifest: null,
    pagesFlat: [],
    pagesById: {},
    currentPage: null,
    searchCache: null,
    searchFilter: "all",
    tocObserver: null,
    projectionMode: false,
    sidebarCollapsed: false,
    collapsedSections: {}
  };

  // DOM refs
  const els = {
    body: document.body,
    gate: document.getElementById("teacher-gate"),
    gateForm: document.getElementById("gate-form"),
    gateInput: document.getElementById("gate-code-input"),
    gateRemember: document.getElementById("gate-remember-checkbox"),
    gateError: document.getElementById("gate-error"),
    gateHint: document.getElementById("gate-hint"),
    gateStudentSheets: document.getElementById("gate-student-sheets"),
    studentShell: document.getElementById("student-shell"),
    studentBackBtn: document.getElementById("student-back-btn"),
    studentTabs: document.getElementById("student-tabs"),
    studentProjectionBtn: document.getElementById("student-projection-btn"),
    studentPrintBtn: document.getElementById("student-print-btn"),
    studentTeacherBtn: document.getElementById("student-teacher-btn"),
    studentPrintInstitution: document.getElementById("student-print-institution"),
    studentMarkdownBody: document.getElementById("student-markdown-body"),
    appShell: document.getElementById("app-shell"),
    brandTitle: document.getElementById("brand-title"),
    brandSubtitle: document.getElementById("brand-subtitle"),
    sidebar: document.getElementById("sidebar"),
    sidebarNav: document.getElementById("sidebar-nav"),
    sidebarToggle: document.getElementById("sidebar-toggle"),
    sidebarBackdrop: document.getElementById("sidebar-backdrop"),
    toggleAllSectionsBtn: document.getElementById("toggle-all-sections-btn"),
    mainContent: document.getElementById("main-content"),
    homeHero: document.getElementById("home-hero"),
    pageMetaBar: document.getElementById("page-meta-bar"),
    checklistBanner: document.getElementById("checklist-banner"),
    checklistProgressText: document.getElementById("checklist-progress-text"),
    checklistBarFill: document.getElementById("checklist-bar-fill"),
    checklistResetBtn: document.getElementById("checklist-reset-btn"),
    markdownBody: document.getElementById("markdown-body"),
    editBar: document.getElementById("edit-bar"),
    pager: document.getElementById("pager"),
    tocList: document.getElementById("toc-list"),
    tocRail: document.getElementById("toc-rail"),
    printInstitution: document.getElementById("print-institution"),
    printPageBadge: document.getElementById("print-page-badge"),
    searchTrigger: document.getElementById("search-trigger"),
    searchDialog: document.getElementById("search-dialog"),
    searchInput: document.getElementById("search-input"),
    searchCloseBtn: document.getElementById("search-close-btn"),
    searchStatus: document.getElementById("search-status"),
    searchResults: document.getElementById("search-results"),
    projectionBtn: document.getElementById("projection-btn"),
    projectionBar: document.getElementById("projection-bar"),
    projectionExitBtn: document.getElementById("projection-exit-btn"),
    projectionPrintBtn: document.getElementById("projection-print-btn"),
    projectionWarningDialog: document.getElementById("projection-warning-dialog"),
    safeSheetsList: document.getElementById("safe-sheets-list"),
    projCancelBtn: document.getElementById("proj-cancel-btn"),
    projForceBtn: document.getElementById("proj-force-btn"),
    printBtn: document.getElementById("print-btn"),
    themeToggle: document.getElementById("theme-toggle"),
    themeIconSun: document.getElementById("theme-icon-sun"),
    themeIconMoon: document.getElementById("theme-icon-moon"),
    lockBtn: document.getElementById("lock-btn"),
    toast: document.getElementById("toast")
  };

  function init() {
    applyTheme(getInitialTheme());
    restoreSidebarState();
    els.brandTitle.textContent = CONFIG.siteTitle;
    els.brandSubtitle.textContent = CONFIG.siteSubtitle;
    els.printInstitution.textContent = CONFIG.institutionLabel;
    els.studentPrintInstitution.textContent = CONFIG.institutionLabel;
    els.gateHint.textContent = CONFIG.accessHint || "";

    bindEvents();

    if (!CONFIG.accessCode || isUnlocked()) {
      unlockApp(false);
    } else {
      lockApp(false);
    }
    loadManifest();
  }

  /* ---------------- Auth / Anti-spoiler Gate ---------------- */

  function isUnlocked() {
    try {
      return (
        sessionStorage.getItem(STORAGE_KEYS.UNLOCKED_SESSION) === "1" ||
        localStorage.getItem(STORAGE_KEYS.UNLOCKED_LOCAL) === "1"
      );
    } catch (_) {
      return false;
    }
  }

  function unlockApp(remember) {
    try {
      sessionStorage.setItem(STORAGE_KEYS.UNLOCKED_SESSION, "1");
      if (remember) {
        localStorage.setItem(STORAGE_KEYS.UNLOCKED_LOCAL, "1");
      }
    } catch (_) {}

    exitProjectionMode();
    els.body.dataset.locked = "false";
    els.gate.hidden = true;
    els.studentShell.hidden = true;
    els.appShell.hidden = false;

    if (state.manifest) {
      renderGateStudentSheets();
      if (els.body.dataset.locked === "false") {
        renderSidebar();
      }
      handleRouteChange();
    }
  }

  function lockApp(clearStorage) {
    if (clearStorage) {
      try {
        sessionStorage.removeItem(STORAGE_KEYS.UNLOCKED_SESSION);
        localStorage.removeItem(STORAGE_KEYS.UNLOCKED_LOCAL);
      } catch (_) {}
    }
    exitProjectionMode();
    closeMobileSidebar();
    els.body.classList.remove("is-home-page");
    delete els.body.dataset.mood;
    els.body.dataset.locked = "true";
    els.appShell.hidden = true;
    els.studentShell.hidden = true;
    els.gate.hidden = false;
    els.gateInput.value = "";
    els.gateError.hidden = true;
    document.title = CONFIG.lockedTabTitle;
    if (state.manifest) {
      renderGateStudentSheets();
    }
    setTimeout(() => els.gateInput.focus(), 50);
  }

  function getPublicStudentPages() {
    return state.pagesFlat.filter((p) => p.projectable && p.publicStudent);
  }

  function renderGateStudentSheets() {
    if (!els.gateStudentSheets) return;
    const publicSheets = getPublicStudentPages();
    if (!publicSheets.length) {
      els.gateStudentSheets.innerHTML = '<p class="gate-hint">Aucune fiche publique disponible actuellement.</p>';
      return;
    }
    els.gateStudentSheets.innerHTML = publicSheets
      .map(
        (p) =>
          '<a class="gate-student-link" href="#/' +
          encodeURIComponent(p.id) +
          '" data-public-sheet-id="' +
          escapeHtml(p.id) +
          '">' +
          '<span class="gate-student-link-text"><strong>' +
          escapeHtml(p.shortTitle || p.title) +
          "</strong><small>" +
          escapeHtml(p.title) +
          "</small></span>" +
          '<span class="badge badge-student">Ouvrir →</span>' +
          "</a>"
      )
      .join("");
  }

  async function openPublicStudentPage(page) {
    exitProjectionMode();
    els.gate.hidden = true;
    els.appShell.hidden = true;
    els.studentShell.hidden = false;
    els.body.dataset.mood = "student";
    document.title = (page.shortTitle || page.title) + " — Fiche Outil EMI";

    const publicSheets = getPublicStudentPages();
    els.studentTabs.innerHTML = publicSheets
      .map(
        (p) =>
          '<a class="student-tab' +
          (p.id === page.id ? " is-active" : "") +
          '" href="#/' +
          encodeURIComponent(p.id) +
          '">' +
          escapeHtml(p.shortTitle || p.title) +
          "</a>"
      )
      .join("");

    els.studentMarkdownBody.innerHTML = '<p class="loading-state">Chargement de la fiche outil...</p>';
    try {
      const res = await fetch(BASE_PATH + "/" + page.file, { cache: "no-cache" });
      if (!res.ok) throw new Error("Impossible de charger la fiche (" + res.status + ")");
      const rawMd = await res.text();
      const rendered = window.DreamerMarkdown.render(rawMd, { pageId: page.id });
      els.studentMarkdownBody.innerHTML = rendered.html;
      window.scrollTo({ top: 0, behavior: "instant" });
    } catch (err) {
      els.studentMarkdownBody.innerHTML =
        '<div class="callout callout-caution"><div class="callout-header"><span class="callout-title">Erreur de chargement</span></div>' +
        '<div class="callout-body"><p>' +
        escapeHtml(err.message) +
        "</p></div></div>";
    }
  }

  function closePublicStudentView() {
    exitProjectionMode();
    delete els.body.dataset.mood;
    els.studentShell.hidden = true;
    els.gate.hidden = false;
    document.title = CONFIG.lockedTabTitle;
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  /* ---------------- Theme ---------------- */

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    els.themeIconSun.hidden = !isDark;
    els.themeIconMoon.hidden = isDark;
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (_) {}
  }

  /* ---------------- Manifest & Navigation ---------------- */

  async function loadManifest() {
    try {
      const res = await fetch(BASE_PATH + "/content/manifest.json", { cache: "no-cache" });
      if (!res.ok) throw new Error("Impossible de charger content/manifest.json (" + res.status + ")");
      const manifest = await res.json();
      state.manifest = manifest;
      state.pagesFlat = [];
      state.pagesById = {};

      manifest.sections.forEach((sec) => {
        sec.items.forEach((item) => {
          const enriched = Object.assign({}, item, {
            sectionId: sec.id,
            sectionTitle: sec.title
          });
          state.pagesFlat.push(enriched);
          state.pagesById[item.id] = enriched;
        });
      });

      renderGateStudentSheets();
      if (els.body.dataset.locked === "false") {
        renderSidebar();
      }
      handleRouteChange();
    } catch (err) {
      els.markdownBody.innerHTML =
        '<div class="callout callout-caution"><div class="callout-header"><span class="callout-title">Erreur de chargement</span></div>' +
        '<div class="callout-body"><p>' +
        escapeHtml(err.message) +
        "</p><p>Si vous ouvrez <code>index.html</code> directement depuis votre disque dur (protocole <code>file://</code>), " +
        "lancez un petit serveur local ou publiez sur GitHub Pages afin que le navigateur autorise la lecture des fichiers <code>.md</code>.</p></div></div>";
    }
  }

  function renderSidebar() {
    const html = state.manifest.sections
      .map((sec) => {
        const isCollapsed = Boolean(state.collapsedSections[sec.id]);
        const listId = "nav-sec-" + sec.id;
        const itemsHtml = sec.items
          .map((item) => {
            return (
              '<li><a class="nav-link" data-page-id="' +
              item.id +
              '" href="#/' +
              encodeURIComponent(item.id) +
              '">' +
              '<span class="nav-link-title">' +
              escapeHtml(item.shortTitle || item.title) +
              "</span>" +
              '<span class="badge badge-' +
              escapeHtml(item.badgeType || "editorial") +
              '">' +
              escapeHtml(item.badge || "") +
              "</span>" +
              "</a></li>"
            );
          })
          .join("");
        return (
          '<div class="nav-section' +
          (isCollapsed ? " is-collapsed" : "") +
          '" data-section-id="' +
          escapeHtml(sec.id) +
          '">' +
          '<button type="button" class="nav-section-toggle" aria-expanded="' +
          String(!isCollapsed) +
          '" aria-controls="' +
          escapeHtml(listId) +
          '" data-section-toggle="' +
          escapeHtml(sec.id) +
          '">' +
          '<span class="nav-section-heading">' +
          '<svg class="nav-section-chevron" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
          '<span class="nav-section-title">' +
          escapeHtml(sec.title) +
          "</span></span>" +
          '<span class="nav-section-count" aria-hidden="true">' +
          sec.items.length +
          "</span>" +
          "</button>" +
          '<div id="' +
          escapeHtml(listId) +
          '" class="nav-section-body"><div class="nav-section-inner">' +
          '<ul class="nav-list">' +
          itemsHtml +
          "</ul></div></div></div>"
        );
      })
      .join("");
    els.sidebarNav.innerHTML = html;

    els.sidebarNav.querySelectorAll(".nav-section-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const secId = btn.dataset.sectionToggle;
        setSectionCollapsed(secId, !Boolean(state.collapsedSections[secId]));
      });
    });

    updateToggleAllSectionsLabel();
  }

  function setSectionCollapsed(secId, collapsed) {
    state.collapsedSections[secId] = Boolean(collapsed);
    saveCollapsedSections();
    const secEl = els.sidebarNav.querySelector('.nav-section[data-section-id="' + secId + '"]');
    if (secEl) {
      secEl.classList.toggle("is-collapsed", Boolean(collapsed));
      const btn = secEl.querySelector(".nav-section-toggle");
      if (btn) btn.setAttribute("aria-expanded", String(!collapsed));
    }
    updateToggleAllSectionsLabel();
  }

  function toggleAllSections() {
    if (!state.manifest) return;
    const allCollapsed = state.manifest.sections.every((s) => Boolean(state.collapsedSections[s.id]));
    const nextCollapsed = !allCollapsed;
    state.manifest.sections.forEach((s) => {
      state.collapsedSections[s.id] = nextCollapsed;
      const secEl = els.sidebarNav.querySelector('.nav-section[data-section-id="' + s.id + '"]');
      if (secEl) {
        secEl.classList.toggle("is-collapsed", nextCollapsed);
        const btn = secEl.querySelector(".nav-section-toggle");
        if (btn) btn.setAttribute("aria-expanded", String(!nextCollapsed));
      }
    });
    saveCollapsedSections();
    updateToggleAllSectionsLabel();
  }

  function updateToggleAllSectionsLabel() {
    if (!els.toggleAllSectionsBtn || !state.manifest) return;
    const allCollapsed = state.manifest.sections.every((s) => Boolean(state.collapsedSections[s.id]));
    els.toggleAllSectionsBtn.textContent = allCollapsed ? "Tout déplier" : "Tout replier";
  }

  function saveCollapsedSections() {
    try {
      localStorage.setItem(STORAGE_KEYS.NAV_SECTIONS, JSON.stringify(state.collapsedSections));
    } catch (_) {}
  }

  function parseHash() {
    const raw = window.location.hash.replace(/^#\/?/, "");
    if (!raw) {
      return { pageId: state.manifest ? state.manifest.defaultPage : "accueil", anchor: "" };
    }
    const parts = raw.split("#");
    const pageId = decodeURIComponent(parts[0] || "").trim();
    const anchor = decodeURIComponent(parts[1] || "").trim();
    return {
      pageId: pageId || (state.manifest ? state.manifest.defaultPage : "accueil"),
      anchor
    };
  }

  async function handleRouteChange() {
    if (!state.manifest) return;
    const { pageId, anchor } = parseHash();

    // En mode verrouillé, autoriser uniquement les fiches outils publiques (sans spoiler)
    if (els.body.dataset.locked === "true") {
      const requested = state.pagesById[pageId];
      if (window.location.hash && requested && requested.projectable && requested.publicStudent) {
        await openPublicStudentPage(requested);
      } else {
        closePublicStudentView();
      }
      return;
    }

    const page = state.pagesById[pageId] || state.pagesById[state.manifest.defaultPage];
    if (!page) return;

    const isSamePage = state.currentPage && state.currentPage.id === page.id;
    if (!isSamePage) {
      await loadPage(page);
    }

    if (anchor) {
      scrollToAnchor(anchor);
    } else if (!isSamePage) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  const KERNEL_MOOD_PAGES = new Set([
    "nooiverse-leaks",
    "nooiverse-code-opsec-folklore",
    "nooiverse-m0l0ns-lexique",
    "nooiverse-m0l0ns-dialogues"
  ]);

  function getPageMood(page) {
    if (!page) return "editorial";
    if (KERNEL_MOOD_PAGES.has(page.id)) return "kernel";
    if (page.sectionId === "nooiverse") return "nooiverse";
    if (page.sectionId === "folklore") return "folklore";
    if (page.sectionId === "mj") return "mj";
    if (page.sectionId === "emi") return "emi";
    if (page.sectionId === "fiches") return "student";
    return "editorial";
  }

  function getDossierCode(page) {
    const prefixMap = {
      depart: "IDX",
      nooiverse: KERNEL_MOOD_PAGES.has(page.id) ? "M0L0N" : "NOO",
      mj: "MJ",
      emi: "EMI",
      folklore: "FLK",
      fiches: "ELV",
      edition: "SYS"
    };
    const prefix = prefixMap[page.sectionId] || "DOC";
    const sec = state.manifest && state.manifest.sections.find((s) => s.id === page.sectionId);
    const idx = sec ? sec.items.findIndex((i) => i.id === page.id) + 1 : 1;
    return prefix + "-" + String(idx).padStart(2, "0");
  }

  async function loadPage(page) {
    state.currentPage = page;
    closeMobileSidebar();
    updateActiveNav(page.id);
    const isHome = page.id === "accueil";
    const mood = getPageMood(page);
    const dossierCode = getDossierCode(page);
    els.body.classList.toggle("is-home-page", isHome);
    els.body.dataset.mood = mood;
    const articleContainer = document.getElementById("article-container");
    if (articleContainer) {
      articleContainer.dataset.dossierCode = "CODEX // " + dossierCode;
      articleContainer.dataset.mood = mood;
    }
    if (els.homeHero) {
      els.homeHero.hidden = !isHome;
    }
    document.title = page.title + " — " + CONFIG.siteTitle;
    els.printPageBadge.textContent = dossierCode + " • " + (page.badge || "") + (page.duration ? " • " + page.duration : "");

    // Meta bar façon bordereau de dossier déclassifié
    const projPill = page.projectable
      ? '<span class="meta-pill meta-pill-safe">✓ Projetable (sans spoiler)</span>'
      : mood === "kernel"
        ? '<span class="meta-pill meta-pill-kernel">⚡ Canal intercepté • Usage MJ</span>'
        : '<span class="meta-pill meta-pill-mj">🔒 Dossier MJ uniquement</span>';
    els.pageMetaBar.innerHTML =
      '<span class="meta-code">' +
      escapeHtml(dossierCode) +
      "</span>" +
      '<span class="meta-section">' +
      escapeHtml(page.sectionTitle) +
      "</span>" +
      '<span class="badge badge-' +
      escapeHtml(page.badgeType || "editorial") +
      '">' +
      escapeHtml(page.badge || "") +
      "</span>" +
      (page.duration ? '<span class="meta-duration">' + escapeHtml(page.duration) + "</span>" : "") +
      projPill;

    els.markdownBody.innerHTML = '<p class="loading-state">Chargement de la fiche...</p>';

    try {
      const res = await fetch(BASE_PATH + "/" + page.file, { cache: "no-cache" });
      if (!res.ok) throw new Error("Fichier introuvable : " + page.file);
      const rawMd = await res.text();
      const rendered = window.DreamerMarkdown.render(rawMd, { pageId: page.id });
      els.markdownBody.innerHTML = rendered.html;

      setupChecklists(page.id, rendered.taskCount);
      setupCopyButtons();
      renderToc(rendered.headings, page.id);
      renderEditBar(page);
      renderPager(page.id);
    } catch (err) {
      els.markdownBody.innerHTML =
        '<div class="callout callout-caution"><div class="callout-header"><span class="callout-title">Impossible d\'afficher cette fiche</span></div>' +
        '<div class="callout-body"><p>' +
        escapeHtml(err.message) +
        "</p></div></div>";
      els.checklistBanner.hidden = true;
      els.tocList.innerHTML = "";
    }
  }

  function updateActiveNav(pageId) {
    const activePage = state.pagesById[pageId];
    if (activePage && state.collapsedSections[activePage.sectionId]) {
      setSectionCollapsed(activePage.sectionId, false);
    }
    els.sidebarNav.querySelectorAll(".nav-link").forEach((link) => {
      const active = link.dataset.pageId === pageId;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  /* ---------------- Checklists (localStorage) ---------------- */

  function setupChecklists(pageId, taskCount) {
    const checkboxes = els.markdownBody.querySelectorAll(".task-checkbox");
    if (!checkboxes.length || taskCount === 0) {
      els.checklistBanner.hidden = true;
      return;
    }

    const storageKey = STORAGE_KEYS.TASK_PREFIX + pageId;
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    } catch (_) {
      saved = {};
    }

    checkboxes.forEach((cb) => {
      const idx = cb.dataset.taskIndex;
      if (typeof saved[idx] === "boolean") {
        cb.checked = saved[idx];
      }
      cb.closest(".task-list-item").classList.toggle("is-checked", cb.checked);

      cb.addEventListener("change", () => {
        cb.closest(".task-list-item").classList.toggle("is-checked", cb.checked);
        saved[idx] = cb.checked;
        try {
          localStorage.setItem(storageKey, JSON.stringify(saved));
        } catch (_) {}
        updateChecklistProgress(checkboxes);
      });
    });

    els.checklistBanner.hidden = false;
    updateChecklistProgress(checkboxes);
  }

  function updateChecklistProgress(checkboxes) {
    const total = checkboxes.length;
    let done = 0;
    checkboxes.forEach((cb) => {
      if (cb.checked) done++;
    });
    const pct = total ? Math.round((done / total) * 100) : 0;
    els.checklistProgressText.textContent = done + " / " + total + " (" + pct + " %)";
    els.checklistBarFill.style.width = pct + "%";
  }

  function resetCurrentChecklists() {
    if (!state.currentPage) return;
    const checkboxes = els.markdownBody.querySelectorAll(".task-checkbox");
    if (!checkboxes.length) return;
    checkboxes.forEach((cb) => {
      cb.checked = false;
      cb.closest(".task-list-item").classList.remove("is-checked");
    });
    try {
      localStorage.removeItem(STORAGE_KEYS.TASK_PREFIX + state.currentPage.id);
    } catch (_) {}
    updateChecklistProgress(checkboxes);
    showToast("Cases de préparation réinitialisées.");
  }

  /* ---------------- Copy Buttons ---------------- */

  function setupCopyButtons() {
    els.markdownBody.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const target = btn.dataset.copyTarget;
        let text = "";
        if (target === "callout") {
          const body = btn.closest(".callout").querySelector(".callout-body");
          text = body ? body.innerText.trim() : "";
        } else if (target === "code") {
          const code = btn.closest(".code-block").querySelector("pre code");
          text = code ? code.innerText : "";
        }
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
          const orig = btn.textContent;
          btn.textContent = "Copié ✓";
          btn.classList.add("is-copied");
          showToast("Texte copié dans le presse-papier.");
          setTimeout(() => {
            btn.textContent = orig;
            btn.classList.remove("is-copied");
          }, 1800);
        } catch (_) {
          showToast("Copie automatique impossible — sélectionnez le texte manuellement.");
        }
      });
    });
  }

  /* ---------------- Table of Contents ---------------- */

  function renderToc(headings, pageId) {
    if (state.tocObserver) {
      state.tocObserver.disconnect();
      state.tocObserver = null;
    }

    if (!headings.length) {
      els.tocList.innerHTML = '<li class="toc-empty">Aucune sous-section</li>';
      return;
    }

    els.tocList.innerHTML = headings
      .map(
        (h) =>
          '<li class="toc-item toc-level-' +
          h.level +
          '"><a href="#/' +
          encodeURIComponent(pageId) +
          "#" +
          encodeURIComponent(h.id) +
          '" data-toc-id="' +
          escapeHtml(h.id) +
          '">' +
          escapeHtml(h.text) +
          "</a></li>"
      )
      .join("");

    if ("IntersectionObserver" in window) {
      const headingEls = headings
        .map((h) => document.getElementById(h.id))
        .filter(Boolean);
      state.tocObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              els.tocList.querySelectorAll("a").forEach((a) => {
                a.classList.toggle("is-active", a.dataset.tocId === entry.target.id);
              });
            }
          });
        },
        { rootMargin: "-80px 0px -70% 0px", threshold: 0.1 }
      );
      headingEls.forEach((el) => state.tocObserver.observe(el));
    }
  }

  function scrollToAnchor(anchorId) {
    const target = document.getElementById(anchorId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ---------------- Edit on GitHub & Pager ---------------- */

  function renderEditBar(page) {
    const repo = (CONFIG.githubRepoUrl || "").trim().replace(/\/+$/, "");
    const branch = (CONFIG.githubBranch || "main").trim();
    const filePath = page.file;

    if (repo) {
      const editUrl = repo + "/edit/" + encodeURIComponent(branch) + "/" + filePath;
      els.editBar.innerHTML =
        '<div class="edit-meta">Fichier source : <code>' +
        escapeHtml(filePath) +
        "</code></div>" +
        '<a class="btn btn-sm btn-outline" href="' +
        escapeHtml(editUrl) +
        '" target="_blank" rel="noopener noreferrer">✏️ Modifier cette page sur GitHub (.md)</a>';
    } else {
      els.editBar.innerHTML =
        '<div class="edit-meta">Fichier source : <code>' +
        escapeHtml(filePath) +
        "</code></div>" +
        '<a class="btn btn-sm btn-ghost" href="#/guide-edition">⚙️ Configurer le bouton « Modifier sur GitHub »</a>';
    }
  }

  function renderPager(pageId) {
    const idx = state.pagesFlat.findIndex((p) => p.id === pageId);
    const prev = idx > 0 ? state.pagesFlat[idx - 1] : null;
    const next = idx >= 0 && idx < state.pagesFlat.length - 1 ? state.pagesFlat[idx + 1] : null;

    let html = "";
    if (prev) {
      html +=
        '<a class="pager-link pager-prev" href="#/' +
        encodeURIComponent(prev.id) +
        '"><small>← Précédent</small><strong>' +
        escapeHtml(prev.shortTitle || prev.title) +
        "</strong></a>";
    } else {
      html += "<span></span>";
    }
    if (next) {
      html +=
        '<a class="pager-link pager-next" href="#/' +
        encodeURIComponent(next.id) +
        '"><small>Suivant →</small><strong>' +
        escapeHtml(next.shortTitle || next.title) +
        "</strong></a>";
    }
    els.pager.innerHTML = html;
  }

  /* ---------------- Full-Text Search ---------------- */

  async function ensureSearchIndex() {
    if (state.searchCache) return state.searchCache;
    els.searchStatus.textContent = "Indexation des fiches Markdown...";
    const docs = await Promise.all(
      state.pagesFlat.map(async (page) => {
        try {
          const res = await fetch(BASE_PATH + "/" + page.file);
          const raw = res.ok ? await res.text() : "";
          const plain = window.DreamerMarkdown.stripMarkdown(raw);
          return {
            page,
            titleNorm: normalizeForSearch(page.title + " " + (page.shortTitle || "")),
            tagsNorm: normalizeForSearch((page.tags || []).join(" ")),
            bodyPlain: plain,
            bodyNorm: normalizeForSearch(plain)
          };
        } catch (_) {
          return {
            page,
            titleNorm: normalizeForSearch(page.title),
            tagsNorm: normalizeForSearch((page.tags || []).join(" ")),
            bodyPlain: "",
            bodyNorm: ""
          };
        }
      })
    );
    state.searchCache = docs;
    return docs;
  }

  function normalizeForSearch(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  async function runSearch() {
    const docs = await ensureSearchIndex();
    const rawQuery = els.searchInput.value.trim();
    const normQuery = normalizeForSearch(rawQuery);
    const terms = normQuery.split(/\s+/).filter(Boolean);

    const filteredDocs = docs.filter((d) => {
      if (state.searchFilter === "all") return true;
      return d.page.sectionId === state.searchFilter;
    });

    if (!terms.length) {
      els.searchStatus.textContent = filteredDocs.length + " fiches disponibles";
      els.searchResults.innerHTML = filteredDocs
        .slice(0, 8)
        .map((d) => renderSearchItem(d.page, d.bodyPlain.slice(0, 140) + "...", []))
        .join("");
      return;
    }

    const scored = [];
    filteredDocs.forEach((doc) => {
      let score = 0;
      let allMatch = true;
      terms.forEach((t) => {
        const inTitle = doc.titleNorm.includes(t);
        const inTags = doc.tagsNorm.includes(t);
        const inBody = doc.bodyNorm.includes(t);
        if (!inTitle && !inTags && !inBody) {
          allMatch = false;
        } else {
          if (inTitle) score += 12;
          if (inTags) score += 7;
          if (inBody) score += 3;
        }
      });
      if (allMatch) {
        scored.push({ doc, score });
      }
    });

    scored.sort((a, b) => b.score - a.score);
    els.searchStatus.textContent =
      scored.length === 0
        ? "Aucun résultat pour « " + rawQuery + " »"
        : scored.length + " résultat" + (scored.length > 1 ? "s" : "") + " trouvé" + (scored.length > 1 ? "s" : "");

    if (!scored.length) {
      els.searchResults.innerHTML =
        '<p class="search-empty">Essayez un autre mot-clé : <em>TINAG</em>, <em>Namur</em>, <em>3 verrous</em>, <em>RGPD</em>, <em>Kernel</em>, <em>biais</em>.</p>';
      return;
    }

    els.searchResults.innerHTML = scored
      .map(({ doc }) => {
        const snippet = buildSnippet(doc.bodyPlain, doc.bodyNorm, terms[0]);
        return renderSearchItem(doc.page, snippet, terms);
      })
      .join("");
  }

  function buildSnippet(plain, norm, firstTerm) {
    const idx = norm.indexOf(firstTerm);
    if (idx === -1) return plain.slice(0, 155) + (plain.length > 155 ? "..." : "");
    const start = Math.max(0, idx - 55);
    const end = Math.min(plain.length, idx + 125);
    return (start > 0 ? "..." : "") + plain.slice(start, end) + (end < plain.length ? "..." : "");
  }

  function highlightTerms(text, terms) {
    let safe = escapeHtml(text);
    if (!terms.length) return safe;
    // Highlight accent-sensitive best-effort on escaped text
    terms.forEach((term) => {
      if (term.length < 2) return;
      const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp("(" + escapedTerm + ")", "gi");
      safe = safe.replace(re, "<mark>$1</mark>");
    });
    return safe;
  }

  function renderSearchItem(page, snippet, terms) {
    return (
      '<a class="search-result-item" href="#/' +
      encodeURIComponent(page.id) +
      '">' +
      '<div class="search-result-top">' +
      "<strong>" +
      highlightTerms(page.title, terms) +
      "</strong>" +
      '<span class="badge badge-' +
      escapeHtml(page.badgeType || "editorial") +
      '">' +
      escapeHtml(page.badge || "") +
      "</span>" +
      "</div>" +
      '<p class="search-result-snippet">' +
      highlightTerms(snippet, terms) +
      "</p>" +
      "</a>"
    );
  }

  function openSearch() {
    if (els.body.dataset.locked === "true") return;
    if (!els.searchDialog.open) {
      els.searchDialog.showModal();
    }
    els.searchInput.focus();
    els.searchInput.select();
    runSearch();
  }

  function closeSearch() {
    if (els.searchDialog.open) els.searchDialog.close();
  }

  /* ---------------- Projection Mode (Anti-Spoiler) ---------------- */

  function requestProjectionMode() {
    if (!state.currentPage) return;
    if (state.currentPage.projectable) {
      enterProjectionMode();
      return;
    }

    // Populate safe student sheets list
    const safePages = state.pagesFlat.filter((p) => p.projectable);
    els.safeSheetsList.innerHTML = safePages
      .map(
        (p) =>
          '<button type="button" class="safe-sheet-btn" data-safe-page-id="' +
          escapeHtml(p.id) +
          '"><span>' +
          escapeHtml(p.title) +
          '</span><span class="badge badge-student">Projeter →</span></button>'
      )
      .join("");

    els.safeSheetsList.querySelectorAll(".safe-sheet-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const targetId = btn.dataset.safePageId;
        els.projectionWarningDialog.close();
        window.location.hash = "#/" + encodeURIComponent(targetId);
        // Wait briefly for route load then enter projection mode
        const targetPage = state.pagesById[targetId];
        if (targetPage) {
          await loadPage(targetPage);
          enterProjectionMode();
        }
      });
    });

    els.projectionWarningDialog.showModal();
  }

  function enterProjectionMode() {
    state.projectionMode = true;
    els.body.classList.add("projection-mode");
    els.projectionBar.hidden = false;
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function exitProjectionMode() {
    state.projectionMode = false;
    els.body.classList.remove("projection-mode");
    els.projectionBar.hidden = true;
  }

  /* ---------------- Collapsible Sidebar & Toast ---------------- */

  function isMobileViewport() {
    return window.matchMedia("(max-width: 860px)").matches;
  }

  function restoreSidebarState() {
    try {
      state.sidebarCollapsed = localStorage.getItem(STORAGE_KEYS.SIDEBAR_COLLAPSED) === "1";
      const savedSections = JSON.parse(localStorage.getItem(STORAGE_KEYS.NAV_SECTIONS) || "{}");
      if (savedSections && typeof savedSections === "object") {
        state.collapsedSections = savedSections;
      }
    } catch (_) {
      state.sidebarCollapsed = false;
      state.collapsedSections = {};
    }
    applyDesktopSidebarState(false);
  }

  function applyDesktopSidebarState(persist) {
    els.body.classList.toggle("sidebar-collapsed", state.sidebarCollapsed);
    if (!isMobileViewport()) {
      els.sidebarToggle.setAttribute("aria-expanded", String(!state.sidebarCollapsed));
    } else {
      els.sidebarToggle.setAttribute("aria-expanded", String(els.sidebar.classList.contains("is-open")));
    }
    els.sidebarToggle.classList.toggle("is-sidebar-hidden", !isMobileViewport() && state.sidebarCollapsed);
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEYS.SIDEBAR_COLLAPSED, state.sidebarCollapsed ? "1" : "0");
      } catch (_) {}
    }
  }

  function toggleSidebar() {
    if (isMobileViewport()) {
      if (els.sidebar.classList.contains("is-open")) {
        closeMobileSidebar();
      } else {
        openMobileSidebar();
      }
    } else {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      applyDesktopSidebarState(true);
    }
  }

  function openMobileSidebar() {
    els.sidebar.classList.add("is-open");
    els.sidebarBackdrop.hidden = false;
    els.sidebarToggle.setAttribute("aria-expanded", "true");
  }

  function closeMobileSidebar() {
    els.sidebar.classList.remove("is-open");
    els.sidebarBackdrop.hidden = true;
    if (isMobileViewport()) {
      els.sidebarToggle.setAttribute("aria-expanded", "false");
    } else {
      els.sidebarToggle.setAttribute("aria-expanded", String(!state.sidebarCollapsed));
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------------- Event Bindings ---------------- */

  function bindEvents() {
    // Gate submit
    els.gateForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = els.gateInput.value.trim().toLowerCase();
      const expected = String(CONFIG.accessCode || "").trim().toLowerCase();
      if (entered && entered === expected) {
        els.gateError.hidden = true;
        unlockApp(els.gateRemember.checked);
      } else {
        els.gateError.textContent = "Code incorrect. Vérifiez le code Maître du Jeu dans votre dossier de préparation.";
        els.gateError.hidden = false;
        els.gateInput.focus();
        els.gateInput.select();
      }
    });

    // Hash routing
    window.addEventListener("hashchange", handleRouteChange);

    // Theme
    els.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    // Print
    els.printBtn.addEventListener("click", () => window.print());
    els.projectionPrintBtn.addEventListener("click", () => window.print());

    // Lock
    els.lockBtn.addEventListener("click", () => {
      if (!CONFIG.accessCode) {
        showToast("Aucun code d'accès défini dans config.js.");
        return;
      }
      lockApp(true);
    });

    // Projection
    els.projectionBtn.addEventListener("click", requestProjectionMode);
    els.projectionExitBtn.addEventListener("click", exitProjectionMode);
    els.projCancelBtn.addEventListener("click", () => els.projectionWarningDialog.close());
    els.projForceBtn.addEventListener("click", () => {
      els.projectionWarningDialog.close();
      enterProjectionMode();
    });

    // Public student sheet view controls
    els.studentBackBtn.addEventListener("click", closePublicStudentView);
    els.studentTeacherBtn.addEventListener("click", () => {
      closePublicStudentView();
      setTimeout(() => els.gateInput.focus(), 50);
    });
    els.studentPrintBtn.addEventListener("click", () => window.print());
    els.studentProjectionBtn.addEventListener("click", enterProjectionMode);

    // Checklists reset
    els.checklistResetBtn.addEventListener("click", resetCurrentChecklists);

    // Sidebar collapse (desktop) & drawer (mobile) + toggle all sections
    els.sidebarToggle.addEventListener("click", toggleSidebar);
    els.sidebarBackdrop.addEventListener("click", closeMobileSidebar);
    if (els.toggleAllSectionsBtn) {
      els.toggleAllSectionsBtn.addEventListener("click", toggleAllSections);
    }
    const mobileMq = window.matchMedia("(max-width: 860px)");
    const onViewportChange = () => {
      if (!mobileMq.matches) closeMobileSidebar();
      applyDesktopSidebarState(false);
    };
    if (mobileMq.addEventListener) {
      mobileMq.addEventListener("change", onViewportChange);
    } else if (mobileMq.addListener) {
      mobileMq.addListener(onViewportChange);
    }

    // Search modal
    els.searchTrigger.addEventListener("click", openSearch);
    els.searchCloseBtn.addEventListener("click", closeSearch);
    els.searchInput.addEventListener("input", runSearch);
    els.searchDialog.addEventListener("click", (e) => {
      if (e.target === els.searchDialog) closeSearch();
    });
    els.searchResults.addEventListener("click", (e) => {
      if (e.target.closest(".search-result-item")) {
        closeSearch();
      }
    });
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.searchFilter = chip.dataset.filter;
        document.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("is-active", c === chip));
        runSearch();
      });
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.projectionMode) {
        exitProjectionMode();
        return;
      }

      if (els.body.dataset.locked === "true") return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
        return;
      }

      if (e.altKey && e.key.toLowerCase() === "m") {
        e.preventDefault();
        toggleSidebar();
        return;
      }

      if (e.altKey && e.key.toLowerCase() === "l" && CONFIG.accessCode) {
        e.preventDefault();
        lockApp(true);
        return;
      }

      if (e.key === "Escape" && state.projectionMode) {
        exitProjectionMode();
        return;
      }

      if (
        e.key === "/" &&
        !els.searchDialog.open &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)
      ) {
        e.preventDefault();
        openSearch();
      }
    });
  }

  init();
})();
