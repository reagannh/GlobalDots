# Contributing

Thanks for helping keep TheGlobalPol accurate.

## Ways to help

- **Review an entry** marked *Needs review*: check it against current sources, update it, add a second source, and set `verified: true`.
- **Report a correction**: open an issue using the *Correction* template. Please include a source.
- **Add an entry**: open an issue first using the *New entry* template, so we can agree on scope and avoid duplicates.

## Editing the data

1. Fork the repository and create a branch.
2. Edit `data/entries.js`. Field reference: [data/SCHEMA.md](data/SCHEMA.md).
3. Read [NEUTRALITY.md](NEUTRALITY.md). Every entry is reviewed against it.
4. Run the validator:
   ```bash
   node scripts/validate.js
   ```
5. Preview locally (`python3 -m http.server`) and open the entry via `#your-entry-id`.
6. Open a pull request describing what changed and why, with your sources.

## Review checklist for maintainers

- [ ] Facts match the cited sources; dates are correct
- [ ] Contested claims and figures are attributed
- [ ] Parties' positions are balanced in length and tone
- [ ] Names follow UN usage; disputed status described neutrally
- [ ] At least two independent dated sources if `verified: true`
- [ ] `lastReviewed` updated
- [ ] `node scripts/validate.js` passes (CI runs it automatically)

## Code of conduct

Be respectful. Debate sources and wording, not people. Comments that dehumanize any group, or harass contributors, will be removed.
