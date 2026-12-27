(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  const $ = (id) => document.getElementById(id);
  const photosById = new Map(data.photos.map((p) => [p.id, p]));

  const state = {
    category: "All",
    view: "exhibition",
    heroIdx: 0,
    heroSlides: (data.hero.featuredIds || [])
      .map((id) => photosById.get(id))
      .filter(Boolean),
    heroTimer: null,
    userPaused: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    hoverPaused: false,
    lbList: [...data.photos],
    lbIndex: -1,
    lbZoomed: false,
    lbTriggerEl: null,
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // =========================================================================
  // 1. Safe Storage & Accessible Theme Toggle
  // =========================================================================
  function getStoredTheme() {
    try {
      return localStorage.getItem("herman-site-theme");
    } catch {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem("herman-site-theme", theme);
    } catch {
      // Storage unavailable (private browsing / restricted storage)
    }
  }

  function syncThemeButton() {
    const btn = $("theme-toggle");
    if (!btn) return;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    btn.setAttribute("aria-pressed", String(isLight));
    btn.setAttribute(
      "aria-label",
      isLight ? "Switch to Obsidian dark gallery theme" : "Switch to Ivory light gallery theme"
    );
  }

  function initTheme() {
    const btn = $("theme-toggle");
    syncThemeButton();
    if (!btn) return;
    btn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "dark";
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      saveTheme(next);
      syncThemeButton();
    });

    // Follow OS theme changes if the user hasn't manually picked a theme
    const mql = window.matchMedia("(prefers-color-scheme: light)");
    if (mql.addEventListener) {
      mql.addEventListener("change", (e) => {
        if (getStoredTheme()) return;
        document.documentElement.setAttribute("data-theme", e.matches ? "light" : "dark");
        syncThemeButton();
      });
    }
  }

  // =========================================================================
  // 2. Hero Carousel with Pause Control, Hover/Focus Pause & Visibility Stop
  // =========================================================================
  function setHeroSlide(index) {
    if (!state.heroSlides.length) return;
    state.heroIdx = index;

    document.querySelectorAll(".hero-slide").forEach((el, idx) => {
      const active = idx === index;
      el.classList.toggle("is-active", active);
      // Ensure lazy-loaded slide image starts loading once selected
      if (active) {
        const img = el.querySelector("img");
        if (img && img.loading === "lazy") img.loading = "eager";
      }
    });

    document.querySelectorAll(".slide-bar-btn").forEach((btn, idx) => {
      const active = idx === index;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const p = state.heroSlides[index];
    if (!p) return;
    const cur = String(index + 1).padStart(2, "0");
    const tot = String(state.heroSlides.length).padStart(2, "0");
    $("hero-slide-index").textContent = `FRAME ${cur} / ${tot} · ${p.category.toUpperCase()}`;
    $("hero-slide-title").textContent = p.title;
    $("hero-slide-specs").textContent = `${p.camera} · ${p.focal} · ${p.aperture} · ${p.shutter} · ${p.iso}`;
    $("hero-inspect-btn").href = p.src;
  }

  function syncAutoplayUI() {
    const toggle = $("hero-autoplay-toggle");
    const telemetry = $("hero-telemetry");
    const effectivelyPaused = state.userPaused || state.hoverPaused;
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(state.userPaused));
      toggle.setAttribute(
        "aria-label",
        state.userPaused ? "Resume featured slideshow" : "Pause featured slideshow"
      );
      toggle.textContent = state.userPaused ? "▶" : "❚❚";
    }
    if (telemetry) {
      telemetry.classList.toggle("is-paused", effectivelyPaused);
    }
  }

  function startHeroTimer() {
    clearInterval(state.heroTimer);
    state.heroTimer = null;
    if (state.userPaused || state.hoverPaused || document.hidden) return;
    state.heroTimer = setInterval(() => {
      if ($("lightbox").open || document.hidden) return;
      setHeroSlide((state.heroIdx + 1) % state.heroSlides.length);
    }, 6500);
  }

  function initHero() {
    if (!state.heroSlides.length) return;

    document.querySelectorAll(".slide-bar-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setHeroSlide(Number(btn.getAttribute("data-slide")));
        startHeroTimer();
      });
    });

    $("hero-prev").addEventListener("click", () => {
      setHeroSlide((state.heroIdx - 1 + state.heroSlides.length) % state.heroSlides.length);
      startHeroTimer();
    });

    $("hero-next").addEventListener("click", () => {
      setHeroSlide((state.heroIdx + 1) % state.heroSlides.length);
      startHeroTimer();
    });

    $("hero-autoplay-toggle").addEventListener("click", () => {
      state.userPaused = !state.userPaused;
      syncAutoplayUI();
      startHeroTimer();
    });

    $("hero-inspect-btn").addEventListener("click", (e) => {
      e.preventDefault();
      const active = state.heroSlides[state.heroIdx];
      const idx = data.photos.findIndex((p) => p.id === active.id);
      openLightbox(data.photos, idx >= 0 ? idx : 0, $("hero-inspect-btn"));
    });

    // Pause autoplay on hover or keyboard focus inside the hero controls
    const telemetry = $("hero-telemetry");
    telemetry.addEventListener("mouseenter", () => {
      state.hoverPaused = true;
      syncAutoplayUI();
      startHeroTimer();
    });
    telemetry.addEventListener("mouseleave", () => {
      state.hoverPaused = false;
      syncAutoplayUI();
      startHeroTimer();
    });
    telemetry.addEventListener("focusin", () => {
      state.hoverPaused = true;
      syncAutoplayUI();
      startHeroTimer();
    });
    telemetry.addEventListener("focusout", (e) => {
      if (!telemetry.contains(e.relatedTarget)) {
        state.hoverPaused = false;
        syncAutoplayUI();
        startHeroTimer();
      }
    });

    // Stop timer when tab is hidden
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        clearInterval(state.heroTimer);
        state.heroTimer = null;
      } else {
        startHeroTimer();
      }
    });

    setHeroSlide(0);
    syncAutoplayUI();
    startHeroTimer();
  }

  // =========================================================================
  // 3. Progressive Gallery Filtering & View Switch (Preserves Button Focus!)
  // =========================================================================
  function updateGalleryView() {
    const grid = $("photo-gallery");
    const cards = Array.from(grid.querySelectorAll(".plate-card"));
    const visibleCards = [];

    cards.forEach((card) => {
      const cat = card.getAttribute("data-category");
      const show = state.category === "All" || cat === state.category;
      card.hidden = !show;
      if (show) {
        visibleCards.push(card);
        card.classList.add("is-visible");
      }
    });

    const hasPortrait = visibleCards.some((c) => c.classList.contains("is-portrait"));
    grid.classList.toggle("view-exhibition", state.view === "exhibition");
    grid.classList.toggle("view-contact", state.view === "contact");
    grid.classList.toggle("is-single-plate", visibleCards.length === 1);
    grid.classList.toggle("is-landscape-only", visibleCards.length > 1 && !hasPortrait);
  }

  function initGallery() {
    // Update filter buttons in place — never destroys the clicked node, so keyboard focus stays put
    const filterButtons = document.querySelectorAll("#filter-bar .filter-pill");
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-category");
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        updateGalleryView();
      });
    });

    const viewButtons = document.querySelectorAll(".seg-btn");
    viewButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.getAttribute("data-view");
        viewButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        updateGalleryView();
      });
    });

    // Enhance stretched <a> plate links to open the native <dialog> lightbox
    document.querySelectorAll(".plate-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        // Respect middle-click / Ctrl+click / Cmd+click to open raw original directly
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        const id = link.getAttribute("data-photo-id");
        const activeList =
          state.category === "All"
            ? data.photos
            : data.photos.filter((p) => p.category === state.category);
        const idx = activeList.findIndex((p) => p.id === id);
        openLightbox(activeList, idx >= 0 ? idx : 0, link);
      });
    });

    updateGalleryView();
  }

  // =========================================================================
  // 4. Native <dialog> Lightbox with True 1:1 Native Resolution Scrollable Zoom
  // =========================================================================
  function getPreviewSrc(photo) {
    // Use crisp high-res WebP derivative for instant lightbox open; swap to original JPEG on 1:1 inspect
    const largest = photo.widths[photo.widths.length - 1];
    return `${photo.variantBase}-${largest}.webp`;
  }

  function openLightbox(list, index, triggerEl) {
    if (!list || !list.length) return;
    state.lbList = list;
    state.lbIndex = index;
    state.lbTriggerEl = triggerEl || document.activeElement;

    setLightboxZoom(false);
    renderLightboxFrame();

    const dialog = $("lightbox");
    if (!dialog.open) {
      dialog.showModal();
    }
    document.body.style.overflow = "hidden";
    $("lb-close").focus();
  }

  function closeLightbox() {
    const dialog = $("lightbox");
    setLightboxZoom(false);
    if (dialog.open) {
      dialog.close();
    }
  }

  function onDialogClosed() {
    document.body.style.overflow = "";
    state.lbIndex = -1;
    // Restore focus cleanly to the card/button that opened the lightbox
    if (state.lbTriggerEl && typeof state.lbTriggerEl.focus === "function") {
      state.lbTriggerEl.focus();
    }
    state.lbTriggerEl = null;
  }

  function stepLightbox(delta) {
    if (state.lbIndex < 0 || !state.lbList.length) return;
    setLightboxZoom(false);
    const len = state.lbList.length;
    state.lbIndex = (state.lbIndex + delta + len) % len;
    renderLightboxFrame();
  }

  function renderLightboxFrame() {
    const p = state.lbList[state.lbIndex];
    if (!p) return;

    const img = $("lb-img");
    img.src = getPreviewSrc(p);
    img.alt = `${p.title} — ${p.subtitle}`;
    img.dataset.originalSrc = p.src;

    $("lb-plate").textContent = `PLATE ${p.plate}`;
    $("lb-counter").textContent = `${state.lbIndex + 1} / ${state.lbList.length}`;
    $("lb-zoom-status").textContent = "FIT";
    $("lb-raw-link").href = p.src;

    $("lb-title").textContent = p.title;
    $("lb-category").textContent = p.category;
    $("lb-caption").textContent = p.caption;

    const specs = [
      { label: "Camera", val: p.camera },
      { label: "Optics", val: `${p.focal} · ${p.aperture}` },
      { label: "Exposure", val: `${p.shutter} · ${p.iso}` },
      { label: "Resolution", val: p.resolution },
      { label: "Location", val: p.location },
      { label: "Captured", val: p.date },
    ];

    $("lb-exif-grid").innerHTML = specs
      .map(
        (s) => `
          <div class="lb-exif-cell">
            <span class="lb-exif-label">${escapeHtml(s.label)}</span>
            <span class="lb-exif-val">${escapeHtml(s.val)}</span>
          </div>
        `
      )
      .join("");
  }

  function centerScrollOnPoint(viewport, img, normX, normY) {
    const targetX = img.naturalWidth * normX - viewport.clientWidth / 2;
    const targetY = img.naturalHeight * normY - viewport.clientHeight / 2;
    viewport.scrollTo({
      left: Math.max(0, targetX),
      top: Math.max(0, targetY),
      behavior: "auto",
    });
  }

  function setLightboxZoom(zoomed, normX = 0.5, normY = 0.5) {
    state.lbZoomed = zoomed;
    const viewport = $("lb-viewport");
    const img = $("lb-img");
    const btn = $("lb-zoom-btn");
    const status = $("lb-zoom-status");
    const photo = state.lbList[state.lbIndex];

    btn.setAttribute("aria-pressed", String(zoomed));
    btn.textContent = zoomed ? "Fit to Screen" : "Inspect 1:1";

    if (!zoomed) {
      viewport.classList.remove("is-zoomed", "is-dragging");
      viewport.scrollTo(0, 0);
      status.textContent = "FIT";
      return;
    }

    // Load the untouched original JPEG for true 1:1 native pixel inspection
    const applyNativeScroll = () => {
      if (!state.lbZoomed) return;
      viewport.classList.add("is-zoomed");
      status.textContent = `1:1 NATIVE (${img.naturalWidth} × ${img.naturalHeight})`;
      requestAnimationFrame(() => centerScrollOnPoint(viewport, img, normX, normY));
    };

    if (photo && img.getAttribute("src") !== photo.src) {
      status.textContent = "LOADING ORIGINAL…";
      const onLoaded = () => {
        img.removeEventListener("load", onLoaded);
        applyNativeScroll();
      };
      img.addEventListener("load", onLoaded);
      img.src = photo.src;
    } else if (img.complete && img.naturalWidth > 0) {
      applyNativeScroll();
    }
  }

  function initLightbox() {
    const dialog = $("lightbox");
    const viewport = $("lb-viewport");
    const img = $("lb-img");

    dialog.addEventListener("close", onDialogClosed);
    // Close when clicking the <dialog> backdrop edge
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) closeLightbox();
    });

    $("lb-close").addEventListener("click", closeLightbox);
    $("lb-prev").addEventListener("click", () => stepLightbox(-1));
    $("lb-next").addEventListener("click", () => stepLightbox(1));
    $("lb-zoom-btn").addEventListener("click", () => setLightboxZoom(!state.lbZoomed));

    // Drag-to-pan on desktop mouse when zoomed (native touch & trackpad scroll work automatically!)
    let isPointerDown = false;
    let didDrag = false;
    let startX = 0;
    let startY = 0;
    let startScrollLeft = 0;
    let startScrollTop = 0;

    viewport.addEventListener("mousedown", (e) => {
      if (!state.lbZoomed || e.button !== 0) return;
      isPointerDown = true;
      didDrag = false;
      startX = e.clientX;
      startY = e.clientY;
      startScrollLeft = viewport.scrollLeft;
      startScrollTop = viewport.scrollTop;
      viewport.classList.add("is-dragging");
    });

    window.addEventListener("mousemove", (e) => {
      if (!isPointerDown) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) didDrag = true;
      viewport.scrollLeft = startScrollLeft - dx;
      viewport.scrollTop = startScrollTop - dy;
    });

    window.addEventListener("mouseup", () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      viewport.classList.remove("is-dragging");
    });

    viewport.addEventListener("click", (e) => {
      if (didDrag) {
        didDrag = false;
        return;
      }
      if (!state.lbZoomed) {
        const rect = img.getBoundingClientRect();
        const normX = rect.width > 0 ? Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) : 0.5;
        const normY = rect.height > 0 ? Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)) : 0.5;
        setLightboxZoom(true, normX, normY);
      } else {
        setLightboxZoom(false);
      }
    });

    dialog.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft" && !state.lbZoomed) {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === "ArrowRight" && !state.lbZoomed) {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === "z" || e.key === "Z") {
        e.preventDefault();
        setLightboxZoom(!state.lbZoomed);
      }
    });
  }

  // =========================================================================
  // 5. Chrome: Mobile Drawer, Spotlight Hover, Scroll Progress & Reveals
  // =========================================================================
  function initChrome() {
    // Mobile menu drawer with Escape close & label toggle
    const menuBtn = $("mobile-menu-btn");
    const mobileNav = $("mobile-nav");

    function setMobileMenu(open) {
      mobileNav.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    }

    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => setMobileMenu(mobileNav.hidden));
      mobileNav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => setMobileMenu(false));
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !mobileNav.hidden) {
          setMobileMenu(false);
          menuBtn.focus();
        }
      });
    }

    // Subtle pointer spotlight on interest cards
    document.querySelectorAll(".interest-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });

    // Header scroll style & reading progress hairline
    const header = $("site-header");
    const progress = $("scroll-progress");
    function onScroll() {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 48);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
      progress.style.width = `${pct}%`;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Progressive scroll reveals
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  initTheme();
  initHero();
  initGallery();
  initLightbox();
  initChrome();
})();
