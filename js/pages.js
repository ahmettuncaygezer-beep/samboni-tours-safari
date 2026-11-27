/* ==========================================================================
   SAMBONI TOURS AND SAFARI — INNER PAGES INTERACTIVE RENDERERS
   ========================================================================== */

(function () {
  const DATA = window.SAMBONI_DATA;
  if (!DATA) return;

  const PAGE = document.body.dataset.page;

  /* ------------------------------------------------------------------------
     Shared Quick-View Detail Modal
     ------------------------------------------------------------------------ */
  let detailModal = null;
  function ensureDetailModal() {
    if (detailModal) return detailModal;
    detailModal = document.createElement("div");
    detailModal.className = "detail-modal";
    detailModal.setAttribute("role", "dialog");
    detailModal.setAttribute("aria-modal", "true");
    detailModal.setAttribute("aria-hidden", "true");
    detailModal.innerHTML = `
      <div class="detail-modal__card">
        <div class="detail-modal__img">
          <img src="" alt="" />
          <button type="button" class="detail-modal__close" aria-label="Close Details">&times;</button>
        </div>
        <div class="detail-modal__body">
          <span class="eyebrow" id="dmEyebrow"></span>
          <h2 class="display-title" id="dmTitle" style="font-size:clamp(1.9rem,4vw,2.9rem);"></h2>
          <p class="body-copy" id="dmDesc"></p>
          <div class="editorial-card__chips" id="dmChips"></div>
          <div style="margin-top:0.75rem;display:flex;gap:0.85rem;flex-wrap:wrap;">
            <a id="dmCta" href="contact.html" class="pill-btn pill-btn--gold">Reserve / Inquire Now</a>
            <button type="button" class="pill-btn pill-btn--ghost" id="dmCloseBtn">Close</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(detailModal);

    const close = () => {
      detailModal.classList.remove("is-open");
      detailModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    };
    detailModal.querySelector(".detail-modal__close").addEventListener("click", close);
    detailModal.querySelector("#dmCloseBtn").addEventListener("click", close);
    detailModal.addEventListener("click", (e) => {
      if (e.target === detailModal) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && detailModal.classList.contains("is-open")) close();
    });
    return detailModal;
  }

  function openDetail({ image, eyebrow, title, description, chips = [], ctaHref }) {
    const m = ensureDetailModal();
    const img = m.querySelector(".detail-modal__img img");
    img.src = image;
    img.alt = title;
    m.querySelector("#dmEyebrow").textContent = eyebrow;
    m.querySelector("#dmTitle").textContent = title;
    m.querySelector("#dmDesc").textContent = description;
    m.querySelector("#dmChips").innerHTML = chips.map((c) => `<span>${c}</span>`).join("");
    m.querySelector("#dmCta").href = ctaHref;
    m.classList.add("is-open");
    m.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  /* ------------------------------------------------------------------------
     Page 1: ABOUT US
     ------------------------------------------------------------------------ */
  function initAbout() {
    const storyHost = document.getElementById("aboutStoryCopy");
    if (storyHost) {
      storyHost.innerHTML = DATA.about.story.map((p) => `<p class="body-copy">${p}</p>`).join("");
    }
    const missionEl = document.getElementById("aboutMission");
    if (missionEl) missionEl.textContent = DATA.about.mission;
    const visionEl = document.getElementById("aboutVision");
    if (visionEl) visionEl.textContent = DATA.about.vision;

    const valHost = document.getElementById("aboutCoreValues");
    if (valHost) {
      valHost.innerHTML = DATA.about.coreValues
        .map(
          (v, idx) => `
          <article class="value-item" data-reveal>
            <h3>${String(idx + 1).padStart(2, "0")}. ${v.title}</h3>
            <p class="body-copy">${v.text}</p>
          </article>`
        )
        .join("");
    }

    const teamHost = document.getElementById("aboutTeamGrid");
    if (teamHost) {
      teamHost.innerHTML = DATA.about.team
        .map(
          (t) => `
          <article class="team-card" data-reveal>
            <div class="team-card__photo">
              <img src="${t.photo}" alt="${t.name} - ${t.role}" />
            </div>
            <div class="team-card__body">
              <h3>${t.name}</h3>
              <div class="team-card__role">${t.role}</div>
              <p class="body-copy">&ldquo;${t.quote}&rdquo;</p>
            </div>
          </article>`
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Page 2: SERVICES (18 Tours & Activities with Category & Search Filters)
     ------------------------------------------------------------------------ */
  function initServices() {
    const grid = document.getElementById("servicesGrid");
    const pills = document.querySelectorAll("#servicesFilterPills .filter-pill");
    const search = document.getElementById("servicesSearchInput");
    if (!grid) return;

    let activeCat = "all";
    let q = "";

    function render() {
      const items = DATA.services.filter((s) => {
        const matchCat = activeCat === "all" || s.category === activeCat;
        const text = `${s.title} ${s.location} ${s.summary} ${s.description}`.toLowerCase();
        const matchQ = !q || text.includes(q.toLowerCase());
        return matchCat && matchQ;
      });

      if (!items.length) {
        grid.innerHTML = `<p class="body-copy">No tours matched your filter. Try clearing the search or choosing All Services.</p>`;
        return;
      }

      grid.innerHTML = items
        .map(
          (s) => `
          <article class="editorial-card">
            <div class="editorial-card__media">
              <img src="${s.image}" alt="${s.title}" loading="lazy" />
              <span class="editorial-card__tag">${s.categoryLabel}</span>
            </div>
            <div class="editorial-card__body">
              <div>
                <h2 class="editorial-card__title">${s.title}</h2>
                <div class="editorial-card__meta">${s.duration} &bull; ${s.location}</div>
                <p class="body-copy" style="margin-top:0.75rem;">${s.summary}</p>
                <div class="editorial-card__chips">
                  ${s.highlights.slice(0, 3).map((h) => `<span>${h}</span>`).join("")}
                </div>
              </div>
              <div class="editorial-card__actions">
                <a href="contact.html?type=service&item=${s.slug}" class="pill-btn pill-btn--gold pill-btn--sm">Book Experience</a>
                <button type="button" class="pill-btn pill-btn--ghost pill-btn--sm" data-view-service="${s.slug}">Details</button>
              </div>
            </div>
          </article>`
        )
        .join("");
    }

    pills.forEach((btn) => {
      btn.addEventListener("click", () => {
        pills.forEach((p) => p.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeCat = btn.dataset.cat;
        render();
      });
    });

    if (search) {
      search.addEventListener("input", (e) => {
        q = e.target.value.trim();
        render();
      });
    }

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-view-service]");
      if (!btn) return;
      const s = DATA.services.find((x) => x.slug === btn.dataset.viewService);
      if (!s) return;
      openDetail({
        image: s.image,
        eyebrow: `${s.categoryLabel} • ${s.duration}`,
        title: s.title,
        description: s.description,
        chips: s.highlights,
        ctaHref: `contact.html?type=service&item=${s.slug}`
      });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     Page 3: PACKAGES (10 Signature Packages)
     ------------------------------------------------------------------------ */
  function initPackages() {
    const grid = document.getElementById("packagesGrid");
    const pills = document.querySelectorAll("#packagesFilterPills .filter-pill");
    if (!grid) return;

    let cat = "all";
    function render() {
      const list = DATA.packages.filter((p) => cat === "all" || p.category === cat);
      grid.innerHTML = list
        .map(
          (p) => `
          <article class="editorial-card">
            <div class="editorial-card__media">
              <img src="${p.image}" alt="${p.title}" loading="lazy" />
              <span class="editorial-card__tag">${p.duration}</span>
            </div>
            <div class="editorial-card__body">
              <div>
                <h2 class="editorial-card__title">${p.title}</h2>
                <div class="editorial-card__meta">Location: ${p.location}</div>
                <p class="body-copy" style="margin-top:0.75rem;">${p.summary}</p>
                <div class="editorial-card__chips">
                  ${p.highlights.map((h) => `<span>${h}</span>`).join("")}
                </div>
              </div>
              <div class="editorial-card__actions">
                <a href="contact.html?type=package&item=${p.slug}" class="pill-btn pill-btn--gold pill-btn--sm">Book Package</a>
                <button type="button" class="pill-btn pill-btn--ghost pill-btn--sm" data-view-package="${p.slug}">Itinerary Notes</button>
              </div>
            </div>
          </article>`
        )
        .join("");
    }

    pills.forEach((btn) => {
      btn.addEventListener("click", () => {
        pills.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        cat = btn.dataset.cat;
        render();
      });
    });

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-view-package]");
      if (!btn) return;
      const p = DATA.packages.find((x) => x.slug === btn.dataset.viewPackage);
      if (!p) return;
      openDetail({
        image: p.image,
        eyebrow: `${p.duration} • ${p.location}`,
        title: p.title,
        description: p.summary,
        chips: p.highlights,
        ctaHref: `contact.html?type=package&item=${p.slug}`
      });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     Page 4-7: HOTELS, HOUSES, CARS & EVENTS
     ------------------------------------------------------------------------ */
  function initHotels() {
    const grid = document.getElementById("hotelsGrid");
    const pills = document.querySelectorAll("#hotelsFilterPills .filter-pill");
    if (!grid) return;

    let reg = "all";
    function render() {
      const list = DATA.hotels.filter((h) => reg === "all" || h.region === reg);
      grid.innerHTML = list
        .map(
          (h) => `
          <article class="editorial-card">
            <div class="editorial-card__media">
              <img src="${h.image}" alt="${h.name}" loading="lazy" />
              <span class="editorial-card__tag">${h.location}</span>
            </div>
            <div class="editorial-card__body">
              <div>
                <h2 class="editorial-card__title">${h.name}</h2>
                <p class="body-copy" style="margin-top:0.65rem;">${h.summary}</p>
                <div class="editorial-card__chips">
                  ${h.amenities.map((a) => `<span>${a}</span>`).join("")}
                </div>
              </div>
              <div class="editorial-card__actions">
                <a href="contact.html?type=hotel&item=${h.slug}" class="pill-btn pill-btn--gold pill-btn--sm">Book Hotel</a>
                <button type="button" class="pill-btn pill-btn--ghost pill-btn--sm" data-view-hotel="${h.slug}">Details</button>
              </div>
            </div>
          </article>`
        )
        .join("");
    }

    pills.forEach((btn) => {
      btn.addEventListener("click", () => {
        pills.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        reg = btn.dataset.region;
        render();
      });
    });

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-view-hotel]");
      if (!btn) return;
      const h = DATA.hotels.find((x) => x.slug === btn.dataset.viewHotel);
      if (!h) return;
      openDetail({
        image: h.image,
        eyebrow: h.location,
        title: h.name,
        description: h.description,
        chips: h.amenities,
        ctaHref: `contact.html?type=hotel&item=${h.slug}`
      });
    });

    render();
  }

  function initHouses() {
    const grid = document.getElementById("housesGrid");
    if (!grid) return;
    grid.innerHTML = DATA.houses
      .map(
        (h) => `
        <article class="editorial-card">
          <div class="editorial-card__media">
            <img src="${h.image}" alt="${h.name}" loading="lazy" />
            <span class="editorial-card__tag">${h.rooms}</span>
          </div>
          <div class="editorial-card__body">
            <div>
              <h2 class="editorial-card__title">${h.name}</h2>
              <div class="editorial-card__meta">${h.location}</div>
              <p class="body-copy" style="margin-top:0.7rem;">${h.summary}</p>
              <div class="editorial-card__chips">
                ${h.features.map((f) => `<span>${f}</span>`).join("")}
              </div>
            </div>
            <div class="editorial-card__actions">
              <a href="contact.html?type=house&item=${h.slug}" class="pill-btn pill-btn--gold pill-btn--sm">Reserve House</a>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  function initCars() {
    const grid = document.getElementById("carsGrid");
    if (!grid) return;
    grid.innerHTML = DATA.cars
      .map(
        (c) => `
        <article class="editorial-card">
          <div class="editorial-card__media">
            <img src="${c.image}" alt="${c.name}" loading="lazy" />
            <span class="editorial-card__tag">${c.category}</span>
          </div>
          <div class="editorial-card__body">
            <div>
              <h2 class="editorial-card__title">${c.name}</h2>
              <div class="editorial-card__meta">${c.capacity} &bull; ${c.transmission}</div>
              <p class="body-copy" style="margin-top:0.7rem;">${c.summary}</p>
              <div class="editorial-card__chips">
                ${c.features.map((f) => `<span>${f}</span>`).join("")}
              </div>
            </div>
            <div class="editorial-card__actions">
              <a href="contact.html?type=car&item=${c.slug}" class="pill-btn pill-btn--gold pill-btn--sm">Book Vehicle</a>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  function initEvents() {
    const grid = document.getElementById("eventsGrid");
    if (!grid) return;
    grid.innerHTML = DATA.events
      .map(
        (ev) => `
        <article class="editorial-card">
          <div class="editorial-card__media">
            <img src="${ev.image}" alt="${ev.title}" loading="lazy" />
            <span class="editorial-card__tag">${ev.location}</span>
          </div>
          <div class="editorial-card__body">
            <div>
              <h2 class="editorial-card__title">${ev.title}</h2>
              <p class="body-copy" style="margin-top:0.7rem;">${ev.summary}</p>
            </div>
            <div class="editorial-card__actions">
              <a href="contact.html?type=event&item=${ev.slug}" class="pill-btn pill-btn--gold pill-btn--sm">Book Offer</a>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Page 8: GALLERY (Clean Architectural Grid + Ambient Videos + Lightbox)
     ------------------------------------------------------------------------ */
  function initGallery() {
    const grid = document.getElementById("galleryBentoGrid");
    const pills = document.querySelectorAll("#galleryFilterPills .filter-pill");
    const countPill = document.getElementById("galleryCountPill");
    if (!grid) return;

    // Update filter chip counts dynamically
    pills.forEach((btn) => {
      const c = btn.dataset.cat;
      const n = c === "all" ? DATA.gallery.length : DATA.gallery.filter((g) => g.category === c).length;
      if (!btn.dataset.baseLabel) btn.dataset.baseLabel = btn.textContent.trim();
      btn.textContent = `${btn.dataset.baseLabel} (${n})`;
    });

    let cat = "all";
    function render() {
      const items = DATA.gallery.filter((g) => cat === "all" || g.category === cat);
      if (countPill) {
        countPill.textContent = `Showing ${items.length} ${items.length === 1 ? "Capture" : "Captures"}`;
      }
      grid.innerHTML = items
        .map((g) => {
          if (g.type === "video" && window.SAMBONI_UI) {
            return window.SAMBONI_UI.renderAmbientVideoTile({
              src: g.src,
              poster: g.poster,
              badge: "FIELD MOTION",
              className: "gallery-item"
            });
          }
          return `
            <div class="media-tile gallery-item">
              <img src="${g.src}" alt="${g.title}" loading="lazy" />
              <div class="gallery-item__caption">
                <span>${g.category.toUpperCase()}</span>
                <strong>${g.title}</strong>
                <small>${g.caption}</small>
              </div>
              <button type="button" class="media-tile__expand" aria-label="Expand ${g.title}"
                data-lightbox-type="image"
                data-lightbox-src="${g.src}"
                data-lightbox-title="${g.title}"
                data-lightbox-caption="${g.caption}">&#8599;</button>
            </div>`;
        })
        .join("");

      if (window.SAMBONI_UI) window.SAMBONI_UI.initAmbientVideos(grid);
    }

    pills.forEach((btn) => {
      btn.addEventListener("click", () => {
        pills.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        cat = btn.dataset.cat;
        render();
      });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     Page 9: REVIEWS (Authentic Reviews + Local Interactive Submission)
     ------------------------------------------------------------------------ */
  function initReviews() {
    const listEl = document.getElementById("reviewsList");
    const form = document.getElementById("reviewForm");
    const status = document.getElementById("reviewStatus");
    if (!listEl) return;

    function getAllReviews() {
      let extra = [];
      try {
        extra = JSON.parse(localStorage.getItem("samboni_custom_reviews") || "[]");
      } catch {}
      return [...extra, ...DATA.reviews];
    }

    function render() {
      const items = getAllReviews();
      listEl.innerHTML = items
        .map(
          (r) => `
          <article class="review-mini">
            <div>
              <div class="review-mini__stars">${"&#9733;".repeat(r.rating)}${"&#9734;".repeat(5 - r.rating)}</div>
              <blockquote style="margin-top:0.75rem;">&ldquo;${r.quote}&rdquo;</blockquote>
              ${r.translation ? `<p class="review-mini__trans" style="margin-top:0.55rem;">${r.translation}</p>` : ""}
            </div>
            <div class="review-mini__author">${r.name} &bull; ${r.tour || "Samboni Guest"} &bull; ${r.date}</div>
          </article>`
        )
        .join("");
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const newRev = {
          name: String(fd.get("fullname") || "").trim(),
          rating: Number(fd.get("rate") || 5),
          tour: String(fd.get("tour_name_review") || "Samboni Experience").trim(),
          quote: String(fd.get("com_message") || "").trim(),
          date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
        };
        if (!newRev.name || !newRev.quote) return;

        let extra = [];
        try {
          extra = JSON.parse(localStorage.getItem("samboni_custom_reviews") || "[]");
        } catch {}
        extra.unshift(newRev);
        localStorage.setItem("samboni_custom_reviews", JSON.stringify(extra));

        form.reset();
        if (status) {
          status.hidden = false;
          status.textContent = `Asante sana, ${newRev.name}! Your review has been added below.`;
        }
        render();
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     Page 10: CONTACT & MODERN LUXURY VIP CONCIERGE + CALENDAR + LEAFLET MAP
     ------------------------------------------------------------------------ */
  function initContact() {
    const typeInput = document.getElementById("inquiryType");
    const expInput = document.getElementById("selectedExperience");
    const startInput = document.getElementById("bkStart");
    const endInput = document.getElementById("bkEnd");
    const guestsInput = document.getElementById("bkGuests");
    const form = document.getElementById("conciergeForm");
    const statusBox = document.getElementById("bookingStatus");
    const waBtn = document.getElementById("sendWhatsappBtn");

    const catButtons = document.querySelectorAll("#conciergeCategoryGrid .cat-pill-card");
    const pickerWrap = document.getElementById("vipExperiencePicker");
    const pickerTrigger = document.getElementById("vipPickerTrigger");
    const pickerPopover = document.getElementById("vipPickerPopover");
    const pickerSearch = document.getElementById("vipPickerSearch");
    const pickerList = document.getElementById("vipPickerList");
    const pickerThumb = document.getElementById("vipPickerThumb");
    const pickerTitle = document.getElementById("vipPickerTitle");
    const pickerSub = document.getElementById("vipPickerSub");

    const previewThumb = document.getElementById("previewThumb");
    const previewCategoryLabel = document.getElementById("previewCategoryLabel");
    const previewTitle = document.getElementById("previewTitle");
    const previewMeta = document.getElementById("previewMeta");

    const CATEGORY_NAMES = {
      package: "SIGNATURE PACKAGE",
      service: "TOUR & SAFARI",
      hotel: "ZANZIBAR HOTEL",
      house: "PRIVATE VILLA",
      car: "VIP CAR HIRE",
      event: "SPECIAL OFFER",
      general: "CUSTOM CONCIERGE"
    };

    function getCatalogByType(type) {
      if (type === "service") return DATA.services.map((s) => ({ slug: s.slug, title: s.title, sub: `${s.duration} • ${s.location}`, image: s.image }));
      if (type === "package") return DATA.packages.map((p) => ({ slug: p.slug, title: p.title, sub: `${p.duration} • ${p.location}`, image: p.image }));
      if (type === "hotel") return DATA.hotels.map((h) => ({ slug: h.slug, title: h.name, sub: h.location, image: h.image }));
      if (type === "house") return DATA.houses.map((h) => ({ slug: h.slug, title: h.name, sub: `${h.rooms} • ${h.location}`, image: h.image }));
      if (type === "car") return DATA.cars.map((c) => ({ slug: c.slug, title: c.name, sub: `${c.capacity} • ${c.transmission}`, image: c.image }));
      if (type === "event") return DATA.events.map((e) => ({ slug: e.slug, title: e.title, sub: e.location, image: e.image }));
      return [{ slug: "general-concierge", title: "Custom Safari & Zanzibar Advice", sub: "Bespoke multi-day itinerary with local advisor", image: "assets/images/editorial/pkg-custom-journey.jpg" }];
    }

    let currentList = [];
    let selectedObj = null;
    let selectedStyles = new Set();

    function formatShortDate(iso) {
      if (!iso) return "";
      const [y, m, d] = iso.split("-").map(Number);
      const dt = new Date(y, m - 1, d);
      return dt.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
    }

    function updatePreview() {
      if (!selectedObj) return;
      const gCount = guestsInput ? guestsInput.value : "2";
      const sIso = startInput?.value || "";
      const eIso = endInput?.value || "";
      const dateLabel = sIso && eIso ? `${formatShortDate(sIso)} – ${formatShortDate(eIso)}` : sIso ? `From ${formatShortDate(sIso)}` : "Flexible Dates";

      if (previewThumb) previewThumb.src = selectedObj.image;
      if (previewCategoryLabel) previewCategoryLabel.textContent = CATEGORY_NAMES[typeInput.value] || "EXPEDITION";
      if (previewTitle) previewTitle.textContent = selectedObj.title;
      if (previewMeta) previewMeta.textContent = `${dateLabel} • ${gCount} ${Number(gCount) === 1 ? "Traveler" : "Travelers"}`;

      if (pickerThumb) pickerThumb.src = selectedObj.image;
      if (pickerTitle) pickerTitle.textContent = selectedObj.title;
      if (pickerSub) pickerSub.textContent = selectedObj.sub;
    }

    function renderPickerList(filter = "") {
      if (!pickerList) return;
      const q = filter.trim().toLowerCase();
      const filtered = currentList.filter((o) => `${o.title} ${o.sub}`.toLowerCase().includes(q));
      if (!filtered.length) {
        pickerList.innerHTML = `<div style="padding:0.9rem;color:var(--text-muted);font-size:0.88rem;">No matching experiences found.</div>`;
        return;
      }
      pickerList.innerHTML = filtered
        .map(
          (o) => `
          <button type="button" class="vip-picker__option ${selectedObj && selectedObj.slug === o.slug ? "is-selected" : ""}" data-slug="${o.slug}" role="option" aria-selected="${selectedObj && selectedObj.slug === o.slug}">
            <img src="${o.image}" alt="" />
            <div class="vip-picker__option-info">
              <strong>${o.title}</strong>
              <span>${o.sub}</span>
            </div>
            ${selectedObj && selectedObj.slug === o.slug ? `<span class="vip-picker__check">&#10003;</span>` : ""}
          </button>`
        )
        .join("");
    }

    function setCategory(type, preferredSlug = "") {
      if (!typeInput) return;
      typeInput.value = type;
      catButtons.forEach((b) => b.classList.toggle("is-active", b.dataset.type === type));
      currentList = getCatalogByType(type);
      selectedObj = currentList.find((o) => o.slug === preferredSlug) || currentList[0];
      if (expInput && selectedObj) expInput.value = selectedObj.slug;
      if (pickerSearch) pickerSearch.value = "";
      renderPickerList("");
      updatePreview();
    }

    function togglePicker(open) {
      if (!pickerWrap || !pickerPopover || !pickerTrigger) return;
      const next = typeof open === "boolean" ? open : pickerPopover.hidden;
      pickerPopover.hidden = !next;
      pickerWrap.classList.toggle("is-open", next);
      pickerTrigger.setAttribute("aria-expanded", String(next));
      if (next && pickerSearch) {
        setTimeout(() => pickerSearch.focus(), 40);
      }
    }

    catButtons.forEach((btn) => {
      btn.addEventListener("click", () => setCategory(btn.dataset.type));
    });

    if (pickerTrigger) {
      pickerTrigger.addEventListener("click", () => togglePicker());
    }
    if (pickerSearch) {
      pickerSearch.addEventListener("input", (e) => renderPickerList(e.target.value));
    }
    if (pickerList) {
      pickerList.addEventListener("click", (e) => {
        e.stopPropagation();
        const opt = e.target.closest("[data-slug]");
        if (!opt) return;
        selectedObj = currentList.find((o) => o.slug === opt.dataset.slug) || currentList[0];
        if (expInput && selectedObj) expInput.value = selectedObj.slug;
        renderPickerList(pickerSearch?.value || "");
        updatePreview();
        togglePicker(false);
      });
    }

    // Custom Dark-Gold Calendar Date-Range Picker
    const datePickerWrap = document.getElementById("vipDatePicker");
    const dateTrigger = document.getElementById("vipDateTrigger");
    const calPopover = document.getElementById("vipCalPopover");
    const calGrid = document.getElementById("vipCalGrid");
    const calMonthLabel = document.getElementById("vipCalMonthLabel");
    const calPrev = document.getElementById("vipCalPrev");
    const calNext = document.getElementById("vipCalNext");
    const startDisplay = document.getElementById("vipStartDisplay");
    const endDisplay = document.getElementById("vipEndDisplay");
    const nightsBadge = document.getElementById("vipNightsBadge");
    const presetBtns = document.querySelectorAll(".vip-cal-preset");

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let viewYear = today.getFullYear();
    let viewMonth = today.getMonth();

    function toIso(dt) {
      const y = dt.getFullYear();
      const m = String(dt.getMonth() + 1).padStart(2, "0");
      const d = String(dt.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    }

    function updateDateDisplays() {
      const s = startInput?.value || "";
      const e = endInput?.value || "";
      if (startDisplay) startDisplay.textContent = s ? formatShortDate(s) : "Flexible";
      if (endDisplay) endDisplay.textContent = e ? formatShortDate(e) : "Open";
      if (nightsBadge) {
        if (s && e) {
          const d1 = new Date(s + "T00:00:00");
          const d2 = new Date(e + "T00:00:00");
          const nights = Math.max(1, Math.round((d2 - d1) / 86400000));
          nightsBadge.textContent = `${nights} ${nights === 1 ? "Night" : "Nights"}`;
        } else {
          nightsBadge.textContent = "Flexible";
        }
      }
      updatePreview();
    }

    function renderCalendar() {
      if (!calGrid || !calMonthLabel) return;
      const firstOfMonth = new Date(viewYear, viewMonth, 1);
      calMonthLabel.textContent = firstOfMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });
      const offset = (firstOfMonth.getDay() + 6) % 7; // Monday start
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

      const sVal = startInput?.value || "";
      const eVal = endInput?.value || "";

      let html = "";
      for (let i = 0; i < offset; i++) html += `<span></span>`;
      for (let day = 1; day <= daysInMonth; day++) {
        const dt = new Date(viewYear, viewMonth, day);
        const iso = toIso(dt);
        const disabled = dt < today;
        const isEdge = iso === sVal || iso === eVal;
        const inRange = sVal && eVal && iso > sVal && iso < eVal;
        const cls = ["vip-cal-day", isEdge ? "is-edge" : "", inRange ? "is-in-range" : ""].filter(Boolean).join(" ");
        html += `<button type="button" class="${cls}" data-iso="${iso}" ${disabled ? "disabled" : ""}>${day}</button>`;
      }
      calGrid.innerHTML = html;
    }

    function toggleCalendar(open) {
      if (!datePickerWrap || !calPopover || !dateTrigger) return;
      const next = typeof open === "boolean" ? open : calPopover.hidden;
      calPopover.hidden = !next;
      datePickerWrap.classList.toggle("is-open", next);
      dateTrigger.setAttribute("aria-expanded", String(next));
      if (next) renderCalendar();
    }

    if (dateTrigger) dateTrigger.addEventListener("click", () => toggleCalendar());
    if (calPrev) {
      calPrev.addEventListener("click", () => {
        viewMonth -= 1;
        if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
        renderCalendar();
      });
    }
    if (calNext) {
      calNext.addEventListener("click", () => {
        viewMonth += 1;
        if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
        renderCalendar();
      });
    }
    if (calGrid) {
      calGrid.addEventListener("click", (e) => {
        e.stopPropagation();
        const btn = e.target.closest("[data-iso]");
        if (!btn) return;
        const iso = btn.dataset.iso;
        presetBtns.forEach((p) => p.classList.remove("is-active"));
        if (!startInput.value || (startInput.value && endInput.value) || iso < startInput.value) {
          startInput.value = iso;
          endInput.value = "";
        } else {
          endInput.value = iso === startInput.value ? iso : iso;
          setTimeout(() => toggleCalendar(false), 180);
        }
        renderCalendar();
        updateDateDisplays();
      });
    }
    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        presetBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const p = btn.dataset.preset;
        if (p === "flex") {
          startInput.value = "";
          endInput.value = "";
          updateDateDisplays();
          renderCalendar();
          toggleCalendar(false);
        } else {
          const nights = Number(p);
          const s = startInput.value ? new Date(startInput.value + "T00:00:00") : new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7);
          const e = new Date(s.getTime() + nights * 86400000);
          startInput.value = toIso(s);
          endInput.value = toIso(e);
          viewYear = s.getFullYear();
          viewMonth = s.getMonth();
          updateDateDisplays();
          renderCalendar();
          toggleCalendar(false);
        }
      });
    });

    // Traveler Stepper & Style Chips
    const minusBtn = document.getElementById("guestMinusBtn");
    const plusBtn = document.getElementById("guestPlusBtn");
    const guestDisplay = document.getElementById("guestCountDisplay");
    function setGuests(n) {
      const clamped = Math.min(30, Math.max(1, n));
      if (guestsInput) guestsInput.value = String(clamped);
      if (guestDisplay) guestDisplay.textContent = String(clamped);
      updatePreview();
    }
    if (minusBtn) minusBtn.addEventListener("click", () => setGuests(Number(guestsInput.value || 2) - 1));
    if (plusBtn) plusBtn.addEventListener("click", () => setGuests(Number(guestsInput.value || 2) + 1));

    document.querySelectorAll("#vipStyleChips .vip-style-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        chip.classList.toggle("is-active");
        const st = chip.dataset.style;
        if (selectedStyles.has(st)) selectedStyles.delete(st);
        else selectedStyles.add(st);
      });
    });

    // Close popovers cleanly on outside click or Escape
    document.addEventListener("click", (e) => {
      if (pickerWrap && !pickerWrap.contains(e.target)) togglePicker(false);
      if (datePickerWrap && !datePickerWrap.contains(e.target)) toggleCalendar(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        togglePicker(false);
        toggleCalendar(false);
      }
    });

    // URL Pre-fill (?type=...&item=...)
    const params = new URLSearchParams(window.location.search);
    const paramType = params.get("type") || "package";
    const paramItem = params.get("item") || "";
    const validType = ["service", "package", "hotel", "house", "car", "event", "general"].includes(paramType) ? paramType : "package";
    setCategory(validType, paramItem);
    updateDateDisplays();

    function buildSummaryMessage() {
      const fd = new FormData(form);
      const sIso = startInput?.value || "";
      const eIso = endInput?.value || "";
      const datesText = sIso && eIso ? `${sIso} to ${eIso}` : sIso ? `From ${sIso}` : "Flexible";
      const stylesText = selectedStyles.size ? [...selectedStyles].join(", ") : "Standard VIP";
      return [
        "Hello Samboni Tours and Safari!",
        `Category: ${CATEGORY_NAMES[typeInput.value] || typeInput.value}`,
        `Experience: ${selectedObj ? selectedObj.title : "Custom Inquiry"}`,
        `Guest Name: ${fd.get("fullname") || "-"}`,
        `Email: ${fd.get("email") || "-"}`,
        `Phone/WhatsApp: ${fd.get("contact") || "-"}`,
        `Country/City: ${fd.get("country") || "-"}`,
        `Travel Dates: ${datesText}`,
        `Travelers: ${guestsInput.value || "2"}`,
        `Style: ${stylesText}`,
        `Notes: ${fd.get("notes") || "-"}`
      ].join("\n");
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!form.reportValidity()) return;
        const fd = new FormData(form);
        const expName = selectedObj ? selectedObj.title : "Custom Inquiry";
        if (statusBox) {
          statusBox.hidden = false;
          statusBox.innerHTML = `
            <strong>Reservation Request Prepared for ${fd.get("fullname")}</strong><br/>
            Experience: <strong>${expName}</strong> (${guestsInput.value} Travelers &bull; ${startInput.value ? `${formatShortDate(startInput.value)}${endInput.value ? " – " + formatShortDate(endInput.value) : ""}` : "Flexible Dates"})<br/>
            Our Kisauni, Zanzibar concierge team will confirm via <strong>${fd.get("email")}</strong> or WhatsApp <strong>${DATA.brand.phone}</strong>.
            <div style="margin-top:0.75rem;">
              <button type="button" class="pill-btn pill-btn--ghost pill-btn--sm" id="copyBriefBtn">Copy Summary Brief</button>
            </div>`;
          const copyBtn = document.getElementById("copyBriefBtn");
          if (copyBtn && navigator.clipboard) {
            copyBtn.addEventListener("click", () => {
              navigator.clipboard.writeText(buildSummaryMessage()).then(() => {
                copyBtn.textContent = "Copied ✓";
              }).catch(() => {});
            });
          }
        }
      });
    }

    if (waBtn && form) {
      waBtn.addEventListener("click", () => {
        const msg = encodeURIComponent(buildSummaryMessage());
        window.open(`${DATA.brand.whatsappUrl}&text=${msg}`, "_blank", "noopener,noreferrer");
      });
    }

    // Initialize interactive Leaflet Map pinned to Kisauni, Zanzibar
    const mapBox = document.getElementById("zanzibarMap");
    if (mapBox && typeof window.L !== "undefined") {
      const map = window.L.map(mapBox, { scrollWheelZoom: false }).setView(DATA.brand.coords, 12);
      window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
      }).addTo(map);
      window.L.marker(DATA.brand.coords)
        .addTo(map)
        .bindPopup("<strong>SAMBONI TOURS AND SAFARI</strong><br/>Kisauni, Zanzibar, Tanzania<br/>+255 777 450 002")
        .openPopup();
    }
  }

  window.addEventListener("DOMContentLoaded", () => {
    if (PAGE === "about") initAbout();
    if (PAGE === "services") initServices();
    if (PAGE === "packages") initPackages();
    if (PAGE === "hotels") initHotels();
    if (PAGE === "houses") initHouses();
    if (PAGE === "cars") initCars();
    if (PAGE === "events") initEvents();
    if (PAGE === "gallery") initGallery();
    if (PAGE === "reviews") initReviews();
    if (PAGE === "contact") initContact();
  });
})();
