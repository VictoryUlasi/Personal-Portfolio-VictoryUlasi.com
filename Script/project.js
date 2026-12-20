// ─── Project page (project.html) ──────────────────────────
// Renders project.html?p=<slug> (or the older project.html?id=<n>)
// from Script/projects.js.
(() => {
  // project.html?id=<n> links from before slugs existed, in their original order.
  // Keep this list as-is even if projects.js gets reordered.
  const LEGACY_IDS = ["mae-1351", "f405-drone", "thrust-stand", "beam-solver", "vector-calculator", "library-management"];

  const params = new URLSearchParams(window.location.search);
  const slug = params.has("p") ? params.get("p") : LEGACY_IDS[parseInt(params.get("id"), 10)];
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    window.location.replace("projects.html");
    return;
  }

  const p = project;
  const $ = (id) => document.getElementById(id);
  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const num = projectNumber(p);
  // image entries can be a plain path or { src, caption }
  const toItem = (img) => (typeof img === "string" ? { src: img } : img);
  const images = (p.images || []).map(toItem);
  const drawings = (p.drawings || []).map(toItem);
  const fig = (i) => `Fig. ${String(i + 1).padStart(2, "0")}`;
  const videoId = youtubeId(p.video);
  const videoVertical = isYoutubeShort(p.video);

  // ─── Head ───────────────────────────────────────────────
  document.title = `${p.title} | Victory Ulasi`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", p.summary || p.description || "");

  // ─── Hero ───────────────────────────────────────────────
  $("build-kicker").innerHTML = [`Build ${num}`, ...(p.types || []).map(esc)].join('<span class="sep">/</span>');
  $("build-title").textContent = p.title;
  $("build-summary").textContent = p.summary || "";

  const dl = p.download && p.download.href ? p.download : null;
  const links = [
    dl &&
      `<a class="build-btn" href="${esc(dl.href)}" download>${esc(dl.label || "Download")} &darr;${dl.size ? ` <span class="build-btn-note">${esc(dl.size)}</span>` : ""}</a>`,
    p.github && `<a class="build-btn" href="${esc(p.github)}" target="_blank" rel="noopener">${esc(p.githubLabel || "GitHub")} &#8599;</a>`,
    ...(p.links || []).map((l) => `<a class="build-btn" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} &#8599;</a>`),
    p.youtube && `<a class="build-btn" href="${esc(p.youtube)}" target="_blank" rel="noopener">YouTube &#8599;</a>`,
    p.live && `<a class="build-btn" href="${esc(p.live)}" target="_blank" rel="noopener">Live site &#8599;</a>`,
    videoId && `<a class="build-btn ghost" href="#block-video">Video &darr;</a>`,
  ].filter(Boolean);
  $("build-actions").innerHTML = links.join("");

  const cover = projectCover(p);
  if (cover) {
    const coverIndex = Math.max(0, images.findIndex((img) => img.src === cover));
    const coverItem = images[coverIndex];
    $("build-hero-figure").innerHTML = `
      <div class="build-frame">
        <img src="${esc(cover)}" alt="${esc((coverItem && coverItem.caption) || p.title)}" />
      </div>
      <figcaption>${fig(coverIndex)} &mdash; ${esc((coverItem && coverItem.caption) || p.title)}</figcaption>`;
    $("build-hero-figure").querySelector("img").addEventListener("click", () => {
      openLightbox(images, "fig", coverIndex);
    });
  } else {
    // no photos yet: let the text take the full width
    $("build-hero-figure").remove();
    document.querySelector(".build-hero").classList.add("no-figure");
  }

  // ─── By the numbers ─────────────────────────────────────
  if (p.stats && p.stats.length) {
    $("build-stats").innerHTML = p.stats
      .map((s) => `<div class="build-stat"><span class="build-stat-value">${esc(s.value)}</span><span class="build-stat-label">${esc(s.label)}</span></div>`)
      .join("");
  } else {
    $("build-stats").remove();
  }

  // ─── Write-up ───────────────────────────────────────────
  // Either free-form `sections` or the classic description/challenges/results
  if (p.sections && p.sections.length) {
    const milestoneTrack = (list) => `
      <ol class="build-milestones" style="--n:${list.length}">
        ${list
          .map(
            (m) => `<li><span class="milestone-text"><span class="milestone-code">${esc(m.code)}</span><span class="milestone-name">${esc(m.name)}</span></span></li>`,
          )
          .join("")}
      </ol>`;
    document.querySelector(".build-article").innerHTML = p.sections
      .map((sec) => {
        const paras = Array.isArray(sec.text) ? sec.text : sec.text ? [sec.text] : [];
        return `
          <section class="build-block">
            <h2 class="build-h2"><span class="n"></span>${esc(sec.title)}</h2>
            ${paras.map((t) => `<p>${esc(t)}</p>`).join("")}
            ${sec.milestones && sec.milestones.length ? milestoneTrack(sec.milestones) : ""}
            ${sec.points && sec.points.length ? `<ul class="build-points">${sec.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>` : ""}
          </section>`;
      })
      .join("");
  } else {
    [["description", "block-overview"], ["challenges", "block-challenges"], ["results", "block-results"]].forEach(
      ([field, block]) => {
        const value = p[field];
        const el = $(`build-${field}`);
        if (Array.isArray(value) && value.length) {
          el.replaceWith(
            ...value.map((t) => {
              const para = document.createElement("p");
              para.textContent = t;
              return para;
            }),
          );
        } else if (value && !Array.isArray(value)) el.textContent = value;
        else $(block).remove();
      },
    );
  }

  // Technical footnote under the write-up
  if (p.footnote && p.footnote.length) {
    const notes = Array.isArray(p.footnote) ? p.footnote : [p.footnote];
    document
      .querySelector(".build-article")
      .insertAdjacentHTML("beforeend", `<div class="build-footnote">${notes.map((t) => `<p>${esc(t)}</p>`).join("")}</div>`);
  }

  // ─── Spec sheet ─────────────────────────────────────────
  const status = (p.status || "").toLowerCase();
  const specRows = [
    ["Build", num],
    ["Status", p.status ? `<span class="build-status ${esc(status)}">${esc(p.status)}</span>` : ""],
    ["Role", esc(p.role || "")],
    ["Period", esc(p.period || "")],
    ["Team", esc(p.team || "")],
    ["Type", (p.types || []).map(esc).join(", ")],
    ["Tools", (p.tools || []).length ? `<div class="spec-tools">${p.tools.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""],
    [
      "Media",
      [
        images.length && `${images.length} image${images.length === 1 ? "" : "s"}`,
        drawings.length && `${drawings.length} drawing${drawings.length === 1 ? "" : "s"}`,
        videoId && "1 video",
        p.data && p.data.src && "test data",
      ]
        .filter(Boolean)
        .join(" · "),
    ],
    ["Links", links.filter((l) => !l.includes("ghost")).join("")],
  ].filter(([, value]) => value);
  $("build-spec").innerHTML = specRows
    .map(([label, value]) => `<div class="spec-row"><dt>${label}</dt><dd>${value}</dd></div>`)
    .join("");

  // ─── Video (thumbnail first, real player only on click) ──
  if (videoId) {
    if (p.videoTitle) $("video-heading").textContent = p.videoTitle;
    const wrapper = $("build-video");
    // Shorts are 9:16; the poster's black side bars get cropped off by background-size: cover
    wrapper.classList.toggle("vertical", videoVertical);
    wrapper.style.backgroundImage = `url(https://img.youtube.com/vi/${videoId}/hqdefault.jpg)`;
    wrapper.innerHTML = `<button class="video-play-btn" aria-label="Play video">&#9654;</button>`;

    const watchUrl = videoVertical
      ? `https://youtube.com/shorts/${videoId}`
      : `https://www.youtube.com/watch?v=${videoId}`;
    wrapper.insertAdjacentHTML(
      "afterend",
      `<a class="build-video-link" href="${watchUrl}" target="_blank" rel="noopener">Watch on YouTube &#8599;</a>`,
    );

    // YouTube's player refuses to run (Error 153) unless the page sends a Referer.
    // A page opened straight from disk (file://) never does, so there we just
    // open the video on YouTube instead.
    const canEmbed = /^https?:$/.test(window.location.protocol);
    const play = () => {
      if (!canEmbed) {
        window.open(watchUrl, "_blank", "noopener");
        return;
      }
      wrapper.removeEventListener("click", play);
      const params = new URLSearchParams({ autoplay: "1", rel: "0", origin: window.location.origin });
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${videoId}?${params}`;
      iframe.referrerPolicy = "strict-origin-when-cross-origin"; // always send the page's origin
      iframe.className = "build-video-frame" + (videoVertical ? " vertical" : "");
      iframe.title = `${p.title} video`;
      iframe.allow = "autoplay; encrypted-media; picture-in-picture";
      iframe.allowFullscreen = true;
      wrapper.replaceWith(iframe);
    };
    wrapper.addEventListener("click", play);
  } else {
    $("build-video-col").remove();
  }

  // ─── Test data: chart beside a Short, or under a wide video ──
  if (p.data && p.data.src && window.renderDataPanel) {
    const panel = document.createElement("figure");
    panel.className = "build-data";
    $("build-media-row").appendChild(panel);
    $("build-media-row").classList.add("has-data", videoId && !videoVertical ? "stacked" : "side");
    $("video-heading").textContent = videoId ? `${p.videoTitle || "Video"} & test data` : "Test data";
    window.renderDataPanel(panel, p.data);
  } else if (!videoId) {
    $("block-video").remove();
  }

  // ─── Gallery ────────────────────────────────────────────
  if (images.length > 1) {
    $("gallery-count").textContent = `(${images.length})`;
    $("build-gallery").innerHTML = images
      .map(
        (img, i) =>
          `<button class="build-gallery-item" data-i="${i}" aria-label="Open ${esc(img.caption || `image ${i + 1}`)}"><img src="${esc(thumbSrc(img.src))}" alt="" loading="lazy" decoding="async" /><span>${fig(i)}</span></button>`,
      )
      .join("");
    $("build-gallery").addEventListener("click", (e) => {
      const item = e.target.closest(".build-gallery-item");
      if (item) openLightbox(images, "fig", +item.dataset.i);
    });
  } else {
    $("block-gallery").remove();
  }

  // ─── Engineering drawings (whole sheets, captioned) ─────
  if (drawings.length) {
    $("drawings-count").textContent = `(${drawings.length})`;
    $("build-drawings").innerHTML = drawings
      .map(
        (d, i) =>
          `<button class="build-drawing" data-i="${i}" aria-label="Open ${esc(d.caption || `drawing ${i + 1}`)}"><span class="build-drawing-sheet"><img src="${esc(thumbSrc(d.src))}" alt="" loading="lazy" decoding="async" /></span><span class="build-drawing-cap">${esc(d.caption || `Drawing ${i + 1}`)}</span></button>`,
      )
      .join("");
    $("build-drawings").addEventListener("click", (e) => {
      const item = e.target.closest(".build-drawing");
      if (item) openLightbox(drawings, "drawing", +item.dataset.i);
    });
  } else {
    $("block-drawings").remove();
  }

  // Number whichever sections made it onto the page: 01, 02, 03...
  document.querySelectorAll(".build-h2 .n").forEach((el, i) => {
    el.textContent = String(i + 1).padStart(2, "0");
  });

  // ─── Previous / next build (wraps around) ───────────────
  if (projects.length > 1) {
    const at = projects.indexOf(p);
    const prev = projects[(at - 1 + projects.length) % projects.length];
    const next = projects[(at + 1) % projects.length];
    $("build-pager").innerHTML = `
      <a class="pager-link prev" href="${projectUrl(prev)}">
        <span class="pager-dir">&larr; Build ${projectNumber(prev)}</span>
        <span class="pager-title">${esc(prev.title)}</span>
      </a>
      <a class="pager-link next" href="${projectUrl(next)}">
        <span class="pager-dir">Build ${projectNumber(next)} &rarr;</span>
        <span class="pager-title">${esc(next.title)}</span>
      </a>`;
  } else {
    $("build-pager").remove();
  }

  // ─── Lightbox (same markup as the photography page) ─────
  // Opens on one list at a time (the gallery or the drawings) and steps within it
  const lightbox = $("photo-lightbox");
  const lbImg = $("lightbox-img");
  let lbList = [];
  let lbKind = "fig";
  let current = 0;

  lbImg.addEventListener("load", () => lbImg.classList.remove("loading"));

  function render() {
    const item = lbList[current];
    const caption =
      lbKind === "drawing"
        ? item.caption || `Drawing ${current + 1}`
        : `${fig(current)} — ${item.caption || p.title}`;
    lbImg.classList.add("loading");
    lbImg.src = item.src;
    lbImg.alt = item.caption || `${p.title}, image ${current + 1}`;
    if (lbImg.complete && lbImg.naturalWidth) lbImg.classList.remove("loading");
    $("lightbox-caption-text").textContent = caption;
    $("lightbox-counter").textContent = `${current + 1} / ${lbList.length}`;
    lightbox.classList.toggle("single", lbList.length < 2);
    [-1, 1].forEach((d) => {
      const n = lbList[(current + d + lbList.length) % lbList.length];
      if (n) new Image().src = n.src;
    });
  }

  function openLightbox(list, kind, i) {
    if (!list.length) return;
    lbList = list;
    lbKind = kind;
    current = i;
    render();
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  function step(delta) {
    if (lbList.length < 2) return;
    current = (current + delta + lbList.length) % lbList.length;
    render();
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
    if (e.key === "Escape") closeLightbox();
  });

  let touchStartX = null;
  lightbox.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });

  // Inline onclick handlers in project.html
  window.closeLightbox = closeLightbox;
  window.lightboxPrev = () => step(-1);
  window.lightboxNext = () => step(1);
})();
