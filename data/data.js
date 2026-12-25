/*
 * NearPresent Force Builder game data.
 *
 * This is the only file you need to edit to add units, fix points or add cards.
 * See CONTRIBUTING.md for the field reference. Run `node tools/validate-data.mjs`
 * after editing to catch typos and broken references.
 *
 * Sources: NearPresent Core Book (unit pages 74-85, munitions 88-91, Intervention
 * cards 94-99, Emplacement cards 100-103, rules pages 42-71) and the Game Components
 * sheets (War Fighter Cards, Intervention Cards, Munitions and Emplacements, CCT
 * Load-Out Tables). Where the Core Book and a Game Components sheet disagree, this
 * file follows the sheet and says so in a comment.
 *
 * Keep unit, card and module text to short summaries. Do not paste full rules text
 * from the book or cards into this file.
 */
window.NEARPRESENT_DATA = {
  version: "2026-12-25",
  pointsLabel: "CP",
  // Set this to your GitHub repo URL so the app can link to issues.
  repoUrl: "https://github.com/skirmishgames/NearPresent",
  // Link in the top bar so players can switch to the sister tool. Change the url if the site moves.
  otherGame: { name: "BPRE", url: "https://bpre.skirmishgames.app/" },
  videos: [
    { url: "https://youtu.be/0T_3yZs-tAY", title: "NearPresent 28mm launch line-up", sub: "Watch the models on _NearPresent on YouTube" },
    { url: "https://www.youtube.com/watch?v=up8Amyx7nfk", title: "Podcast: No Dice No Glory, episode 162", sub: "Near Present, a modern skirmish game. Listen on YouTube" }
  ],
  artCredit: "Art and miniature photos: Echelon Software.",
  pageArt: {
    war: { sm: "assets/art/platform-800.webp", lg: "assets/art/platform-1600.webp", alt: "A team moving across a storm-wrecked platform at night, silhouettes with red visors", caption: "Contractors crossing a wrecked platform." },
    sides: { sm: "assets/art/faction-marks-800.webp", lg: "assets/art/faction-marks-1600.webp", alt: "Official marks of Anchorage, Hankou, Theater INDOPAC and both Multifunction Response Teams", caption: "Official marks: Anchorage, Hankou, Theater INDOPAC and the two Multifunction Response Teams." },
    starters: { sm: "assets/art/face-off-800.webp", lg: "assets/art/face-off-1600.webp", alt: "An Anchorage and a Hankou warfighter facing each other", caption: "" }
  },

  sets: [
    { id: "core", name: "Core Book", short: "Core" }
  ],

  // Game types.
  //   role:       assault, defense or both. Decides which Intervention cards apply
  //   presets:    ground force CP limits offered
  //   ep:         the Enabler Point pool, or null when the game has no Airspace
  //     name, limit
  //     allow:    card types that can be bought with EP (munition, emplacement)
  //     noOffensive: true where Offensive munitions are banned (the defender)
  //   interventionLimit: size of the Intervention hand (unique cards)
  //   airspace:   false where Airspace phases are skipped
  //   cctAsAt:    work out CCT numbers as if the force were this many CP
  modes: [
    {
      id: "assault",
      name: "Contract: assault",
      blurb: "Operational Contract as the Assaulting Player. 300 CP of units and up to 400 EP of Munitions.",
      role: "assault",
      presets: [{ points: 300, label: "Operational Contract" }],
      defaultPoints: 300,
      ep: { name: "Munitions reserve", limit: 400, allow: ["munition"] },
      interventionLimit: 3,
      airspace: true,
      turns: 5
    },
    {
      id: "defense",
      name: "Contract: defense",
      blurb: "Operational Contract as the Defending Player. 300 CP of units and up to 200 EP of Emplacements and Munitions.",
      role: "defense",
      presets: [{ points: 300, label: "Operational Contract" }],
      defaultPoints: 300,
      ep: { name: "Enabler Points", limit: 200, allow: ["munition", "emplacement"], noOffensive: true },
      interventionLimit: 3,
      airspace: true,
      turns: 5
    },
    {
      id: "sublevel",
      cctAsAt: 300,
      name: "Sublevel Clearance",
      blurb: "Campaign interior fight on a 26 x 26 in. table. 200 CP each plus CCT, no Munitions or Emplacements.",
      role: "both",
      presets: [{ points: 200, label: "Sublevel Clearance" }],
      defaultPoints: 200,
      ep: null,
      interventionLimit: 3,
      airspace: false,
      turns: 5
    }
  ],

  factions: [
    {
      id: "anchorage",
      name: "Anchorage",
      subtitle: "Multi-Function Response Company",
      bloc: "USN contractors",
      tagline: "Elite scouts, systems operators and one heavy CCT.",
      lore: "A joint venture between the Copland Group and Nabeshima Industries. Anchorage began as a marine construction company working in heavy weather and conflict-hit coastal areas, and became the US Navy's go-to contractor in the South China Sea. After the Paracletus storm formed, its Multi-Function Response Team Ember was forward deployed along the western edge of the storm wall. The standing directive is to stop Hankou from exploiting and recovering Colossus assets.",
      note: "One CCT per 300 CP. The Hound is a heavy Assault CCT.",
      emblem: "assets/factions/anchorage.svg",
      art: { sm: "assets/art/anchorage-800.webp", lg: "assets/art/anchorage-1600.webp", alt: "Two Anchorage scouts in night-vision helmets with rifles, painted art" },
      cctPhoto: { sm: "assets/art/anchorage-cct-800.webp", lg: "assets/art/anchorage-cct-1600.webp", alt: "Two Hound CCT miniatures on round bases", caption: "Hound CCT miniatures" }
    },
    {
      id: "hankou",
      name: "Hankou",
      subtitle: "Advanced Maritime Systems",
      bloc: "PNLAN contractors",
      tagline: "Marksmen, automatic fire and two fast, fragile CCTs.",
      lore: "A Chinese defense and marine manufacturing company based in Wuhan, built on additive ShipPrinting for brown-water vessels and bases. After a clash between PNLAN Maritime Militia and Anchorage craft, Hankou opened a fishery enterprise across the contested waters, staffed with recently retired PNLAN Marines and special operations troops. Since the Colossus planetfall its activity has been openly hostile to USN and Anchorage assets.",
      note: "Two CCT per 300 CP. The ZQ44 is a fast, fragile Light CCT.",
      emblem: "assets/factions/hankou.svg",
      art: { sm: "assets/art/hankou-800.webp", lg: "assets/art/hankou-1600.webp", alt: "Two Hankou warfighters in night-vision helmets, rifles raised, painted art" },
      cctPhoto: { sm: "assets/art/hankou-cct-800.webp", lg: "assets/art/hankou-cct-1600.webp", alt: "Two ZQ44 CCT miniatures on round bases", caption: "ZQ44 CCT miniatures" }
    }
  ],

  // Warfighting units. Stats are from the War Fighter Cards.
  //   cost       CP (0 for a CCT, which is limited by `per` instead of paid for)
  //   move       movement range in inches
  //   abilities  [{ name }] ability names only. Full profiles stay in the book.
  //   per        CCT only: { points, count } = `count` per `points` of the ground force limit
  //   chassis    CCT only: which module table it uses
  units: [
    {
      id: "anchorage-systems-operator", portrait: "assets/art/units/anchorage-systems-operator.webp", faction: "anchorage", set: "core", name: "Systems Operator", cost: 50, move: 6,
      notes: "Calls Munitions, jams incoming ones, can launch an ISR UAS once per game.",
      abilities: [
        { name: "Cognitive Jammer" },
        { name: "Pusher" },
        { name: "ISR UAS" }
      ]
    },
    {
      id: "anchorage-scout", portrait: "assets/art/units/anchorage-scout.webp", faction: "anchorage", set: "core", name: "Scout", cost: 20, move: 8,
      notes: "Cheap core rifleman with Frag, For Effect and Breacher.",
      abilities: [
        { name: "Frag" },
        { name: "For Effect" },
        { name: "Breacher" }
      ]
    },
    {
      id: "anchorage-grenadier", faction: "anchorage", set: "core", name: "Grenadier", cost: 40, move: 7,
      notes: "Slung grenade launcher that breaks walls and cover, plus a flux grenade for UAS.",
      abilities: [
        { name: "Grenadier Front" },
        { name: "Flux Grenade" },
        { name: "For Effect" }
      ]
    },
    {
      id: "anchorage-prime", portrait: "assets/art/units/anchorage-prime.webp", faction: "anchorage", set: "core", name: "Prime", cost: 30, move: 8,
      notes: "Veteran scout with a heavier attack and a bigger Breacher blast.",
      abilities: [
        { name: "Frag" },
        { name: "For Effect" },
        { name: "Breacher Prime" }
      ]
    },
    {
      id: "anchorage-hound-cct", thumb: "assets/art/units/anchorage-hound-cct-head.webp", faction: "anchorage", set: "core", name: "Hound CCT", cost: 0, move: 10, cct: true, chassis: "hound",
      per: { points: 300, count: 1 },
      notes: "Assault CCT. Free of CP, one per 300 CP. Pick modules in the load-out.",
      abilities: [
        { name: "Assault CCT" },
        { name: "Breacher Prime" }
      ]
    },
    {
      id: "hankou-team-leader", portrait: "assets/art/units/hankou-team-leader.webp", faction: "hankou", set: "core", name: "Team Leader", cost: 40, move: 8,
      notes: "Leader with Pusher, Frag and an ISR UAS once per game.",
      abilities: [
        { name: "Frag" },
        { name: "Pusher" },
        { name: "Laser Detector" },
        { name: "ISR UAS" }
      ]
    },
    {
      id: "hankou-rifleman", portrait: "assets/art/units/hankou-rifleman.webp", faction: "hankou", set: "core", name: "Rifleman", cost: 20, move: 8,
      notes: "Cheap core rifleman with Frag, Breacher and Laser Detector.",
      abilities: [
        { name: "Frag" },
        { name: "Breacher" },
        { name: "Laser Detector" }
      ]
    },
    {
      id: "hankou-automatic-rifleman", portrait: "assets/art/units/hankou-automatic-rifleman.webp", faction: "hankou", set: "core", name: "Automatic Rifleman", cost: 40, move: 8,
      notes: "Suppressing fire across a point, at the cost of extra ACT chits.",
      abilities: [
        { name: "Suppressing Fire" },
        { name: "Automatic" },
        { name: "Supported Fire" },
        { name: "Laser Detector" }
      ]
    },
    {
      id: "hankou-pioneer", portrait: "assets/art/units/hankou-pioneer.webp", faction: "hankou", set: "core", name: "Pioneer", cost: 30, move: 9,
      notes: "Marksman. Two Base of Fire activations and a long-range Finishing shot.",
      abilities: [
        { name: "Marksman" },
        { name: "Supported Fire" },
        { name: "Laser Detector" }
      ]
    },
    {
      id: "hankou-zq44-cct", thumb: "assets/art/units/hankou-zq44-cct-head.webp", faction: "hankou", set: "core", name: "ZQ44 CCT", cost: 0, move: 10, cct: true, chassis: "zq44",
      per: { points: 300, count: 2 },
      notes: "Light CCT. Free of CP, two per 300 CP. Pick modules in the load-out.",
      abilities: [
        { name: "Light CCT" },
        { name: "Breacher Prime" }
      ]
    }
  ],

  // CCT chassis: slots for the builder plus a short description. Save and stagger tables stay in the book.
  chassis: [
    {
      id: "hound", name: "Hound CCT", faction: "anchorage", move: 10,
      slots: [
        { id: "torsoLeft", name: "Torso left" },
        { id: "backpack", name: "Backpack" },
        { id: "torsoRight", name: "Torso right" },
        { id: "armLeft", name: "Arm left" },
        { id: "armRight", name: "Arm right" }
      ],
      stats: [
        "Heavy Assault CCT on a 32mm base, with a wide front arc and a blind rear.",
        "Five module slots: torso left and right, backpack, and both arms."
      ]
    },
    {
      id: "zq44", name: "ZQ44 CCT", faction: "hankou", move: 10,
      slots: [
        { id: "armLeft", name: "Arm left" },
        { id: "backpack", name: "Backpack" },
        { id: "armRight", name: "Arm right" }
      ],
      stats: [
        "Light CCT with a narrower front arc.",
        "Three module slots: backpack and both arms."
      ]
    }
  ],

  // CCT modules. `slots` lists where the module can be fitted, `move` is the change
  // to movement range. `xxl` limits Torso modules to the left side only. `extraBackpack`
  // allows a second Backpack module. `notIn` lists game types that ban the module. `tube` is how many Launch Tube Munitions
  // the module carries at no EP cost.
  modules: [
    // Anchorage Hound
    { id: "m134", chassis: "hound", name: "M134 Minigun", slots: ["torsoLeft", "torsoRight"], move: -1, text: "Mounted machine gun that sprays a point." },
    { id: "maaws", chassis: "hound", name: "MAAWS [AP]", slots: ["torsoLeft", "torsoRight"], move: -1, text: "Shoulder-fired rocket with limited ammo. Blasts a point or breaks a wall." },
    { id: "mk19", chassis: "hound", name: "MK19 Grenade Launcher", slots: ["torsoLeft", "torsoRight"], move: -1, text: "Grenade launcher. Blasts a point or breaks a wall. Ground targets only." },
    { id: "gpmg", chassis: "hound", name: "GPMG", slots: ["backpack"], move: -1, xxl: true, text: "Mounted machine gun. XXL: Torso modules left side only." },
    { id: "launch-tube", chassis: "hound", name: "Launch Tube", slots: ["backpack"], move: -1, tube: 3, text: "Carries Launch Tube Munitions that do not cost EP. Its movement penalty goes away once they are used." },
    { id: "autocannon", chassis: "hound", name: "20mm Auto Cannon", slots: ["backpack"], move: -2, xxl: true, text: "Anti-tank cannon. XXL: Torso modules left side only." },
    { id: "cram", chassis: "hound", name: "Ablative C-RAM", slots: ["backpack"], move: -2, text: "Point defence against UAS Munitions attacking the Target Area." },
    { id: "up-armor", chassis: "hound", name: "Up-Armor", slots: ["backpack"], move: -2, extraBackpack: true, text: "Better saves against rear and top hits. Allows a second Backpack module." },
    { id: "ancile-a", chassis: "hound", name: "Composite Shield", slots: ["armLeft", "armRight"], move: -1, text: "Shield that improves saves and can blunt one attack." },
    { id: "m107", chassis: "hound", name: "M107 Anti-Materiel Rifle", slots: ["armRight"], move: 0, text: "Heavy anti-materiel rifle. No movement penalty." },
    // Hankou ZQ44
    { id: "mobility", chassis: "zq44", name: "Mobility + OWA Package", slots: ["backpack"], move: 2, text: "Moves over micro-terrain freely, and can detonate as a one-way attack." },
    { id: "flux-warhead", chassis: "zq44", name: "Flux Warhead", slots: ["backpack"], move: -1, text: "One-use pulse against nearby CCT and an incoming Munition." },
    { id: "coop", chassis: "zq44", name: "Cooperative Engagement Pkg", slots: ["backpack"], move: -2, text: "Boosts friendly attacks against units in this CCT's sector of fire." },
    { id: "rotary", chassis: "zq44", name: "CS/LM5 Rotary Gun", slots: ["armRight"], move: -1, text: "Mounted rotary gun." },
    { id: "recoilless", chassis: "zq44", name: "Dual DZJ-08 Recoilless Rifle", slots: ["armRight"], move: -1, notIn: ["sublevel"], text: "Twin anti-tank rockets with limited uses." },
    { id: "ancile-h", chassis: "zq44", name: "Composite Shield", slots: ["armLeft", "armRight"], move: -1, text: "Shield that improves saves and can blunt one attack." }
  ],

  // Cards.
  //   type      intervention, munition or emplacement
  //   ep        EP cost (munitions and emplacements)
  //   attrs     munition attributes
  //   roles     assault or defense where a card is for one side only
  //   airspace  true for cards that only matter in games with an Airspace Phase
  //   notes     one-line hint. Full card text stays on the printed card.
  cards: [
    // ---- Intervention ----
    { id: "fix-and-finish", name: "Fix and Finish", type: "intervention", set: "core", notes: "Follow up on a unit you just staggered." },
    { id: "six-minute-mile", name: "Six Minute Mile", type: "intervention", set: "core", notes: "Extra movement for your units this phase." },
    { id: "hard-breach", name: "Hard Breach", type: "intervention", set: "core", notes: "Breach a closed door or window with an FPV." },
    { id: "pop-smoke", name: "Pop Smoke", type: "intervention", set: "core", notes: "Weakens adversary Reaction Fire for a phase." },
    { id: "dislike-button", name: "Dislike Button", type: "intervention", set: "core", notes: "Two Reaction Fire attacks for one ACT chit." },
    { id: "full-send", name: "Full Send", type: "intervention", set: "core", notes: "Attack again after a miss." },
    { id: "troops-in-contact", name: "Troops in Contact", type: "intervention", set: "core", notes: "A unit that already activated can still Reaction Fire." },
    { id: "shoot-first-hit-first", name: "Shoot First, Hit First", type: "intervention", set: "core", notes: "Stop Reaction Fire and strike first." },
    { id: "target-of-opportunity", name: "Target of Opportunity", type: "intervention", set: "core", notes: "One unit attacks twice, then is done for the turn." },
    { id: "defilade", name: "Defilade", type: "intervention", set: "core", notes: "Turns the Base of Fire bonus into a penalty on an Obstructed attack." },
    { id: "trigger-warning", name: "Trigger Warning", type: "intervention", set: "core", notes: "An adversary CCT is stuck in place this turn." },
    { id: "double-vision", name: "Double Vision", type: "intervention", set: "core", airspace: true, notes: "Keep a destroyed Munition in play." },
    { id: "skeet-shooter", name: "Skeet Shooter", type: "intervention", set: "core", airspace: true, notes: "Attack every adversary Munition in the Airspace." },
    { id: "notice-me-senpai", name: "Notice Me Senpai", type: "intervention", set: "core", notes: "Shuts adversary CCT out of Base of Fire and Reaction Fire this turn." },
    { id: "attritable-asset", name: "Attritable Asset", type: "intervention", set: "core", notes: "Use a CCT to block an adversary sector of fire." },
    { id: "enfilade-fire", name: "Enfilade Fire", type: "intervention", set: "core", notes: "Run a second Base of Fire Phase." },
    { id: "cope-seethe-mald", name: "Cope, Seethe, Mald", type: "intervention", set: "core", airspace: true, roles: ["assault"], notes: "Assaulting force only. Add decoys to the Airspace." },
    { id: "deep-pockets", name: "Deep Pockets", type: "intervention", set: "core", airspace: true, roles: ["defense"], notes: "Defending force only. Extra ammo for SHORAD." },

    // ---- Munitions ----
    { id: "strike-missile", name: "Strike Missile", type: "munition", set: "core", ep: 50, attrs: ["Kinetic", "Offensive"],
      notes: "Hits an Emplacement or Structure the turn it arrives." },
    { id: "flux-missile", name: "Flux Missile", type: "munition", set: "core", ep: 25, attrs: ["Kinetic", "Offensive"],
      notes: "Switches off an Emplacement." },
    { id: "isr-uas", name: "ISR UAS", type: "munition", set: "core", ep: 40, attrs: ["Launch Tube"],
      notes: "Lets FPV and Loitering Munitions hit anything in the Target Area." },
    { id: "air-to-air-fpv", name: "Air-to-Air FPV UAS", type: "munition", set: "core", ep: 10, attrs: ["Kinetic", "Launch Tube"],
      notes: "Shoots down other Munitions, but not Missiles." },
    { id: "fpv-uas", name: "FPV UAS", type: "munition", set: "core", ep: 20, attrs: ["Kinetic", "Launch Tube"],
      notes: "Strikes a single unit, window or door." },
    { id: "loitering-munition", name: "Loitering Munition", type: "munition", set: "core", ep: 50, attrs: ["Kinetic", "Launch Tube"],
      notes: "Destroys an Emplacement or blasts a point." },

    // ---- Emplacements ----
    { id: "sensor-mast", name: "Sensor Mast", type: "emplacement", set: "core", ep: 40,
      notes: "Boosts your Emplacement attacks, and draws fire." },
    { id: "hpm", name: "High-Power Microwave (HPM)", type: "emplacement", set: "core", ep: 80,
      notes: "Clears every Munition from the Airspace after a delay." },
    { id: "cram", name: "Counter Rocket Artillery Mortar (C-RAM)", type: "emplacement", set: "core", ep: 20,
      notes: "Intercepts twice per turn, alone on its target." },
    { id: "shorad", name: "Short Range Air Defense TEL (SHORAD)", type: "emplacement", set: "core", ep: 40,
      notes: "Spend ammo for extra intercept attacks." }
  ],

  // Rules for how many of each card a force can hold.
  maxCopies: { munition: 16, emplacement: 8, intervention: 1 }
};
