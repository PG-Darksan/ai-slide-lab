/* ==========================================================================
   AI Slide Lab — Interactive Application Logic
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.AISlideData || {};
  const DECKS = DATA.DECKS_META || [];
  const SLIDES_HTML = DATA.SLIDES_HTML || {};
  const TOPICS = DATA.SLIDE_TOPICS || [];
  const PRESETS = DATA.COMPARE_PRESETS || [];
  const MODELS = DATA.MODELS_TABLE || [];
  const SKILLS = DATA.SKILLS_CATALOG || [];
  const WIZ_OPTS = DATA.WIZARD_OPTIONS || {};
  const GEN_RULES = DATA.GENERATOR_RULES || [];
  const GEN_STYLES = DATA.GENERATOR_STYLES || {};

  const deckMap = new Map(DECKS.map((d) => [d.id, d]));

  const state = {
    leftDeckId: "baseline",
    rightDeckId: "guizang-editorial",
    leftSlide: 1,
    rightSlide: 1,
    syncLock: true,
    showXray: false,
    activePreset: "before-after",
    galleryCategory: "all",
    gallerySlides: Object.fromEntries(DECKS.map((d) => [d.id, 0])),
    matrixTab: "models",
    wizard: { purpose: "keynote", format: "html", env: "cli" },
    genStyle: "consulting",
    genFormat: "html",
    genChecked: new Set(GEN_RULES.filter((r) => r.checked).map((r) => r.id)),
    modalDeckId: null,
    modalSlide: 0,
    modalXray: false,
    presenterDeckId: null,
    presenterSlide: 0,
    presenterXray: false
  };

  /* ------------------------------------------------------------------------
     UTILITIES
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = 0;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove("is-visible"), 2300);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`${label}をコピーしました`);
    } catch (_) {
      showToast("コピーに失敗しました");
    }
  }

  /* ------------------------------------------------------------------------
     PRECISION 16:9 SCALING ENGINE (960x540 -> Any Viewport Width)
     ------------------------------------------------------------------------ */
  let resizeObserver = null;

  function scaleViewport(viewport) {
    if (!viewport) return;
    const stage = viewport.querySelector(".slide-stage");
    if (!stage) return;
    const w = viewport.clientWidth;
    if (w > 0) {
      stage.style.transform = `scale(${w / 960})`;
    }
  }

  function observeViewport(viewport) {
    if (!viewport) return;
    scaleViewport(viewport);
    if (resizeObserver) {
      resizeObserver.observe(viewport);
    }
  }

  function scaleAllViewports() {
    document.querySelectorAll(".slide-viewport").forEach(scaleViewport);
  }

  function buildXrayHtml(deck, slideIdx) {
    const pins = (deck.xrays && deck.xrays[slideIdx]) || [];
    return pins
      .map(
        (p) =>
          `<div class="xray-pin ${p.type === "bad" ? "is-bad" : "is-good"}" style="left:${p.x}%;top:${p.y}%;">
            <span class="xray-pin-badge">${escapeHtml(p.label)}</span>${escapeHtml(p.text)}
          </div>`
      )
      .join("");
  }

  function renderSlideIntoViewport(viewportEl, deckId, slideIdx, showXray) {
    if (!viewportEl) return;
    const deck = deckMap.get(deckId) || DECKS[0];
    const slides = SLIDES_HTML[deck.id] || [];
    const safeIdx = ((slideIdx % slides.length) + slides.length) % slides.length;
    const slideMarkup = slides[safeIdx] || "";

    viewportEl.classList.toggle("show-xray", Boolean(showXray));
    viewportEl.innerHTML =
      `<div class="slide-stage">${slideMarkup}</div>` +
      `<div class="xray-layer">${buildXrayHtml(deck, safeIdx)}</div>`;
    observeViewport(viewportEl);
  }

  /* ------------------------------------------------------------------------
     THEME & MOBILE MENU
     ------------------------------------------------------------------------ */
  function initTheme() {
    const KEY = "ai-slide-lab.theme";
    const saved = window.localStorage ? window.localStorage.getItem(KEY) : null;
    const initial = saved === "dark" ? "dark" : "light";
    applyTheme(initial);

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = cur === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          window.localStorage.setItem(KEY, next);
        } catch (_) {}
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const moon = document.getElementById("theme-icon-moon");
    const sun = document.getElementById("theme-icon-sun");
    if (moon) moon.toggleAttribute("hidden", theme === "dark");
    if (sun) sun.toggleAttribute("hidden", theme !== "dark");
  }

  function initMobileNav() {
    const btn = document.getElementById("mobile-menu-btn");
    const nav = document.getElementById("mobile-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     SECTION 1: SIDE-BY-SIDE COMPARISON STUDIO
     ------------------------------------------------------------------------ */
  function initStudio() {
    const presetWrap = document.getElementById("preset-bar");
    const slideTabsWrap = document.getElementById("studio-slide-tabs");
    const leftSelect = document.getElementById("left-deck-select");
    const rightSelect = document.getElementById("right-deck-select");

    if (presetWrap) {
      presetWrap.innerHTML =
        `<span class="preset-label">比較プリセット：</span>` +
        PRESETS.map(
          (p) =>
            `<button type="button" class="preset-btn${p.id === state.activePreset ? " is-active" : ""}" data-preset="${p.id}">${escapeHtml(p.label)}</button>`
        ).join("");
      presetWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-preset]");
        if (!btn) return;
        const preset = PRESETS.find((p) => p.id === btn.dataset.preset);
        if (!preset) return;
        state.activePreset = preset.id;
        state.leftDeckId = preset.left;
        state.rightDeckId = preset.right;
        state.leftSlide = preset.slide;
        state.rightSlide = preset.slide;
        renderStudio();
      });
    }

    if (slideTabsWrap) {
      slideTabsWrap.innerHTML = TOPICS.map(
        (t) =>
          `<button type="button" class="slide-tab-btn" data-slide-idx="${t.index}">${escapeHtml(t.code)} ${escapeHtml(t.label)}</button>`
      ).join("");
      slideTabsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-slide-idx]");
        if (!btn) return;
        const idx = Number(btn.dataset.slideIdx);
        state.leftSlide = idx;
        state.rightSlide = idx;
        renderStudio();
      });
    }

    const optionsHtml = DECKS.map(
      (d) => `<option value="${d.id}">${escapeHtml(d.shortName)}</option>`
    ).join("");
    if (leftSelect) {
      leftSelect.innerHTML = optionsHtml;
      leftSelect.addEventListener("change", () => {
        state.leftDeckId = leftSelect.value;
        state.activePreset = "";
        renderStudio();
      });
    }
    if (rightSelect) {
      rightSelect.innerHTML = optionsHtml;
      rightSelect.addEventListener("change", () => {
        state.rightDeckId = rightSelect.value;
        state.activePreset = "";
        renderStudio();
      });
    }

    const syncBtn = document.getElementById("toggle-sync-btn");
    if (syncBtn) {
      syncBtn.addEventListener("click", () => {
        state.syncLock = !state.syncLock;
        if (state.syncLock) state.rightSlide = state.leftSlide;
        renderStudio();
      });
    }

    const xrayBtn = document.getElementById("toggle-xray-btn");
    if (xrayBtn) {
      xrayBtn.addEventListener("click", () => {
        state.showXray = !state.showXray;
        renderStudio();
      });
    }

    const swapBtn = document.getElementById("swap-decks-btn");
    if (swapBtn) {
      swapBtn.addEventListener("click", () => {
        const tmpD = state.leftDeckId;
        state.leftDeckId = state.rightDeckId;
        state.rightDeckId = tmpD;
        const tmpS = state.leftSlide;
        state.leftSlide = state.rightSlide;
        state.rightSlide = tmpS;
        state.activePreset = "";
        renderStudio();
      });
    }

    // Per-pane navigation & action buttons
    bindPaneControls("left");
    bindPaneControls("right");

    renderStudio();
  }

  function bindPaneControls(side) {
    const prevBtn = document.getElementById(`${side}-prev-btn`);
    const nextBtn = document.getElementById(`${side}-next-btn`);
    const detailBtn = document.getElementById(`${side}-detail-btn`);
    const fsBtn = document.getElementById(`${side}-fullscreen-btn`);

    const step = (delta) => {
      const key = side === "left" ? "leftSlide" : "rightSlide";
      const nextIdx = (state[key] + delta + TOPICS.length) % TOPICS.length;
      if (state.syncLock) {
        state.leftSlide = nextIdx;
        state.rightSlide = nextIdx;
      } else {
        state[key] = nextIdx;
      }
      renderStudio();
    };

    if (prevBtn) prevBtn.addEventListener("click", () => step(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => step(1));
    if (detailBtn) {
      detailBtn.addEventListener("click", () => {
        const id = side === "left" ? state.leftDeckId : state.rightDeckId;
        const sIdx = side === "left" ? state.leftSlide : state.rightSlide;
        openDeckModal(id, sIdx);
      });
    }
    if (fsBtn) {
      fsBtn.addEventListener("click", () => {
        const id = side === "left" ? state.leftDeckId : state.rightDeckId;
        const sIdx = side === "left" ? state.leftSlide : state.rightSlide;
        openPresenter(id, sIdx);
      });
    }
  }

  function renderPaneMeta(side, deck) {
    const metaEl = document.getElementById(`${side}-pane-meta`);
    if (!metaEl) return;
    metaEl.innerHTML = `
      <div class="pane-meta-top">
        <div class="pane-badges">
          <span class="meta-tag meta-tag-model">${escapeHtml(deck.model)}</span>
          <span class="meta-tag meta-tag-skill">${escapeHtml(deck.skill)}</span>
          <span class="meta-tag meta-tag-format">${escapeHtml(deck.format)}</span>
        </div>
      </div>
      <div class="pane-score-strip">
        <div class="mini-score">
          <span class="mini-score-label">デザイン映え</span>
          <span class="mini-score-val">${deck.scores.design}<small>/100</small></span>
          <div class="mini-score-bar"><div class="mini-score-fill" style="width:${deck.scores.design}%"></div></div>
        </div>
        <div class="mini-score">
          <span class="mini-score-label">日本語組版</span>
          <span class="mini-score-val">${deck.scores.typography}<small>/100</small></span>
          <div class="mini-score-bar"><div class="mini-score-fill" style="width:${deck.scores.typography}%"></div></div>
        </div>
        <div class="mini-score">
          <span class="mini-score-label">PPTX編集性</span>
          <span class="mini-score-val">${deck.scores.editable}<small>/100</small></span>
          <div class="mini-score-bar"><div class="mini-score-fill" style="width:${deck.scores.editable}%"></div></div>
        </div>
        <div class="mini-score">
          <span class="mini-score-label">再現・安定度</span>
          <span class="mini-score-val">${deck.scores.consistency}<small>/100</small></span>
          <div class="mini-score-bar"><div class="mini-score-fill" style="width:${deck.scores.consistency}%"></div></div>
        </div>
      </div>
      <p class="pane-verdict">${escapeHtml(deck.verdict)}</p>
    `;
  }

  function renderStudio() {
    const leftDeck = deckMap.get(state.leftDeckId) || DECKS[0];
    const rightDeck = deckMap.get(state.rightDeckId) || DECKS[1];

    const leftSelect = document.getElementById("left-deck-select");
    const rightSelect = document.getElementById("right-deck-select");
    if (leftSelect) leftSelect.value = leftDeck.id;
    if (rightSelect) rightSelect.value = rightDeck.id;

    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.preset === state.activePreset);
    });

    document.querySelectorAll("#studio-slide-tabs [data-slide-idx]").forEach((btn) => {
      const idx = Number(btn.dataset.slideIdx);
      btn.classList.toggle("is-active", state.syncLock && idx === state.leftSlide);
    });

    const syncBtn = document.getElementById("toggle-sync-btn");
    if (syncBtn) {
      syncBtn.setAttribute("aria-pressed", String(state.syncLock));
      syncBtn.textContent = state.syncLock ? "同期めくり: ON" : "同期めくり: OFF";
    }

    const xrayBtn = document.getElementById("toggle-xray-btn");
    if (xrayBtn) {
      xrayBtn.setAttribute("aria-pressed", String(state.showXray));
      xrayBtn.textContent = state.showXray
        ? "X-Ray デザイン診断: ON"
        : "X-Ray デザイン診断: OFF";
    }

    const leftIdxEl = document.getElementById("left-slide-index");
    const rightIdxEl = document.getElementById("right-slide-index");
    if (leftIdxEl) leftIdxEl.textContent = `${state.leftSlide + 1} / ${TOPICS.length}`;
    if (rightIdxEl) rightIdxEl.textContent = `${state.rightSlide + 1} / ${TOPICS.length}`;

    renderSlideIntoViewport(
      document.getElementById("left-slide-viewport"),
      leftDeck.id,
      state.leftSlide,
      state.showXray
    );
    renderSlideIntoViewport(
      document.getElementById("right-slide-viewport"),
      rightDeck.id,
      state.rightSlide,
      state.showXray
    );

    renderPaneMeta("left", leftDeck);
    renderPaneMeta("right", rightDeck);

    // Dynamic diff summary
    const diffText = document.getElementById("studio-diff-text");
    if (diffText) {
      const dDiff = rightDeck.scores.design - leftDeck.scores.design;
      const eDiff = rightDeck.scores.editable - leftDeck.scores.editable;
      const dSign = dDiff > 0 ? `+${dDiff}pt` : `${dDiff}pt`;
      const eSign = eDiff > 0 ? `+${eDiff}pt` : `${eDiff}pt`;
      diffText.innerHTML =
        `<strong>比較サマリー：</strong>` +
        `「${escapeHtml(rightDeck.shortName)}」は「${escapeHtml(leftDeck.shortName)}」に対し、` +
        `デザイン映え <strong>${dSign}</strong>・PPTX編集性 <strong>${eSign}</strong>。` +
        `X-Ray診断をONにすると、両スライド上の具体的な設計差をピン解説で確認できます。`;
    }
  }

  /* ------------------------------------------------------------------------
     SECTION 2: ALL 8 DECKS GALLERY
     ------------------------------------------------------------------------ */
  function initGallery() {
    const filterWrap = document.getElementById("gallery-filters");
    if (filterWrap) {
      filterWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-cat]");
        if (!btn) return;
        state.galleryCategory = btn.dataset.cat;
        filterWrap.querySelectorAll("[data-cat]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.cat === state.galleryCategory);
        });
        renderGallery();
      });
    }
    renderGallery();
  }

  function renderGallery() {
    const grid = document.getElementById("deck-gallery-grid");
    if (!grid) return;

    const filtered =
      state.galleryCategory === "all"
        ? DECKS
        : DECKS.filter((d) => d.categories.includes(state.galleryCategory));

    grid.innerHTML = filtered
      .map((deck) => {
        const sIdx = state.gallerySlides[deck.id] || 0;
        return `
          <article class="deck-card" data-deck-card="${deck.id}">
            <div class="deck-card-preview">
              <div class="slide-viewport" id="gallery-vp-${deck.id}"></div>
              <div class="deck-mini-dots">
                <div class="deck-mini-pages" role="group" aria-label="スライド切替">
                  ${TOPICS.map(
                    (t) =>
                      `<button type="button" class="mini-page-btn${t.index === sIdx ? " is-active" : ""}" data-gal-deck="${deck.id}" data-gal-slide="${t.index}">${t.index + 1}</button>`
                  ).join("")}
                </div>
                <span class="mono" style="font-size:0.7rem;color:var(--ink-muted);">${escapeHtml(TOPICS[sIdx].label)}</span>
              </div>
            </div>
            <div class="deck-card-body">
              <div class="deck-card-top">
                <div>
                  <div class="deck-card-num">DECK ${deck.number} · ${escapeHtml(deck.badgeText)}</div>
                  <h3 class="deck-card-title">${escapeHtml(deck.name)}</h3>
                </div>
                <span class="deck-rating-pill${deck.isBaseline ? " is-baseline" : ""}">★ ${deck.overallScore.toFixed(1)}</span>
              </div>
              <div class="pane-badges">
                <span class="meta-tag meta-tag-model">${escapeHtml(deck.model)}</span>
                <span class="meta-tag meta-tag-skill">${escapeHtml(deck.skill)}</span>
                <span class="meta-tag meta-tag-format">${escapeHtml(deck.format)}</span>
              </div>
              <p class="deck-card-summary">${escapeHtml(deck.summary)}</p>
              <div class="deck-card-actions">
                <button type="button" class="btn btn-dark btn-sm" data-open-detail="${deck.id}">プロンプト・SKILLを見る</button>
                <button type="button" class="btn btn-secondary btn-sm" data-set-compare="${deck.id}">比較スタジオにセット</button>
                <button type="button" class="btn btn-ghost btn-sm" data-open-presenter="${deck.id}">全画面</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    filtered.forEach((deck) => {
      const vp = document.getElementById(`gallery-vp-${deck.id}`);
      renderSlideIntoViewport(vp, deck.id, state.gallerySlides[deck.id] || 0, false);
    });

    grid.onclick = (e) => {
      const pageBtn = e.target.closest("[data-gal-deck]");
      if (pageBtn) {
        const dId = pageBtn.dataset.galDeck;
        const sIdx = Number(pageBtn.dataset.galSlide);
        state.gallerySlides[dId] = sIdx;
        const card = grid.querySelector(`[data-deck-card="${dId}"]`);
        if (card) {
          renderSlideIntoViewport(card.querySelector(".slide-viewport"), dId, sIdx, false);
          card.querySelectorAll("[data-gal-slide]").forEach((b) => {
            b.classList.toggle("is-active", Number(b.dataset.galSlide) === sIdx);
          });
          const lbl = card.querySelector(".deck-mini-dots .mono");
          if (lbl) lbl.textContent = TOPICS[sIdx].label;
        }
        return;
      }

      const detailBtn = e.target.closest("[data-open-detail]");
      if (detailBtn) {
        const dId = detailBtn.dataset.openDetail;
        openDeckModal(dId, state.gallerySlides[dId] || 0);
        return;
      }

      const cmpBtn = e.target.closest("[data-set-compare]");
      if (cmpBtn) {
        const dId = cmpBtn.dataset.setCompare;
        state.leftDeckId = dId === "baseline" ? "guizang-editorial" : "baseline";
        state.rightDeckId = dId;
        state.activePreset = "";
        renderStudio();
        document.getElementById("compare-studio")?.scrollIntoView({ behavior: "smooth" });
        showToast(`比較スタジオにセットしました`);
        return;
      }

      const fsBtn = e.target.closest("[data-open-presenter]");
      if (fsBtn) {
        const dId = fsBtn.dataset.openPresenter;
        openPresenter(dId, state.gallerySlides[dId] || 0);
      }
    };
  }

  /* ------------------------------------------------------------------------
     SECTION 3: MODELS MATRIX & SKILLS CATALOG
     ------------------------------------------------------------------------ */
  function initMatrix() {
    const tabs = document.getElementById("matrix-tabs");
    if (tabs) {
      tabs.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-mtab]");
        if (!btn) return;
        state.matrixTab = btn.dataset.mtab;
        tabs.querySelectorAll("[data-mtab]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.mtab === state.matrixTab);
        });
        renderMatrix();
      });
    }
    renderMatrix();
  }

  function scoreBarHtml(val) {
    return `
      <div class="score-bar-inline">
        <div class="score-track"><div class="score-fill${val >= 94 ? " is-top" : ""}" style="width:${val}%"></div></div>
        <span class="mono" style="font-weight:700;font-size:0.78rem;">${val}</span>
      </div>
    `;
  }

  function renderMatrix() {
    const modelsPane = document.getElementById("matrix-models-pane");
    const skillsPane = document.getElementById("matrix-skills-pane");
    if (!modelsPane || !skillsPane) return;

    modelsPane.hidden = state.matrixTab !== "models";
    skillsPane.hidden = state.matrixTab !== "skills";

    const tbody = document.getElementById("models-tbody");
    if (tbody && !tbody.dataset.rendered) {
      tbody.innerHTML = MODELS.map(
        (m) => `
          <tr>
            <td>
              <span class="model-cell-name">${escapeHtml(m.name)}</span>
              <span class="model-cell-vendor">${escapeHtml(m.vendor)}</span>
            </td>
            <td>${scoreBarHtml(m.visual)}</td>
            <td>${scoreBarHtml(m.story)}</td>
            <td>${scoreBarHtml(m.pptx)}</td>
            <td>${escapeHtml(m.skillEco)}</td>
            <td>${escapeHtml(m.bestUse)}</td>
            <td>
              <button type="button" class="btn btn-ghost btn-xs" data-jump-deck="${m.recommendedDeck}">実例を見る</button>
            </td>
          </tr>
        `
      ).join("");
      tbody.dataset.rendered = "1";
      tbody.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-jump-deck]");
        if (!btn) return;
        jumpToCompare("baseline", btn.dataset.jumpDeck, 1);
      });
    }

    const skillsGrid = document.getElementById("skills-catalog-grid");
    if (skillsGrid && !skillsGrid.dataset.rendered) {
      skillsGrid.innerHTML = SKILLS.map(
        (sk, idx) => `
          <article class="skill-item">
            <div class="skill-item-head">
              <div>
                <h3 class="skill-item-title">${escapeHtml(sk.name)}</h3>
                <div class="mono" style="font-size:0.7rem;color:var(--ink-muted);margin-top:2px;">${escapeHtml(sk.repo)}</div>
              </div>
              <span class="skill-stars">${escapeHtml(sk.stars)}</span>
            </div>
            <p class="skill-desc">${escapeHtml(sk.desc)}</p>
            <div class="skill-cmd-box">
              <code class="skill-cmd-text">${escapeHtml(sk.cmd)}</code>
              <button type="button" class="btn btn-secondary btn-xs" data-copy-skill-cmd="${idx}">コピー</button>
            </div>
            <div class="skill-meta-row">
              <span>出力: <strong>${escapeHtml(sk.output)}</strong></span>
              <span>ライセンス: ${escapeHtml(sk.license)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:0.74rem;color:var(--ink-secondary);">向き：${escapeHtml(sk.bestFor)}</span>
              <button type="button" class="btn btn-ghost btn-xs" data-jump-deck="${sk.deckId}">実例比較 →</button>
            </div>
          </article>
        `
      ).join("");
      skillsGrid.dataset.rendered = "1";
      skillsGrid.addEventListener("click", (e) => {
        const copyBtn = e.target.closest("[data-copy-skill-cmd]");
        if (copyBtn) {
          const sk = SKILLS[Number(copyBtn.dataset.copySkillCmd)];
          if (sk) copyText(sk.cmd, sk.name + " コマンド");
          return;
        }
        const jumpBtn = e.target.closest("[data-jump-deck]");
        if (jumpBtn) {
          jumpToCompare("baseline", jumpBtn.dataset.jumpDeck, 1);
        }
      });
    }
  }

  function jumpToCompare(leftId, rightId, slideIdx) {
    state.leftDeckId = leftId;
    state.rightDeckId = rightId;
    state.leftSlide = slideIdx;
    state.rightSlide = slideIdx;
    state.activePreset = "";
    renderStudio();
    document.getElementById("compare-studio")?.scrollIntoView({ behavior: "smooth" });
  }

  /* ------------------------------------------------------------------------
     SECTION 4A: RECOMMENDATION WIZARD
     ------------------------------------------------------------------------ */
  function initWizard() {
    renderWizardOptions("wiz-purpose", "purpose");
    renderWizardOptions("wiz-format", "format");
    renderWizardOptions("wiz-env", "env");
    renderWizardResult();
  }

  function renderWizardOptions(containerId, key) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const opts = WIZ_OPTS[key] || [];
    el.innerHTML = opts
      .map(
        (o) =>
          `<button type="button" class="wiz-opt-btn${state.wizard[key] === o.id ? " is-selected" : ""}" data-wval="${o.id}">${escapeHtml(o.label)}</button>`
      )
      .join("");
    el.onclick = (e) => {
      const btn = e.target.closest("[data-wval]");
      if (!btn) return;
      state.wizard[key] = btn.dataset.wval;
      el.querySelectorAll("[data-wval]").forEach((b) => {
        b.classList.toggle("is-selected", b.dataset.wval === state.wizard[key]);
      });
      renderWizardResult();
    };
  }

  function renderWizardResult() {
    const box = document.getElementById("wiz-result-box");
    if (!box || typeof DATA.evaluateWizard !== "function") return;
    const res = DATA.evaluateWizard(state.wizard);
    const recDeck = deckMap.get(res.deckId);

    box.innerHTML = `
      <div class="wiz-result-kicker">RECOMMENDED COMBINATION</div>
      <div class="wiz-result-combo">${escapeHtml(res.combo)}</div>
      <p class="wiz-result-reason">${escapeHtml(res.reason)}</p>
      <p class="wiz-result-reason" style="margin-bottom:14px;"><strong>最初の一歩：</strong>${escapeHtml(res.step)}</p>
      <div class="wiz-result-actions">
        <button type="button" class="btn btn-primary btn-sm" id="wiz-compare-btn">
          「${escapeHtml(recDeck ? recDeck.shortName : "おすすめ")}」をBeforeと比較する
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="wiz-detail-btn">
          プロンプト ＆ SKILL詳細を見る
        </button>
      </div>
    `;

    document.getElementById("wiz-compare-btn")?.addEventListener("click", () => {
      jumpToCompare("baseline", res.deckId, 1);
    });
    document.getElementById("wiz-detail-btn")?.addEventListener("click", () => {
      openDeckModal(res.deckId, 0);
    });
  }

  /* ------------------------------------------------------------------------
     SECTION 4B: CUSTOM SKILL.MD GENERATOR
     ------------------------------------------------------------------------ */
  function initSkillGenerator() {
    const list = document.getElementById("gen-rules-list");
    const styleSel = document.getElementById("gen-style-select");
    const formatSel = document.getElementById("gen-format-select");
    const copyBtn = document.getElementById("gen-copy-btn");
    const dlBtn = document.getElementById("gen-download-btn");

    if (list) {
      list.innerHTML = GEN_RULES.map(
        (r) => `
          <label class="rule-check-item">
            <input type="checkbox" value="${r.id}" ${state.genChecked.has(r.id) ? "checked" : ""} />
            <span>${escapeHtml(r.label)}</span>
          </label>
        `
      ).join("");
      list.addEventListener("change", (e) => {
        const input = e.target;
        if (!input || input.type !== "checkbox") return;
        if (input.checked) state.genChecked.add(input.value);
        else state.genChecked.delete(input.value);
        renderSkillOutput();
      });
    }

    if (styleSel) {
      styleSel.value = state.genStyle;
      styleSel.addEventListener("change", () => {
        state.genStyle = styleSel.value;
        renderSkillOutput();
      });
    }

    if (formatSel) {
      formatSel.value = state.genFormat;
      formatSel.addEventListener("change", () => {
        state.genFormat = formatSel.value;
        renderSkillOutput();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", () => copyText(buildSkillMarkdown(), "SKILL.md"));
    }

    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const md = buildSkillMarkdown();
        const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "SKILL.md";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("SKILL.md をダウンロードしました");
      });
    }

    renderSkillOutput();
  }

  function buildSkillMarkdown() {
    const st = GEN_STYLES[state.genStyle] || GEN_STYLES.consulting;
    const fmtMap = {
      html: "単一HTMLファイル（16:9固定比率、発表者ノート・キーボード操作対応、SVG図解内蔵）",
      pptx: "編集可能なPowerPointファイル（.pptx / python-pptx またはネイティブ図形構成）",
      slidev: "Slidev / Marp 形式の単一Markdownファイル（Git差分管理・PDF出力対応）"
    };
    const chosenRules = GEN_RULES.filter((r) => state.genChecked.has(r.id))
      .map((r) => r.ruleText)
      .join("\n");

    return `---
name: my-polished-slide-design
description: スライド・提案資料を作成・修正するときは必ず読むデザイン規律（AIっぽさ排除ルール）
---

# スライドデザイン規律（${st.name}）

## 1. 出力形式とデザイン方針
- 出力形式: ${fmtMap[state.genFormat] || fmtMap.html}
- 背景色: ${st.bg}
- 文字主色: ${st.ink}
- 強調アクセント: ${st.accent}
- 書体指定: ${st.fonts}

## 2. やめる型 → 代わりの型（AIっぽさ禁止ルール）
${chosenRules || "- （チェックボックスから禁止ルールを1つ以上選択してください）"}

## 3. スタイル固有の品質ルール
${st.extra}

## 4. 生成ワークフロー
1. いきなり作らず、まず全スライドの「1文結論タイトル＋配置する図表の種類」の構成案を提示する
2. ユーザー承認後、全スライドの配色・文字スケールを厳密に統一して出力する
3. 生成後に上記禁止ルールへ違反している要素がないか自己点検してから納品する
`;
  }

  function renderSkillOutput() {
    const pre = document.getElementById("gen-code-output");
    if (pre) pre.textContent = buildSkillMarkdown();
  }

  /* ------------------------------------------------------------------------
     MODAL: DECK DETAIL INSPECTOR
     ------------------------------------------------------------------------ */
  function openDeckModal(deckId, slideIdx) {
    const deck = deckMap.get(deckId);
    if (!deck) return;
    state.modalDeckId = deck.id;
    state.modalSlide = slideIdx || 0;
    state.modalXray = false;

    const modal = document.getElementById("deck-modal");
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    renderDeckModal();
  }

  function closeDeckModal() {
    const modal = document.getElementById("deck-modal");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.modalDeckId = null;
  }

  function renderDeckModal() {
    const deck = deckMap.get(state.modalDeckId);
    if (!deck) return;
    const titleEl = document.getElementById("modal-deck-title");
    const subEl = document.getElementById("modal-deck-sub");
    const bodyEl = document.getElementById("modal-deck-body");
    if (titleEl) titleEl.textContent = deck.name;
    if (subEl) subEl.textContent = `${deck.model} · ${deck.skill} · ${deck.format}`;
    if (!bodyEl) return;

    const note = (deck.notes && deck.notes[state.modalSlide]) || "";

    bodyEl.innerHTML = `
      <div>
        <div class="modal-slide-nav" style="margin-bottom:10px;">
          <div class="slide-pager-group">
            ${TOPICS.map(
              (t) =>
                `<button type="button" class="slide-tab-btn${t.index === state.modalSlide ? " is-active" : ""}" data-mslide="${t.index}">${t.code} ${escapeHtml(t.label)}</button>`
            ).join("")}
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="toggle-chip is-xray" id="modal-xray-btn" aria-pressed="${state.modalXray}">
              X-Ray診断: ${state.modalXray ? "ON" : "OFF"}
            </button>
            <button type="button" class="btn btn-secondary btn-sm" id="modal-fs-btn">全画面プレゼン</button>
          </div>
        </div>
        <div class="slide-viewport" id="modal-slide-viewport"></div>
        <p style="margin:10px 0 0;font-size:0.82rem;color:var(--ink-secondary);padding:10px 14px;background:var(--surface-tint);border-radius:8px;">
          <strong>解説・発表者ノート：</strong>${escapeHtml(note)}
        </p>
      </div>

      <div class="modal-detail-grid">
        <div class="detail-block">
          <h4>
            <span>導入コマンド / セットアップ</span>
            <button type="button" class="btn btn-secondary btn-xs" id="modal-copy-cmd">コピー</button>
          </h4>
          <pre>${escapeHtml(deck.installCmd)}</pre>
        </div>
        <div class="detail-block">
          <h4><span>向いている用途 ＆ 実務上の注意点</span></h4>
          <p style="margin:0 0 8px;font-size:0.82rem;color:var(--ink);"><strong>最適用途：</strong>${escapeHtml(deck.bestFor)}</p>
          <ul class="detail-list">
            ${deck.cautions.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
          </ul>
        </div>
        <div class="detail-block">
          <h4>
            <span>実際に使用したプロンプト例</span>
            <button type="button" class="btn btn-secondary btn-xs" id="modal-copy-prompt">コピー</button>
          </h4>
          <pre>${escapeHtml(deck.prompt)}</pre>
        </div>
        <div class="detail-block">
          <h4>
            <span>SKILL.md / 規律の要点</span>
            <button type="button" class="btn btn-secondary btn-xs" id="modal-copy-skill">コピー</button>
          </h4>
          <pre>${escapeHtml(deck.skillSnippet)}</pre>
        </div>
      </div>
    `;

    renderSlideIntoViewport(
      document.getElementById("modal-slide-viewport"),
      deck.id,
      state.modalSlide,
      state.modalXray
    );

    bodyEl.querySelectorAll("[data-mslide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.modalSlide = Number(btn.dataset.mslide);
        renderDeckModal();
      });
    });

    document.getElementById("modal-xray-btn")?.addEventListener("click", () => {
      state.modalXray = !state.modalXray;
      renderDeckModal();
    });
    document.getElementById("modal-fs-btn")?.addEventListener("click", () => {
      const id = deck.id;
      const s = state.modalSlide;
      closeDeckModal();
      openPresenter(id, s);
    });
    document.getElementById("modal-copy-cmd")?.addEventListener("click", () => copyText(deck.installCmd, "コマンド"));
    document.getElementById("modal-copy-prompt")?.addEventListener("click", () => copyText(deck.prompt, "プロンプト"));
    document.getElementById("modal-copy-skill")?.addEventListener("click", () => copyText(deck.skillSnippet, "SKILL.md要点"));
  }

  /* ------------------------------------------------------------------------
     FULLSCREEN PRESENTER MODE
     ------------------------------------------------------------------------ */
  function openPresenter(deckId, slideIdx) {
    const deck = deckMap.get(deckId);
    if (!deck) return;
    state.presenterDeckId = deck.id;
    state.presenterSlide = slideIdx || 0;
    state.presenterXray = false;

    const el = document.getElementById("presenter-overlay");
    if (!el) return;
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    renderPresenter();
  }

  function closePresenter() {
    const el = document.getElementById("presenter-overlay");
    if (!el) return;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.presenterDeckId = null;
  }

  function renderPresenter() {
    const deck = deckMap.get(state.presenterDeckId);
    if (!deck) return;
    const titleEl = document.getElementById("presenter-title");
    const pageEl = document.getElementById("presenter-page");
    const noteEl = document.getElementById("presenter-note");
    const xrayBtn = document.getElementById("presenter-xray-btn");

    if (titleEl) titleEl.textContent = `${deck.name} — ${TOPICS[state.presenterSlide].full}`;
    if (pageEl) pageEl.textContent = `${state.presenterSlide + 1} / ${TOPICS.length}`;
    if (noteEl) noteEl.textContent = (deck.notes && deck.notes[state.presenterSlide]) || "";
    if (xrayBtn) {
      xrayBtn.textContent = state.presenterXray ? "X-Ray: ON (X)" : "X-Ray: OFF (X)";
    }

    renderSlideIntoViewport(
      document.getElementById("presenter-viewport"),
      deck.id,
      state.presenterSlide,
      state.presenterXray
    );
  }

  function initModalsAndKeys() {
    const modal = document.getElementById("deck-modal");
    document.getElementById("modal-close-btn")?.addEventListener("click", closeDeckModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeDeckModal();
    });

    document.getElementById("presenter-close-btn")?.addEventListener("click", closePresenter);
    document.getElementById("presenter-prev-btn")?.addEventListener("click", () => {
      if (!state.presenterDeckId) return;
      state.presenterSlide = (state.presenterSlide - 1 + TOPICS.length) % TOPICS.length;
      renderPresenter();
    });
    document.getElementById("presenter-next-btn")?.addEventListener("click", () => {
      if (!state.presenterDeckId) return;
      state.presenterSlide = (state.presenterSlide + 1) % TOPICS.length;
      renderPresenter();
    });
    document.getElementById("presenter-xray-btn")?.addEventListener("click", () => {
      if (!state.presenterDeckId) return;
      state.presenterXray = !state.presenterXray;
      renderPresenter();
    });

    document.addEventListener("keydown", (e) => {
      if (state.presenterDeckId) {
        if (e.key === "Escape") closePresenter();
        else if (e.key === "ArrowRight" || e.key === " ") {
          e.preventDefault();
          state.presenterSlide = (state.presenterSlide + 1) % TOPICS.length;
          renderPresenter();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          state.presenterSlide = (state.presenterSlide - 1 + TOPICS.length) % TOPICS.length;
          renderPresenter();
        } else if (e.key.toLowerCase() === "x") {
          state.presenterXray = !state.presenterXray;
          renderPresenter();
        }
        return;
      }
      if (state.modalDeckId && e.key === "Escape") {
        closeDeckModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    if (typeof ResizeObserver === "function") {
      resizeObserver = new ResizeObserver((entries) => {
        entries.forEach((entry) => scaleViewport(entry.target));
      });
    }
    window.addEventListener("resize", scaleAllViewports);

    initTheme();
    initMobileNav();
    initStudio();
    initGallery();
    initMatrix();
    initWizard();
    initSkillGenerator();
    initModalsAndKeys();

    if (window.AISlideCounter && typeof window.AISlideCounter.init === "function") {
      window.AISlideCounter.init();
    }
  });
})();
