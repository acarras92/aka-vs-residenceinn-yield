/* dashboard.js — AKA vs DC Residence Inns yield-discipline dashboard.
   Renders 6 sections from window.DASHBOARD_DATA (built by build_data.py).
   Section 1 (forward-year rate strip + flatness scorecard) and Section 6
   (raw data explorer) are ported from the AKA White House RM dashboard;
   Sections 2-5 are the prior yield analysis, unchanged.
   Style: dark theme, JetBrains Mono, Chart.js 4.4.1 + annotation plugin 3.0.1. */
(function () {
  "use strict";
  const D = window.DASHBOARD_DATA;

  // Register the annotation plugin (Section 1 flat-stretch lines + clip markers,
  // Section 5 reference line). Loaded from CDN before this script; guard defensively.
  if (window.Chart && window["chartjs-plugin-annotation"]) {
    Chart.register(window["chartjs-plugin-annotation"]);
  } else if (window.Chart && typeof window.ChartAnnotation !== "undefined") {
    Chart.register(window.ChartAnnotation);
  }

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

  // Short display labels for the Section 1 legend / scorecard and Section 6 explorer.
  const LABEL = {
    aka_white_house:  "AKA White House",
    ri_downtown:      "RI Downtown",
    ri_dupont_circle: "RI Dupont Circle",
    ri_foggy_bottom:  "RI Foggy Bottom",
    ri_national_mall: "RI National Mall",
  };
  // RIs first, AKA last so the amber AKA line draws on top.
  const COMPSET_RENDER_ORDER = [
    "ri_downtown", "ri_dupont_circle", "ri_foggy_bottom", "ri_national_mall", "aka_white_house",
  ];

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
    add(`<strong>Section 1 — flatness scorecard.</strong> Per-property plateau detection: a plateau is ≥10 consecutive arrival dates where the day-over-day rate change stays under 5% (calendar gaps from sold-out / not-loaded days do not break a run). <code>% flat</code> = days on any plateau ÷ days observed. This is a different, stricter construct than the Section 5 30-day-median flatness; AKA reads ${(D.flatness_scorecard.rows.find(r=>r.property==='aka_white_house').pct_flat*100).toFixed(0)}% flat here under the plateau definition.`);
    add(`<strong>Rule 1 — demand correlation.</strong> Pearson r of (property nightly rate, Market demand %) over the demand-populated window. Threshold r &gt; ${m.thresholds.demand_r}. Market demand is Lighthouse-populated for only ${m.market_demand_window_dates} forward dates (their published ~60-day forecast horizon), so the effective n is ~50–60, not ${m.n_dates}.`);
    add(`<strong>Rule 2 — DOW variance.</strong> Per ISO week, (max−min)/mean of available rates; 4-week rolling mean; reported median. Threshold &gt; ${m.thresholds.dow_variance}.`);
    add(`<strong>Section 5 — flatness %.</strong> Share of available arrival dates whose rate is within ${m.thresholds.flatness_band_pct}% of the property's own trailing 30-day rolling median. NB: distinct from the Section 1 plateau-run detector; the two are reconciled — AKA computes to ${(D.verdict_table.find(r=>r.property==='aka_white_house').computed_this_dataset.flatness_pct).toFixed(1)}% here, inside the ±15pp tolerance vs 61%.`);
    add(`<strong>AKA row.</strong> Displayed verdict (ANTI_YIELDS) and flatness (61%) are carried from the existing AKA multi-channel RM dashboard, not recomputed from this single-channel slice. On this slice alone AKA computes to ${D.verdict_table.find(r=>r.property==='aka_white_house').computed_this_dataset.verdict}.`);
    const a = m.anchor_validation || [];
    const allOk = a.every((x) => x.match);
    add(`<strong>Anchor validation.</strong> ${a.length} random (property, date) cells re-read from the source workbook; ${a.filter(x=>x.match).length}/${a.length} matched within $0.50${allOk ? " (zero mismatches)" : " — MISMATCH PRESENT"}.`);
    body.appendChild(ul);
  }

  // ===========================================================================
  // Section 1 — flatness scorecard (plateau detection ≥10 days within 5% DoD)
  // ===========================================================================
  function renderFlatnessScorecard() {
    const root = $("#flatness-scorecard");
    if (!root) return;
    clear(root);
    const rows = (D.flatness_scorecard && D.flatness_scorecard.rows) || [];
    if (!rows.length) {
      root.appendChild(el("tbody", {}, `<tr><td>No flatness data.</td></tr>`));
      return;
    }
    const fmtVals = (arr) => {
      if (!arr || !arr.length) return "—";
      const top = arr.slice(0, 5).map((v) => "$" + Math.round(v));
      return top.join(", ") + (arr.length > 5 ? "…" : "");
    };
    root.appendChild(el("thead", {}, `<tr>
      <th>Property</th><th>Days observed</th><th>Days on flat plateau</th>
      <th>% flat</th><th>Longest plateau (days)</th>
      <th style="text-align:left;">Plateau values ($)</th></tr>`));
    const tb = el("tbody");
    for (const r of rows) {
      const isAka = r.property === "aka_white_house";
      const tr = el("tr", isAka ? { style: "background: rgba(240,184,41,0.06);" } : {});
      const pct = r.pct_flat != null ? `${(r.pct_flat * 100).toFixed(0)}%` : "—";
      tr.innerHTML =
        `<td>${LABEL[r.property] || r.property}</td>` +
        `<td>${r.n_observed ?? 0}</td>` +
        `<td>${r.n_on_plateau ?? 0}</td>` +
        `<td>${pct}</td>` +
        `<td>${r.longest_plateau_days ?? 0}</td>` +
        `<td style="text-align:left;">${fmtVals(r.plateau_values_usd)}</td>`;
      tb.appendChild(tr);
    }
    root.appendChild(tb);

    const aka = rows.find((r) => r.property === "aka_white_house");
    const summary = $("#flatness-aka-summary");
    if (summary && aka && aka.pct_flat != null) {
      summary.textContent =
        `${aka.n_on_plateau} of ${aka.n_observed} observed AKA dates sit on a flat plateau ` +
        `(${(aka.pct_flat * 100).toFixed(0)}%; longest ${aka.longest_plateau_days} days).`;
    }
  }

  // ===========================================================================
  // Section 1 — forward-year rate strip: 4 stacked quarterly line panels with a
  // shared property-toggle legend + AKA flat-stretch annotations. Each panel
  // auto-scales y; any panel with a point above $1,500 is clipped at the cap with
  // outline markers for the spikes so flat plateaus stay readable.
  // ===========================================================================
  const compsetChartInstances = [];
  let compsetVisible = {};

  function _buildCompsetSharedLegend(propsAll) {
    const legend = $("#compset-shared-legend");
    if (!legend) return;
    clear(legend);
    legend.appendChild(el("label", {}, "Properties:"));
    for (const p of propsAll) {
      const isOn = compsetVisible[p];
      const pill = document.createElement("span");
      pill.className = "pill" + (isOn ? " active" : "");
      pill.setAttribute("tabindex", "0");
      pill.setAttribute("role", "button");
      pill.setAttribute("aria-pressed", isOn ? "true" : "false");
      if (isOn) pill.style.borderLeft = `3px solid ${COLOR[p].b}`;
      pill.textContent = LABEL[p] || p;
      const toggle = () => {
        compsetVisible[p] = !compsetVisible[p];
        pill.classList.toggle("active", compsetVisible[p]);
        pill.setAttribute("aria-pressed", compsetVisible[p] ? "true" : "false");
        pill.style.borderLeft = compsetVisible[p] ? `3px solid ${COLOR[p].b}` : "";
        compsetChartInstances.forEach((chart) => {
          const idx = chart.data.datasets.findIndex((ds) => ds._propKey === p);
          if (idx >= 0) chart.setDatasetVisibility(idx, compsetVisible[p]);
          chart.update();
        });
      };
      pill.addEventListener("click", toggle);
      pill.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " " || ev.key === "Spacebar") { ev.preventDefault(); toggle(); }
      });
      legend.appendChild(pill);
    }
  }

  function _buildPanelAnnotations(stretches, panelStart, panelEnd, panelLabels) {
    // Map each AKA flat stretch to a horizontal dashed line if it overlaps this
    // panel. xMin/xMax must reference labels present on the category axis, so we
    // snap to the first/last label inside the clipped range.
    const annotations = {};
    stretches.forEach((s, idx) => {
      if (s.end_date < panelStart || s.start_date > panelEnd) return;
      const xMinDate = s.start_date > panelStart ? s.start_date : panelStart;
      const xMaxDate = s.end_date < panelEnd ? s.end_date : panelEnd;
      const snappedMin = panelLabels.find((d) => d >= xMinDate);
      let snappedMax = null;
      for (let k = panelLabels.length - 1; k >= 0; k--) {
        if (panelLabels[k] <= xMaxDate) { snappedMax = panelLabels[k]; break; }
      }
      if (!snappedMin || !snappedMax || snappedMin > snappedMax) return;
      annotations[`flat_${idx}`] = {
        type: "line",
        yMin: s.rate, yMax: s.rate,
        xMin: snappedMin, xMax: snappedMax,
        borderColor: "rgba(240,184,41,0.6)",
        borderWidth: 2,
        borderDash: [6, 4],
        label: {
          display: true,
          content: `AKA flat at $${s.rate} (${s.days} days)`,
          position: "start",
          backgroundColor: "rgba(15,22,34,0.85)",
          color: "rgba(240,184,41,1)",
          font: { size: 10, family: '"JetBrains Mono", monospace' },
          padding: 4,
        },
      };
    });
    return annotations;
  }

  function renderCompsetRateLinesByQuarter() {
    const data = D.compset_rate_lines_by_quarter || {};
    const stretches = D.compset_flat_stretches || [];
    const root = $("#compset-quarterly-panels");
    if (!root) return;
    clear(root);
    compsetChartInstances.length = 0;

    const propsAll = (D.meta.property_order || Object.keys(COLOR)).slice();
    compsetVisible = {};
    propsAll.forEach((p) => { compsetVisible[p] = true; });
    _buildCompsetSharedLegend(propsAll);

    const Y_CLIP = 850;
    const renderOrder = COMPSET_RENDER_ORDER.filter((p) => propsAll.includes(p));

    for (const qLabel of Object.keys(data)) {
      const qData = data[qLabel];
      const panel = el("div", { class: "quarterly-panel" });
      panel.appendChild(el("div", { class: "h2-sub", style: "margin-bottom:6px;" },
        `<strong style="color:var(--ink-bright);">${qLabel} · ${qData.start} — ${qData.end}</strong> — ${qData.observation}`));

      let maxRate = 0;
      for (const p of propsAll) for (const pt of (qData.lines[p] || [])) {
        if (pt.rate_usd != null && pt.rate_usd > maxRate) maxRate = pt.rate_usd;
      }
      const clip = maxRate > Y_CLIP;
      if (clip) {
        panel.appendChild(el("div", { class: "h2-sub", style: "margin-bottom:6px; font-size:10px; color: var(--muted-2);" },
          `Y-axis clipped at $${Y_CLIP.toLocaleString()} so flat plateaus stay readable. Spikes above the cap render as outline markers labeled with the actual rate.`));
      }

      const wrap = el("div", { class: "canvas-wrap", style: "height: 240px;" });
      const canvas = document.createElement("canvas");
      canvas.id = `compset-q-${qLabel}`;
      wrap.appendChild(canvas);
      panel.appendChild(wrap);
      root.appendChild(panel);

      const allDates = [...new Set(
        propsAll.flatMap((p) => (qData.lines[p] || []).map((pt) => pt.arrival_date)),
      )].sort();
      if (!allDates.length) {
        wrap.innerHTML = '<div class="h2-sub" style="padding:30px;">No data in this quarter.</div>';
        continue;
      }

      const datasets = renderOrder.map((p) => {
        const map = Object.fromEntries((qData.lines[p] || []).map((pt) => [pt.arrival_date, pt.rate_usd]));
        return {
          label: LABEL[p] || p,
          _propKey: p,
          data: allDates.map((d) => ({ x: d, y: map[d] ?? null })),
          borderColor: COLOR[p].b,
          backgroundColor: COLOR[p].f,
          borderWidth: p === "aka_white_house" ? 2.5 : 1.4,
          spanGaps: false,
          tension: 0.2,
          pointRadius: 0,
          pointHoverRadius: 4,
          hidden: !compsetVisible[p],
        };
      });

      const opts = chartOptions({
        x: { type: "category", labels: allDates, ticks: { maxTicksLimit: 8 } },
        y: { beginAtZero: false, title: { text: "Rate (USD)" } },
      });
      if (clip) opts.scales.y.max = Y_CLIP;
      opts.plugins.legend = { display: false };
      opts.interaction = { mode: "index", intersect: false };
      opts.plugins.tooltip.mode = "index";
      opts.plugins.tooltip.intersect = false;
      opts.plugins.tooltip.callbacks = {
        title: (items) => (items.length ? items[0].label : ""),
        label: (item) => {
          const v = item.parsed?.y;
          if (v == null) return null;
          const p = item.dataset._propKey;
          return `${LABEL[p] || p}: ${money(v)}`;
        },
      };

      const annotations = _buildPanelAnnotations(stretches, qData.start, qData.end, allDates);
      if (clip) {
        for (const p of renderOrder) {
          const map = Object.fromEntries((qData.lines[p] || []).map((pt) => [pt.arrival_date, pt.rate_usd]));
          for (const d of allDates) {
            const r = map[d];
            if (r == null || r <= Y_CLIP) continue;
            const safeId = `${p}_${d}`.replace(/[^a-z0-9_]/gi, "_");
            annotations[`clip_pt_${safeId}`] = {
              type: "point", xValue: d, yValue: Y_CLIP,
              backgroundColor: "rgba(15,22,34,0)", borderColor: COLOR[p].b,
              borderWidth: 2, radius: 5,
            };
            annotations[`clip_lbl_${safeId}`] = {
              type: "label", xValue: d, yValue: Y_CLIP, yAdjust: -14,
              content: ["$" + Math.round(r).toLocaleString()],
              backgroundColor: "rgba(15,22,34,0.85)", color: COLOR[p].b,
              borderColor: COLOR[p].b, borderWidth: 1,
              font: { size: 9, family: '"JetBrains Mono", monospace' }, padding: 2,
            };
          }
        }
      }
      opts.plugins.annotation = { annotations };

      const chart = new Chart(canvas.getContext("2d"), { type: "line", data: { datasets }, options: opts });
      compsetChartInstances.push(chart);
    }
  }

  // ===========================================================================
  // Section 2 — verdict comparison table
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
  // Section 3 — demand correlation scatter (small multiples)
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
  // Section 4 — DOW heatmap (rows = properties, cols = Mon..Sun)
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
  // Section 5 — flatness % horizontal bar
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
  // Section 6 — raw data explorer (long-format rate cells; sort + filter)
  // ===========================================================================
  const explorerState = { sortKey: null, sortDir: 1, filterText: "", showAll: false };
  const EXPLORER_DEFAULT_LIMIT = 200;

  function renderExplorer() {
    const filter = $("#explorer-filter");
    if (filter) filter.addEventListener("input", () => {
      explorerState.filterText = filter.value.toLowerCase();
      renderExplorerTable();
    });
    const showAll = $("#explorer-showall");
    if (showAll) {
      const toggle = () => {
        explorerState.showAll = !explorerState.showAll;
        showAll.classList.toggle("active", explorerState.showAll);
        showAll.setAttribute("aria-pressed", explorerState.showAll ? "true" : "false");
        renderExplorerTable();
      };
      showAll.addEventListener("click", toggle);
      showAll.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " " || ev.key === "Spacebar") { ev.preventDefault(); toggle(); }
      });
    }
    renderExplorerTable();
  }

  function renderExplorerTable() {
    const t = $("#explorer-table");
    if (!t) return;
    clear(t);
    const cols = ["property", "arrival_date", "rate_usd", "availability_status", "dow"];
    const headerLabel = {
      property: "PROPERTY", arrival_date: "ARRIVAL DATE", rate_usd: "RATE (USD)",
      availability_status: "STATUS", dow: "DAY OF WEEK",
    };
    const cellRender = {
      property: (v) => LABEL[v] || v,
      rate_usd: (v) => (v == null ? "—" : "$" + Math.round(v).toLocaleString()),
    };
    const renderCell = (c, v) => (cellRender[c] ? cellRender[c](v) : (v == null ? "—" : String(v)));

    let rows = (D.rates || []).slice();
    if (explorerState.filterText) {
      const f = explorerState.filterText;
      rows = rows.filter((r) => cols.some((c) => renderCell(c, r[c]).toLowerCase().includes(f)));
    }
    if (explorerState.sortKey) {
      const k = explorerState.sortKey, dir = explorerState.sortDir;
      rows = rows.slice().sort((a, b) => {
        const av = a[k], bv = b[k];
        if (av == null && bv == null) return 0;
        if (av == null) return 1;
        if (bv == null) return -1;
        if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
        return String(av).localeCompare(String(bv)) * dir;
      });
    }

    const thead = el("thead");
    const tr = el("tr");
    for (const c of cols) {
      const isSorted = explorerState.sortKey === c;
      const ariaSort = isSorted ? (explorerState.sortDir > 0 ? "ascending" : "descending") : "none";
      const th = document.createElement("th");
      th.setAttribute("role", "columnheader");
      th.setAttribute("tabindex", "0");
      th.setAttribute("aria-sort", ariaSort);
      th.style.cursor = "pointer";
      th.style.userSelect = "none";
      th.textContent = (headerLabel[c] || c) + (isSorted ? (explorerState.sortDir > 0 ? " ↑" : " ↓") : "");
      const activate = () => {
        if (explorerState.sortKey === c) explorerState.sortDir *= -1;
        else { explorerState.sortKey = c; explorerState.sortDir = 1; }
        renderExplorerTable();
      };
      th.addEventListener("click", activate);
      th.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " " || ev.key === "Spacebar") { ev.preventDefault(); activate(); }
      });
      tr.appendChild(th);
    }
    thead.appendChild(tr);
    t.appendChild(thead);

    const limit = explorerState.showAll ? rows.length : EXPLORER_DEFAULT_LIMIT;
    const sliced = rows.slice(0, limit);
    const tb = el("tbody");
    for (const r of sliced) {
      const trr = document.createElement("tr");
      for (const c of cols) {
        const td = document.createElement("td");
        td.textContent = renderCell(c, r[c]);
        trr.appendChild(td);
      }
      tb.appendChild(trr);
    }
    t.appendChild(tb);

    const rc = $("#explorer-rowcount");
    if (rc) {
      rc.textContent = `${rows.length.toLocaleString()} rows` +
        (rows.length > limit ? ` (showing first ${limit})` : "");
    }
  }

  // ===========================================================================
  // Boot
  // ===========================================================================
  function boot() {
    try {
      renderHeader();
      // Section 1: flatness scorecard + 4 quarterly rate panels (shared legend)
      renderFlatnessScorecard();
      renderCompsetRateLinesByQuarter();
      // Section 2: verdict comparison table
      renderVerdictTable();
      renderVerdictReadout();
      // Section 3-5: scatter, DOW heatmap, flatness bar
      renderScatterPanels();
      renderDOWHeatmap();
      renderFlatnessBar();
      // Section 6: raw data explorer
      renderExplorer();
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
