/* ==========================================================================
   SAMBONI TOURS AND SAFARI — SHARED CHROME, 2-LEVEL DRAWER & LIGHTBOX
   ========================================================================== */

(function () {
  const DATA = window.SAMBONI_DATA;
  if (!DATA) return;

  const PAGE = document.body.dataset.page || "home";
  const PAGE_TITLE = document.body.dataset.context || "";

  /* ------------------------------------------------------------------------
     0. Theme State Manager (Light / Dark Mode with Persistence)
     ------------------------------------------------------------------------ */
  const THEME_KEY = "samboni_theme";

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch {}
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  }

  function updateThemeControls(theme) {
    const isLight = theme === "light";
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(isLight));
      btn.setAttribute("aria-label", isLight ? "Switch to Dark Mode" : "Switch to Light Mode");
      btn.setAttribute("title", isLight ? "Switch to Dark Mode" : "Switch to Light Mode");
      const labelEl = btn.querySelector("[data-theme-label]");
      if (labelEl) {
        labelEl.textContent = isLight ? "Dark Mode" : "Light Mode";
      }
    });
  }

  function applyTheme(theme, { animate = false } = {}) {
    const normalized = theme === "light" ? "light" : "dark";
    if (animate) {
      document.documentElement.classList.add("theme-transitioning");
      setTimeout(() => document.documentElement.classList.remove("theme-transitioning"), 380);
    }
    document.documentElement.dataset.theme = normalized;
    try {
      localStorage.setItem(THEME_KEY, normalized);
    } catch {}
    updateThemeControls(normalized);
    window.dispatchEvent(new CustomEvent("samboni:theme-change", { detail: { theme: normalized } }));
  }

  function toggleTheme() {
    applyTheme(getSavedTheme() === "light" ? "dark" : "light", { animate: true });
  }

  window.SAMBONI_THEME = {
    get: getSavedTheme,
    set: (t) => applyTheme(t, { animate: true }),
    toggle: toggleTheme
  };

  /* ------------------------------------------------------------------------
     1. Preloader (shown swiftly on first session entry)
     ------------------------------------------------------------------------ */
  function initPreloader() {
    const preloader = document.createElement("div");
    preloader.className = "preloader";
    preloader.setAttribute("aria-hidden", "true");
    preloader.innerHTML = `
      <div class="preloader__mark">
        <img src="${DATA.brand.logo}" alt="Samboni Emblem" />
      </div>
      <div class="preloader__label">SAMBONI TOURS AND SAFARI</div>
    `;
    document.body.prepend(preloader);

    const alreadySeen = sessionStorage.getItem("samboni_loaded");
    const delay = alreadySeen ? 180 : 620;
    sessionStorage.setItem("samboni_loaded", "1");

    const finish = () => {
      preloader.classList.add("is-done");
      setTimeout(() => preloader.remove(), 600);
    };

    if (document.readyState === "complete") {
      setTimeout(finish, delay);
    } else {
      window.addEventListener("load", () => setTimeout(finish, delay), { once: true });
      setTimeout(finish, 2400);
    }
  }

  /* ------------------------------------------------------------------------
     2. Top Strip (Homepage) + Fixed Minimal Header + 2-Level Split Drawer
     ------------------------------------------------------------------------ */
  function renderChrome() {
    if (PAGE === "home") {
      document.body.classList.add("has-top-strip", "is-home");
      const strip = document.createElement("div");
      strip.className = "top-strip";
      strip.innerHTML = `
        <span class="top-strip__full">ZANZIBAR ARCHIPELAGO &amp; TANZANIA WILDLIFE EXPEDITIONS</span>
        <span class="top-strip__short">ZANZIBAR &amp; TANZANIA</span>
        <span class="top-strip__dot">&bull;</span>
        <a href="contact.html">${DATA.brand.phone}</a>
      `;
      document.body.prepend(strip);
    }

    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <a href="index.html" class="header-brand" aria-label="Samboni Tours and Safari Homepage">
        <img class="header-brand__logo" src="${DATA.brand.logo}" alt="Samboni Tours and Safari" />
        <span class="header-brand__name">SAMBONI</span>
        ${PAGE_TITLE ? `<span class="header-brand__divider" aria-hidden="true"></span><span class="header-brand__context">${PAGE_TITLE}</span>` : ""}
      </a>

      <nav class="header-quick-links" aria-label="Primary Navigation">
        <a href="index.html" class="${PAGE === "home" ? "is-active" : ""}">Home</a>
        <a href="about.html" class="${PAGE === "about" ? "is-active" : ""}">About</a>
        <a href="services.html" class="${PAGE === "services" ? "is-active" : ""}">Services</a>
        <a href="packages.html" class="${PAGE === "packages" ? "is-active" : ""}">Packages</a>
        <a href="rentals.html" class="${["rentals", "hotels", "houses", "cars"].includes(PAGE) ? "is-active" : ""}">Rentals</a>
        <a href="events.html" class="${PAGE === "events" ? "is-active" : ""}">Offers</a>
        <a href="gallery.html" class="${PAGE === "gallery" ? "is-active" : ""}">Gallery</a>
      </nav>

      <div class="header-actions">
        <a href="contact.html" class="pill-btn pill-btn--gold pill-btn--sm header-cta">Plan Your Safari</a>
        <button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch to Light Mode" aria-pressed="false" title="Switch to Light Mode">
          <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
          </svg>
          <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        </button>
        <button class="menu-toggle" type="button" aria-label="Open Navigation Menu" aria-expanded="false" aria-controls="samboniNavDrawer">
          <span></span>
          <span></span>
        </button>
      </div>
    `;
    document.body.appendChild(header);

    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 2-Level GTA VI Split-Screen Drawer
    const drawer = document.createElement("aside");
    drawer.id = "samboniNavDrawer";
    drawer.className = "nav-drawer";
    drawer.setAttribute("aria-hidden", "true");
    drawer.innerHTML = `
      <div class="nav-drawer__ambient">
        <div class="nav-drawer__watermark">SAMBONI</div>
        <div class="nav-drawer__brand-block">
          <div class="nav-drawer__brand-row">
            <img src="${DATA.brand.logo}" alt="Samboni Crest" />
            <div>
              <div class="eyebrow">KISAUNI &bull; ZANZIBAR</div>
              <div class="condensed-title" style="font-size:1.15rem;color:var(--text-ivory);">${DATA.brand.name}</div>
            </div>
          </div>
          <p class="nav-drawer__tagline gradient-text">ISLAND SPICE TO ENDLESS SAVANNA.</p>
          <p class="body-copy">Curated Zanzibar marine voyages, bespoke Serengeti &amp; Ngorongoro safaris, Kilimanjaro ascents, private beachfront stays, and VIP chauffeur transfers.</p>
        </div>
        <div class="nav-drawer__meta">
          <div class="nav-drawer__contact-list">
            <a href="${DATA.brand.phoneHref}">${DATA.brand.phone}</a>
            <a href="mailto:${DATA.brand.email}">${DATA.brand.email}</a>
            <span>${DATA.brand.address}</span>
          </div>
          <a href="contact.html" class="pill-btn pill-btn--gold">Book Private Trip</a>
        </div>
      </div>

      <div class="nav-drawer__panel">
        <div class="nav-drawer__top">
          <span class="eyebrow" id="drawerLevelLabel">MENU</span>
          <button class="nav-drawer__close" type="button" aria-label="Close Navigation Menu">&times;</button>
        </div>

        <div class="nav-drawer__levels">
          <div class="nav-level" id="navLevelPrimary">
            <a href="index.html" class="nav-drawer__link ${PAGE === "home" ? "is-active" : ""}">Home</a>
            <a href="about.html" class="nav-drawer__link ${PAGE === "about" ? "is-active" : ""}">About Us</a>
            <a href="services.html" class="nav-drawer__link ${PAGE === "services" ? "is-active" : ""}">Services <small>18 TOURS</small></a>
            <a href="packages.html" class="nav-drawer__link ${PAGE === "packages" ? "is-active" : ""}">Packages <small>10 CURATED</small></a>
            <button type="button" class="nav-drawer__link ${["rentals", "hotels", "houses", "cars"].includes(PAGE) ? "is-active" : ""}" id="openRentalsSubmenu">
              Rental Services <small>EXPLORE &rsaquo;</small>
            </button>
            <a href="events.html" class="nav-drawer__link ${PAGE === "events" ? "is-active" : ""}">Special Offers</a>
            <a href="gallery.html" class="nav-drawer__link ${PAGE === "gallery" ? "is-active" : ""}">Gallery</a>
            <a href="reviews.html" class="nav-drawer__link ${PAGE === "reviews" ? "is-active" : ""}">Reviews</a>
            <a href="contact.html" class="nav-drawer__link ${PAGE === "contact" ? "is-active" : ""}">Contact &amp; Book</a>
          </div>

          <div class="nav-level" id="navLevelRentals" hidden>
            <button type="button" class="nav-level__back" id="backToPrimaryMenu">&larr; Back | Main Menu</button>
            <a href="rentals.html" class="nav-drawer__link ${PAGE === "rentals" ? "is-active" : ""}">Rentals Overview</a>
            <a href="hotels.html" class="nav-drawer__link ${PAGE === "hotels" ? "is-active" : ""}">Luxury Hotels <small>9 STAYS</small></a>
            <a href="houses.html" class="nav-drawer__link ${PAGE === "houses" ? "is-active" : ""}">Private Houses <small>3 VILLAS</small></a>
            <a href="cars.html" class="nav-drawer__link ${PAGE === "cars" ? "is-active" : ""}">VIP Car Hire <small>3 FLEET</small></a>
          </div>
        </div>

        <div class="nav-drawer__mobile-cta">
          <a href="${DATA.brand.phoneHref}" class="pill-btn pill-btn--ghost pill-btn--sm">${DATA.brand.phone}</a>
          <a href="contact.html" class="pill-btn pill-btn--gold pill-btn--sm">Book Private Trip</a>
        </div>

        <div class="nav-drawer__controls">
          <button type="button" class="theme-toggle--drawer" id="themePreferenceToggle" data-theme-toggle aria-pressed="false">
            <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4"></circle>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
            </svg>
            <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
            <span data-theme-label>Light Mode</span>
          </button>
          <button type="button" class="motion-toggle" id="motionPreferenceToggle" aria-pressed="true">
            <span>Cinematic Motion</span>
            <span class="motion-toggle__pill" aria-hidden="true"></span>
          </button>
          <a href="${DATA.brand.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn--ghost pill-btn--sm">WhatsApp Concierge</a>
        </div>
      </div>
    `;
    document.body.appendChild(drawer);

    const toggleBtn = header.querySelector(".menu-toggle");
    const closeBtn = drawer.querySelector(".nav-drawer__close");
    const primaryLevel = drawer.querySelector("#navLevelPrimary");
    const rentalsLevel = drawer.querySelector("#navLevelRentals");
    const openSubBtn = drawer.querySelector("#openRentalsSubmenu");
    const backSubBtn = drawer.querySelector("#backToPrimaryMenu");
    const levelLabel = drawer.querySelector("#drawerLevelLabel");

    function setDrawer(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggleBtn.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("drawer-open", open);
      if (!open) {
        primaryLevel.hidden = false;
        rentalsLevel.hidden = true;
        levelLabel.textContent = "MENU";
      }
    }

    toggleBtn.addEventListener("click", () => setDrawer(true));
    closeBtn.addEventListener("click", () => setDrawer(false));
    openSubBtn.addEventListener("click", () => {
      primaryLevel.hidden = true;
      rentalsLevel.hidden = false;
      levelLabel.textContent = "RENTAL SERVICES";
    });
    backSubBtn.addEventListener("click", () => {
      rentalsLevel.hidden = true;
      primaryLevel.hidden = false;
      levelLabel.textContent = "MENU";
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawer(false);
      }
    });

    // Motion Preference Toggle
    const motionBtn = drawer.querySelector("#motionPreferenceToggle");
    const storedReduced = localStorage.getItem("samboni_reduced_motion") === "1";
    const sysReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMotionOn = !(storedReduced || sysReduced);

    function applyMotionState(enabled) {
      document.documentElement.classList.toggle("reduced-motion", !enabled);
      motionBtn.setAttribute("aria-pressed", String(enabled));
      localStorage.setItem("samboni_reduced_motion", enabled ? "0" : "1");
      window.dispatchEvent(new CustomEvent("samboni:motion-change", { detail: { enabled } }));
    }

    applyMotionState(isMotionOn);
    motionBtn.addEventListener("click", () => {
      const currentlyOn = motionBtn.getAttribute("aria-pressed") === "true";
      applyMotionState(!currentlyOn);
    });

    // Theme Toggles (Header & Drawer)
    applyTheme(getSavedTheme(), { animate: false });
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", toggleTheme);
    });
  }

  /* ------------------------------------------------------------------------
     3. Pure Black Lightbox Modal (Images & Videos)
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.id = "samboniLightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-hidden", "true");
    lb.innerHTML = `
      <button type="button" class="lightbox__close" aria-label="Close Media Viewer">&times;</button>
      <div class="lightbox__stage"></div>
      <div class="lightbox__caption">
        <strong></strong>
        <span></span>
      </div>
    `;
    document.body.appendChild(lb);

    const stage = lb.querySelector(".lightbox__stage");
    const capTitle = lb.querySelector(".lightbox__caption strong");
    const capSub = lb.querySelector(".lightbox__caption span");
    const closeBtn = lb.querySelector(".lightbox__close");

    function closeLightbox() {
      const vid = stage.querySelector("video");
      if (vid) vid.pause();
      stage.innerHTML = "";
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    }

    function openLightbox({ type = "image", src, poster = "", title = "", caption = "" }) {
      stage.innerHTML = "";
      if (type === "video") {
        const video = document.createElement("video");
        video.src = src;
        if (poster) video.poster = poster;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        video.loop = true;
        stage.appendChild(video);
      } else {
        const img = document.createElement("img");
        img.src = src;
        img.alt = title || "Samboni Tours and Safari";
        stage.appendChild(img);
      }
      capTitle.textContent = title;
      capSub.textContent = caption;
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    }

    closeBtn.addEventListener("click", closeLightbox);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lb.classList.contains("is-open")) closeLightbox();
    });

    // Global delegated listener for static photo [data-lightbox-src] only
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-lightbox-src]");
      if (!trigger || trigger.dataset.lightboxType === "video") return;
      e.preventDefault();
      openLightbox({
        type: "image",
        src: trigger.dataset.lightboxSrc,
        poster: trigger.dataset.lightboxPoster || "",
        title: trigger.dataset.lightboxTitle || "",
        caption: trigger.dataset.lightboxCaption || ""
      });
    });

    window.SAMBONI_LIGHTBOX = { open: openLightbox, close: closeLightbox };
  }

  /* ------------------------------------------------------------------------
     4. Continuous Ambient Video Controller (Bulletproof Infinite Loop)
     ------------------------------------------------------------------------ */
  let globalLoopGuardBound = false;

  function resumeVideo(video) {
    if (!video || !video.isConnected) return;
    if (video.closest("[aria-hidden='true']")) return;
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    if (video.ended) {
      try { video.currentTime = 0; } catch {}
    }
    if (video.paused || video.ended) {
      video.play().catch(() => {});
    }
  }

  function ensureContinuousVideos(rootEl = document) {
    const videos = rootEl.querySelectorAll("video");
    videos.forEach((video) => {
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("loop", "");
      video.setAttribute("autoplay", "");
      resumeVideo(video);

      if (!video.dataset.playBound) {
        video.dataset.playBound = "1";
        video.addEventListener("ended", () => {
          try { video.currentTime = 0; } catch {}
          video.play().catch(() => {});
        });
        video.addEventListener("pause", () => {
          if (!document.hidden && video.ended) {
            try { video.currentTime = 0; } catch {}
            video.play().catch(() => {});
          }
        });
        ["loadeddata", "canplay", "stalled"].forEach((evt) => {
          video.addEventListener(evt, () => {
            if (!document.hidden) resumeVideo(video);
          });
        });
      }
    });

    if (!globalLoopGuardBound) {
      globalLoopGuardBound = true;
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) ensureContinuousVideos(document);
      });
      setInterval(() => {
        if (document.hidden) return;
        document.querySelectorAll("video").forEach((v) => {
          if (v.readyState >= 2 && (v.ended || v.paused)) {
            resumeVideo(v);
          }
        });
      }, 2500);
    }
  }

  function initAmbientVideos(rootEl = document) {
    ensureContinuousVideos(rootEl);
    const tiles = rootEl.querySelectorAll("[data-ambient-video]");
    if (!tiles.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target.querySelector("video");
          if (!video) return;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          }
        });
      },
      { threshold: 0.1 }
    );

    tiles.forEach((tile) => {
      if (tile.dataset.ambientBound) return;
      tile.dataset.ambientBound = "1";
      const video = tile.querySelector("video");
      const fill = tile.querySelector(".ambient-video__progress-fill");
      if (!video) return;

      video.addEventListener("timeupdate", () => {
        if (fill && video.duration) {
          fill.style.width = `${(video.currentTime / video.duration) * 100}%`;
        }
      });

      io.observe(tile);
    });
  }

  /* ------------------------------------------------------------------------
     5. Monumental Footer & Floating WhatsApp Concierge
     ------------------------------------------------------------------------ */
  function renderFooter() {
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <div class="footer-banner">
          <div>
            <h2>Ready for Zanzibar &amp; the Serengeti?</h2>
            <p>Tailored safaris, island retreats, boutique hotels, villas, and VIP transfers crafted by local experts.</p>
          </div>
          <a href="contact.html" class="pill-btn pill-btn--gold">Plan Your Journey</a>
        </div>

        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-brand__head">
              <img src="${DATA.brand.logo}" alt="Samboni Logo" />
              <span>${DATA.brand.name}</span>
            </div>
            <p class="body-copy">Curating eco-conscious Zanzibar island adventures, Northern &amp; Southern Circuit wildlife safaris, and Mount Kilimanjaro expeditions from ${DATA.brand.address}.</p>
            <div class="nav-drawer__contact-list">
              <a href="${DATA.brand.phoneHref}">${DATA.brand.phone}</a>
              <a href="mailto:${DATA.brand.email}">${DATA.brand.email}</a>
              <span>${DATA.brand.address}</span>
            </div>
          </div>

          <div class="footer-col">
            <h3>Explore</h3>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="about.html">About Samboni</a></li>
              <li><a href="services.html">All 18 Services</a></li>
              <li><a href="packages.html">Signature Packages</a></li>
              <li><a href="events.html">Special Offers</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h3>Rental Services</h3>
            <ul>
              <li><a href="rentals.html">Rentals Hub</a></li>
              <li><a href="hotels.html">Zanzibar Hotels (9)</a></li>
              <li><a href="houses.html">Private Villas &amp; Houses (3)</a></li>
              <li><a href="cars.html">VIP Car Hire (3)</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h3>Guest Desk</h3>
            <ul>
              <li><a href="gallery.html">Editorial Gallery</a></li>
              <li><a href="reviews.html">Guest Reviews</a></li>
              <li><a href="contact.html">Concierge &amp; Booking</a></li>
              <li><a href="${DATA.brand.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp Desk</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>&copy; 2026 SAMBONI TOURS AND SAFARI &bull; ${DATA.brand.address}</span>
          <div class="footer-socials">
            <a href="${DATA.brand.facebook}" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="${DATA.brand.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(footer);

    const wa = document.createElement("a");
    wa.className = "whatsapp-fab";
    wa.href = DATA.brand.whatsappUrl;
    wa.target = "_blank";
    wa.rel = "noopener noreferrer";
    wa.setAttribute("aria-label", "Chat on WhatsApp with Samboni Concierge");
    wa.innerHTML = `<span class="whatsapp-fab__dot" aria-hidden="true"></span><svg class="whatsapp-fab__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.24.6.84 2.09.91 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.41-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.07.13.07.73-.17 1.41z"/></svg><span class="whatsapp-fab__label">WhatsApp VIP</span>`;
    document.body.appendChild(wa);
  }

  window.SAMBONI_UI = {
    initAmbientVideos,
    ensureContinuousVideos,
    renderAmbientVideoTile({ src, poster = "", badge = "", className = "" }) {
      return `
        <div class="media-tile ${className}" data-ambient-video>
          <video muted playsinline autoplay loop preload="auto" ${poster ? `poster="${poster}"` : ""}>
            <source src="${src}" type="video/mp4" />
          </video>
          ${badge ? `<span class="ambient-video__badge">${badge}</span>` : ""}
          <div class="ambient-video__progress"><div class="ambient-video__progress-fill"></div></div>
        </div>
      `;
    }
  };

  initPreloader();
  renderChrome();
  initLightbox();
  renderFooter();
  window.addEventListener("DOMContentLoaded", () => {
    initAmbientVideos(document);
    ["touchstart", "pointerdown", "scroll"].forEach((evt) => {
      window.addEventListener(evt, () => ensureContinuousVideos(document), { once: true, passive: true });
    });
  });
})();
