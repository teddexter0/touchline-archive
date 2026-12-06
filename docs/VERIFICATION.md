# Verification

Verified on 6 December 2026.

## Matching and import checks

`npm test`: 10 tests passed. These cover cross-club card matching, duplicate variants, position differences, accent and alias resolution, unsupported inputs, empty collections, bench versus starting-XI eligibility, preset references, backup validation and manager styles.

`node --check dist/app.js` and `node --check dist/engine.js`: passed.

GitHub Actions runs the same tests on pushes and pull requests. Check the [current CI results](https://github.com/teddexter0/touchline-archive/actions).

## Live browser checks

- Public deployed page loaded with all three reference teams and the 38-card illustrative collection.
- City displayed 9 of 11 original starters in the sample.
- Searching the card label `Barcelona` returned Gündoğan while the City historical filter remained enabled.
- An unknown footballer produced an actionable import error and kept the existing collection unchanged.
- A two-card collection plus a possession manager saved successfully and survived a page reload; coverage changed to 2 of 11 and the entered manager appeared.
- Loading the sample restored the illustrative collection.
- Switching to Barcelona displayed its own original XI, missing slots, coach and source.
- Desktop rendering was visually inspected.

## Limits

This is functional prototype verification, not verification of real in-game card attributes or tactical performance. Mobile CSS is included; a separate mobile viewport inspection was unavailable in the browser tool. OCR, account sync, complete career coverage and real collection ingestion remain future work.
