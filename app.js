(function () {
  const data = window.SITE_DATA;
  if (!data) {
    console.error("SITE_DATA not found. Make sure data.js is loaded before app.js.");
    return;
  }

  const state = {
    category: "All",
    layout: "grid",
    lightboxIndex: -1,
    filteredPhotos: [...data.photos],
  };

  // --- Utilities ---
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // --- 1. Populate Static Text & Hero ---
  function renderSiteMeta() {
    document.title = `${data.brand.name} — Personal Website`;
    $("brand-initials").textContent = data.brand.initials;
    $("brand-name").textContent = data.brand.name;

    $("hero-eyebrow").textContent = data.brand.roleTag;
    $("hero-headline").textContent = data.hero.headline;
    $("hero-intro").textContent = data.hero.intro;

    const primaryCta = $("hero-primary-cta");
    primaryCta.textContent = data.hero.primaryCta.label;
    primaryCta.href = data.hero.primaryCta.href;

    const secondaryCta = $("hero-secondary-cta");
    secondaryCta.textContent = data.hero.secondaryCta.label;
    secondaryCta.href = data.hero.secondaryCta.href;

    const featured =
      data.photos.find((p) => p.id === data.hero.featuredPhotoId) || data.photos[0];
    if (featured) {
      $("hero-featured-img").src = featured.src;
      $("hero-featured-img").alt = featured.title;
      $("hero-featured-title").textContent = featured.title;
      $("hero-featured-meta").textContent = featured.location;
      $("hero-featured-btn").addEventListener("click", () => {
        // Open featured photo in lightbox across all photos
        state.filteredPhotos = [...data.photos];
        const idx = data.photos.findIndex((p) => p.id === featured.id);
        openLightbox(idx >= 0 ? idx : 0);
      });
    }
  }

  // --- 2. Photo Gallery & Filters ---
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
            <span class="filter-count">${count}</span>
          </button>
        `;
      })
      .join("");

    bar.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-category");
        renderFilters();
        renderPhotos();
      });
    });
  }

  function renderPhotos() {
    const grid = $("photo-grid");
    state.filteredPhotos =
      state.category === "All"
        ? [...data.photos]
        : data.photos.filter((p) => p.category === state.category);

    grid.innerHTML = state.filteredPhotos
      .map((photo, index) => {
        const wideClass =
          state.layout === "editorial" && index % 4 === 0 && state.filteredPhotos.length >= 3
            ? "is-wide"
            : "";

        return `
          <button
            type="button"
            class="photo-card ${wideClass}"
            data-index="${index}"
            aria-label="View ${escapeHtml(photo.title)}"
          >
            <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.title)}" loading="lazy" />
            <div class="photo-overlay">
              <span class="photo-overlay-cat">${escapeHtml(photo.category)}</span>
              <span class="photo-overlay-title">${escapeHtml(photo.title)}</span>
              <span class="photo-overlay-loc">${escapeHtml(photo.location)} · ${escapeHtml(photo.date)}</span>
            </div>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll(".photo-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.getAttribute("data-index"));
        openLightbox(idx);
      });
    });
  }

  function setupLayoutSwitch() {
    document.querySelectorAll(".layout-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.layout = btn.getAttribute("data-layout");
        document.querySelectorAll(".layout-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderPhotos();
      });
    });
  }

  // --- 3. Lightbox Modal ---
  function openLightbox(index) {
    if (!state.filteredPhotos.length) return;
    state.lightboxIndex = index;
    updateLightboxContent();
    const lightbox = $("lightbox");
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    $("lightbox-close").focus();
  }

  function closeLightbox() {
    $("lightbox").hidden = true;
    document.body.style.overflow = "";
    state.lightboxIndex = -1;
  }

  function updateLightboxContent() {
    const photo = state.filteredPhotos[state.lightboxIndex];
    if (!photo) return;

    $("lightbox-img").src = photo.src;
    $("lightbox-img").alt = photo.title;
    $("lightbox-category").textContent = photo.category;
    $("lightbox-date").textContent = `${photo.location} · ${photo.date}`;
    $("lightbox-title").textContent = photo.title;
    $("lightbox-caption").textContent = photo.caption || "";
    $("lightbox-meta").textContent = photo.meta || "";
    $("lightbox-counter").textContent = `${state.lightboxIndex + 1} / ${state.filteredPhotos.length}`;
  }

  function stepLightbox(delta) {
    if (state.lightboxIndex < 0 || !state.filteredPhotos.length) return;
    const len = state.filteredPhotos.length;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    updateLightboxContent();
  }

  function setupLightbox() {
    $("lightbox-close").addEventListener("click", closeLightbox);
    $("lightbox-backdrop").addEventListener("click", closeLightbox);
    $("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
    $("lightbox-next").addEventListener("click", () => stepLightbox(1));

    document.addEventListener("keydown", (e) => {
      if ($("lightbox").hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  // --- 4. Interests ---
  function renderInterests() {
    const grid = $("interests-grid");
    grid.innerHTML = data.interests
      .map((item, idx) => {
        const highlights = (item.highlights || [])
          .map((h) => `<li>${escapeHtml(h)}</li>`)
          .join("");
        const tags = (item.tags || [])
          .map((t) => `<span class="pill">${escapeHtml(t)}</span>`)
          .join("");

        return `
          <article class="interest-card">
            <div class="interest-icon" aria-hidden="true">${escapeHtml(item.icon)}</div>
            <h3 class="interest-title">${escapeHtml(item.title)}</h3>
            <p class="interest-summary">${escapeHtml(item.summary)}</p>

            <div class="interest-details" id="interest-detail-${idx}" hidden>
              <div>${escapeHtml(item.details || "")}</div>
              ${highlights ? `<ul class="interest-highlights">${highlights}</ul>` : ""}
            </div>

            <div class="tag-list">${tags}</div>

            <button
              type="button"
              class="interest-toggle"
              aria-expanded="false"
              aria-controls="interest-detail-${idx}"
            >
              Read more
            </button>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".interest-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = $(btn.getAttribute("aria-controls"));
        const isOpen = !target.hidden;
        target.hidden = isOpen;
        btn.setAttribute("aria-expanded", String(!isOpen));
        btn.textContent = isOpen ? "Read more" : "Show less";
      });
    });
  }

  // --- 5. About & Currently ---
  function renderAbout() {
    $("about-heading").textContent = data.about.heading;
    $("about-paragraphs").innerHTML = data.about.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    $("currently-updated").textContent = `Updated ${data.about.currentlyUpdated}`;
    $("currently-list").innerHTML = data.about.currently
      .map(
        (row) => `
          <div class="currently-row">
            <dt>${escapeHtml(row.label)}</dt>
            <dd>${escapeHtml(row.value)}</dd>
          </div>
        `
      )
      .join("");
  }

  // --- 6. Contact & Footer ---
  function renderContact() {
    $("contact-heading").textContent = data.contact.heading;
    $("contact-subtext").textContent = data.contact.subtext;

    const linksEl = $("contact-links");
    const emailBtn = data.contact.email
      ? `<a href="mailto:${escapeHtml(data.contact.email)}" class="btn btn-primary">Email Me</a>`
      : "";
    const socialBtns = (data.contact.socials || [])
      .map(
        (s) =>
          `<a href="${escapeHtml(s.href)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${escapeHtml(s.label)}</a>`
      )
      .join("");

    linksEl.innerHTML = emailBtn + socialBtns;

    const year = new Date().getFullYear();
    $("footer-copyright").textContent = `© ${year} ${data.brand.name}. ${data.brand.footerNote}`;
  }

  // --- 7. Theme Toggle & Mobile Menu ---
  function setupThemeToggle() {
    $("theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("site-theme", next);
    });
  }

  function setupMobileNav() {
    const btn = $("mobile-menu-btn");
    const menu = $("mobile-nav");

    btn.addEventListener("click", () => {
      const open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.hidden = true;
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Initialize everything
  renderSiteMeta();
  renderFilters();
  renderPhotos();
  setupLayoutSwitch();
  setupLightbox();
  renderInterests();
  renderAbout();
  renderContact();
  setupThemeToggle();
  setupMobileNav();
})();
