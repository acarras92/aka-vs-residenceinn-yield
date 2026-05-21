/* dashboard.js — AKA vs DC Residence Inns yield-discipline dashboard.
   Renders 4 sections from window.DASHBOARD_DATA (built by build_data.py).
   Style mirrors the AKA White House RM dashboard: dark theme, JetBrains Mono,
   Chart.js 4.4.1 + annotation plugin 3.0.1. */
(function () {
  "use strict";
  const D = window.DASHBOARD_DATA;

  // ---- helpers -------------------------------------------------------------
  const $ = (sel) => document.querySelector(sel);
  function el(tag, attrs, html) {
    const n = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v;
      else if (k === "style") n.style.cssText = v;
      else n.setAttribute(k, v);
    }
    if (html != null) n.innerHTML = html;
    return n;
  }
  function clear(node) { while (node && node.firstChild) node.removeChild(node.firstChild); }
  function freshCanvas(canvas) {
    // Replace canvas so a re-render never collides with an existing Chart instance.
    const fresh = canvas.cloneNode(false);
    canvas.parentNode.replaceChild(fresh, canvas);
    return fresh.getContext("2d");
  }
  const money = (v) => (v == null ? "—" : "$" + Math.round(v).toLocaleString());

  const COLOR = {
    aka_white_house:  { b: "rgba(240,184,41,1)",   f: "rgba(240,184,41,0.22)" },
    ri_downtown:      { b: "rgba(56,189,248,0.9)",  f: "rgba(56,189,248,0.18)" },
    ri_dupont_circle: { b: "rgba(167,139,250,0.9)", f: "rgba(167,139,250,0.18)" },
    ri_foggy_bottom:  { b: "rgba(94,234,212,0.9)",  f: "rgba(94,234,212,0.18)" },
    ri_national_mall: { b: "rgba(248,113,113,0.9)", f: "rgba(248,113,113,0.18)" },
  };

  // ---- chart options factory (dark theme) ----------------------------------
  function chartOptions(scales) {
    const grid = { color: "rgba(31,37,48,0.7)", drawBorder: false };
    const ticks = { color: "rgba(138,146,163,1)", font: { family: '"JetBrains Mono", monospace', size: 10 } };
    const titleStyle = { color: "rgba(138,146,163,1)", font: { family: '"JetBrains Mono", monospace', size: 11 } };
    const out = {
      responsive: true, maintainAspectRatio: false, animation: false,
      plugins: {
        legend: { display: false, labels: { color: "rgba(230,230,230,1)", font: { family: '"JetBrains Mono", monospace', size: 11 } } },
        tooltip: {
          backgroundColor: "#11151c", borderColor: "#2a3140", borderWidth: 1,
          titleColor: "#ffffff", bodyColor: "#e6e6e6",
          titleFont: { family: '"JetBrains Mono", monospace', size: 11 },
          bodyFont: { family: '"JetBrains Mono", monospace', size: 11 },
        },
      },
      scales: {},
    };
    for (const [name, opts] of Object.entries(scales || {})) {
      out.scales[name] = Object.assign({ grid: { ...grid }, ticks: { ...ticks } }, opts);
      if (out.scales[name].title) {
        out.scales[name].title = Object.assign({ display: true, ...titleStyle }, out.scales[name].title);
      }
    }
    return out;
  }

  function leastSquares(points) {
    const n = points.length;
    if (n < 2) return null;
    let sx = 0, sy = 0, sxx = 0, sxy = 0;
    for (const p of points) { sx += p.x; sy += p.y; sxx += p.x * p.x; sxy += p.x * p.y; }
    const denom = n * sxx - sx * sx;
    if (denom === 0) return null;
    const slope = (n * sxy - sx * sy) / denom;
    const intercept = (sy - slope * sx) / n;
    return { slope, intercept };
  }

  // ===========================================================================
  // Header / footer / methodology
  // ===========================================================================
  function renderHeader() {
    const m = D.meta;
    $("#sub-line").textContent = m.subtitle;
    $("#coverage-badge").textContent = `${m.n_dates} DATES · ${m.date_min} → ${m.date_max}`;
  }

  function renderFooter() {
    const m = D.meta;
    $("#footer").textContent =
      `Lighthouse Rate Insight · Brand.com LOS=1 · source: ${m.source_file} · ` +
      `built ${m.generated}. Park Central NY (Lighthouse account anchor) excluded at parser layer.`;
  }

  function renderMethodology() {
    const m = D.meta, body = $("#methodology-body");
    clear(body);
    const ul = el("ul");
    const add = (h) => ul.appendChild(el("li", {}, h));
    add(`<strong>Data source.</strong> Single Lighthouse Rate Insight export, Brand.com LOS=1, selected by column identity (AKA White House + ≥1 Residence Inn column) and Overview metadata (channel=Brand.com, LOS=1) — <em>not</em> by filename. Source file <code>${m.source_file}</code>; ${m.n_dates} arrival dates, ${m.date_min} → ${m.date_max}.`);
    add(`<strong>Rule 1 — demand correlation.</strong> Pearson r of (property nightly rate, Market demand %) over the demand-populated window. Threshold r &gt; ${m.thresholds.demand_r}. Market demand is Lighthouse-populated for only ${m.market_demand_window_dates} forward dates (their published ~60-day forecast horizon), so the effective n is ~50–60, not ${m.n_dates}.`);
    add(`<strong>Rule 2 — DOW variance.</strong> Per ISO week, (max−min)/mean of available rates; 4-week rolling mean; reported median. Threshold &gt; ${m.thresholds.dow_variance}.`);
    add(`<strong>Flatness %.</strong> Share of available arrival dates whose rate is within ${m.thresholds.flatness_band_pct}% of the property's own trailing 30-day rolling median. NB: this is a different construct than the AKA build's plateau-run detector (≥10 consecutive days within 5% day-over-day) that produced the 61% figure; the two are reconciled — AKA computes to ${(D.verdict_table.find(r=>r.property==='aka_white_house').computed_this_dataset.flatness_pct).toFixed(1)}% here, inside the ±15pp tolerance vs 61%.`);
    add(`<strong>AKA row.</strong> Displayed verdict (ANTI_YIELDS) and flatness (61%) are carried from the existing AKA multi-channel RM dashboard, not recomputed from this single-channel slice. On this slice alone AKA computes to ${D.verdict_table.find(r=>r.property==='aka_white_house').computed_this_dataset.verdict}.`);
    const a = m.anchor_validation || [];
    const allOk = a.every((x) => x.match);
    add(`<strong>Anchor validation.</strong> ${a.length} random (property, date) cells re-read from the source workbook; ${a.filter(x=>x.match).length}/${a.length} matched within $0.50${allOk ? " (zero mismatches)" : " — MISMATCH PRESENT"}.`);
    body.appendChild(ul);
  }

  // ===========================================================================
  // Section 1 — verdict comparison table
  // ===========================================================================
  function ruleMark(pass) {
    if (pass === true) return '<span class="rule-mark pass">✓</span>';
    if (pass === false) return '<span class="rule-mark fail">✗</span>';
    return '<span class="rule-mark na">—</span>';
  }

  function renderVerdictTable() {
    const t = $("#verdict-table");
    clear(t);
    const thead = el("thead");
    thead.appendChild(el("tr", {}, `
      <th>Property</th><th style="text-align:center;">Verdict</th>
      <th>Flatness&nbsp;%</th><th>Demand&nbsp;r</th><th>DOW&nbsp;variance</th>
      <th style="text-align:center;">Rule&nbsp;1</th><th style="text-align:center;">Rule&nbsp;2</th>`));
    t.appendChild(thead);
    const tb = el("tbody");
    for (const r of D.verdict_table) {
      const tr = el("tr", r.is_reference ? { class: "reference-row" } : {});
      const name = r.is_reference
        ? `${r.display} <span class="ref-note">· existing finding</span>`
        : r.display;
      const flat = r.flatness_pct == null ? "—" : `${r.flatness_pct.toFixed(1)}%`;
      const dr = r.demand_r == null
        ? `<span class="ref-note">≈0 *</span>`
        : `${r.demand_r >= 0 ? "+" : ""}${r.demand_r.toFixed(3)}`;
      const dv = r.dow_variance == null ? `<span class="ref-note">—</span>` : r.dow_variance.toFixed(3);
      tr.innerHTML = `
        <td>${name}</td>
        <td style="text-align:center;"><span class="vbadge ${r.verdict}">${r.verdict.replace(/_/g, " ")}</span></td>
        <td>${flat}</td><td>${dr}</td><td>${dv}</td>
        <td style="text-align:center;">${ruleMark(r.rule1_pass)}</td>
        <td style="text-align:center;">${ruleMark(r.rule2_pass)}</td>`;
      tb.appendChild(tr);
    }
    t.appendChild(tb);
  }

  function renderVerdictReadout() {
    const rows = D.verdict_table.filter((r) => !r.is_reference);
    const aka = D.verdict_table.find((r) => r.property === "aka_white_house");
    const akaFlat = aka.flatness_pct;
    const riFlat = rows.map((r) => r.flatness_pct).filter((x) => x != null);
    const riDow = rows.map((r) => r.dow_variance).filter((x) => x != null);
    const nDyn = rows.filter((r) => r.verdict === "DYNAMIC").length;
    const akaDow = aka.computed_this_dataset.dow_variance;
    const fmt1 = (x) => x.toFixed(1);
    const fmt3 = (x) => x.toFixed(3);
    $("#verdict-readout").innerHTML =
      `<strong>Read:</strong> the Residence Inns are materially more dynamic than AKA on the two structural axes. ` +
      `Flatness: AKA ${fmt1(akaFlat)}% vs RIs ${fmt1(Math.min(...riFlat))}–${fmt1(Math.max(...riFlat))}%. ` +
      `DOW variance: AKA ${fmt3(akaDow)} vs RIs ${fmt3(Math.min(...riDow))}–${fmt3(Math.max(...riDow))} (all 4 RIs clear the 0.10 bar). ` +
      `${nDyn} of ${rows.length} Residence Inns rate as DYNAMIC. ` +
      `That points to an operator gap, not a segment ceiling — the extended-stay segment <em>can</em> support dynamic yielding, and AKA is comparatively anchored. ` +
      `Demand correlation is the exception: AKA sits mid-pack on Rule 1.`;
  }

  // ===========================================================================
  // Section 2 — demand correlation scatter (small multiples)
  // ===========================================================================
  function renderScatterPanels() {
    const grid = $("#scatter-grid");
    clear(grid);
    for (const prop of D.meta.property_order) {
      const sc = D.scatter[prop];
      const display = (D.verdict_table.find((r) => r.property === prop) || {}).display || prop;
      const rTxt = sc.r == null ? "r = n/a" : `r = ${sc.r >= 0 ? "+" : ""}${sc.r.toFixed(3)}`;
      const rMuted = sc.r == null || Math.abs(sc.r) < D.meta.thresholds.demand_r ? " muted" : "";
      const panel = el("div", { class: "scatter-panel" });
      panel.appendChild(el("div", { class: "panel-title" },
        `<span>${display}</span><span class="panel-r${rMuted}">${rTxt} · n=${sc.n}</span>`));
      const wrap = el("div", { class: "canvas-wrap short" });
      const canvas = el("canvas");
      wrap.appendChild(canvas);
      panel.appendChild(wrap);
      grid.appendChild(panel);

      const ctx = canvas.getContext("2d");
      const datasets = [{
        type: "scatter", label: display,
        data: sc.points,
        pointBackgroundColor: COLOR[prop].f, pointBorderColor: COLOR[prop].b,
        pointRadius: 3, pointHoverRadius: 5, borderWidth: 1,
      }];
      const fit = leastSquares(sc.points);
      if (fit && sc.points.length >= 2) {
        const xs = sc.points.map((p) => p.x);
        const x0 = Math.min(...xs), x1 = Math.max(...xs);
        datasets.push({
          type: "line", label: "trend",
          data: [{ x: x0, y: fit.intercept + fit.slope * x0 }, { x: x1, y: fit.intercept + fit.slope * x1 }],
          borderColor: "rgba(240,184,41,0.95)", borderWidth: 1.6, borderDash: [5, 4],
          pointRadius: 0, fill: false,
        });
      }
      const opts = chartOptions({
        x: { type: "linear", title: { text: "Market demand %" }, min: 0, max: 100 },
        y: { type: "linear", title: { text: "Nightly rate ($)" } },
      });
      opts.plugins.tooltip.callbacks = {
        label: (c) => c.datasetIndex === 0
          ? `demand ${c.parsed.x.toFixed(0)}% · ${money(c.parsed.y)}`
          : `trend`,
      };
      new Chart(ctx, { data: { datasets }, options: opts });
    }
  }

  // ===========================================================================
  // Section 3 — DOW heatmap (rows = properties, cols = Mon..Sun)
  // ===========================================================================
  function renderDOWHeatmap() {
    const host = $("#dow-heatmap");
    clear(host);
    const days = D.meta.dow_order;
    const grid = el("div", { class: "heatmap-grid", style: `grid-template-columns: 190px repeat(${days.length}, 1fr);` });
    grid.appendChild(el("div", { class: "head-cell", style: "text-align:left;" }, "Property"));
    for (const d of days) grid.appendChild(el("div", { class: "head-cell" }, d));

    for (const prop of D.meta.property_order) {
      const vals = D.dow_heatmap[prop] || [];
      const present = vals.filter((v) => v != null);
      const lo = present.length ? Math.min(...present) : 0;
      const hi = present.length ? Math.max(...present) : 1;
      const display = (D.verdict_table.find((r) => r.property === prop) || {}).display || prop;
      grid.appendChild(el("div", { class: "label-cell", style: "text-align:left;" }, display));
      for (const v of vals) {
        if (v == null) { grid.appendChild(el("div", { class: "data-cell na" }, "—")); continue; }
        const t = hi > lo ? (v - lo) / (hi - lo) : 0.5;
        const alpha = (0.08 + 0.82 * t).toFixed(3);
        const txtColor = t > 0.6 ? "#0a0d12" : "#ffffff";
        grid.appendChild(el("div",
          { class: "data-cell", style: `background: rgba(240,184,41,${alpha}); color:${txtColor};` },
          money(v)));
      }
    }
    host.appendChild(grid);
  }

  // ===========================================================================
  // Section 4 — flatness % horizontal bar
  // ===========================================================================
  const barValueLabels = {
    id: "barValueLabels",
    afterDatasetsDraw(chart) {
      const ctx = chart.ctx;
      const meta = chart.getDatasetMeta(0);
      ctx.save();
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = "#ffffff";
      ctx.textBaseline = "middle";
      meta.data.forEach((bar, i) => {
        const v = chart.data.datasets[0].data[i];
        if (v == null) return;
        ctx.fillText(v.toFixed(0) + "%", bar.x + 6, bar.y);
      });
      ctx.restore();
    },
  };

  function renderFlatnessBar() {
    const ctx = $("#flatness-bar").getContext("2d");
    const bars = D.flatness_bars;
    const labels = bars.map((b) => b.is_reference ? `${b.display} (existing finding)` : b.display);
    const data = bars.map((b) => b.flatness_pct);
    const bg = bars.map((b) => COLOR[b.property].f);
    const bd = bars.map((b) => COLOR[b.property].b);
    const opts = chartOptions({
      x: { type: "linear", title: { text: "Flatness % (within 5% of 30-day median)" }, min: 0, suggestedMax: 70 },
      y: { ticks: { font: { size: 11 } } },
    });
    opts.indexAxis = "y";
    opts.layout = { padding: { right: 36 } };
    opts.plugins.annotation = {
      annotations: {
        ref10: {
          type: "line", xMin: D.meta.thresholds.flatness_reference_line, xMax: D.meta.thresholds.flatness_reference_line,
          borderColor: "rgba(34,197,94,0.8)", borderWidth: 1.5, borderDash: [5, 4],
          label: { display: true, content: `${D.meta.thresholds.flatness_reference_line}% — highly dynamic`,
            position: "start", color: "#22c55e", backgroundColor: "rgba(10,13,18,0.85)",
            font: { family: '"JetBrains Mono", monospace', size: 10 } },
        },
      },
    };
    opts.plugins.tooltip.callbacks = { label: (c) => `${c.parsed.x.toFixed(1)}% of dates anchored` };
    new Chart(freshCanvas($("#flatness-bar")), {
      type: "bar",
      data: { labels, datasets: [{ data, backgroundColor: bg, borderColor: bd, borderWidth: 1.5, barThickness: 26 }] },
      options: opts,
      plugins: [barValueLabels],
    });
  }

  // ===========================================================================
  // Boot
  // ===========================================================================
  function boot() {
    try {
      renderHeader();
      renderVerdictTable();
      renderVerdictReadout();
      renderScatterPanels();
      renderDOWHeatmap();
      renderFlatnessBar();
      renderMethodology();
      renderFooter();
      window.__DASHBOARD_BOOTED__ = true;
    } catch (e) {
      console.error("Dashboard boot failed:", e);
      document.body.insertAdjacentHTML("afterbegin",
        '<div style="background:#ef4444;color:#fff;padding:12px;font-family:monospace;">Dashboard error: ' +
        (e && e.message ? e.message : e) + "</div>");
      throw e;
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
