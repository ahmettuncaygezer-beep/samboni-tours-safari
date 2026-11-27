/* ==========================================================================
   SAMBONI TOURS AND SAFARI — HOMEPAGE RENDERER, CANVAS SCRUBBERS & CHAPTERS
   ========================================================================== */

(function () {
  const DATA = window.SAMBONI_DATA;
  if (!DATA) return;

  /* ------------------------------------------------------------------------
     1. Populate Dynamic Homepage Sections from SAMBONI_DATA
     ------------------------------------------------------------------------ */
  function populateHomepage() {
    // Editorial Bento Grid (Section 4)
    const bentoHost = document.getElementById("homeEditorialBento");
    if (bentoHost && window.SAMBONI_UI) {
      bentoHost.innerHTML = `
        <div class="media-tile editorial-bento__tile editorial-bento__tile--wide">
          <img src="assets/images/editorial/service-nakupenda-sandbank.jpg" alt="Nakupenda Sandbank Zanzibar" loading="lazy" />
          <div class="editorial-bento__caption">
            <span>Zanzibar Marine</span>
            <strong>Nakupenda Sandbank &amp; Safari Blue</strong>
          </div>
          <button type="button" class="media-tile__expand" aria-label="Expand Nakupenda Photo"
            data-lightbox-type="image"
            data-lightbox-src="assets/images/editorial/service-nakupenda-sandbank.jpg"
            data-lightbox-title="Nakupenda Sandbank"
            data-lightbox-caption="20 minutes offshore from Stone Town with seafood BBQ &amp; reef snorkeling">&#8599;</button>
        </div>

        ${window.SAMBONI_UI.renderAmbientVideoTile({
          src: "assets/videos/bento-elephants.mp4",
          poster: "assets/videos/bento-elephants-poster.jpg",
          badge: "LIVE MOTION",
          title: "Tarangire &amp; Savanna Elephants",
          caption: "Elephant herds moving across East African waterways",
          className: "editorial-bento__tile editorial-bento__tile--tall"
        })}

        <div class="media-tile editorial-bento__tile editorial-bento__tile--tall">
          <img src="assets/images/editorial/service-jozani-colobus.jpg" alt="Jozani Red Colobus Monkey" loading="lazy" />
          <div class="editorial-bento__caption">
            <span>Zanzibar Forest</span>
            <strong>Jozani Red Colobus &amp; Kuza Cave</strong>
          </div>
          <button type="button" class="media-tile__expand" aria-label="Expand Jozani Photo"
            data-lightbox-type="image"
            data-lightbox-src="assets/images/editorial/service-jozani-colobus.jpg"
            data-lightbox-title="Jozani Forest Tour"
            data-lightbox-caption="Endangered Zanzibar red colobus monkey in indigenous forest canopy">&#8599;</button>
        </div>

        <div class="media-tile editorial-bento__tile">
          <img src="assets/images/editorial/service-prison-tortoise.jpg" alt="Prison Island Giant Tortoise" loading="lazy" />
          <div class="editorial-bento__caption">
            <span>Changuu Island</span>
            <strong>Century-Old Giant Tortoises</strong>
          </div>
          <button type="button" class="media-tile__expand" aria-label="Expand Prison Island Photo"
            data-lightbox-type="image"
            data-lightbox-src="assets/images/editorial/service-prison-tortoise.jpg"
            data-lightbox-title="Prison Island (Changuu)"
            data-lightbox-caption="Giant Aldabra land tortoises 20 minutes by boat from Stone Town">&#8599;</button>
        </div>

        ${window.SAMBONI_UI.renderAmbientVideoTile({
          src: "assets/videos/bento-flamingos.mp4",
          poster: "assets/videos/bento-flamingos-poster.jpg",
          badge: "RIFT VALLEY",
          title: "Lake Manyara Flamingos",
          caption: "Soda-ash shores frequented by thousands of flamingos",
          className: "editorial-bento__tile"
        })}

        ${window.SAMBONI_UI.renderAmbientVideoTile({
          src: "assets/videos/bento-sunset-ocean.mp4",
          poster: "assets/videos/bento-sunset-ocean-poster.jpg",
          badge: "INDIAN OCEAN",
          title: "Zanzibar Sunset Horizons",
          caption: "Palm-lined coastlines glowing at twilight",
          className: "editorial-bento__tile editorial-bento__tile--wide"
        })}
      `;
      window.SAMBONI_UI.initAmbientVideos(bentoHost);
    }

    // Gliding Package Cards (Section 6)
    const pkgHost = document.getElementById("homePackageCards");
    if (pkgHost) {
      const featuredSlugs = [
        "sunrise-and-sunset-retreat",
        "taste-and-touch",
        "island-escape-adventure",
        "tanzania-wildlife-safari",
        "customized-expedition"
      ];
      const list = featuredSlugs.map((s) => DATA.packages.find((p) => p.slug === s)).filter(Boolean);
      pkgHost.innerHTML = list
        .map(
          (pkg) => `
          <article class="package-float-card" data-reveal>
            <div class="package-float-card__img">
              <img src="${pkg.image}" alt="${pkg.title}" loading="lazy" />
            </div>
            <div class="package-float-card__body">
              <span class="eyebrow">${pkg.duration} &bull; ${pkg.location}</span>
              <h3 class="display-title">${pkg.title}</h3>
              <p class="body-copy">${pkg.summary}</p>
              <div class="package-highlights-mini">
                ${pkg.highlights.slice(0, 3).map((h) => `<span>${h}</span>`).join("")}
              </div>
              <div style="margin-top:0.4rem;">
                <a href="contact.html?type=package&item=${pkg.slug}" class="pill-btn pill-btn--gold pill-btn--sm">Book This Package</a>
              </div>
            </div>
          </article>`
        )
        .join("");
    }

    // Why Choose Us & Why Zanzibar (Section 7)
    const whyUsHost = document.getElementById("homeWhyChooseUs");
    if (whyUsHost) {
      whyUsHost.innerHTML = DATA.whyChooseUs
        .map(
          (w) => `
          <div class="pillar-card" data-reveal>
            <div class="pillar-card__num">${w.num}</div>
            <h3>${w.title}</h3>
            <p class="body-copy">${w.text}</p>
          </div>`
        )
        .join("");
    }

    const whyZanHost = document.getElementById("homeWhyZanzibar");
    if (whyZanHost) {
      whyZanHost.innerHTML = DATA.whyZanzibar
        .map(
          (w) => `
          <div class="pillar-card" data-reveal>
            <div class="pillar-card__num">${w.num}</div>
            <h3>${w.title}</h3>
            <p class="body-copy">${w.text}</p>
          </div>`
        )
        .join("");
    }

    // Guest Reviews Strip (Section 9)
    const revHost = document.getElementById("homeReviewsGrid");
    if (revHost) {
      revHost.innerHTML = DATA.reviews
        .map(
          (r) => `
          <article class="review-mini" data-reveal>
            <div>
              <div class="review-mini__stars" aria-label="${r.rating} out of 5 stars">${"&#9733;".repeat(r.rating)}${"&#9734;".repeat(5 - r.rating)}</div>
              <blockquote style="margin-top:0.75rem;">&ldquo;${r.quote}&rdquo;</blockquote>
              <p class="review-mini__trans" style="margin-top:0.55rem;">${r.translation}</p>
            </div>
            <div class="review-mini__author">${r.name} &bull; ${r.date}</div>
          </article>`
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     2. Sticky Canvas Frame Scrubber (64 Frames, Interleaved Load, Mobile-Native)
     ------------------------------------------------------------------------ */
  function createCanvasScrubber({
    canvasId,
    folder,
    totalFrames = 64,
    trackSelector,
    leadInRatio = 0.25,
    fillId = null,
    pctId = null,
    eager = true
  }) {
    const canvas = document.getElementById(canvasId);
    const trackEl = trackSelector ? document.querySelector(trackSelector) : null;
    if (!canvas || !trackEl) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    const fillEl = fillId ? document.getElementById(fillId) : null;
    const pctEl = pctId ? document.getElementById(pctId) : null;
    const frames = new Array(totalFrames);

    let drawnFrame = -1;
    let targetProgress = 0;
    let smoothProgress = 0;
    let targetFrame = 0;
    let rafId = null;
    let queueStarted = false;

    function pad(n) {
      return String(n).padStart(3, "0");
    }

    function isReady(img) {
      return Boolean(img && img.complete && img.naturalWidth > 0);
    }

    function findNearestLoaded(index) {
      if (isReady(frames[index])) return frames[index];
      for (let d = 1; d < totalFrames; d++) {
        if (index - d >= 0 && isReady(frames[index - d])) return frames[index - d];
        if (index + d < totalFrames && isReady(frames[index + d])) return frames[index + d];
      }
      return null;
    }

    function drawFrame(index, force = false) {
      const clamped = Math.min(totalFrames - 1, Math.max(0, index));
      if (!force && clamped === drawnFrame) return;
      const img = findNearestLoaded(clamped);
      if (!img) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.floor(rect.width * dpr));
      const targetH = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      // object-fit: cover math
      const scale = Math.max(targetW / img.naturalWidth, targetH / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dx = (targetW - dw) * 0.5;
      const dy = (targetH - dh) * 0.5;
      ctx.drawImage(img, dx, dy, dw, dh);
      drawnFrame = clamped;
    }

    function buildInterleavedOrder() {
      const seen = new Set([0]);
      const order = [];
      for (const step of [8, 4, 2, 1]) {
        for (let i = step; i < totalFrames; i += step) {
          if (!seen.has(i)) {
            seen.add(i);
            order.push(i);
          }
        }
      }
      return order;
    }

    function startProgressiveQueue() {
      if (queueStarted) return;
      queueStarted = true;
      const queue = buildInterleavedOrder();
      const MAX_CONCURRENT = 6;
      let cursor = 0;

      function loadNext() {
        if (cursor >= queue.length) return;
        const idx = queue[cursor++];
        const im = new Image();
        im.decoding = "async";
        im.onload = () => {
          frames[idx] = im;
          if (Math.abs(idx - targetFrame) <= 4) {
            drawFrame(targetFrame, true);
          }
          loadNext();
        };
        im.onerror = loadNext;
        im.src = `assets/frames/${folder}/frame_${pad(idx + 1)}.jpg`;
      }

      for (let c = 0; c < MAX_CONCURRENT; c++) {
        loadNext();
      }
    }

    // Load frame 0 immediately so canvas is crisp right away
    const first = new Image();
    first.decoding = "async";
    first.onload = () => {
      drawFrame(0, true);
    };
    first.src = `assets/frames/${folder}/frame_${pad(1)}.jpg`;
    frames[0] = first;

    if (eager) {
      startProgressiveQueue();
    } else if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            obs.disconnect();
            startProgressiveQueue();
          }
        },
        { rootMargin: "1400px 0px" }
      );
      obs.observe(trackEl);
      setTimeout(() => {
        if (!queueStarted) startProgressiveQueue();
      }, 1200);
    } else {
      setTimeout(startProgressiveQueue, 600);
    }

    function computeTargetProgress() {
      if (document.documentElement.classList.contains("reduced-motion")) return 0;
      const rect = trackEl.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 1;
      const scrollable = Math.max(1, rect.height - vh);
      const leadIn = vh * leadInRatio;
      const raw = (leadIn - rect.top) / (scrollable + leadIn);
      return Math.min(1, Math.max(0, raw));
    }

    function applyVisualState() {
      targetFrame = Math.min(totalFrames - 1, Math.max(0, Math.round(smoothProgress * (totalFrames - 1))));
      drawFrame(targetFrame);
      const pct = Math.round(smoothProgress * 100);
      if (fillEl) {
        fillEl.style.width = `${Math.max(4, pct)}%`;
      }
      if (pctEl) {
        pctEl.textContent = `${pct}%`;
      }
      canvas.dataset.frame = String(targetFrame);
      canvas.dataset.progress = String(pct);
    }

    function tick() {
      const diff = targetProgress - smoothProgress;
      if (Math.abs(diff) < 0.0015) {
        smoothProgress = targetProgress;
        applyVisualState();
        rafId = null;
        return;
      }
      smoothProgress += diff * 0.25;
      applyVisualState();
      rafId = requestAnimationFrame(tick);
    }

    function scheduleUpdate() {
      targetProgress = computeTargetProgress();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("touchmove", scheduleUpdate, { passive: true });
    const onResize = () => {
      drawFrame(Math.max(0, drawnFrame), true);
      scheduleUpdate();
    };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onResize, { passive: true });

    const hookLenis = () => {
      const lenis = window.SAMBONI_MOTION?.getLenis?.();
      if (lenis && !lenis.__samboniScrubHooked) {
        lenis.on("scroll", scheduleUpdate);
      }
    };
    setTimeout(hookLenis, 50);
    window.addEventListener("samboni:motion-change", () => {
      setTimeout(hookLenis, 50);
      scheduleUpdate();
    });

    scheduleUpdate();
  }

  /* ------------------------------------------------------------------------
     3. Color-Shifting Postcard Zone + Horizontal-Scroll Regional Chapter Dialog
     ------------------------------------------------------------------------ */
  function initPostcardChapters() {
    const zone = document.getElementById("postcardsZone");
    const rows = document.querySelectorAll(".postcard-row[data-theme-color]");
    let activePostcardRow = rows[0] || null;
    let activeChapterKey = null;

    function getRowColor(row) {
      if (!row) return "";
      return document.documentElement.dataset.theme === "light"
        ? row.dataset.themeColorLight || "#e4eef1"
        : row.dataset.themeColor;
    }

    function getChapterColor(ch) {
      if (!ch) return "";
      return document.documentElement.dataset.theme === "light"
        ? ch.themeColorLight || "#e4eef1"
        : ch.themeColor;
    }

    if (zone && rows.length && typeof window.ScrollTrigger !== "undefined") {
      zone.style.backgroundColor = getRowColor(activePostcardRow);
      rows.forEach((row) => {
        window.ScrollTrigger.create({
          trigger: row,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: () => {
            activePostcardRow = row;
            zone.style.backgroundColor = getRowColor(row);
          },
          onEnterBack: () => {
            activePostcardRow = row;
            zone.style.backgroundColor = getRowColor(row);
          }
        });
      });
    }

    const dialog = document.getElementById("chapterDialog");
    const scroller = document.getElementById("chapterScroller");
    const watermark = document.getElementById("chapterWatermark");
    const closeBtn = document.getElementById("chapterBackBtn");
    const prevBtn = document.getElementById("chapterPrevBtn");
    const nextBtn = document.getElementById("chapterNextBtn");
    if (!dialog || !scroller) return;

    function getWatermarkSvg(id) {
      if (id === "zanzibar") {
        return `<svg width="640" height="420" viewBox="0 0 640 420" fill="currentColor"><path d="M120 380 Q320 290 540 380 L540 420 L120 420 Z"/><path d="M310 295 L310 90 Q420 175 450 280 Z"/><path d="M295 295 L295 140 Q215 215 190 285 Z"/></svg>`;
      }
      if (id === "serengeti") {
        return `<svg width="720" height="420" viewBox="0 0 720 420" fill="currentColor"><rect x="335" y="190" width="24" height="220"/><path d="M140 190 Q350 95 570 190 Q460 175 350 195 Q240 175 140 190 Z"/></svg>`;
      }
      return `<svg width="720" height="420" viewBox="0 0 720 420" fill="currentColor"><path d="M40 410 L210 190 L330 255 L465 105 L680 410 Z"/></svg>`;
    }

    function openChapter(key) {
      const ch = DATA.chapters[key];
      if (!ch) return;
      activeChapterKey = key;
      dialog.style.backgroundColor = getChapterColor(ch);
      watermark.innerHTML = getWatermarkSvg(ch.id);

      scroller.innerHTML = `
        <div class="chapter-intro-panel">
          <span class="eyebrow">${ch.eyebrow}</span>
          <h2 class="display-title">${ch.title}</h2>
          <p class="lead-copy">${ch.lead}</p>
          <p class="body-copy">${ch.body}</p>
          <div style="margin-top:1.75rem;display:flex;gap:0.85rem;flex-wrap:wrap;">
            <a href="${ch.ctaLink}" class="pill-btn pill-btn--gold">${ch.ctaLabel}</a>
            <span class="pill-btn pill-btn--ghost" style="pointer-events:none;opacity:0.8;">Scroll / Drag &rarr;</span>
          </div>
        </div>
        ${ch.panels
          .map(
            (p) => `
          <div class="chapter-media-panel">
            <div class="chapter-media-panel__frame">
              ${
                p.type === "video"
                  ? `<video muted playsinline autoplay loop preload="auto" poster="${p.poster}"><source src="${p.src}" type="video/mp4" /></video>`
                  : `<img src="${p.src}" alt="${p.label}" loading="lazy" />
                     <button type="button" class="media-tile__expand" aria-label="Expand ${p.label}"
                       data-lightbox-type="image"
                       data-lightbox-src="${p.src}"
                       data-lightbox-title="${p.label}"
                       data-lightbox-caption="${p.caption}">&#8599;</button>`
              }
            </div>
            <div class="chapter-media-panel__meta">
              <strong>${p.label}</strong>
              <span>${p.caption}</span>
            </div>
          </div>`
          )
          .join("")}
      `;

      scroller.scrollLeft = 0;
      dialog.classList.add("is-open");
      dialog.setAttribute("aria-hidden", "false");
      document.body.classList.add("chapter-open");

      if (window.SAMBONI_UI?.ensureContinuousVideos) {
        window.SAMBONI_UI.ensureContinuousVideos(scroller);
      } else {
        scroller.querySelectorAll("video").forEach((v) => v.play().catch(() => {}));
      }
    }

    function closeChapter() {
      activeChapterKey = null;
      scroller.querySelectorAll("video").forEach((v) => v.pause());
      dialog.classList.remove("is-open");
      dialog.setAttribute("aria-hidden", "true");
      document.body.classList.remove("chapter-open");
    }

    window.addEventListener("samboni:theme-change", () => {
      if (zone && activePostcardRow) {
        zone.style.backgroundColor = getRowColor(activePostcardRow);
      }
      if (dialog.classList.contains("is-open") && activeChapterKey && DATA.chapters[activeChapterKey]) {
        dialog.style.backgroundColor = getChapterColor(DATA.chapters[activeChapterKey]);
      }
    });

    document.querySelectorAll("[data-open-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => openChapter(btn.dataset.openChapter));
    });

    closeBtn.addEventListener("click", closeChapter);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && dialog.classList.contains("is-open")) closeChapter();
    });

    // Vertical mouse wheel -> smooth horizontal scroll inside chapter
    scroller.addEventListener(
      "wheel",
      (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          scroller.scrollLeft += e.deltaY * 1.4;
        }
      },
      { passive: false }
    );

    if (prevBtn) prevBtn.addEventListener("click", () => (scroller.scrollLeft -= 520));
    if (nextBtn) nextBtn.addEventListener("click", () => (scroller.scrollLeft += 520));
  }

  /* ------------------------------------------------------------------------
     4. Subtle Hero Mosaic Scale-Out on Scroll
     ------------------------------------------------------------------------ */
  function initHeroScroll() {
    const grid = document.getElementById("heroMosaicGrid");
    if (!grid || typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") return;
    if (document.documentElement.classList.contains("reduced-motion")) return;

    window.gsap.to(grid, {
      scale: 1.07,
      opacity: 0.45,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-mosaic",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    populateHomepage();
    createCanvasScrubber({
      canvasId: "serengetiScrubCanvas",
      folder: "serengeti",
      totalFrames: 64,
      trackSelector: "#serengetiScrubTrack",
      leadInRatio: 0.25,
      fillId: "serengetiScrubFill",
      pctId: "serengetiScrubPct",
      eager: true
    });
    createCanvasScrubber({
      canvasId: "zanzibarScrubCanvas",
      folder: "zanzibar",
      totalFrames: 64,
      trackSelector: "#packagesShowcaseSection",
      leadInRatio: 0,
      eager: false
    });
    initPostcardChapters();
    initHeroScroll();
    if (window.SAMBONI_UI?.ensureContinuousVideos) {
      window.SAMBONI_UI.ensureContinuousVideos(document);
    }
  });
})();
