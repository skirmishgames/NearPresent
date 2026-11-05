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
      "Win the Airspace Phase first. Land the ISR UAS before you commit Strike Missiles.",
      "Use Primes to open doors with Breacher Prime, then follow with Scouts.",
      "Keep the Systems Operator exterior if you want to use Pusher."
    ],
    units: { "anchorage-systems-operator": 1, "anchorage-grenadier": 1, "anchorage-prime": 3, "anchorage-scout": 6, "anchorage-hound-cct": 1 },
    loadouts: { "anchorage-hound-cct": [ { torsoLeft: ["m134"], torsoRight: ["mk19"], backpack: ["launch-tube"], armLeft: ["ancile-a"] } ] },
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
      "Activate the Sensor Mast early so every intercept gets +3.",
      "Keep the HPM charging. Two turns later every Munition in the Airspace goes.",
      "Grenadiers can shoot down a UAS with Flux Grenade if they stand outside."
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
    blurb: "Two Primes to cut through bulkheads, a Grenadier for breaking cover, and five Scouts. No CCT at 200 CP.",
    tips: [
      "Frag and door charges are off in a Sublevel Clearance. Cut through walls with a torch at 5 in. of movement.",
      "Move as pairs so one unit covers while the other crosses."
    ],
    units: { "anchorage-grenadier": 1, "anchorage-prime": 2, "anchorage-scout": 5 },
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
      "Send the mobility CCT first to draw Reaction Fire and let it detonate against a wall.",
      "Pioneers can fire twice in the Base of Fire Phase. Park them in cover.",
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
      "Automatic Riflemen get two ACT chits for Reaction Fire, so choose each shot carefully.",
      "Flux Warhead destroys a Munition attacking the Target Area, but only once.",
      "Two C-RAM and a SHORAD cover the Airspace while the Sensor Mast boosts them."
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
    blurb: "A Team Leader, an Automatic Rifleman for security, two Pioneers and three Riflemen. No CCT at 200 CP.",
    tips: [
      "Pioneers shine in corridors with a clear lane. Lean on cover for Supported Fire.",
      "Dislike Button doubles a Reaction Fire shot when someone rushes a door."
    ],
    units: { "hankou-team-leader": 1, "hankou-automatic-rifleman": 1, "hankou-pioneer": 2, "hankou-rifleman": 3 },
    cards: ["pop-smoke", "dislike-button", "target-of-opportunity"]
  }
];
