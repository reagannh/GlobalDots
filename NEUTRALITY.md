# Editorial and neutrality policy

The GlobalPol Project covers subjects where words carry weight. This policy keeps the map accurate, fair and trustworthy for readers of any background. Every pull request that changes `data/entries.js` is reviewed against it.

## 1. Facts versus claims

- **State verifiable facts plainly**, in the project's voice: dates, places, who signed what, what a court or UN body decided.
- **Attribute anything contested**, including casualty figures, responsibility for attacks, and characterizations such as "genocide", "terrorism", "occupation" or "liberation". Name who says it: *"Gaza's Health Ministry reported…"*, *"A UN commission of inquiry concluded…"*, *"Russia says…"*.
- When credible sources disagree, say so and give the range or both accounts.
- Don't attribute settled facts as if they were opinions (e.g. a UN General Assembly vote happened; that is not a "claim").

## 2. Balance between parties

- Each conflict or dispute lists the **stated positions** of the main parties under `perspectives`, written in their own framing but in neutral grammar ("X says…", "X seeks…").
- Give the parties comparable length and specificity. Don't pair a detailed position with a one-liner.
- Include affected civilians, humanitarian agencies or monitors as a perspective when relevant; they are not a "side" but they matter.
- Balance is not false equivalence: where there is a documented finding (e.g. by the UN, ICJ, ICC or major monitors), report it and attribute it.

## 3. Words to avoid in the summary voice

Avoid loaded or emotive terms unless quoted and attributed: *terrorist regime, freedom fighters, puppet, so-called, heroic, savage, thugs, martyr, evil*. Prefer descriptive terms: *armed group, paramilitary, military government, transitional authority, insurgency*.

Designations are reported as designations: *"JNIM, an al-Qaeda affiliate designated as a terrorist organization by the UN and several states"*.

`scripts/validate.js` flags some of these words automatically; it is a helper, not a substitute for judgment.

## 4. Names and places

- Use **UN member-state names** and UN terminology by default (e.g. *Türkiye*, *Myanmar*, *Falkland Islands (Malvinas)*, *State of Palestine*).
- For disputed places, use the most widely used neutral English name and give alternatives on first mention where helpful (e.g. *Western Sahara*; *Kosovo*).
- Self-declared or partially recognized entities are described by their status, not endorsed or dismissed: *"self-declared"*, *"recognized by about half of UN member states"*.
- Hatched areas on the map mean "disputed or limited recognition". They are not a judgment.

## 5. Sources

- An entry marked `verified: true` needs **at least two independent, dated sources**, ideally from different regions or perspectives.
- Prefer primary sources (UN documents, official statements, court rulings), established news agencies (AP, Reuters, AFP), and recognized research or monitoring bodies (ACLED, UCDP, Crisis Group, Chatham House, ISS Africa, etc.).
- State media and partisan outlets can be cited **for a party's own position**, labelled as such, not for disputed facts.
- No anonymous blogs, unverified social media posts, or AI-generated summaries as sources.

## 6. Activism entries

- Describe what a movement demands and what happened, including government responses, arrests or casualties reported by credible sources.
- Include movements across the political spectrum if they meet the notability bar (sustained, large-scale, covered by multiple independent sources).
- Don't present a movement's goals as the project's own.

## 7. Updating and corrections

- Update `status`, `summary` and `lastReviewed` together. If you can't verify the current situation, set `verified: false` and add a `reviewNote`.
- Corrections are welcome from anyone. Open an issue with the "Correction" template and include a source.
- Disagreements are settled by sources and this policy, not by majority opinion.

## 8. Safety

- Don't publish personal data about private individuals, precise locations of civilians or activists at risk, or operational military details.
- Don't link to graphic content without a warning, or to extremist material.
