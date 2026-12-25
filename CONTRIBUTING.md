# Contributing data

Game data lives in `data/`. Edit it in any text editor, or on GitHub with the pencil icon.

Before you open a pull request, run `node tools/validate-data.mjs`. It must print `Data OK.`

To preview changes, serve the folder rather than double-clicking `index.html`. Browsers won't draw the faction emblems from a page opened straight from disk:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. The offline file in `dist/` works either way.

## Ground rules

- Include the source: book and page number, or card name.
- Keep `notes` to a one-line hint, under about 100 characters. Do not add attack or save numbers, full ability rules or card text. Those stay in the book, and the validator rejects them.
- Don't paste long passages from the books. Summarize, and point to the page.
- An `id` is lowercase with hyphens (`anchorage-prime`), unique and never renamed. Saved forces and share links refer to it.

## Files

| File | What it holds |
| --- | --- |
| `data/data.js` | Game types, factions, units, CCT chassis and modules, cards |
| `data/reference.js` | Quick reference sections, turn limits, the war summary, blocs |
| `data/intro.js` | The Introduction page |
| `data/starters.js` | Starter forces |
| `data/rules-index.js` | Keyword index with Core Book page references |

## Game types (`modes`)

| Field | Meaning |
| --- | --- |
| `id`, `name`, `blurb` | Identifier, display name, one-line description |
| `role` | `assault`, `defense` or `both`. Decides which Intervention cards apply |
| `presets` | CP limits offered, each `{ points, label }`. Players can also type a custom limit |
| `defaultPoints` | Which preset is picked first |
| `ep` | Enabler Point pool: `{ name, limit, allow, noOffensive }`, or `null` when the game has none. `allow` lists card types the pool can hold |
| `interventionLimit` | Size of the Intervention hand (unique cards) |
| `airspace` | `false` where there is no Airspace Phase. Airspace cards are then hidden |
| `turns` | Turn limit |

## Units (`units`)

| Field | Meaning |
| --- | --- |
| `id`, `name`, `faction`, `set` | Identifier, display name, faction id, book set |
| `cost` | Cost in CP. CCTs cost 0 |
| `move` | Movement in inches |
| `abilities` | `[{ name }]`, names only |
| `cct`, `chassis`, `per` | CCT only. `per` is `{ points, count }`: `count` per `points` CP |

## CCT chassis and modules (`chassis`, `modules`)

A chassis has a base `move` and `slots`. A module names its `chassis`, the `slots` it can go in, a `move` modifier and its `text`. `extraBackpack` lets the backpack take a second module. `notIn` lists game types that ban the module. A game type's `cctAsAt` works out CCT numbers as if the force were that many CP. `tube` is the number of Launch Tube Munitions the module carries at no EP cost. Starter load-outs list them as `tube: [cardId, ...]`. `xxl` blocks Torso modules on the right side.

## Cards (`cards`)

| Field | Meaning |
| --- | --- |
| `id`, `name`, `type`, `set` | `type` is `intervention`, `munition` or `emplacement` |
| `ep` | EP cost for munitions and emplacements |
| `attrs` | Attributes such as `Offensive` or `Launch Tube`. The defender cannot take Offensive Munitions |
| `roles` | `assault` or `defense` where an Intervention card is for one side only |
| `airspace` | `true` for cards that only matter in the Airspace Phase |
| `notes` | One-line hint |

`maxCopies` sets how many copies of each card type one force can hold.

## Starter forces (`data/starters.js`)

Each entry has `id`, `name`, `faction`, `mode`, `points`, `style`, `blurb`, `tips`, `units`, `loadouts` (one object per CCT), `cards` (Intervention ids) and `ep` (a map of card id to quantity). The validator checks CP, EP, CCT caps, module fit and the Intervention hand.

## Rules index (`data/rules-index.js`)

Entries are `{ term, aliases, note, refs: [{ book, pages }] }`. Pages are printed page numbers, like `"36"` or `"30-31, 38"`.
