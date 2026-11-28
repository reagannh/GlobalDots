# Entry schema

Entries live in `data/entries.js` as objects in the `window.ATLAS_ENTRIES` array.

| Field | Required | Type | Notes |
|---|---|---|---|
| `id` | yes | string | Lowercase, digits, hyphens. Used in URLs (`#id`). Never change after publishing. |
| `layer` | yes | `"conflict"` \| `"geopolitics"` \| `"economy"` \| `"activism"` | Which map layer. `geopolitics` (shown as "(Geo)politics") covers interstate issues and domestic politics, including elections. |
| `type` | yes | string | e.g. *Civil war*, *Insurgency*, *Ceasefire (fragile)*, *Territorial dispute*, *Strategic chokepoint*, *Alliance / bloc*, *Youth-led protest*, *Climate action*. |
| `title` | yes | string | Short, neutral. |
| `countries` | yes | string[] | ISO 3166-1 **numeric** codes as 3-digit strings, e.g. `"804"` (Ukraine), `"050"` (Bangladesh). These highlight countries on the map and power the country filter. |
| `extraFeatures` | no | string[] | Base-map features that have no ISO code, by Natural Earth name: `"Kosovo"`, `"Somaliland"`, `"N. Cyprus"`. |
| `coords` | yes | `[lon, lat]` | Marker position. Note the order: longitude first. |
| `since` | no | string | Start date or period, free text. |
| `status` | yes | string | Current situation in a few words. Conflict entries whose status starts with "Active" get a pulsing marker. |
| `summary` | yes | string | 2–5 sentences, under ~900 characters. Follow NEUTRALITY.md. |
| `perspectives` | for conflicts/disputes | `{actor, position}[]` | Stated positions of the main parties. At least two for conflicts and disputes. |
| `keyFacts` | no | string[] | Short, attributed facts and figures. |
| `sources` | yes | `{title, publisher, url, date}[]` | `url` must be `https://`. `date` as `YYYY-MM-DD`, `YYYY-MM` or `YYYY`. |
| `verified` | yes | boolean | `true` only when checked against ≥2 independent, dated, current sources. |
| `reviewNote` | no | string | What still needs checking. Shown in the panel. |
| `related` | no | string[] | Ids of related entries, shown as links in the panel (e.g. a conflict and its economic impact). |
| `tags` | no | string[] | Cross-cutting themes, shown as a filter whatever the layer. Allowed: `"gender"` (women's rights, feminist movements, gender-based violence) `"digital"` (digital activism, online organising, internet shutdowns, platform regulation) and `"ai"` (artificial intelligence: regulation, military use, elections, infrastructure). Visitors can select several themes at once and choose whether an entry must have all of them (the default) or any of them. Add new tags to `TAGS` in `assets/app.js` and `scripts/validate.js`. |
| `hidden` | no | boolean | `true` keeps the entry in the file but hides it from the site. Note: the repository is public, so hidden entries can still be read on GitHub. |
| `lastReviewed` | yes | `YYYY-MM-DD` | Update whenever you check an entry. |

## Example

```js
{
  id: "example-dispute",
  layer: "geopolitics",
  type: "Territorial dispute",
  title: "Example River boundary dispute",
  countries: ["123", "456"],
  coords: [10.5, 45.2],
  since: "1998",
  status: "Unresolved",
  summary: "Countries A and B both claim the islands in the Example River. An international court ruled in 2010 ...",
  perspectives: [
    { actor: "Country A", position: "Says the 1904 treaty places the islands on its side." },
    { actor: "Country B", position: "Says the river's course has changed and the islands belong to it." }
  ],
  keyFacts: ["The court's 2010 ruling has not been implemented (Source X)."],
  sources: [
    { title: "Ruling on the Example River", publisher: "International Court of Justice", url: "https://...", date: "2010-05-01" },
    { title: "Tensions flare on the Example River", publisher: "Reuters", url: "https://...", date: "2026-10-12" }
  ],
  verified: true,
  lastReviewed: "2026-11-28"
}
```

Find ISO numeric codes at <https://www.iso.org/obp/ui/#search> or in the `id` field of the world-atlas TopoJSON.

## Reader-facing fields

- `why` (string): one plain-language sentence on why this matters, shown first in the list and the detail panel. Write it for a general reader; keep it neutral and factual.
- `severity` (1, 2 or 3): a rough editorial estimate of the stakes, shown as dot size. 3 = large-scale loss of life, humanitarian crisis or worldwide economic effect; 2 = significant national or regional consequences; 1 = slower-moving, policy-level or local issues. This is a judgement, not a measurement.
