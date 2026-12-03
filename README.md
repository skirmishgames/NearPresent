# NearPresent Force Builder

A free web tool for building forces for NearPresent, the tabletop close combat game of private military teams fighting over storm-wrecked platforms. It runs in the browser, saves to your device and needs no account.

It has seven sections:

- **Build**: pick a game type, faction, team and CCT load-outs, then cards and Enabler Points. A live force sheet shows your CP and EP and flags anything that breaks a limit.
- **Introduction**: what the game is and how to build a first force.
- **Starter forces**: six ready-made forces, one per faction and game type. Open one in the builder and change it.
- **Quick reference**: turn order reminders with Core Book page numbers, searchable. It is a memory aid, not a rules summary.
- **Rules index**: a keyword search that points you at the right page of the Core Book.
- **Factions**: the war, both blocs, and every unit with its cost, move, role and ability names.
- **About**: what the tool does, plus links to the official site, Patreon, the launch video and the No Dice No Glory episode on YouTube, and where to buy the game.

## What it checks

- Ground force CP against the limit (300 CP for an Operational Contract, 200 CP for a Sublevel Clearance).
- CCT numbers per CP, module slots, module fit and the movement each load-out ends up with.
- The Munitions reserve (400 EP) for the assaulter and the Emplacement allowance (200 EP) for the defender. The defender cannot take Offensive Munitions.
- A hand of three unique Intervention cards, filtered by side and by whether the game has an Airspace Phase.

## Using it

Open the published page, or download `dist/nearpresent-force-builder.html` and open it from disk. That single file works offline, except for the faction art, which it loads from the live site.

Forces save in your browser. You can also copy a force code (it starts with `NP1.`), share a link, export a JSON file, print the sheet, or copy the force as plain text. Use Undo in the toast if you remove something by mistake.

## Running locally

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. There is no build step for the site itself. Plain HTML, CSS and JavaScript.

```sh
node tools/validate-data.mjs     # checks every data file and starter force
node tools/build-single.mjs      # writes dist/ and stamps cache-busting hashes into index.html
```

## Publishing on GitHub Pages

In the repository settings, open Pages, choose "Deploy from a branch", pick `main` and the `/ (root)` folder. The `.nojekyll` file is already there.

## Data

Everything lives in `data/`. `CONTRIBUTING.md` explains each file. Corrections are welcome: email skirmishgames.app@gmail.com with a book and page reference.

## Not an official product

This is a fan-made tool. NearPresent, its rules, names and artwork belong to Echelon Software. The faction art and miniature photos in `assets/art/` are Echelon Software's and are not covered by this repository's licence. The tool stores names, costs, movement and one-line hints. Attack and save profiles, full ability rules and card text are left to the unit cards and the book. It does not reproduce the rulebook, and it is not a replacement for it. Check the printed card or book when in doubt. Faction emblems here are original simplified marks, not the official logos.

## Contact

Questions, bug reports or ideas: skirmishgames.app@gmail.com. Made by [Ivan](https://boardgamegeek.com/profile/slyfoxbgg).

## Licence

The code is MIT licensed. See `LICENSE`. That licence does not cover the game's rules, names or artwork.
