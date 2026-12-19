// ─── Home page sections built from data ───────────────────
// "Some Things I Have Worked On" list (Script/projects.js) and the
// "Through the Lens" mosaic (Script/photos.js).

const homeEsc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );

// ─── Some Things I Have Worked On ───────────────────────────────
// A numbered index. On mouse/trackpad devices the project's cover floats
// next to the cursor while hovering a row; on touch it's shown inline.
(() => {
  const list = document.getElementById("build-list");
  if (!list || typeof projects === "undefined") return;
  const esc = homeEsc;

  list.innerHTML = projects
    .map((p) => {
      const tools = p.tools.slice(0, 4).join(" · ") + (p.tools.length > 4 ? ` · +${p.tools.length - 4}` : "");
      const status = (p.status || "").toLowerCase();
      const cover = thumbSrc(projectCover(p)) || "";
      return `
        <li>
          <a class="build-row" href="${projectUrl(p)}" data-cover="${esc(cover)}">
            <span class="build-num">${projectNumber(p)}</span>
            ${cover ? `<img class="build-thumb" src="${esc(cover)}" alt="" loading="lazy" decoding="async" />` : `<span class="build-thumb build-thumb-empty" aria-hidden="true"></span>`}
            <span class="build-main">
              <span class="build-title">${esc(p.title)}</span>
              <span class="build-tools">${esc(tools)}</span>
            </span>
            <span class="build-types">${(p.types || []).map((t) => `<span>${esc(t)}</span>`).join("")}</span>
            <span class="build-end">
              ${p.status ? `<span class="build-status ${esc(status)}">${esc(p.status)}</span>` : ""}
              <span class="material-symbols-outlined build-arrow" aria-hidden="true">arrow_outward</span>
            </span>
          </a>
        </li>`;
    })
    .join("");

  // Floating cover preview — only where there's a real pointer to follow
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  // Outer element follows the cursor; inner card handles the fade/scale-in
  const preview = document.createElement("div");
  preview.className = "build-preview";
  preview.setAttribute("aria-hidden", "true");
  preview.innerHTML = `<div class="build-preview-card"><img alt="" /></div>`;
  document.body.appendChild(preview);
  const previewImg = preview.querySelector("img");

  let x = 0, y = 0, px = 0, py = 0, raf = null;
  const place = () => {
    preview.style.setProperty("--x", `${px}px`);
    preview.style.setProperty("--y", `${py}px`);
    // near the right edge, hang the card on the other side of the cursor
    preview.classList.toggle("flip", px > window.innerWidth - 380);
  };
  const follow = () => {
    // ease toward the cursor so it trails slightly
    px += (x - px) * 0.18;
    py += (y - py) * 0.18;
    place();
    raf = Math.abs(x - px) + Math.abs(y - py) > 0.5 ? requestAnimationFrame(follow) : null;
  };

  list.addEventListener("mouseover", (e) => {
    const row = e.target.closest(".build-row");
    if (!row) return;
    // nothing to preview until the project has photos
    if (!row.dataset.cover) {
      preview.classList.remove("show");
      return;
    }
    if (previewImg.getAttribute("src") !== row.dataset.cover) previewImg.src = row.dataset.cover;
    if (!preview.classList.contains("show")) {
      // appear right at the cursor instead of flying in from the last spot
      x = px = e.clientX;
      y = py = e.clientY;
      place();
      preview.classList.add("show");
    }
  });

  list.addEventListener("mousemove", (e) => {
    x = e.clientX;
    y = e.clientY;
    if (!raf) raf = requestAnimationFrame(follow);
  });

  list.addEventListener("mouseleave", () => preview.classList.remove("show"));
  // hide it if the page scrolls out from under the cursor
  window.addEventListener("scroll", () => preview.classList.remove("show"), { passive: true });
})();

// ─── Through the Lens ─────────────────────────────────────
// One big frame + four small ones, picked from photos flagged
// `featured: true` in Script/photos.js (topped up with the newest
// photos if fewer than five are flagged). The last tile doubles as
// a "+N more" link to the full gallery.
(() => {
  const grid = document.getElementById("home-photo-grid");
  if (!grid || typeof photos === "undefined" || !photos.length) return;
  const esc = homeEsc;
  const idOf = (photo) => photo.thumb.split("/").pop().replace(/\.[^.]+$/, "");

  const featured = photos.filter((p) => p.featured);
  const picks = [...featured, ...photos.filter((p) => !p.featured)].slice(0, 5);
  const hidden = photos.length - (picks.length - 1); // everything not fully shown

  grid.innerHTML = picks
    .map((photo, i) => {
      const isBig = i === 0;
      const isMore = i === picks.length - 1 && picks.length === 5 && hidden > 1;
      const href = isMore
        ? "photography.html"
        : `photography.html?photo=${encodeURIComponent(idOf(photo))}`;
      // the big frame is ~half the screen wide, so let it pick the full-size file
      const img = isBig
        ? `<img src="${esc(photo.thumb)}" srcset="${esc(photo.thumb)} 800w, ${esc(photo.full)} 2400w" sizes="(max-width: 800px) 100vw, 50vw" alt="${esc(photo.alt)}" loading="lazy" />`
        : `<img src="${esc(photo.thumb)}" alt="${esc(photo.alt)}" loading="lazy" />`;
      const overlay = isMore
        ? `<span class="home-photo-more"><strong>+${hidden}</strong>more photos</span>`
        : `<span class="home-photo-caption">${photo.category ? `<em>${esc(photo.category)}</em>` : ""}${esc(photo.caption || photo.alt)}</span>`;
      return `<a class="home-photo-tile${isBig ? " big" : ""}${isMore ? " more" : ""}" href="${href}" aria-label="${esc(isMore ? `See all ${photos.length} photos` : photo.alt || photo.caption)}">${img}${overlay}</a>`;
    })
    .join("");

  const cta = document.getElementById("home-photo-cta");
  if (cta) cta.innerHTML = `View all ${photos.length} photos &rarr;`;
})();
