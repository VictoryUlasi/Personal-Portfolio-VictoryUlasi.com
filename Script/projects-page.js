// ─── Projects page (projects.html) ────────────────────────
// Card grid with type filters. Data lives in Script/projects.js.
(() => {
  const grid = document.getElementById("builds-grid");
  if (!grid) return;

  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );

  const TYPE_ORDER = ["Design", "Systems Engineering", "Hardware", "Embedded", "Software"];
  const rank = (t) => {
    const i = TYPE_ORDER.indexOf(t);
    return i === -1 ? TYPE_ORDER.length : i;
  };
  const types = [...new Set(projects.flatMap((p) => p.types || []))].sort(
    (a, b) => rank(a) - rank(b) || a.localeCompare(b),
  );
  let activeType = "All";

  // ─── Stats ──────────────────────────────────────────────
  const toolCount = new Set(projects.flatMap((p) => p.tools || [])).size;
  document.getElementById("builds-stats").innerHTML = [
    `<span><strong>${projects.length}</strong> projects</span>`,
    `<span><strong>${toolCount}</strong> tools &amp; skills</span>`,
  ].join("");

  // ─── Type filters ───────────────────────────────────────
  const chipsEl = document.getElementById("builds-chips");
  function renderChips() {
    chipsEl.innerHTML = ["All", ...types]
      .map((t) => {
        const count = t === "All" ? projects.length : projects.filter((p) => (p.types || []).includes(t)).length;
        const active = activeType === t;
        return `<button class="chip${active ? " active" : ""}" data-type="${esc(t)}" aria-pressed="${active}">${esc(t)}<span>${count}</span></button>`;
      })
      .join("");
  }
  if (types.length > 1) {
    renderChips();
    chipsEl.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip || chip.dataset.type === activeType) return;
      activeType = chip.dataset.type;
      renderChips();
      renderGrid();
    });
  } else {
    chipsEl.hidden = true;
  }

  // ─── Cards ──────────────────────────────────────────────
  // The title link is stretched over the whole card; the GitHub/YouTube
  // links sit above it so they stay clickable on their own.
  const videoLink = (p) => {
    const id = youtubeId(p.video);
    if (!id) return "";
    return isYoutubeShort(p.video) ? `https://youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`;
  };

  function card(p, i) {
    const status = (p.status || "").toLowerCase();
    const shownTools = p.tools.slice(0, 5);
    const extra = p.tools.length - shownTools.length;
    const links = [
      p.github && `<a href="${esc(p.github)}" target="_blank" rel="noopener">${esc(p.githubLabel || "GitHub")} &#8599;</a>`,
      ...(p.links || []).map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} &#8599;</a>`),
      (p.youtube || videoLink(p)) && `<a href="${esc(p.youtube || videoLink(p))}" target="_blank" rel="noopener">YouTube &#8599;</a>`,
      p.live && `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live &#8599;</a>`,
    ].filter(Boolean);

    return `
      <article class="build-card" style="--i:${i}">
        <div class="build-card-media${projectCover(p) ? "" : " placeholder"}">
          ${projectCover(p) ? `<img src="${esc(thumbSrc(projectCover(p)))}" alt="" loading="lazy" decoding="async" />` : `<span class="build-placeholder-label">Photos coming soon</span>`}
          ${p.status ? `<span class="build-status ${esc(status)}">${esc(p.status)}</span>` : ""}
        </div>
        <div class="build-card-body">
          <div class="build-card-meta">
            <span>Build ${projectNumber(p)}</span>
            <span>${(p.types || []).map(esc).join(" · ")}</span>
          </div>
          <h2 class="build-card-title"><a href="${projectUrl(p)}">${esc(p.title)}</a></h2>
          <p class="build-card-summary">${esc(p.summary || p.description)}</p>
          <div class="build-card-tools">
            ${shownTools.map((t) => `<span>${esc(t)}</span>`).join("")}
            ${extra > 0 ? `<span class="more">+${extra}</span>` : ""}
          </div>
          ${links.length ? `<div class="build-card-links">${links.join("")}</div>` : ""}
        </div>
      </article>`;
  }

  function renderGrid() {
    const list = activeType === "All" ? projects : projects.filter((p) => (p.types || []).includes(activeType));
    grid.innerHTML = list.length
      ? list.map(card).join("")
      : `<p class="builds-empty">Nothing here yet.</p>`;
  }

  renderGrid();
})();
