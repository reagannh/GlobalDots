/* GlobalDots: map application (no build step; vanilla JS + d3 + topojson-client) */
(() => {
  "use strict";

  // Entries with `hidden: true` stay in the data file but are not shown on the site.
  const ENTRIES = (window.ATLAS_ENTRIES || []).filter((e) => !e.hidden);
  const META = window.ATLAS_META || {};
  const RECENT_CUTOFF = (() => { const d = new Date((META.lastUpdated || new Date().toISOString().slice(0, 10)) + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() - 30); return d.toISOString().slice(0, 10); })();
  const LAYERS = { conflict: "Conflict", geopolitics: "(Geo)politics", economy: "Economic impact", activism: "Activism" };
  // Cross-cutting themes. An entry can carry several tags, whatever its layer.
  const TAGS = { gender: "Women & gender", digital: "Digital activism & rights", ai: "AI" };
  // Each tag draws its own ring around a pin, at its own distance, so an entry can show both.
  const RING_GAP = { gender: 3.5, digital: 6.5, ai: 9.5 };

  // Base-map sources, tried in order (CDN first, then a local copy in data/ if you add one).
  const MAP_SOURCES = [
    "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json",
    "https://unpkg.com/world-atlas@2.0.2/countries-50m.json",
    "data/countries-50m.json",
    "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json"
  ];

  // Natural Earth abbreviations -> fuller display names (UN-style where applicable).
  const NAME_FIX = {
    "Dem. Rep. Congo": "Democratic Republic of the Congo",
    "Central African Rep.": "Central African Republic",
    "Bosnia and Herz.": "Bosnia and Herzegovina",
    "S. Sudan": "South Sudan",
    "Dominican Rep.": "Dominican Republic",
    "Eq. Guinea": "Equatorial Guinea",
    "Solomon Is.": "Solomon Islands",
    "Marshall Is.": "Marshall Islands",
    "Cayman Is.": "Cayman Islands",
    "Faeroe Is.": "Faroe Islands",
    "Fr. Polynesia": "French Polynesia",
    "Fr. S. Antarctic Lands": "French Southern Territories",
    "Heard I. and McDonald Is.": "Heard Island and McDonald Islands",
    "St. Vin. and Gren.": "Saint Vincent and the Grenadines",
    "St. Kitts and Nevis": "Saint Kitts and Nevis",
    "Antigua and Barb.": "Antigua and Barbuda",
    "São Tomé and Principe": "São Tomé and Príncipe",
    "Côte d'Ivoire": "Côte d'Ivoire",
    "eSwatini": "Eswatini",
    "Macedonia": "North Macedonia",
    "Turkey": "Türkiye",
    "Czechia": "Czechia",
    "W. Sahara": "Western Sahara",
    "N. Cyprus": "Northern Cyprus",
    "Falkland Is.": "Falkland Islands (Malvinas)",
    "Palestine": "State of Palestine"
  };

  // Areas drawn with hatching. Notes are factual descriptions of status, not judgements.
  const DISPUTED = {
    "Western Sahara": "Listed by the UN as a Non-Self-Governing Territory; status disputed between Morocco and the Polisario Front.",
    "Kosovo": "Declared independence from Serbia in 2008; recognized by about half of UN member states.",
    "Northern Cyprus": "Self-declared state recognized only by Türkiye; internationally considered part of the Republic of Cyprus.",
    "Somaliland": "Declared independence from Somalia in 1991; has very limited international recognition.",
    "State of Palestine": "UN non-member observer state recognized by a majority of UN member states; parts are under Israeli occupation.",
    "Falkland Islands (Malvinas)": "Administered by the United Kingdom; sovereignty claimed by Argentina."
  };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => /^https?:\/\//i.test(String(u || "")) ? String(u) : "#";
  const $ = (id) => document.getElementById(id);

  // ---------- State ----------
  const state = {
    layers: new Set(Object.keys(LAYERS)),
    q: "",
    verifiedOnly: false,
    country: null,       // { id, name } when a country is selected
    selected: null,      // entry id
    sort: "layer",       // "layer" or "latest"
    tags: new Set(),     // selected theme tags
    tagMode: "all",      // "all": entry must have every selected tag; "any": at least one
    range: null,         // null, or { from, to } in years (either may be null = open-ended)
    recent: false        // only entries with a source in the 30 days before the data update
  };

  // Country id/name -> entries
  const byCountry = new Map();
  for (const e of ENTRIES) {
    for (const c of [...(e.countries || []), ...(e.extraFeatures || [])]) {
      if (!byCountry.has(c)) byCountry.set(c, []);
      byCountry.get(c).push(e);
    }
  }
  const featureKey = (f) => (f.id != null && f.id !== "" ? String(f.id) : f.properties.name);
  const displayName = (f) => NAME_FIX[f.properties.name] || f.properties.name;
  const entriesForFeature = (f) => {
    const a = byCountry.get(String(f.id)) || [];
    const b = byCountry.get(f.properties.name) || [];
    return [...new Set([...a, ...b])];
  };

  // Start year: the first 4-digit year in `since`; null for timeless entries (e.g. chokepoints).
  const startYear = (e) => { const m = String(e.since || "").match(/\b(1[89]|20)\d{2}\b/); return m ? Number(m[0]) : null; };

  function visible(e) {
    if (!state.layers.has(e.layer)) return false;
    if (state.verifiedOnly && !e.verified) return false;
    if (state.tags.size) {
      const et = e.tags || [];
      const ok = state.tagMode === "all" ? [...state.tags].every((t) => et.includes(t)) : et.some((t) => state.tags.has(t));
      if (!ok) return false;
    }
    if (state.recent && !(latestDate(e) && latestDate(e) >= RECENT_CUTOFF.slice(0, latestDate(e).length))) return false;
    if (state.range) {
      // An entry spans from its start year to the year of its latest dated source;
      // it matches when that span overlaps the chosen range.
      const sy = startYear(e);
      const ly = Number((latestDate(e) || e.lastReviewed || "").slice(0, 4)) || sy;
      const from = state.range.from ?? -Infinity, to = state.range.to ?? Infinity;
      if (sy !== null && sy > to) return false;
      if (ly !== null && ly !== undefined && ly < from) return false;
    }
    if (state.country) {
      const keys = [...(e.countries || []), ...(e.extraFeatures || [])];
      if (!keys.includes(state.country.id) && !keys.includes(state.country.name)) return false;
    }
    if (state.q) {
      const hay = [e.title, e.type, e.summary, e.status, ...(e.perspectives || []).map((p) => p.actor + " " + p.position)].join(" ").toLowerCase();
      if (!hay.includes(state.q)) return false;
    }
    return true;
  }

  // ---------- Header counts ----------
  $("updated").textContent = META.lastUpdated ? `Data last updated ${META.lastUpdated}.` : "";
  for (const k of Object.keys(LAYERS)) $("n-" + k).textContent = ENTRIES.filter((e) => e.layer === k).length;
  for (const t of Object.keys(TAGS)) { const el = $("n-tag-" + t); if (el) el.textContent = ENTRIES.filter((e) => (e.tags || []).includes(t)).length; }

  // ---------- Map ----------
  const svg = d3.select("#map");
  const defs = svg.append("defs");
  const hatch = defs.append("pattern").attr("id", "hatch").attr("patternUnits", "userSpaceOnUse")
    .attr("width", 5).attr("height", 5).attr("patternTransform", "rotate(45)");
  hatch.append("rect").attr("width", 5).attr("height", 5).attr("class", "hatch-bg").style("fill", "var(--land)");
  hatch.append("line").attr("x1", 0).attr("y1", 0).attr("x2", 0).attr("y2", 5).style("stroke", "var(--border)").style("stroke-width", 1.4);

  const root = svg.append("g");
  const gSphere = root.append("path").attr("class", "sphere");
  const gGrat = root.append("path").attr("class", "graticule");
  const gCountries = root.append("g");
  const gPins = root.append("g");
  const tooltip = $("tooltip");

  const projection = d3.geoNaturalEarth1();
  const path = d3.geoPath(projection);
  const graticule = d3.geoGraticule10();
  let features = [];
  let k = 1;

  const zoom = d3.zoom().scaleExtent([1, 12]).on("zoom", (ev) => {
    k = ev.transform.k;
    root.attr("transform", ev.transform);
    gPins.selectAll("circle.pin").attr("r", (d) => pinR(d) / k);
    gPins.selectAll("circle.pulse").attr("r", (d) => pinR(d) / k);
    gPins.selectAll("circle.tagring").attr("r", (d) => (pinR(d.e) + RING_GAP[d.t]) / k);
  }).on("end", () => spreadPins());
  svg.call(zoom).on("dblclick.zoom", null);
  $("zoom-in").onclick = () => svg.transition().duration(250).call(zoom.scaleBy, 1.6);
  $("zoom-out").onclick = () => svg.transition().duration(250).call(zoom.scaleBy, 1 / 1.6);
  $("zoom-reset").onclick = () => svg.transition().duration(350).call(zoom.transform, d3.zoomIdentity);

  // Pins that would overlap at the current zoom are nudged apart (anchored to their true
  // location); a thin leader line joins a moved pin to its real position.
  let pos = new Map();
  const key = (d) => (d.e ? d.e.id : d.id);
  const PX = (d) => (pos.get(key(d)) || projection(d.coords))[0];
  const PY = (d) => (pos.get(key(d)) || projection(d.coords))[1];
  function spreadPins() {
    const data = ENTRIES.filter(visible);
    const nodes = data.map((d) => { const [ax, ay] = projection(d.coords); return { d, ax, ay, x: ax, y: ay }; });
    const sim = d3.forceSimulation(nodes)
      .force("x", d3.forceX((n) => n.ax).strength(0.35))
      .force("y", d3.forceY((n) => n.ay).strength(0.35))
      .force("collide", d3.forceCollide((n) => (pinR(n.d) + Math.max(4.5, ...(n.d.tags || []).map((t) => (RING_GAP[t] || 0) + 1.5))) / k).iterations(3))
      .stop();
    for (let i = 0; i < 160; i++) sim.tick();
    pos = new Map(nodes.map((n) => [n.d.id, [n.x, n.y]]));
    applyPositions();
  }
  function applyPositions() {
    gPins.selectAll("circle").attr("cx", PX).attr("cy", PY);
    gPins.selectAll("line.leader")
      .attr("x1", (d) => projection(d.coords)[0]).attr("y1", (d) => projection(d.coords)[1])
      .attr("x2", PX).attr("y2", PY)
      .style("display", (d) => Math.hypot(PX(d) - projection(d.coords)[0], PY(d) - projection(d.coords)[1]) * k > 3 ? null : "none");
  }

  // Dot size = rough editorial estimate of stakes (data field "severity": 1 low, 2 medium, 3 high).
  const pinR = (d) => ({ 1: 4.5, 2: 6, 3: 8 })[d.severity] || 5.5;

  function layout() {
    const el = $("map");
    const W = el.clientWidth, H = el.clientHeight;
    if (!W || !H) return;
    projection.fitExtent([[10, 10], [W - 10, H - 30]], { type: "Sphere" });
    gSphere.datum({ type: "Sphere" }).attr("d", path);
    gGrat.datum(graticule).attr("d", path);
    gCountries.selectAll("path").attr("d", path);
    spreadPins();
  }
  const ro = new ResizeObserver(layout);
  ro.observe($("map"));

  function placeTooltip(ev, html) {
    const box = $("map").getBoundingClientRect();
    tooltip.innerHTML = html;
    tooltip.hidden = false;
    let x = ev.clientX - box.left + 14, y = ev.clientY - box.top + 14;
    const tw = tooltip.offsetWidth, th = tooltip.offsetHeight;
    if (x + tw > box.width - 8) x = ev.clientX - box.left - tw - 14;
    if (y + th > box.height - 8) y = ev.clientY - box.top - th - 14;
    tooltip.style.left = Math.max(4, x) + "px";
    tooltip.style.top = Math.max(4, y) + "px";
  }
  const hideTooltip = () => { tooltip.hidden = true; };

  function drawCountries() {
    gCountries.selectAll("path")
      .data(features, featureKey)
      .join("path")
      .attr("class", (f) => {
        const n = displayName(f);
        return "country" + (DISPUTED[n] ? " disputed" : "") + (entriesForFeature(f).length ? " involved" : "");
      })
      .attr("d", path)
      .on("mousemove", (ev, f) => {
        d3.select(ev.currentTarget).classed("hover", true);
        const n = displayName(f);
        const cnt = entriesForFeature(f).length;
        placeTooltip(ev, `<strong>${esc(n)}</strong>${DISPUTED[n] ? `<div>${esc(DISPUTED[n])}</div>` : ""}<div class="muted">${cnt ? `${cnt} entr${cnt === 1 ? "y" : "ies"}. Click to filter.` : "No entries yet."}</div>`);
      })
      .on("mouseleave", (ev) => { d3.select(ev.currentTarget).classed("hover", false); hideTooltip(); })
      .on("click", (ev, f) => {
        const n = displayName(f);
        state.country = { id: String(f.id ?? ""), name: f.properties.name, label: n };
        state.selected = null;
        if (location.hash) history.replaceState(null, "", location.pathname + location.search);
        render();
      });
  }

  function drawPins() {
    const data = ENTRIES.filter(visible);
    const pulses = data.filter((d) => d.layer === "conflict" && /^active/i.test(d.status || ""));
    gPins.selectAll("line.leader").data(data, (d) => d.id).join("line").attr("class", "leader").lower();
    const rings = data.flatMap((e) => (e.tags || []).filter((t) => RING_GAP[t]).map((t) => ({ e, t, id: e.id + ":" + t, coords: e.coords })));
    gPins.selectAll("circle.tagring").data(rings, (d) => d.id).join("circle")
      .attr("class", (d) => "tagring " + d.t)
      .attr("r", (d) => (pinR(d.e) + RING_GAP[d.t]) / k)
      .attr("cx", PX).attr("cy", PY);
    gPins.selectAll("circle.pulse").data(pulses, (d) => d.id).join("circle")
      .attr("class", (d) => "pulse " + d.layer)
      .attr("r", (d) => pinR(d) / k)
      .attr("cx", PX).attr("cy", PY);
    gPins.selectAll("circle.pin").data(data, (d) => d.id).join("circle")
      .attr("class", (d) => `pin ${d.layer}${d.verified ? "" : " unverified"}${state.selected === d.id ? " active" : ""}`)
      .attr("r", (d) => pinR(d) / k)
      .attr("cx", PX).attr("cy", PY)
      .attr("tabindex", 0).attr("role", "button").attr("aria-label", (d) => d.title)
      .on("mousemove", (ev, d) => placeTooltip(ev, `<strong>${esc(d.title)}</strong><div>${esc(d.type)} · ${esc(d.status)}</div>`))
      .on("mouseleave", hideTooltip)
      .on("click", (ev, d) => { ev.stopPropagation(); select(d.id); })
      .on("keydown", (ev, d) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); select(d.id); } })
      .raise();
    spreadPins();
    gCountries.selectAll("path").classed("selected", (f) => !!state.country && (String(f.id) === state.country.id || f.properties.name === state.country.name));
  }

  // ---------- Panel ----------
  // Latest dated source of an entry, as a sortable "YYYY-MM-DD" string ("" if none).
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const latestDate = (e) => (e.sources || []).map((s) => String(s.date || "")).filter((d) => /^\d{4}/.test(d))
    .map((d) => (d + "-00-00").slice(0, 10)).sort().pop() || "";
  const fmtDate = (d) => {
    if (!d) return "";
    const [y, m, day] = d.split("-").map(Number);
    return (day ? day + " " : "") + (m ? MONTHS[m - 1] + " " : "") + y;
  };

  function renderList() {
    const byLayer = (a, b) => Object.keys(LAYERS).indexOf(a.layer) - Object.keys(LAYERS).indexOf(b.layer) || a.title.localeCompare(b.title);
    const byLatest = (a, b) => latestDate(b).localeCompare(latestDate(a)) || a.title.localeCompare(b.title);
    const byStart = (a, b) => (startYear(b) ?? -1) - (startYear(a) ?? -1) || a.title.localeCompare(b.title);
    const data = ENTRIES.filter(visible).sort(state.sort === "latest" || state.recent ? byLatest : state.sort === "start" ? byStart : byLayer);
    const yearLabel = state.range ? ` · ${rangeLabel(state.range)}` : "";
    $("list-title").textContent = (state.country ? state.country.label : "All entries") + (state.tags.size ? ` · ${[...state.tags].map((t) => TAGS[t]).join(state.tagMode === "all" ? " + " : " or ")}` : "") + yearLabel + (state.recent ? " · updated in the last 30 days" : "");
    $("list-count").textContent = `(${data.length})`;
    $("csv-btn").textContent = `Download CSV (${data.length})`;
    $("clear-country").hidden = !state.country;
    $("list").innerHTML = data.length
      ? data.map((e) => `<li><button data-id="${esc(e.id)}"><i class="dot ${esc(e.layer)}"></i><span class="t">${esc(e.title)}</span>${e.why ? `<span class="w">${esc(e.why)}</span>` : ""}<span class="m">${esc(e.type)} · ${esc(e.status)}${e.verified ? "" : " · needs review"}${(e.tags || []).map((t) => ` · <span class="tagmark"><i class="ring ${esc(t)}"></i>${esc(TAGS[t] || t)}</span>`).join("")}</span><span class="when">${e.since ? `<span>Since ${esc(e.since)}</span>` : ""}${latestDate(e) ? `<span>Latest source ${esc(fmtDate(latestDate(e)))}</span>` : `<span>Background entry</span>`}</span></button></li>`).join("")
      : `<li class="empty">No entries match. ${state.country ? "This country has no entries in the selected layers yet. Contributions welcome." : (state.tags.size > 1 && state.tagMode === "all" ? "No entry has all the selected themes. Switch Themes to \"any\" to see entries with at least one." : "Try another search or turn layers back on.")}</li>`;
  }

  function renderDetail(e) {
    const persp = (e.perspectives || []).filter((p) => p && p.actor);
    const facts = (e.keyFacts || []).filter(Boolean);
    const related = (e.related || []).map((id) => ENTRIES.find((x) => x.id === id)).filter(Boolean);
    $("detail").innerHTML = `
      <button class="back" id="back">← Back to list</button>
      <div class="meta">
        <span class="badge ${esc(e.layer)}">${esc(LAYERS[e.layer] || e.layer)}</span>
        <span class="badge">${esc(e.type)}</span>
        ${(e.tags || []).map((t) => `<span class="badge tag ${esc(t)}"><i class="ring ${esc(t)}"></i>${esc(TAGS[t] || t)}</span>`).join("")}
        ${e.verified ? "" : `<span class="badge warn" title="${esc(e.reviewNote || "Not yet checked against current sources")}">Needs review</span>`}
      </div>
      <h2>${esc(e.title)}</h2>
      ${e.why ? `<p class="why"><b>Why it matters.</b> ${esc(e.why)}</p>` : ""}
      <dl class="facts">
        <dt>Status</dt><dd>${esc(e.status)}</dd>
        ${e.since ? `<dt>Since</dt><dd>${esc(e.since)}</dd>` : ""}
      </dl>
      <p>${esc(e.summary)}</p>
      ${facts.length ? `<h3>Key facts</h3><ul class="keyfacts">${facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      ${persp.length ? `<h3>Stated positions</h3><ul class="persp">${persp.map((p) => `<li><b>${esc(p.actor)}</b>${esc(p.position)}</li>`).join("")}</ul>` : ""}
      ${related.length ? `<h3>Related</h3><ul class="related">${related.map((r) => `<li><a href="#${esc(r.id)}" data-rel="${esc(r.id)}"><i class="dot ${esc(r.layer)}"></i>${esc(r.title)}</a></li>`).join("")}</ul>` : ""}
      <h3>Sources</h3>
      <ol class="sources">${(e.sources || []).map((s) => `<li><a href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a><br><small>${esc(s.publisher)}${s.date ? " · " + esc(s.date) : ""}</small></li>`).join("")}</ol>
      <p class="reviewed">Last reviewed ${esc(e.lastReviewed || "—")}.${e.reviewNote ? " " + esc(e.reviewNote) : ""} Spotted an error? Open an issue on GitHub.</p>`;
    $("back").onclick = () => select(null);
    $("detail").querySelectorAll("a[data-rel]").forEach((a) => a.addEventListener("click", (ev) => { ev.preventDefault(); select(a.dataset.rel); }));
  }

  function render() {
    drawPins();
    const e = state.selected && ENTRIES.find((x) => x.id === state.selected);
    $("list-view").hidden = !!e;
    $("detail").hidden = !e;
    if (e) renderDetail(e); else renderList();
  }

  function select(id) {
    state.selected = id;
    if (id) history.replaceState(null, "", "#" + id);
    else history.replaceState(null, "", location.pathname + location.search);
    render();
    if (id) {
      $("panel").scrollTop = 0;
      if (window.matchMedia("(max-width: 900px)").matches) $("panel").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // ---------- Controls ----------
  document.querySelectorAll(".chip[data-layer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const l = btn.dataset.layer;
      if (state.layers.has(l)) state.layers.delete(l); else state.layers.add(l);
      btn.classList.toggle("on", state.layers.has(l));
      btn.setAttribute("aria-pressed", state.layers.has(l));
      render();
    });
  });
  let qTimer;
  $("q").addEventListener("input", (ev) => {
    clearTimeout(qTimer);
    qTimer = setTimeout(() => { state.q = ev.target.value.trim().toLowerCase(); state.selected = null; render(); }, 120);
  });
  $("verified-only").addEventListener("change", (ev) => { state.verifiedOnly = ev.target.checked; render(); });
  document.querySelectorAll(".chip[data-tag]").forEach((btn) => btn.addEventListener("click", () => {
    const t = btn.dataset.tag;
    if (state.tags.has(t)) state.tags.delete(t); else state.tags.add(t);
    btn.classList.toggle("on", state.tags.has(t)); btn.setAttribute("aria-pressed", state.tags.has(t));
    $("tagmode").hidden = state.tags.size < 2;
    state.selected = null; render();
  }));
  document.querySelectorAll("#tagmode button").forEach((btn) => btn.addEventListener("click", () => {
    state.tagMode = btn.dataset.mode;
    document.querySelectorAll("#tagmode button").forEach((b) => b.setAttribute("aria-pressed", b === btn));
    state.selected = null; render();
  }));
  $("sort").addEventListener("change", (ev) => { state.sort = ev.target.value; render(); });

  // Download the entries currently listed (all of them when no filter is on) as a CSV for Excel / Sheets.
  $("recent-btn").addEventListener("click", (ev) => { state.recent = !state.recent; ev.currentTarget.setAttribute("aria-pressed", state.recent); state.selected = null; render(); });
  $("csv-btn").addEventListener("click", () => {
    const rows = ENTRIES.filter(visible);
    const cols = [
      ["id", (e) => e.id], ["layer", (e) => LAYERS[e.layer] || e.layer], ["type", (e) => e.type], ["title", (e) => e.title],
      ["tags", (e) => (e.tags || []).map((t) => TAGS[t] || t).join("; ")],
      ["countries_iso_numeric", (e) => (e.countries || []).join(" ")], ["longitude", (e) => e.coords[0]], ["latitude", (e) => e.coords[1]],
      ["since", (e) => e.since], ["status", (e) => e.status], ["why_it_matters", (e) => e.why], ["summary", (e) => e.summary], ["severity_1_to_3", (e) => e.severity],
      ["positions", (e) => (e.perspectives || []).map((p) => `${p.actor}: ${p.position}`).join(" || ")],
      ["key_facts", (e) => (e.keyFacts || []).join(" || ")],
      ["sources", (e) => (e.sources || []).map((s) => `${s.title} (${s.publisher}${s.date ? ", " + s.date : ""}) ${s.url}`).join(" || ")],
      ["latest_source_date", latestDate], ["verified", (e) => (e.verified ? "yes" : "no")], ["last_reviewed", (e) => e.lastReviewed],
      ["link", (e) => location.origin + location.pathname + "#" + e.id]
    ];
    const cell = (v) => { const t = String(v ?? ""); return /[",\n\r]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
    const csv = "\ufeff" + [cols.map((c) => c[0]).join(","), ...rows.map((e) => cols.map(([, f]) => cell(f(e))).join(","))].join("\r\n") + "\r\n";
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.download = `globaldots-entries-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  });
  // Time filter, Google-style: Any time / Since YYYY / Custom range.
  const rangeLabel = (r) => !r ? "Any time" : r.to == null ? `Since ${r.from}` : r.from == null ? `Until ${r.to}` : r.from === r.to ? `${r.from}` : `${r.from}–${r.to}`;
  const setRange = (r) => {
    state.range = r; state.selected = null;
    $("time-btn").textContent = rangeLabel(r);
    document.querySelectorAll("#time-menu [data-since]").forEach((b) => b.setAttribute("aria-pressed", (b.dataset.since === "" && !r) || (r && r.to == null && String(r.from) === b.dataset.since)));
    $("time").open = false; render();
  };
  document.querySelectorAll("#time-menu [data-since]").forEach((b) => b.addEventListener("click", () => setRange(b.dataset.since ? { from: Number(b.dataset.since), to: null } : null)));
  $("time-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = $("time-from").value.trim(), t = $("time-to").value.trim();
    const from = f ? Number(f) : null, to = t ? Number(t) : null;
    const bad = (v) => v !== null && (!Number.isInteger(v) || v < 1900 || v > 2100);
    if (bad(from) || bad(to) || (from === null && to === null) || (from !== null && to !== null && from > to)) {
      $("time-err").textContent = "Enter years between 1900 and 2100, with the first no later than the second."; return;
    }
    $("time-err").textContent = ""; setRange({ from, to });
  });
  ["time-from", "time-to"].forEach((id) => $(id).addEventListener("input", () => { $("time-err").textContent = ""; }));
  $("clear-country").addEventListener("click", () => { state.country = null; render(); });
  $("list").addEventListener("click", (ev) => {
    const b = ev.target.closest("button[data-id]");
    if (b) select(b.dataset.id);
  });
  $("about-btn").addEventListener("click", () => $("about").showModal());
  const setPalette = (p) => {
    document.documentElement.dataset.palette = p;
    document.querySelectorAll(".palette button").forEach((x) => x.setAttribute("aria-pressed", x.dataset.palette === p));
    try { localStorage.setItem("tgp-palette", p); } catch (_) { /* storage unavailable */ }
  };
  document.querySelectorAll(".palette button").forEach((x) => x.addEventListener("click", () => setPalette(x.dataset.palette)));
  setPalette(document.documentElement.dataset.palette || "mono");
  svg.on("click", (ev) => { if (ev.target.tagName === "path" && ev.target.classList.contains("sphere")) { state.country = null; render(); } });

  function fromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    state.selected = ENTRIES.some((e) => e.id === id) ? id : null;
    render();
  }
  window.addEventListener("hashchange", fromHash);

  // ---------- Load base map ----------
  async function loadTopology() {
    for (const url of MAP_SOURCES) {
      try {
        const res = await fetch(url);
        if (res.ok) return await res.json();
      } catch (_) { /* try next source */ }
    }
    throw new Error("No base map source could be loaded.");
  }

  fromHash();
  loadTopology()
    .then((topo) => {
      features = topojson.feature(topo, topo.objects.countries).features
        .filter((f) => f.properties.name !== "Antarctica");
      drawCountries();
      layout();
      drawPins();
      $("map-status").textContent = "";
    })
    .catch(() => {
      $("map-status").textContent = "The base map could not be loaded. Check your connection, or add data/countries-50m.json (see README). Entries are still listed on the right.";
      layout();
      drawPins();
    });
})();
