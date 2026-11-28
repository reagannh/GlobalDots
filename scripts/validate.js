#!/usr/bin/env node
/* Validates data/entries.js against the rules in data/SCHEMA.md.
 * Usage: node scripts/validate.js        (exit code 1 on errors) */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const file = path.join(__dirname, "..", "data", "entries.js");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(file, "utf8"), sandbox, { filename: "entries.js" });
const entries = sandbox.window.ATLAS_ENTRIES;

const LAYERS = ["conflict", "geopolitics", "economy", "activism"];
const TAGS = ["gender", "digital", "ai"];
// Loaded words that NEUTRALITY.md asks contributors to avoid in the summary voice (quote them with attribution instead).
const LOADED = ["terrorist regime", "freedom fighters", "puppet", "so-called", "evil", "heroic", "savage", "thugs", "martyr"];
const errors = [], warnings = [];
const ids = new Set();

if (!Array.isArray(entries)) { console.error("ATLAS_ENTRIES is not an array"); process.exit(1); }

entries.forEach((e, i) => {
  const where = `entry ${i} (${e && e.id})`;
  const req = ["id", "layer", "type", "title", "countries", "coords", "status", "summary", "sources", "lastReviewed"];
  for (const k of req) if (e[k] === undefined || e[k] === "") errors.push(`${where}: missing "${k}"`);
  if (!/^[a-z0-9-]+$/.test(e.id || "")) errors.push(`${where}: id must be lowercase letters, digits and hyphens`);
  if (ids.has(e.id)) errors.push(`${where}: duplicate id`);
  ids.add(e.id);
  if (!LAYERS.includes(e.layer)) errors.push(`${where}: layer must be one of ${LAYERS.join(", ")}`);
  if (!Array.isArray(e.countries) || e.countries.some((c) => !/^\d{3}$/.test(c))) errors.push(`${where}: countries must be 3-digit ISO numeric strings`);
  if (!Array.isArray(e.coords) || e.coords.length !== 2 || Math.abs(e.coords[0]) > 180 || Math.abs(e.coords[1]) > 90) errors.push(`${where}: coords must be [lon, lat]`);
  if (!Array.isArray(e.sources) || e.sources.length === 0) errors.push(`${where}: at least one source is required`);
  (e.sources || []).forEach((s, j) => {
    if (!s.title || !s.publisher) errors.push(`${where}: source ${j} needs title and publisher`);
    if (!/^https:\/\//.test(s.url || "")) errors.push(`${where}: source ${j} url must start with https://`);
  });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.lastReviewed || "")) errors.push(`${where}: lastReviewed must be YYYY-MM-DD`);
  if (typeof e.verified !== "boolean") errors.push(`${where}: verified must be true or false`);
  if (e.verified && (e.sources || []).length < 2) warnings.push(`${where}: verified entries should cite at least 2 sources`);
  if (e.verified && (e.sources || []).every((s) => !s.date)) warnings.push(`${where}: verified entry has no dated source`);
  if ((e.layer === "conflict" || e.type === "Territorial dispute" || e.type === "Sovereignty dispute") && (e.perspectives || []).length < 2)
    warnings.push(`${where}: conflicts and disputes should list at least two parties' stated positions`);
  if (!e.hidden && ![1, 2, 3].includes(e.severity)) warnings.push(`${where}: severity should be 1, 2 or 3`);
  if (!e.hidden && !e.why) warnings.push(`${where}: missing "why" (one plain sentence on why it matters)`);
  if (e.tags !== undefined && (!Array.isArray(e.tags) || e.tags.some((t) => !TAGS.includes(t)))) errors.push(`${where}: tags must be a list drawn from ${TAGS.join(", ")}`);
  if (e.hidden !== undefined && typeof e.hidden !== "boolean") errors.push(`${where}: hidden must be true or false`);
  const text = (e.summary || "").toLowerCase();
  for (const w of LOADED) if (text.includes(w)) warnings.push(`${where}: summary contains loaded term "${w}"; attribute it or rephrase`);
  if ((e.summary || "").length > 900) warnings.push(`${where}: summary is long (${e.summary.length} chars); aim for under 900`);
});

const allIds = new Set(entries.map((e) => e.id));
entries.forEach((e) => (e.related || []).forEach((r) => { if (!allIds.has(r)) errors.push(`entry ${e.id}: related id "${r}" does not exist`); }));
console.log(`${entries.filter((e) => e.hidden).length} hidden: ${entries.filter((e) => e.hidden).map((e) => e.id).join(", ") || "none"}`);
warnings.forEach((w) => console.warn("warn  " + w));
errors.forEach((x) => console.error("error " + x));
console.log(`\n${entries.length} entries checked: ${errors.length} errors, ${warnings.length} warnings.`);
process.exit(errors.length ? 1 : 0);
