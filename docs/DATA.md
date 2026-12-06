# Data and API plan

## Reference sources

Reviewed 6 December 2026. These are links to factual evidence, not permission to copy entire articles or redistribute protected assets.

| Reference | Source |
| --- | --- |
| Manchester City 2023 final XI and selected bench | [Inter's official match line-ups](https://www.inter.it/en/news/manchester-city-inter-team-news-champions-league-final) |
| Barcelona 2015 final XI and named substitutes | [UEFA retrospective line-up](https://www.uefa.com/uefachampionsleague/news/023f-0e97f8f976d2-21f4dab8a6e8-1000--juventus-size-up-barcelona-challenge/) |
| Liverpool 2019 final XI and substitutions | [Liverpool's final retrospective](https://www.liverpoolfc.com/info/2019-champions-league-final) |
| Open structured data licensing | [Wikidata licensing](https://www.wikidata.org/wiki/Wikidata:Licensing) |
| Supported Wikidata access methods | [Wikidata data access](https://www.wikidata.org/wiki/Help:Data_access) |

The dataset records selected match-squad membership, not every club spell. Pitch coordinates, player role summaries, example positions/playstyles and mappings to team playstyles are original editorial interpretations. Sample ownership and card labels are illustrative. No live API is called by this release.

## Proposed model for a production service

```text
Player          stable ID, names, aliases, optional verified Wikidata ID
ClubSpell       player ID, club ID, start/end date, loan status, evidence
HistoricSquad   club ID, season/date, competition, verified roster, evidence
TacticalRole    squad ID, player ID, formation phase, position, role, author
OwnedCard       local card ID, player ID, official variant ID if available,
                displayed club, positions, playstyle, user-verified attributes
OwnedManager    local ID, name, team playstyle and user-verified attributes
```

Maintain three separate eligibility scopes: a player ever played for a club, overlapped the target season, or was in the specific match squad. Unknown dates are unknown, not evidence of eligibility. Distinguish senior and youth teams, loans, transfers within a season, and same-name footballers. Never merge ambiguous identities automatically.

## Open-data enrichment

Wikidata's `P54` team membership statements may have `P580` start and `P582` end qualifiers. A future ingestion pipeline could resolve identities with human review, cache relevant entities, preserve source/revision details and reconcile dated membership against match sources. Coverage is uneven; qualifiers can be missing and calendar dates alone do not prove competition registration.

Wikidata CC0 licensing applies to structured Wikidata data. Images, linked articles and other data providers have their own licenses. A free API tier may impose commercial-use or redistribution restrictions. Do not ship keys in browser code. A production provider adapter should run server-side where needed, use documented interfaces, respect limits and carry a provider-specific rights review.

## Collection import

The current `Name | label | positions | playstyle` input is simple to inspect and works offline after loading. JSON backups have a version marker and structural validation. Imports preview before saving; unsupported records produce errors without replacing the existing collection.

Production options, in order of dependency:

1. Expand the editable local catalogue and provide explicit player/card selection.
2. Screenshot OCR that asks the user to confirm every uncertain name and card variant. Avoid extracting unrelated information from the screen.
3. User-provided exports from an authorised provider, if available.
4. Official account integration only if KONAMI supplies a supported method and appropriate permissions.

No documented public KONAMI collection endpoint was identified during this prototype's research. This is a finding about the documentation located, not proof that no private or partner API exists. Do not substitute credential collection, traffic interception or undocumented endpoint access for a supported integration.

## Limitations that must remain visible

- Having a player's card does not ensure the historic position is proficient or that the card's playstyle activates there.
- A single footballer can have many card variants with different attributes.
- A historic manager's name is not enough to predict in-game behaviour.
- Tactical shapes depend on match phase and cannot be reduced to a formation diagram.
- Coverage is limited to the curated reference players, not all 300 cards a user might own.
