/*
 * Starter forces: ready-made forces for new players.
 *
 * Each one is a complete, legal force for one game type. Open one in the builder
 * to change anything. These are suggestions built from the unit and card text,
 * not official lists.
 *
 *   id, name     identifier (lowercase, hyphens) and display name
 *   faction      faction id
 *   mode         game type id
 *   points       CP limit
 *   style        short label shown as a tag, such as "Balanced"
 *   blurb        one or two sentences on what the force does
 *   tips         short play tips
 *   units        { unitId: quantity }
 *   loadouts     { cctUnitId: [ { slotId: [moduleId, ...] }, ... ] } one entry per CCT
 *   cards        Intervention card ids (a full hand)
 *   ep           { cardId: quantity } Munitions and Emplacements
 *
 * Run `node tools/validate-data.mjs` after editing. It checks every force
 * against the same limits the builder enforces.
 */
window.NEARPRESENT_STARTERS = [
  // ---- Anchorage ----
  {
    id: "anchorage-assault",
    name: "Ember Spearhead",
    faction: "anchorage", mode: "assault", points: 300,
    style: "Balanced",
    blurb: "A Systems Operator with Pusher and a screen of Primes and Scouts. A Hound CCT with a minigun, grenade launcher and a Launch Tube of drones covers the approach.",
    tips: [
      "Win the Airspace first, and get your ISR UAS up before you commit Strike Missiles (pp. 64-65, 90-91).",
      "Let the Primes open the way and send the Scouts in behind them (pp. 76-77).",
      "Keep the Systems Operator where Pusher can do its work (pp. 74-75)."
    ],
    units: { "anchorage-systems-operator": 1, "anchorage-grenadier": 1, "anchorage-prime": 3, "anchorage-scout": 6, "anchorage-hound-cct": 1 },
    loadouts: { "anchorage-hound-cct": [ { torsoLeft: ["m134"], torsoRight: ["mk19"], backpack: ["launch-tube"], armLeft: ["ancile-a"], tube: ["fpv-uas", "fpv-uas", "air-to-air-fpv"] } ] },
    cards: ["pop-smoke", "shoot-first-hit-first", "cope-seethe-mald"],
    ep: { "strike-missile": 2, "flux-missile": 2, "isr-uas": 1, "fpv-uas": 5, "air-to-air-fpv": 5, "loitering-munition": 1 }
  },
  {
    id: "anchorage-defense",
    name: "Ember Strongpoint",
    faction: "anchorage", mode: "defense", points: 300,
    style: "Defensive",
    blurb: "Two Grenadiers and a Systems Operator inside a layered air defense. The Hound CCT is armored with twin shields and a C-RAM.",
    tips: [
      "Bring the Sensor Mast in early to support your other Emplacements (pp. 100-101).",
      "Plan around the HPM countdown so your own drones aren't caught by it (pp. 100-101).",
      "Position Grenadiers where Flux Grenade can reach incoming UAS (pp. 76-77)."
    ],
    units: { "anchorage-systems-operator": 1, "anchorage-grenadier": 2, "anchorage-prime": 2, "anchorage-scout": 5, "anchorage-hound-cct": 1 },
    loadouts: { "anchorage-hound-cct": [ { torsoLeft: ["m134"], torsoRight: ["m134"], backpack: ["cram"], armLeft: ["ancile-a"], armRight: ["ancile-a"] } ] },
    cards: ["defilade", "troops-in-contact", "deep-pockets"],
    ep: { "sensor-mast": 1, "shorad": 1, "cram": 2, "hpm": 1 }
  },
  {
    id: "anchorage-sublevel",
    name: "Ember Sublevel Team",
    faction: "anchorage", mode: "sublevel", points: 200,
    style: "Close quarters",
    blurb: "Two Primes to cut through bulkheads, a Grenadier for breaking cover, and five Scouts, with a Hound CCT alongside.",
    tips: [
      "Sublevel Clearance changes which abilities work and how you get through walls. Read pp. 70-71 first.",
      "Move as pairs so one unit covers while the other crosses."
    ],
    units: { "anchorage-grenadier": 1, "anchorage-prime": 2, "anchorage-scout": 5, "anchorage-hound-cct": 1 },
    loadouts: { "anchorage-hound-cct": [ { torsoLeft: ["m134"], armLeft: ["ancile-a"], armRight: ["ancile-a"] } ] },
    cards: ["six-minute-mile", "shoot-first-hit-first", "troops-in-contact"]
  },

  // ---- Hankou ----
  {
    id: "hankou-assault",
    name: "Hankou Boarding Party",
    faction: "hankou", mode: "assault", points: 300,
    style: "Balanced",
    blurb: "Two SPEAR teams of Riflemen under a Team Leader, with Pioneers for long shots and two ZQ44 CCT: one fast with a rotary gun, one with cooperative engagement.",
    tips: [
      "Send the mobility CCT first to draw Reaction Fire, and keep its one-way attack in mind (pp. 84-85).",
      "Park the Pioneers in cover with a long lane (pp. 82-83).",
      "Cheap Air-to-Air FPVs thin out defender Munitions."
    ],
    units: { "hankou-team-leader": 1, "hankou-automatic-rifleman": 2, "hankou-pioneer": 2, "hankou-rifleman": 6, "hankou-zq44-cct": 2 },
    loadouts: { "hankou-zq44-cct": [
      { backpack: ["mobility"], armRight: ["rotary"], armLeft: ["ancile-h"] },
      { backpack: ["coop"], armRight: ["recoilless"], armLeft: ["ancile-h"] }
    ] },
    cards: ["full-send", "six-minute-mile", "cope-seethe-mald"],
    ep: { "strike-missile": 1, "flux-missile": 2, "isr-uas": 1, "fpv-uas": 6, "air-to-air-fpv": 8, "loitering-munition": 1 }
  },
  {
    id: "hankou-defense",
    name: "Hankou Harbor Guard",
    faction: "hankou", mode: "defense", points: 300,
    style: "Defensive",
    blurb: "Three Automatic Rifleman lock down lanes while two CCT hold the line, one with a Flux Warhead to blast incoming Munitions.",
    tips: [
      "Choose Automatic Rifleman shots carefully, since each one commits the unit (pp. 82-83).",
      "Hold the Flux Warhead for the Munition that matters most (pp. 84-85).",
      "Keep the C-RAM and SHORAD covering each other, with the Sensor Mast behind them (pp. 100-101)."
    ],
    units: { "hankou-team-leader": 1, "hankou-automatic-rifleman": 3, "hankou-pioneer": 2, "hankou-rifleman": 4, "hankou-zq44-cct": 2 },
    loadouts: { "hankou-zq44-cct": [
      { backpack: ["flux-warhead"], armRight: ["rotary"], armLeft: ["ancile-h"] },
      { backpack: ["mobility"], armRight: ["recoilless"], armLeft: ["ancile-h"] }
    ] },
    cards: ["dislike-button", "trigger-warning", "deep-pockets"],
    ep: { "sensor-mast": 1, "shorad": 1, "cram": 2, "hpm": 1 }
  },
  {
    id: "hankou-sublevel",
    name: "Hankou Sublevel Team",
    faction: "hankou", mode: "sublevel", points: 200,
    style: "Close quarters",
    blurb: "A Team Leader, an Automatic Rifleman for security, two Pioneers and three Riflemen, with two ZQ44 CCT.",
    tips: [
      "Pioneers shine in corridors with a clear lane (pp. 82-83).",
      "Hold Dislike Button for when someone rushes a door."
    ],
    units: { "hankou-team-leader": 1, "hankou-automatic-rifleman": 1, "hankou-pioneer": 2, "hankou-rifleman": 3, "hankou-zq44-cct": 2 },
    loadouts: { "hankou-zq44-cct": [
      { armRight: ["rotary"], armLeft: ["ancile-h"] },
      { armRight: ["rotary"], armLeft: ["ancile-h"] }
    ] },
    cards: ["pop-smoke", "dislike-button", "target-of-opportunity"]
  }
];
