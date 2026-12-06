# Touchline Archive

**Your cards. Their history. Rebuild the football you remember.**

Touchline Archive is an independent, local-first squad companion for eFootball collectors. It connects the footballers in your collection to historic teams and tactical roles, even when their cards display a different club or national team.

**[Open the live demo](https://touchline-archive.teddexter0.chatgpt.site)** · [Product and business brief](docs/PRODUCT.md) · [Data and API plan](docs/DATA.md) · [KONAMI pitch draft](docs/KONAMI-PITCH.md)

## Why this exists

You might own 300 player cards and a dozen managers, yet still spend more time scrolling than recreating the football you grew up watching. Finding players by the club printed on a card only tells one chapter of their story.

Suppose you want to recreate Manchester City's treble-winning 2022/23 side. You own a Gündoğan card labelled Barcelona and an Álvarez card labelled Atlético Madrid. Both footballers belonged to that historic City squad. A useful collection assistant should recognise the player behind the card, find their place in that team, and explain how their available card fits the role.

For fans, the appeal is more than an overall rating. It is the way a coach sets up a midfield, the movements that make a front three work, and the familiarity of a team you watched for years. Touchline Archive turns a collection into a way to revisit those memories.

The product thesis is simple: **search a footballer's history, then make a squad from the cards you actually own.**

## Working prototype

- Three curated reference starting XIs: **Manchester City 2022/23**, **Barcelona 2014/15**, and **Liverpool 2018/19**, anchored to their Champions League finals.
- Selected documented match-day substitutes, included in collection eligibility but never counted as members of the original starting XI.
- Interactive formation board with owned and missing players. Select a shirt to see the card label, historic role, and matching explanation.
- Historical eligibility independent of a card's displayed club.
- Multiple cards per player; the original XI picks the variant with the closest entered position and example playstyle.
- Search by player name, card label, position or playstyle, plus a historic-squad filter.
- Editable card and manager collections. Accent-insensitive names and explicit aliases handle entries such as `Gundogan` and `De Bruyne`.
- Manager suggestions based on the entered team playstyle.
- Browser-local persistence, JSON backup/restore, and text squad export.
- Responsive layout, keyboard-accessible controls, reduced-motion support, and no collection upload.

The sample collection is **fictional ownership**. Its card labels, positions and playstyles illustrate the workflow; they are not an official or verified eFootball card database. Your actual 300 cards and 12 managers have not been imported.

## Try it

1. Open the demo and choose Manchester City 2022/23.
2. Select Gündoğan on the pitch. His sample card says Barcelona, but his place in City's final starting XI is recognised.
3. Search `Barcelona` in the collection to find that card without losing its City eligibility.
4. Select a missing player to see the gap in the recreation.
5. Open **Edit collection** and paste your supported cards and managers.

Card format, one per line:

```text
İlkay Gündoğan | Barcelona | CMF | Orchestrator
İlkay Gündoğan | Germany alternate | AMF | Hole Player
Kevin De Bruyne | Belgium | AMF,CMF | Creative Playmaker
Lionel Messi | Argentina | RWF,SS | Creative Playmaker
```

Only the name is required. Omitted card fields use clearly illustrative editorial defaults. Positions use abbreviations such as `CB`, `DMF`, `AMF`, and `CF`. The playstyle field is free text so that a user can record the actual card's description. Names outside the curated reference dataset are reported; saving is blocked until unsupported lines are corrected or removed. No entry is silently discarded.

Manager format:

```text
My possession coach | Possession Game
My pressing coach | Quick Counter
```

Supported manager team playstyles: `Possession Game`, `Quick Counter`, `Long Ball Counter`, `Out Wide`, `Long Ball`. Manager names and ownership are user-entered; there is no official manager-stat feed.

Blank card and manager inputs save an empty collection. Saving replaces the browser's current collection. Download a backup first if you want to keep it. **Import backup** loads an editor preview; **Save collection** applies it.

## How matching works

`player identity → documented historic match squad → owned card variants → role explanation`

Historical matching uses stable internal player IDs rather than card labels. Starting-XI coverage counts distinct original footballers, never the number of their cards. A player who appeared only on the bench is eligible for the historic squad filter but does not fill an original starter's slot.

Within the variants for one player, a simple deterministic heuristic gives 70 points for the target position and 30 for the dataset's example playstyle. Ties use card ID. The UI reports position or playstyle differences. This is a selection heuristic, **not an ability rating**. The prototype does not evaluate attributes, skill activation, position proficiency, booster effects, individual instructions, stamina, live form or actual gameplay performance.

The 3–2–4–1 City display is an attacking-shape interpretation. eFootball implementation and available instructions may vary by game version. The app does not configure your in-game formation or claim exact tactical replication.

## Open data and APIs: what is feasible?

Open-source code and open data are different things. An accessible API does not automatically grant permission to redistribute its data commercially.

- **Historical football facts:** Wikidata offers structured data under CC0, with documented API access. Team membership can carry start/end dates, but records need verification and may be incomplete. See [Wikidata licensing](https://www.wikidata.org/wiki/Wikidata:Licensing) and [data access](https://www.wikidata.org/wiki/Help:Data_access).
- **Exact seasons and tactics:** match reports and curated sources are needed to distinguish a specific season, final XI, wider squad and tactical interpretation. This demo uses a small manually compiled, sourced factual reference set.
- **Your in-game collection:** as of the December 2026 research for this prototype, no documented public KONAMI collection API was identified. The demo uses manual input and local backups. It has no account sync, game-file extraction, interception or game-client modification.
- **Card attributes:** a production card feed would need a suitable licensed source or an official integration. Third-party databases should not be assumed to permit scraping or commercial reuse.
- **Screenshot import:** a possible next step, with OCR and user confirmation of identity and card variant. It is not implemented here.

A browser extension can help on a compatible web page, but it cannot by itself read the native eFootball Mobile application's catalogue. A mobile-friendly companion is the practical initial form. Any future integration must be evaluated against the then-current service terms and permissions.

## Running locally

Requires Node.js 20 or newer. There are no package dependencies or build step.

```sh
git clone https://github.com/teddexter0/touchline-archive.git
cd touchline-archive
npm test
npm start
```

Open `http://127.0.0.1:4173`. To use another port, set the `PORT` environment variable. Any static host can serve `dist/` unchanged. ES modules require an HTTP server; opening `index.html` as a local file is insufficient.

```text
dist/
  index.html      App shell and collection editor
  style.css       Responsive football archive design
  app.js          UI, storage, import/export
  engine.js       Pure matching, parsing and validation
  data.js         Curated reference squads and illustrative collection
tests/            Node built-in tests
scripts/serve.mjs  Dependency-free local HTTP server
docs/             Product, API/data and partnership briefs
```

Tests cover historic matching across card labels, duplicate variants, missing players, imported accents/aliases, bad input, bench eligibility, preset integrity, backups and manager parsing. CI runs the same suite on pushes and pull requests.

## Roadmap

1. **Validate the problem:** watch collectors recreate a favourite team; measure completion time, import effort and repeat use. All analytics would require an explicit product decision and privacy design; none are installed here.
2. **Make real collections practical:** broader player coverage, editable identity resolution, reliable card IDs and screenshot-assisted import with confirmation.
3. **Build a sourced football graph:** dated club spells, loans, competition squads and match-specific line-ups, each with evidence and confidence.
4. **Improve tactical fidelity:** compare card-specific positions, playstyles and skills, explain limitations, and offer clearly labelled role substitutes separately from original-player coverage.
5. **Add saved projects and sharing:** named squads, side-by-side variants, private sync and optional public links.
6. **Explore official integration:** only with supported access and clear data and commercial rights.

Not currently implemented: arbitrary historical teams, complete career search, automatic account import, OCR, natural-language query parsing, real card ratings, game control, or automatic substitute optimisation.

## Could this make money?

The strongest starting point is a useful companion for collectors. A standalone idea is unlikely to be enough for a partnership; a working product with repeated use is a stronger pitch.

Potential experiments include optional paid saved-squad workspaces, comparison tools, creator-authored tactical guides and a licensed B2B recommendation module. Keep basic collection search accessible. No prices, revenue projections or demand are assumed, and no payments are implemented. Commercial data, artwork and branding rights would need to be resolved before adding paid content that depends on them.

The KONAMI pitch is about **collection rediscovery and fan engagement**: help players get more meaning out of the footballers they already own. Evidence to collect would include reconstruction completion rate, time saved, repeat squad creation and user-reported satisfaction. These are hypotheses, not proven retention or revenue results. See the [pitch draft](docs/KONAMI-PITCH.md).

## Privacy, rights and contribution

Collection data stays in local storage on the current browser and origin. Clearing browser data removes it. JSON backup files may contain your collection; share them intentionally. The app has no authentication, analytics or data upload. Google Fonts may receive normal font requests, and hosting infrastructure receives ordinary access requests.

The code is [MIT licensed](LICENSE). The small factual dataset is manually compiled with source links in `dist/data.js`; the license does not grant rights to publisher articles, player images, club crests, game artwork, trademarks or third-party databases. No official artwork is bundled. eFootball and KONAMI are trademarks of their respective owner. This is an independent fan project, with no affiliation or endorsement.

Contributions should add evidence with each historic preset, keep original-player matching distinct from substitutes, and avoid committing personal collections, credentials or copied proprietary databases. See [CONTRIBUTING.md](CONTRIBUTING.md).
