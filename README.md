# GlobalDots

*Being comprehensive and prudent.*

An open, sourced, interactive world map of **armed conflicts**, **geopolitical flashpoints**, their **economic impact**, and **global activism**.

Every entry cites its sources, lists the stated positions of the main parties side by side, and carries a review date. Entries that have not yet been checked against current sources are clearly marked as *Needs review*.

> Data last updated: 28 November 2026 · Version 0.1.0 (seed dataset)

## Features

- Four switchable layers: Conflicts, (Geo)politics (disputes, chokepoints, blocs, elections), Economic impact (energy, trade, food, sanctions), Activism
- Theme filters that cut across layers, which can be combined: **Women & gender**, **Digital activism & rights** and **AI**
- Export the dataset as a spreadsheet: `node scripts/export-csv.js` writes `data/entries.csv`
- Related entries are cross-linked (e.g. a war and its economic effects)
- Click a country to see every entry that involves it
- Full-text search across titles, summaries and actors
- "Reviewed entries only" filter
- Disputed or partially recognized areas are hatched, with a factual status note on hover
- Shareable links to individual entries (`#sudan-civil-war`)
- Keyboard-accessible list view, light and dark themes, works on phones
- No build step and no framework: plain HTML, CSS and JavaScript with [d3](https://d3js.org/)

## Quick start

```bash
git clone https://github.com/reagannh/GlobalPol.git
cd GlobalPol
python3 -m http.server 8000   # or: npx serve
# open http://localhost:8000
```

Opening `index.html` directly also works while online; the base map then loads from the jsDelivr CDN.

### Publish on GitHub Pages

1. Push the repository to GitHub.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Your map will be live at `https://reagannh.github.io/GlobalPol/`.

### Optional: run fully offline

Download [`countries-50m.json`](https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json) into `data/`. The app tries the local file first.

## Project structure

```
index.html            page layout
assets/app.js         map, filters, panel (vanilla JS + d3 + topojson-client)
assets/style.css      styles (light/dark, responsive)
data/entries.js       the dataset: edit this to add or update entries
data/SCHEMA.md        field reference
scripts/validate.js   checks the dataset (run: node scripts/validate.js)
NEUTRALITY.md         editorial policy
CONTRIBUTING.md       how to contribute
```

## Editorial approach

This map aims to be accurate and even-handed rather than to take sides. In short:

- Plain facts in the project's own voice; contested claims and casualty figures attributed to their source.
- For each conflict or dispute, the stated positions of the main parties, in comparable length and tone.
- UN naming conventions, with alternative names noted where they matter.
- At least two independent, dated sources for an entry to be marked as reviewed.

See [NEUTRALITY.md](NEUTRALITY.md) for the full policy.

## Data sources and further reading

Entries draw on news agencies, research institutes and monitoring projects such as
[ACLED](https://acleddata.com/), the [International Crisis Group's CrisisWatch](https://www.crisisgroup.org/crisiswatch),
the [CFR Global Conflict Tracker](https://www.cfr.org/global-conflict-tracker), [UCDP](https://ucdp.uu.se/), and UN agencies.
Each entry links to the specific sources used.

Base map: [Natural Earth](https://www.naturalearthdata.com/) (public domain) via [world-atlas](https://github.com/topojson/world-atlas).
Boundaries are approximate and do not imply endorsement of any claim.

## Author

Created and maintained by [@reagannh](https://github.com/reagannh), built in collaboration with Claude (Anthropic's AI model), which helped write the code and research and draft entries. Every entry is checked against [NEUTRALITY.md](NEUTRALITY.md). Contributions are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

- **Code**: [MIT](LICENSE)
- **Dataset** (`data/entries.js`): [CC BY 4.0](DATA_LICENSE.md). Please credit "GlobalDots contributors".

## Disclaimer

This is an informational, community-maintained project. Situations change quickly; always check the linked sources and the "last reviewed" date. Nothing here is an endorsement of any government, group or claim.
