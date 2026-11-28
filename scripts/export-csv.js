#!/usr/bin/env node
/* Exports data/entries.js to data/entries.csv (one row per entry), for Excel / Google Sheets.
 * Usage: node scripts/export-csv.js */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "data", "entries.js"), "utf8"), sandbox);
const entries = sandbox.window.ATLAS_ENTRIES;

const latest = (e) => (e.sources || []).map((s) => String(s.date || "")).filter((d) => /^\d{4}/.test(d)).sort().pop() || "";
const cols = [
  ["id", (e) => e.id], ["layer", (e) => e.layer], ["type", (e) => e.type], ["title", (e) => e.title],
  ["countries_iso_numeric", (e) => (e.countries || []).join(" ")], ["longitude", (e) => e.coords[0]], ["latitude", (e) => e.coords[1]],
  ["since", (e) => e.since], ["status", (e) => e.status], ["summary", (e) => e.summary],
  ["positions", (e) => (e.perspectives || []).map((p) => `${p.actor}: ${p.position}`).join(" || ")],
  ["key_facts", (e) => (e.keyFacts || []).join(" || ")],
  ["source_urls", (e) => (e.sources || []).map((s) => s.url).join(" | ")],
  ["latest_source_date", latest], ["related", (e) => (e.related || []).join(" ")], ["tags", (e) => (e.tags || []).join(" ")],
  ["verified", (e) => (e.verified ? "yes" : "no")], ["hidden", (e) => (e.hidden ? "yes" : "no")],
  ["review_note", (e) => e.reviewNote || ""], ["last_reviewed", (e) => e.lastReviewed]
];
const cell = (v) => { const t = String(v ?? ""); return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
const csv = [cols.map((c) => c[0]).join(","), ...entries.map((e) => cols.map(([, f]) => cell(f(e))).join(","))].join("\r\n");
fs.writeFileSync(path.join(root, "data", "entries.csv"), "﻿" + csv + "\r\n");
console.log(`Wrote data/entries.csv (${entries.length} rows)`);
