// ─── Test-data panel (project.html) ───────────────────────
// renderDataPanel(container, config) loads a CSV and draws one strip per
// series, stacked on a shared time axis (separate y-scales, never a dual axis).
// Hovering moves one crosshair through every strip and updates each readout.
// config: { src, title, x: { key, label, unit, scale }, series: [{ key, label,
//   unit, digits, summary: "max" | "min", resting, limit: { value, label } }] }
(() => {
  const SVG = "http://www.w3.org/2000/svg";
  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );

  const parseCsv = (text) => {
    const lines = text.trim().split(/\r?\n/);
    const head = lines.shift().split(",").map((h) => h.trim());
    return lines
      .map((line) => {
        const cells = line.split(",");
        const row = {};
        head.forEach((h, i) => (row[h] = parseFloat(cells[i])));
        return row;
      })
      .filter((row) => head.every((h) => Number.isFinite(row[h])));
  };

  // 3-4 round tick values covering [lo, hi]
  const niceTicks = (lo, hi, count = 3) => {
    const span = hi - lo || 1;
    const raw = span / count;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw);
    const start = Math.floor(lo / step) * step;
    const end = Math.ceil(hi / step) * step;
    const ticks = [];
    for (let v = start; v <= end + step / 2; v += step) ticks.push(+v.toFixed(6));
    return ticks;
  };

  const el = (name, attrs = {}) => {
    const node = document.createElementNS(SVG, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    return node;
  };

  window.renderDataPanel = (container, config) => {
    const xc = config.x;
    const fileName = config.src.split("/").pop();
    container.innerHTML = `
      <div class="data-head">
        <div class="data-heading">
          <span class="data-title">${esc(config.title || "Test data")}</span>
          <span class="data-meta" data-role="meta">Loading&hellip;</span>
        </div>
        <div class="data-actions">
          <button type="button" class="data-btn" data-role="toggle" aria-pressed="false" disabled>Table</button>
          <a class="data-btn" href="${esc(config.src)}" download>CSV &darr;</a>
        </div>
      </div>
      <div class="data-body" data-role="body"></div>`;
    const meta = container.querySelector('[data-role="meta"]');
    const body = container.querySelector('[data-role="body"]');
    const toggle = container.querySelector('[data-role="toggle"]');

    fetch(config.src)
      .then((r) => {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      })
      .then((text) => {
        const rows = parseCsv(text);
        if (rows.length < 2) throw new Error("empty");
        build(rows);
      })
      .catch(() => {
        // file:// pages can't fetch, and a missing file shouldn't leave a blank box
        meta.textContent = fileName;
        body.innerHTML = `<p class="data-fallback">The chart couldn't load here. <a href="${esc(config.src)}" download>Download the CSV</a> instead.</p>`;
      });

    function build(rows) {
      const scale = xc.scale ?? 1;
      const t0 = rows[0][xc.key];
      const xs = rows.map((r) => (r[xc.key] - t0) * scale);
      const duration = xs[xs.length - 1];
      meta.textContent = `${rows.length} samples · ${Math.round(duration)} ${xc.unit || ""}`.trim();

      const fmt = (s, v) => `${v.toFixed(s.digits ?? 1)} ${s.unit}`;

      // ── strips ──
      const charts = document.createElement("div");
      charts.className = "data-charts";
      const strips = config.series.map((s) => {
        const values = rows.map((r) => r[s.key]);
        let lo = Math.min(...values);
        let hi = Math.max(...values, s.limit ? s.limit.value : -Infinity);
        if (s.zero !== false && lo >= 0) lo = 0;
        const ticks = niceTicks(lo, hi);
        const at = s.summary === "min" ? values.indexOf(Math.min(...values)) : values.indexOf(Math.max(...values));
        const resting = s.resting || `${s.summary === "min" ? "min" : "peak"} ${fmt(s, values[at])}`;

        const wrap = document.createElement("div");
        wrap.className = "data-strip";
        wrap.innerHTML = `
          <div class="data-strip-label">
            <span class="data-strip-name">${esc(s.label)} <em>${esc(s.unit)}</em></span>
            <span class="data-strip-value">${esc(resting)}</span>
          </div>
          <div class="data-plot"></div>`;
        charts.appendChild(wrap);
        return { s, values, ticks, resting, wrap, plot: wrap.querySelector(".data-plot"), readout: wrap.querySelector(".data-strip-value") };
      });
      const axis = document.createElement("div");
      axis.className = "data-xaxis";
      charts.appendChild(axis);
      body.appendChild(charts);

      // ── drawing (redone whenever the panel changes size) ──
      const PAD_L = 40, PAD_R = 10, PAD_T = 8, PAD_B = 10;
      const xTicks = niceTicks(0, duration, 4).filter((v) => v <= duration + 1e-9);
      let geom = null;

      const draw = () => {
        const width = charts.clientWidth;
        if (!width) return;
        const plotW = width - PAD_L - PAD_R;
        const xToPx = (x) => PAD_L + (x / duration) * plotW;
        geom = { plotW, xToPx, strips: [] };

        strips.forEach((st) => {
          const h = st.plot.clientHeight || 120;
          const lo = st.ticks[0], hi = st.ticks[st.ticks.length - 1];
          const yToPx = (v) => PAD_T + (1 - (v - lo) / (hi - lo)) * (h - PAD_T - PAD_B);
          const svg = el("svg", { width, height: h, viewBox: `0 0 ${width} ${h}`, "aria-hidden": "true" });

          st.ticks.forEach((t) => {
            const y = yToPx(t);
            svg.appendChild(el("line", { x1: PAD_L, x2: width - PAD_R, y1: y, y2: y, class: "data-grid" }));
            const label = el("text", { x: PAD_L - 8, y: y + 3.5, class: "data-tick", "text-anchor": "end" });
            label.textContent = t;
            svg.appendChild(label);
          });
          xTicks.forEach((t) => {
            const x = xToPx(t);
            svg.appendChild(el("line", { x1: x, x2: x, y1: PAD_T, y2: h - PAD_B, class: "data-grid faint" }));
          });

          if (st.s.limit) {
            const y = yToPx(st.s.limit.value);
            svg.appendChild(el("line", { x1: PAD_L, x2: width - PAD_R, y1: y, y2: y, class: "data-limit" }));
            const label = el("text", { x: width - PAD_R - 4, y: y + 13, class: "data-limit-label", "text-anchor": "end" });
            label.textContent = st.s.limit.label;
            svg.appendChild(label);
          }

          let d = "";
          st.values.forEach((v, i) => {
            d += `${i ? "L" : "M"}${xToPx(xs[i]).toFixed(1)},${yToPx(v).toFixed(1)}`;
          });
          svg.appendChild(el("path", { d, class: "data-line" }));

          const cross = el("line", { y1: PAD_T, y2: h - PAD_B, class: "data-cross" });
          const dot = el("circle", { r: 4, class: "data-dot" });
          svg.append(cross, dot);

          st.plot.replaceChildren(svg);
          geom.strips.push({ yToPx, cross, dot });
        });

        axis.innerHTML = xTicks
          .map((t) => `<span style="left:${xToPx(t)}px">${t}${t === xTicks[xTicks.length - 1] ? ` ${esc(xc.unit || "")}` : ""}</span>`)
          .join("");
        // fresh crosshairs have no position yet, so drop any hover state
        if (charts.classList.contains("hovering")) hide();
      };

      // ── hover: one crosshair through every strip ──
      const nearest = (x) => {
        let lo = 0, hi = xs.length - 1;
        while (hi - lo > 1) {
          const mid = (lo + hi) >> 1;
          if (xs[mid] < x) lo = mid;
          else hi = mid;
        }
        return x - xs[lo] < xs[hi] - x ? lo : hi;
      };
      const show = (i) => {
        charts.classList.add("hovering");
        meta.textContent = `t = ${xs[i].toFixed(2)} ${xc.unit || ""}`;
        strips.forEach((st, k) => {
          const g = geom.strips[k];
          const x = geom.xToPx(xs[i]);
          const y = g.yToPx(st.values[i]);
          g.cross.setAttribute("x1", x);
          g.cross.setAttribute("x2", x);
          g.dot.setAttribute("cx", x);
          g.dot.setAttribute("cy", y);
          st.readout.textContent = fmt(st.s, st.values[i]);
        });
      };
      const hide = () => {
        charts.classList.remove("hovering");
        meta.textContent = `${rows.length} samples · ${Math.round(duration)} ${xc.unit || ""}`.trim();
        strips.forEach((st) => (st.readout.textContent = st.resting));
      };
      charts.addEventListener("pointermove", (e) => {
        if (!geom) return;
        const rect = charts.getBoundingClientRect();
        const px = e.clientX - rect.left;
        if (px < PAD_L - 6 || px > rect.width - PAD_R + 6) return hide();
        const x = Math.min(duration, Math.max(0, ((px - PAD_L) / geom.plotW) * duration));
        show(nearest(x));
      });
      charts.addEventListener("pointerleave", hide);

      if ("ResizeObserver" in window) new ResizeObserver(draw).observe(charts);
      else window.addEventListener("resize", draw);
      draw();

      // ── table view (built the first time it's opened) ──
      let table = null;
      toggle.disabled = false;
      toggle.addEventListener("click", () => {
        const on = toggle.getAttribute("aria-pressed") !== "true";
        toggle.setAttribute("aria-pressed", on);
        toggle.textContent = on ? "Chart" : "Table";
        if (on && !table) {
          table = document.createElement("div");
          table.className = "data-table";
          table.innerHTML = `
            <table>
              <thead><tr><th>${esc(xc.label || "Time")} (${esc(xc.unit || "")})</th>${config.series
                .map((s) => `<th>${esc(s.label)} (${esc(s.unit)})</th>`)
                .join("")}</tr></thead>
              <tbody>${rows
                .map(
                  (r, i) =>
                    `<tr><td>${xs[i].toFixed(2)}</td>${config.series
                      .map((s) => `<td>${r[s.key].toFixed(s.digits ?? 1)}</td>`)
                      .join("")}</tr>`,
                )
                .join("")}</tbody>
            </table>`;
          body.appendChild(table);
        }
        charts.hidden = on;
        if (table) table.hidden = !on;
        if (!on) draw();
      });
    }
  };
})();
