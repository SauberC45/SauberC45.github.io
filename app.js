(function () {
  const data = window.SITE_DATA;
  if (!data) {
    console.error("SITE_DATA missing. Ensure data.js is loaded before app.js.");
    return;
  }

  const $ = (id) => document.getElementById(id);

  const state = {
    category: "All",
    view: "exhibition", // "exhibition" | "contact"
    heroIdx: 0,
    heroSlides: [],
    heroTimer: null,
    filteredPhotos: [...data.photos],
    lbList: [...data.photos],
    lbIndex: -1,
    lbZoomed: false,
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
  // 1. Identity & Hero Reel
  // =========================================================================
  function initHero() {
    document.title = `${data.brand.name} — Visual Archive & Atelier`;
    $("brand-initials").textContent = data.brand.initials;
    $("brand-wordmark").textContent = data.brand.wordmark;

    $("hero-eyebrow").textContent = data.hero.eyebrow;
    $("hero-line-1").textContent = data.hero.headlineLine1;
    $("hero-line-italic").textContent = data.hero.headlineItalic;
    $("hero-intro").textContent = data.hero.intro;

    const pCta = $("hero-primary-cta");
    pCta.textContent = data.hero.primaryCta.label;
    pCta.href = data.hero.primaryCta.href;

    const sCta = $("hero-secondary-cta");
    sCta.textContent = data.hero.secondaryCta.label;
    sCta.href = data.hero.secondaryCta.href;

    state.heroSlides = (data.hero.featuredIds || [])
      .map((id) => data.photos.find((p) => p.id === id))
      .filter(Boolean);

    if (!state.heroSlides.length) {
      state.heroSlides = data.photos.slice(0, 4);
    }

    const stage = $("hero-stage");
    stage.innerHTML = state.heroSlides
      .map(
        (photo, idx) => `
          <div class="hero-slide ${idx === 0 ? "is-active" : ""}" data-slide="${idx}">
            <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.title)}" decoding="async" />
          </div>
        `
      )
      .join("");

    const bars = $("hero-slide-bars");
    bars.style.gridTemplateColumns = `repeat(${state.heroSlides.length}, 1fr)`;
    bars.innerHTML = state.heroSlides
      .map(
        (photo, idx) => `
          <button
            type="button"
            role="tab"
            aria-selected="${idx === 0}"
            aria-label="Show featured photo: ${escapeHtml(photo.title)}"
            class="slide-bar-btn ${idx === 0 ? "is-active" : ""}"
            data-slide="${idx}"
          >
            <span class="slide-bar-track"><span class="slide-bar-fill"></span></span>
          </button>
        `
      )
      .join("");

    bars.querySelectorAll(".slide-bar-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setHeroSlide(Number(btn.getAttribute("data-slide")));
        restartHeroAutoplay();
      });
    });

    $("hero-prev").addEventListener("click", () => {
      setHeroSlide((state.heroIdx - 1 + state.heroSlides.length) % state.heroSlides.length);
      restartHeroAutoplay();
    });

    $("hero-next").addEventListener("click", () => {
      setHeroSlide((state.heroIdx + 1) % state.heroSlides.length);
      restartHeroAutoplay();
    });

    $("hero-inspect-btn").addEventListener("click", () => {
      const activePhoto = state.heroSlides[state.heroIdx];
      const idxInAll = data.photos.findIndex((p) => p.id === activePhoto.id);
      openLightbox(data.photos, idxInAll >= 0 ? idxInAll : 0);
    });

    updateHeroTelemetry();
    restartHeroAutoplay();
  }

  function setHeroSlide(index) {
    state.heroIdx = index;
    document.querySelectorAll(".hero-slide").forEach((el, idx) => {
      el.classList.toggle("is-active", idx === index);
    });
    document.querySelectorAll(".slide-bar-btn").forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === index);
      btn.setAttribute("aria-selected", String(idx === index));
    });
    updateHeroTelemetry();
  }

  function updateHeroTelemetry() {
    const p = state.heroSlides[state.heroIdx];
    if (!p) return;
    const cur = String(state.heroIdx + 1).padStart(2, "0");
    const tot = String(state.heroSlides.length).padStart(2, "0");
    $("hero-slide-index").textContent = `FRAME ${cur} / ${tot} · ${p.category}`;
    $("hero-slide-title").textContent = p.title;
    $("hero-slide-specs").textContent = `${p.camera} · ${p.focal} · ${p.aperture} · ${p.shutter} · ${p.iso}`;
  }

  function restartHeroAutoplay() {
    clearInterval(state.heroTimer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    state.heroTimer = setInterval(() => {
      if (!$("lightbox").hidden) return;
      setHeroSlide((state.heroIdx + 1) % state.heroSlides.length);
    }, 6500);
  }

  // =========================================================================
  // 2. Marquee Ticker
  // =========================================================================
  function initMarquee() {
    const items = data.marquee || [];
    const html = items
      .map((text) => `<span class="marquee-item">${escapeHtml(text)}</span>`)
      .join("");
    // Duplicate twice for seamless infinite loop
    $("marquee-track").innerHTML = html + html;
  }

  // =========================================================================
  // 3. Museum Photography Archive
  // =========================================================================
  function renderFilters() {
    const categories = ["All", ...data.photoCategories];
    const bar = $("filter-bar");

    bar.innerHTML = categories
      .map((cat) => {
        const count =
          cat === "All"
            ? data.photos.length
            : data.photos.filter((p) => p.category === cat).length;
        const active = state.category === cat ? "is-active" : "";
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${state.category === cat}"
            class="filter-pill ${active}"
            data-category="${escapeHtml(cat)}"
          >
            <span>${escapeHtml(cat)}</span>
            <span class="filter-count">${String(count).padStart(2, "0")}</span>
          </button>
        `;
      })
      .join("");

    bar.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-category");
        renderFilters();
        renderGallery();
      });
    });
  }

  function renderGallery() {
    const grid = $("photo-gallery");
    state.filteredPhotos =
      state.category === "All"
        ? [...data.photos]
        : data.photos.filter((p) => p.category === state.category);

    // Apply bespoke layout class based on active view and filtered set
    const classes = ["gallery-grid", state.view === "exhibition" ? "view-exhibition" : "view-contact"];
    if (state.view === "exhibition") {
      if (state.category === "All" && state.filteredPhotos.length === 5) {
        classes.push("is-all-layout");
      } else if (state.filteredPhotos.length === 1) {
        classes.push("is-filtered-single");
      } else {
        classes.push("is-filtered-multi");
      }
    }
    grid.className = classes.join(" ");

    grid.innerHTML = state.filteredPhotos
      .map((photo, idx) => {
        const portraitClass = photo.aspect === "portrait" ? "is-portrait" : "";
        return `
          <button
            type="button"
            class="plate-card reveal is-visible ${portraitClass}"
            data-slot="${idx}"
            data-index="${idx}"
            aria-label="Inspect Plate ${escapeHtml(photo.plate)}: ${escapeHtml(photo.title)}"
          >
            <div class="plate-media">
              <img
                src="${escapeHtml(photo.src)}"
                alt="${escapeHtml(photo.title)} — ${escapeHtml(photo.subtitle)}"
                loading="lazy"
                decoding="async"
              />
              <span class="plate-badge">PLATE ${escapeHtml(photo.plate)}</span>
              <span class="plate-expand-hint">INSPECT FULL RES ↗</span>
            </div>

            <div class="plate-footer">
              <div class="plate-footer-top">
                <h3 class="plate-title">${escapeHtml(photo.title)}</h3>
                <span class="plate-cat">${escapeHtml(photo.category)}</span>
              </div>
              <p class="plate-sub">${escapeHtml(photo.subtitle)}</p>
              <div class="plate-exif">
                <span>${escapeHtml(photo.camera)} · ${escapeHtml(photo.focal)} · ${escapeHtml(photo.aperture)} · ${escapeHtml(photo.shutter)}</span>
                <span>${escapeHtml(photo.resolution)}</span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll(".plate-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.getAttribute("data-index"));
        openLightbox(state.filteredPhotos, idx);
      });
    });
  }

  function initViewSwitch() {
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.getAttribute("data-view");
        document.querySelectorAll(".seg-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderGallery();
      });
    });
  }

  // =========================================================================
  // 4. Fullscreen Cinema Lightbox with 1:1 Pixel Inspection Zoom
  // =========================================================================
  function openLightbox(list, index) {
    if (!list || !list.length) return;
    state.lbList = list;
    state.lbIndex = index;
    setLightboxZoom(false);
    renderLightboxFrame();

    const lb = $("lightbox");
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $("lb-close").focus();
  }

  function closeLightbox() {
    setLightboxZoom(false);
    $("lightbox").hidden = true;
    document.body.style.overflow = "";
    state.lbIndex = -1;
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
    img.src = p.src;
    img.alt = `${p.title} — ${p.subtitle}`;
    img.style.transformOrigin = "50% 50%";

    $("lb-plate").textContent = `PLATE ${p.plate}`;
    $("lb-counter").textContent = `${state.lbIndex + 1} / ${state.lbList.length}`;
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

  function setLightboxZoom(zoomed, originX = 50, originY = 50) {
    state.lbZoomed = zoomed;
    const viewport = $("lb-viewport");
    const img = $("lb-img");
    const btn = $("lb-zoom-btn");

    if (zoomed && img.clientWidth > 0 && img.naturalWidth > 0) {
      const nativeRatio = img.naturalWidth / img.clientWidth;
      const zoomScale = Math.max(2.2, Math.min(4.2, nativeRatio));
      viewport.style.setProperty("--zoom-scale", zoomScale.toFixed(2));
    }

    viewport.classList.toggle("is-zoomed", zoomed);
    btn.classList.toggle("is-active", zoomed);
    btn.textContent = zoomed ? "Reset Zoom" : "Inspect 1:1";
    img.style.transformOrigin = zoomed ? `${originX}% ${originY}%` : "50% 50%";
  }

  function initLightbox() {
    $("lb-close").addEventListener("click", closeLightbox);
    $("lb-backdrop").addEventListener("click", closeLightbox);
    $("lb-prev").addEventListener("click", () => stepLightbox(-1));
    $("lb-next").addEventListener("click", () => stepLightbox(1));

    $("lb-zoom-btn").addEventListener("click", () => {
      setLightboxZoom(!state.lbZoomed);
    });

    const viewport = $("lb-viewport");
    const img = $("lb-img");

    viewport.addEventListener("click", (e) => {
      const rect = img.getBoundingClientRect();
      const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      setLightboxZoom(!state.lbZoomed, x, y);
    });

    viewport.addEventListener("mousemove", (e) => {
      if (!state.lbZoomed) return;
      const rect = viewport.getBoundingClientRect();
      const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      img.style.transformOrigin = `${x}% ${y}%`;
    });

    document.addEventListener("keydown", (e) => {
      if ($("lightbox").hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "z" || e.key === "Z") setLightboxZoom(!state.lbZoomed);
    });
  }

  // =========================================================================
  // 5. Interests & Craft (with subtle cursor spotlight)
  // =========================================================================
  function renderInterests() {
    const grid = $("interests-grid");
    grid.innerHTML = data.interests
      .map((item, idx) => {
        const highlights = (item.highlights || [])
          .map((h) => `<li>${escapeHtml(h)}</li>`)
          .join("");
        const tags = (item.tags || [])
          .map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`)
          .join("");

        return `
          <article class="interest-card reveal">
            <div class="interest-index">${escapeHtml(item.index)}</div>
            <h3 class="interest-title">${escapeHtml(item.title)}</h3>
            <p class="interest-summary">${escapeHtml(item.summary)}</p>

            <div class="interest-details" id="interest-detail-${idx}" hidden>
              <div>${escapeHtml(item.details)}</div>
              ${highlights ? `<ul class="interest-highlights">${highlights}</ul>` : ""}
            </div>

            <div class="interest-tags">${tags}</div>

            <button
              type="button"
              class="interest-toggle"
              aria-expanded="false"
              aria-controls="interest-detail-${idx}"
            >
              Read Field Notes +
            </button>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".interest-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });

    grid.querySelectorAll(".interest-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panel = $(btn.getAttribute("aria-controls"));
        const isOpen = !panel.hidden;
        panel.hidden = isOpen;
        btn.setAttribute("aria-expanded", String(!isOpen));
        btn.textContent = isOpen ? "Read Field Notes +" : "Close Notes −";
      });
    });
  }

  // =========================================================================
  // 6. About & Studio Dossier
  // =========================================================================
  function renderAbout() {
    $("about-eyebrow").textContent = data.about.eyebrow;
    $("about-heading").textContent = data.about.heading;
    $("about-paragraphs").innerHTML = data.about.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    $("dossier-title").textContent = data.about.dossierTitle;
    $("dossier-stamp").textContent = data.about.dossierStamp;
    $("dossier-list").innerHTML = data.about.dossier
      .map(
        (row) => `
          <div class="dossier-row">
            <dt>${escapeHtml(row.label)}</dt>
            <dd>${escapeHtml(row.value)}</dd>
          </div>
        `
      )
      .join("");
  }

  // =========================================================================
  // 7. Footer & Contact
  // =========================================================================
  function renderFooter() {
    $("contact-eyebrow").textContent = data.contact.eyebrow;
    $("contact-heading").textContent = data.contact.heading;
    $("contact-subtext").textContent = data.contact.subtext;

    const emailHtml = data.contact.email
      ? `<a href="mailto:${escapeHtml(data.contact.email)}" class="btn-pill btn-pill-gold">Email Herman</a>`
      : "";

    const socialsHtml = (data.contact.socials || [])
      .map(
        (s) =>
          `<a href="${escapeHtml(s.href)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">${escapeHtml(s.label)} ↗</a>`
      )
      .join("");

    $("contact-links").innerHTML = emailHtml + socialsHtml;

    const year = new Date().getFullYear();
    $("footer-copyright").textContent = `© ${year} ${data.brand.name}. ${data.brand.footerNote}`;
  }

  // =========================================================================
  // 8. Theme Toggle, Scroll Effects, Mobile Menu & Reveal Observer
  // =========================================================================
  function initChrome() {
    // Theme toggle
    $("theme-toggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "dark";
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("herman-site-theme", next);
    });

    // Mobile drawer
    const menuBtn = $("mobile-menu-btn");
    const mobileNav = $("mobile-nav");
    menuBtn.addEventListener("click", () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Header glass + scroll progress bar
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

    // IntersectionObserver scroll reveals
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
        { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // Boot everything
  initHero();
  initMarquee();
  renderFilters();
  renderGallery();
  initViewSwitch();
  initLightbox();
  renderInterests();
  renderAbout();
  renderFooter();
  initChrome();
})();
