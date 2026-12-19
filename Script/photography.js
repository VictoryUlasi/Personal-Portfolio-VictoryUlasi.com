// ─── Photography Page ─────────────────────────────────────
// Hero slideshow, subject filters, masonry grid and lightbox.
// The photos themselves live in Script/photos.js.
(() => {
  const grid = document.getElementById("photo-grid");
  if (!grid) return;

  const SUBJECT_ORDER = ["Aviation", "Animals", "Nature", "Campus", "City", "Everyday"];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  // "images/photography/thumbs/IMG_2005.webp" -> "IMG_2005" (used in ?photo= links)
  const idOf = (photo) => photo.thumb.split("/").pop().replace(/\.[^.]+$/, "");

  const rank = (s) => {
    const i = SUBJECT_ORDER.indexOf(s);
    return i === -1 ? SUBJECT_ORDER.length : i;
  };
  const subjects = [...new Set(photos.map((p) => p.category).filter(Boolean))].sort(
    (a, b) => rank(a) - rank(b) || a.localeCompare(b),
  );

  // What the grid + lightbox are showing right now (filtered / shuffled)
  const state = { cat: "All", list: photos.slice() };

  // ─── Stats ──────────────────────────────────────────────
  const aviation = photos.filter((p) => p.category === "Aviation").length;
  document.getElementById("photo-stats").innerHTML = [
    `<span><strong>${photos.length}</strong> photos</span>`,
    subjects.length ? `<span><strong>${subjects.length}</strong> subjects</span>` : "",
    aviation ? `<span><strong>${aviation}</strong> aviation shots</span>` : "",
  ].join("");

  // ─── Hero slideshow ─────────────────────────────────────
  const heroSlidesEl = document.getElementById("photo-hero-slides");
  const heroCaption = document.getElementById("photo-hero-caption");
  const heroCaptionText = heroCaption.querySelector(".photo-hero-caption-text");
  const featured = photos.filter((p) => p.featured);
  const heroPhotos = featured.length ? featured : photos.slice(0, 5);
  heroSlidesEl.innerHTML = heroPhotos.map(() => `<div class="photo-hero-slide"></div>`).join("");
  const slides = [...heroSlidesEl.children];
  let heroIndex = -1;

  function showSlide(n) {
    const photo = heroPhotos[n];
    const slide = slides[n];
    if (!photo) return;

    const reveal = () => {
      slides.forEach((s) => {
        if (s === slide || !s.classList.contains("active")) return;
        s.classList.remove("active");
        // keep zooming while it fades out, then reset
        setTimeout(() => {
          if (!s.classList.contains("active")) s.classList.remove("zoom");
        }, 1800);
      });
      slide.classList.remove("zoom");
      void slide.offsetWidth; // restart the zoom animation
      slide.classList.add("active");
      if (!reduceMotion) slide.classList.add("zoom");
      heroIndex = n;

      heroCaption.classList.add("fade");
      setTimeout(() => {
        heroCaptionText.textContent = photo.caption || photo.alt || "";
        heroCaption.classList.remove("fade");
      }, 300);

      // warm up the next one so the crossfade doesn't wait on the network
      const next = heroPhotos[(n + 1) % heroPhotos.length];
      if (next && next !== photo) new Image().src = next.full;
    };

    if (slide.dataset.ready) return reveal();
    const img = new Image();
    img.onload = img.onerror = () => {
      slide.style.backgroundImage = `url("${photo.full}")`;
      slide.dataset.ready = "1";
      reveal();
    };
    img.src = photo.full;
  }

  if (heroPhotos.length) {
    showSlide(0);
    if (heroPhotos.length > 1) {
      setInterval(() => {
        if (!document.hidden) showSlide((heroIndex + 1) % heroPhotos.length);
      }, 6500);
    }
    heroCaption.addEventListener("click", () => {
      if (heroIndex !== -1) openById(idOf(heroPhotos[heroIndex]));
    });
  } else {
    heroCaption.hidden = true;
  }

  // ─── Subject filters + shuffle ──────────────────────────
  const chipsEl = document.getElementById("photo-chips");

  function renderChips() {
    chipsEl.innerHTML = ["All", ...subjects]
      .map((c) => {
        const count = c === "All" ? photos.length : photos.filter((p) => p.category === c).length;
        const active = state.cat === c;
        return `<button class="chip${active ? " active" : ""}" data-cat="${esc(c)}" aria-pressed="${active}">${esc(c)}<span>${count}</span></button>`;
      })
      .join("");
  }

  function setCategory(cat) {
    state.cat = cat;
    state.list = cat === "All" ? photos.slice() : photos.filter((p) => p.category === cat);
    renderChips();
  }

  if (subjects.length > 1) {
    renderChips();
    chipsEl.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip || chip.dataset.cat === state.cat) return;
      setCategory(chip.dataset.cat);
      rebuildGrid();
    });
  } else {
    chipsEl.hidden = true;
  }

  document.getElementById("photo-shuffle").addEventListener("click", () => {
    const list = state.list;
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    rebuildGrid();
  });

  // ─── Masonry grid ───────────────────────────────────────
  // Items are handed out round-robin across N columns (item 0 -> col 0,
  // item 1 -> col 1, ...) so newer entries at the front of the array
  // flow left-to-right across the top instead of stacking down one column.
  const mobileQuery = window.matchMedia("(max-width: 600px)");
  let builtColumnCount = null;

  function buildGrid(force = false) {
    const columnCount = mobileQuery.matches ? 2 : 3;
    if (!force && columnCount === builtColumnCount) return;
    builtColumnCount = columnCount;

    grid.innerHTML = "";
    if (!state.list.length) {
      grid.innerHTML = `<p class="photo-empty">Photos coming soon.</p>`;
      return;
    }

    const columns = [];
    for (let c = 0; c < columnCount; c++) {
      const col = document.createElement("div");
      col.className = "photo-grid-col";
      grid.appendChild(col);
      columns.push(col);
    }

    state.list.forEach((photo, i) => {
      const item = document.createElement("div");
      item.className = "photo-grid-item";
      item.tabIndex = 0;
      item.setAttribute("role", "button");
      item.setAttribute("aria-label", `Open photo: ${photo.alt || photo.caption || ""}`);
      // stagger only the first screenful; later ones fade in as you scroll
      item.style.setProperty("--d", `${i < 15 ? i * 45 : 0}ms`);
      item.innerHTML = `
        <img src="${esc(photo.thumb)}" alt="${esc(photo.alt)}" loading="lazy" decoding="async" />
        ${photo.category ? `<span class="photo-tag">${esc(photo.category)}</span>` : ""}
        ${photo.caption ? `<div class="photo-caption">${esc(photo.caption)}</div>` : ""}
      `;

      const img = item.querySelector("img");
      const loaded = () => {
        item.classList.add("loaded");
        // drop the stagger once it has played so hover isn't delayed
        setTimeout(() => item.style.setProperty("--d", "0s"), 1400);
      };
      if (img.complete && img.naturalWidth) loaded();
      else {
        img.addEventListener("load", loaded, { once: true });
        img.addEventListener("error", loaded, { once: true });
      }

      item.addEventListener("click", () => openLightbox(i));
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(i);
        }
      });
      columns[i % columnCount].appendChild(item);
    });
  }

  function rebuildGrid() {
    grid.classList.add("switching");
    setTimeout(() => {
      buildGrid(true);
      grid.classList.remove("switching");
    }, 200);
  }

  buildGrid();
  mobileQuery.addEventListener("change", () => buildGrid());

  // ─── Lightbox ───────────────────────────────────────────
  const lightbox = document.getElementById("photo-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption-text");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbTag = document.getElementById("lightbox-tag");
  const lbLink = document.getElementById("lightbox-link");
  const lbLinkText = lbLink.querySelector(".lightbox-link-text");
  let current = 0;

  lbImg.addEventListener("load", () => lbImg.classList.remove("loading"));

  function photoUrl(photo) {
    return `${window.location.pathname}?photo=${encodeURIComponent(idOf(photo))}`;
  }

  function renderLightbox() {
    const photo = state.list[current];
    lbImg.classList.add("loading");
    lbImg.src = photo.full;
    lbImg.alt = photo.alt || "";
    if (lbImg.complete && lbImg.naturalWidth) lbImg.classList.remove("loading");

    lbCaption.textContent = photo.caption || photo.alt || "";
    lbTag.textContent = photo.category || "";
    lbTag.hidden = !photo.category;
    lbCounter.textContent = `${current + 1} / ${state.list.length}`;
    lbLinkText.textContent = "Copy link";

    // preload neighbours so arrowing through feels instant
    [-1, 1].forEach((d) => {
      const n = state.list[(current + d + state.list.length) % state.list.length];
      if (n) new Image().src = n.full;
    });

    // the address bar always holds a link to the photo on screen
    history.replaceState(null, "", photoUrl(photo));
  }

  function openLightbox(index) {
    current = index;
    renderLightbox();
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    history.replaceState(null, "", window.location.pathname);
  }

  function step(delta) {
    current = (current + delta + state.list.length) % state.list.length;
    renderLightbox();
  }

  function openById(id) {
    let i = state.list.findIndex((p) => idOf(p) === id);
    if (i === -1 && state.cat !== "All") {
      setCategory("All");
      buildGrid(true);
      i = state.list.findIndex((p) => idOf(p) === id);
    }
    if (i !== -1) openLightbox(i);
  }

  lbLink.addEventListener("click", async () => {
    const url = window.location.origin + photoUrl(state.list[current]);
    try {
      await navigator.clipboard.writeText(url);
      lbLinkText.textContent = "Copied!";
    } catch {
      lbLinkText.textContent = "Copy failed";
    }
    clearTimeout(lbLink.resetTimer);
    lbLink.resetTimer = setTimeout(() => (lbLinkText.textContent = "Copy link"), 1800);
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
    if (e.key === "Escape") closeLightbox();
  });

  // Swipe left/right on touch screens
  let touchStartX = null;
  lightbox.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });

  // Inline onclick handlers in photography.html
  window.closeLightbox = closeLightbox;
  window.lightboxPrev = () => step(-1);
  window.lightboxNext = () => step(1);

  // Deep link: photography.html?photo=IMG_2005 opens straight to that photo
  const wanted = new URLSearchParams(window.location.search).get("photo");
  if (wanted) openById(wanted);
})();
