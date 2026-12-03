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
  version: "2026-11-05",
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
    war: { sm: "assets/art/platform-800.jpg", lg: "assets/art/platform-1600.jpg", alt: "A team moving across a storm-wrecked platform at night, silhouettes with red visors", caption: "Contractors crossing a wrecked platform." },
    sides: { sm: "assets/art/faction-marks-800.jpg", lg: "assets/art/faction-marks-1600.jpg", alt: "Official marks of Anchorage, Hankou, Theater INDOPAC and both Multifunction Response Teams", caption: "Official marks: Anchorage, Hankou, Theater INDOPAC and the two Multifunction Response Teams." },
    starters: { sm: "assets/art/face-off-800.jpg", lg: "assets/art/face-off-1600.jpg", alt: "An Anchorage and a Hankou warfighter facing each other", caption: "" }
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
      name: "Sublevel Clearance",
      blurb: "Campaign interior fight on a 26 x 26 in. table. 200 CP each, no Munitions or Emplacements.",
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
      note: "One CCT per 300 CP. The Hound CCT has a 270 degree front arc and 3D10 saves from the front and sides.",
      emblem: "assets/factions/anchorage.svg",
      art: { sm: "assets/art/anchorage-800.jpg", lg: "assets/art/anchorage-1600.jpg", alt: "Two Anchorage scouts in night-vision helmets with rifles, painted art" },
      cctPhoto: { sm: "assets/art/anchorage-cct-800.jpg", lg: "assets/art/anchorage-cct-1600.jpg", alt: "Two Hound CCT miniatures on round bases", caption: "Hound CCT miniatures" }
    },
    {
      id: "hankou",
      name: "Hankou",
      subtitle: "Advanced Maritime Systems",
      bloc: "PNLAN contractors",
      tagline: "Marksmen, automatic fire and two fast, fragile CCTs.",
      lore: "A Chinese defense and marine manufacturing company based in Wuhan, built on additive ShipPrinting for brown-water vessels and bases. After a clash between PNLAN Maritime Militia and Anchorage craft, Hankou opened a fishery enterprise across the contested waters, staffed with recently retired PNLAN Marines and special operations troops. Since the Colossus planetfall its activity has been openly hostile to USN and Anchorage assets.",
      note: "Two CCT per 300 CP. The ZQ44 is a Light CCT with a 180 degree front arc and 2D10 saves.",
      emblem: "assets/factions/hankou.svg",
      art: { sm: "assets/art/hankou-800.jpg", lg: "assets/art/hankou-1600.jpg", alt: "Two Hankou warfighters in night-vision helmets, rifles raised, painted art" },
      cctPhoto: { sm: "assets/art/hankou-cct-800.jpg", lg: "assets/art/hankou-cct-1600.jpg", alt: "Two ZQ44 CCT miniatures on round bases", caption: "ZQ44 CCT miniatures" }
    }
  ],

  // Warfighting units. Stats are from the War Fighter Cards.
  //   cost       CP (0 for a CCT, which is limited by `per` instead of paid for)
  //   move       movement range in inches
  //   attack     { dice, miss, direct, obstructed, noSave }  attack roll
  //   save       { kill, stagger }  save roll (2D10 unless saveDice says otherwise)
  //   abilities  [{ name, text }] short summaries
  //   per        CCT only: { points, count } = `count` per `points` of the ground force limit
  //   chassis    CCT only: which module table it uses
  units: [
    {
      id: "anchorage-systems-operator", portrait: "assets/art/units/anchorage-systems-operator.jpg", faction: "anchorage", set: "core", name: "Systems Operator", cost: 50, move: 6,
      attack: { dice: 5, miss: 5, direct: 6, obstructed: 7 }, save: { kill: 12, stagger: 13 },
      notes: "Calls Munitions, jams incoming ones, can launch an ISR UAS once per game.",
      abilities: [
        { name: "Cognitive Jammer", text: "When Munitions land within 5 in. and this unit has no ACT chit, roll 2D10. On 6+ redirect them to an exterior point within 12 in." },
        { name: "Pusher", text: "In the Maneuver Phase, call Munitions onto an exterior point in a friendly unit's sector of fire. Both units gain ACT chits. An enemy FPV in the Airspace can attack either one." },
        { name: "ISR UAS", text: "Once per game, if exterior, place 1 ISR UAS in the Airspace at the start of an Airspace Phase. It does not count against EP." }
      ]
    },
    {
      id: "anchorage-scout", portrait: "assets/art/units/anchorage-scout.jpg", faction: "anchorage", set: "core", name: "Scout", cost: 20, move: 8,
      attack: { dice: 2, miss: 9, direct: 10, obstructed: 11, noSave: 20 }, save: { kill: 12, stagger: 13 },
      notes: "Cheap core rifleman with Frag, For Effect and Breacher.",
      abilities: [
        { name: "Frag", text: "In the Base of Fire Phase, place a Frag chit within 13 in. of your sector of fire instead of attacking." },
        { name: "For Effect", text: "Two attack rolls at a point in your sector of fire. Hits can be spread to units within 3 in. of the point." },
        { name: "Breacher", text: "In the Maneuver Phase, spend 2 in. of movement to breach an adjacent closed doorway. The door is destroyed and the blast radiates 3 in. from the far side." }
      ]
    },
    {
      id: "anchorage-grenadier", faction: "anchorage", set: "core", name: "Grenadier", cost: 40, move: 7,
      attack: { dice: 2, miss: 8, direct: 9, obstructed: 10, noSave: 20 }, save: { kill: 12, stagger: 13 },
      notes: "Slung grenade launcher that breaks walls and cover, plus a flux grenade for UAS.",
      abilities: [
        { name: "Grenadier Front", text: "In the Base of Fire Phase, shoot a grenade at any point in your sector of fire, including walls and micro-terrain. 2 in. burst." },
        { name: "Flux Grenade", text: "Attack any UAS in the Airspace if your base is entirely exterior. Base of Fire +1 applies, with no Reaction Fire penalty." },
        { name: "For Effect", text: "Two attack rolls at a point in your sector of fire. Hits can be spread to units within 3 in. of the point." }
      ]
    },
    {
      id: "anchorage-prime", portrait: "assets/art/units/anchorage-prime.jpg", faction: "anchorage", set: "core", name: "Prime", cost: 30, move: 8,
      attack: { dice: 5, miss: 3, direct: 4, obstructed: 5 }, save: { kill: 12, stagger: 13 },
      notes: "Veteran scout with 5 attack dice and a bigger Breacher blast.",
      abilities: [
        { name: "Frag", text: "In the Base of Fire Phase, place a Frag chit within 13 in. of your sector of fire instead of attacking." },
        { name: "For Effect", text: "Two attack rolls at a point in your sector of fire. Hits can be spread to units within 3 in. of the point." },
        { name: "Breacher Prime", text: "In the Maneuver Phase, spend 2 in. of movement to breach an adjacent closed doorway. The door is destroyed and the blast radiates 5 in. from the far side." }
      ]
    },
    {
      id: "anchorage-hound-cct", thumb: "assets/art/units/anchorage-hound-cct-head.jpg", faction: "anchorage", set: "core", name: "Hound CCT", cost: 0, move: 10, cct: true, chassis: "hound",
      per: { points: 300, count: 1 },
      notes: "Assault CCT. Free of CP, one per 300 CP. Pick modules in the load-out.",
      abilities: [
        { name: "Assault CCT", text: "270 degree front sector of fire with 3D10 saves from the front and sides. 90 degree rear arc has no sector of fire and 2D10 saves." },
        { name: "Breacher Prime", text: "All CCT can spend 2 in. of movement to breach an adjacent wall, with a 5 in. blast on the far side." }
      ]
    },
    {
      id: "hankou-team-leader", portrait: "assets/art/units/hankou-team-leader.jpg", faction: "hankou", set: "core", name: "Team Leader", cost: 40, move: 8,
      attack: { dice: 5, miss: 6, direct: 7, obstructed: 8 }, save: { kill: 14, stagger: 15 },
      notes: "5 attack dice, Pusher, Frag and an ISR UAS once per game.",
      abilities: [
        { name: "Frag", text: "In the Base of Fire Phase, place a Frag chit within 13 in. of your sector of fire instead of attacking." },
        { name: "Pusher", text: "In the Maneuver Phase, call Munitions onto an exterior point in a friendly unit's sector of fire. Both units gain ACT chits." },
        { name: "Laser Detector", text: "Reaction Fire against a target with a save roll suffers -2 instead of -3." },
        { name: "ISR UAS", text: "Once per game, if exterior, place 1 ISR UAS in the Airspace at the start of an Airspace Phase. It does not count against EP." }
      ]
    },
    {
      id: "hankou-rifleman", portrait: "assets/art/units/hankou-rifleman.jpg", faction: "hankou", set: "core", name: "Rifleman", cost: 20, move: 8,
      attack: { dice: 2, miss: 9, direct: 10, obstructed: 12, noSave: 20 }, save: { kill: 14, stagger: 15 },
      notes: "Cheap core rifleman with Frag, Breacher and Laser Detector.",
      abilities: [
        { name: "Frag", text: "In the Base of Fire Phase, place a Frag chit within 13 in. of your sector of fire instead of attacking." },
        { name: "Breacher", text: "In the Maneuver Phase, spend 2 in. of movement to breach an adjacent closed doorway. The door is destroyed and the blast radiates 3 in. from the far side." },
        { name: "Laser Detector", text: "Reaction Fire against a target with a save roll suffers -2 instead of -3." }
      ]
    },
    {
      id: "hankou-automatic-rifleman", portrait: "assets/art/units/hankou-automatic-rifleman.jpg", faction: "hankou", set: "core", name: "Automatic Rifleman", cost: 40, move: 8,
      attack: { dice: 2, miss: 9, direct: 10, obstructed: 12, noSave: 20 }, save: { kill: 14, stagger: 15 },
      notes: "Five suppressing attacks per shot and two ACT chits in the Base of Fire Phase.",
      abilities: [
        { name: "Suppressing Fire", text: "In the Base of Fire Phase or Reaction Fire, five separate attacks at a point in your sector of fire. Hits can be spread to units within 3 in. of the point." },
        { name: "Automatic", text: "Gains two ACT chits if activated in the Base of Fire Phase or if it takes Reaction Fire." },
        { name: "Supported Fire", text: "Next to micro-terrain and firing through it in Reaction Fire, take -1 instead of the standard Reaction Fire penalty." },
        { name: "Laser Detector", text: "Reaction Fire against a target with a save roll suffers -2 instead of -3." }
      ]
    },
    {
      id: "hankou-pioneer", portrait: "assets/art/units/hankou-pioneer.jpg", faction: "hankou", set: "core", name: "Pioneer", cost: 30, move: 9,
      attack: { dice: 5, miss: 5, direct: 6, obstructed: 7 }, save: { kill: 14, stagger: 15 },
      notes: "Marksman. Two Base of Fire activations and a long-range Finishing shot.",
      abilities: [
        { name: "Marksman", text: "Can activate twice in the Base of Fire Phase, which prevents activation in the Maneuver Phase. In the Finishing Phase, engage one adversary in your sector of fire at any range." },
        { name: "Supported Fire", text: "Next to micro-terrain and firing through it in Reaction Fire, take -1 instead of the standard Reaction Fire penalty." },
        { name: "Laser Detector", text: "Reaction Fire against a target with a save roll suffers -2 instead of -3." }
      ]
    },
    {
      id: "hankou-zq44-cct", thumb: "assets/art/units/hankou-zq44-cct-head.jpg", faction: "hankou", set: "core", name: "ZQ44 CCT", cost: 0, move: 10, cct: true, chassis: "zq44",
      per: { points: 300, count: 2 },
      notes: "Light CCT. Free of CP, two per 300 CP. Pick modules in the load-out.",
      abilities: [
        { name: "Light CCT", text: "180 degree front sector of fire. 2D10 saves from every direction." },
        { name: "Breacher Prime", text: "All CCT can spend 2 in. of movement to breach an adjacent wall, with a 5 in. blast on the far side." }
      ]
    }
  ],

  // CCT chassis: core stats printed on the Load-Out Tables.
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
        "Save: 3D10 front and sides, 2D10 rear or top. 12 or less is a hit, 13-15 staggers and destroys a module, 16+ is unaffected.",
        "Stagger roll (2D10) picks the module: 2-5 backpack, 6-8 torso left, 8-9 torso right, 10-11 arm right, 12-13 arm left, 14+ no effect.",
        "270 degree front sector of fire. 90 degree rear arc has no sector of fire."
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
        "Save: 2D10. 12 or less is a hit, 13+ staggers and destroys a module, 20 is unaffected.",
        "Stagger roll (2D10) as printed: 10 or less arm right, 17+ arm left, 18+ no effect.",
        "180 degree front sector of fire."
      ]
    }
  ],

  // CCT modules. `slots` lists where the module can be fitted, `move` is the change
  // to movement range. `xxl` limits Torso modules to the left side only. `extraBackpack`
  // allows a second Backpack module.
  modules: [
    // Anchorage Hound
    { id: "m134", chassis: "hound", name: "M134 Minigun", slots: ["torsoLeft", "torsoRight"], move: -1, text: "5D10 attack: 5 or less miss, 6+ direct, 7+ obstructed. Mounted MG: five separate attacks, hits spread within 3 in." },
    { id: "maaws", chassis: "hound", name: "MAAWS [AP]", slots: ["torsoLeft", "torsoRight"], move: -1, text: "Starts with 1D4 ammo set to 4. Fire a rocket at a point in your sector of fire. 3 in. explosion, or breaks a wall." },
    { id: "mk19", chassis: "hound", name: "MK19 Grenade Launcher", slots: ["torsoLeft", "torsoRight"], move: -1, text: "Fire a grenade at a point in your sector of fire. 2 in. explosion, or breaks a wall. Cannot hit airborne targets." },
    { id: "gpmg", chassis: "hound", name: "GPMG", slots: ["backpack"], move: -1, xxl: true, text: "5D10 attack: 4 or less miss, 5+ direct, 6+ obstructed. Mounted MG. XXL: Torso modules left side only." },
    { id: "launch-tube", chassis: "hound", name: "Launch Tube", slots: ["backpack"], move: -1, text: "Carries 3 Launch Tube Munitions that do not count against EP. Once all are used, this module's movement penalty resets to 0." },
    { id: "autocannon", chassis: "hound", name: "20mm Auto Cannon", slots: ["backpack"], move: -2, xxl: true, text: "2D10 attack: 5 or less miss, 6+ direct, 7+ obstructed. Anti-tank, SAPHEI. XXL: Torso modules left side only." },
    { id: "cram", chassis: "hound", name: "Ablative C-RAM", slots: ["backpack"], move: -2, text: "4D10 Reaction Fire against UAS Munitions attacking the Target Area. Hits on a sum of 10+." },
    { id: "up-armor", chassis: "hound", name: "Up-Armor", slots: ["backpack"], move: -2, extraBackpack: true, text: "3D10 saves against rear and top hits. Allows a second Backpack module." },
    { id: "ancile-a", chassis: "hound", name: "Composite Shield", slots: ["armLeft", "armRight"], move: -1, text: "Ancile: +1D10 to every save roll. Reactive Armor removes one die from an attack, once." },
    { id: "m107", chassis: "hound", name: "M107 Anti-Materiel Rifle", slots: ["armRight"], move: 0, text: "2D10 attack: 5 or less miss, 6+ direct, 7+ obstructed. No movement penalty." },
    // Hankou ZQ44
    { id: "mobility", chassis: "zq44", name: "Mobility + OWA Package", slots: ["backpack"], move: 2, text: "Moves over micro-terrain freely. One-way attack: detonate for a 3 in. blast that hits friend and foe." },
    { id: "flux-warhead", chassis: "zq44", name: "Flux Warhead", slots: ["backpack"], move: -1, text: "Once. CCT within 6 in. roll 2D10 saves to avoid destruction. Destroys a Munition attacking the Target Area." },
    { id: "coop", chassis: "zq44", name: "Cooperative Engagement Pkg", slots: ["backpack"], move: -2, text: "Add +5 to a friendly attack roll against a unit in this CCT's sector of fire, including Reaction Fire against Munitions." },
    { id: "rotary", chassis: "zq44", name: "CS/LM5 Rotary Gun", slots: ["armRight"], move: -1, text: "5D10 attack: 5 or less miss, 6+ direct, 7+ obstructed. Mounted MG: five separate attacks." },
    { id: "recoilless", chassis: "zq44", name: "Dual DZJ-08 Recoilless Rifle", slots: ["armRight"], move: -1, text: "2D10 attack: 8 or less miss, 9+ direct, 10+ obstructed. 2 uses. Anti-tank rocket." },
    { id: "ancile-h", chassis: "zq44", name: "Composite Shield", slots: ["armLeft", "armRight"], move: -1, text: "Ancile: +1D10 to every save roll. Reactive Armor removes one die from an attack, once." }
  ],

  // Cards.
  //   type      intervention, munition or emplacement
  //   ep        EP cost (munitions and emplacements)
  //   attrs     munition attributes
  //   stats     short lines of numbers printed on the card
  //   roles     assault or defense where a card is for one side only
  //   airspace  true for cards that only matter in games with an Airspace Phase
  //   notes     one-line summary shown on the card
  //   text      plain-English explanation shown under "Full effect"
  cards: [
    // ---- Intervention ----
    { id: "fix-and-finish", name: "Fix and Finish", type: "intervention", set: "core", notes: "Finish a unit you just staggered.", text: "Play when an adversary you hit with a standard attack rolls a stagger. Ammo permitting, the unit that scored the hit attacks the staggered unit at once, ignoring micro-terrain that would block it. Then discard." },
    { id: "six-minute-mile", name: "Six Minute Mile", type: "intervention", set: "core", notes: "+2 in. movement for your units this phase.", text: "Friendly movement range is up 2 in. for the rest of the phase. Units with ACT chits are not affected. Discard at the end of the phase." },
    { id: "hard-breach", name: "Hard Breach", type: "intervention", set: "core", notes: "Blow a closed door or window with an FPV.", text: "Pick a closed door or window and breach it with an FPV UAS. Use the Radial Effect Template for a 2 in. area on both sides of the door and roll saves. Then discard." },
    { id: "pop-smoke", name: "Pop Smoke", type: "intervention", set: "core", notes: "Adversary Reaction Fire gets -1 per die.", text: "Reduce all adversary Reaction Fire by 1 per die for the rest of the current phase. Discard at the end of the phase." },
    { id: "dislike-button", name: "Dislike Button", type: "intervention", set: "core", notes: "Two Reaction Fire attacks for one ACT chit.", text: "Play when a Reaction Fire attack is declared. The reacting unit makes two separate Reaction Fire attacks at its target and gains a single ACT chit. Then discard." },
    { id: "full-send", name: "Full Send", type: "intervention", set: "core", notes: "Re-roll an attack that misses.", text: "Play before rolling an attack. If it fails to hit a unit, attack again. Then discard." },
    { id: "troops-in-contact", name: "Troops in Contact", type: "intervention", set: "core", notes: "A unit with an ACT chit can still Reaction Fire.", text: "Play in the Maneuver Phase when the active unit enters the sector of fire of a unit that already has an ACT chit. That unit can declare Reaction Fire. Then discard." },
    { id: "shoot-first-hit-first", name: "Shoot First, Hit First", type: "intervention", set: "core", notes: "Pre-empt Reaction Fire with your own attack.", text: "Play when the adversary declares Reaction Fire before you have attacked in a Maneuver Phase activation. No adversary unit can Reaction Fire at the active unit. They gain no ACT chit, and your unit must immediately attack or launch a grenade at the unit that would have fired, then end its activation. Then discard." },
    { id: "target-of-opportunity", name: "Target of Opportunity", type: "intervention", set: "core", notes: "One unit attacks twice, then cannot attack again this turn.", text: "Play when a unit activates in the Maneuver Phase. It can attack twice during this activation, and cannot attack again for the rest of the turn, including Finishing attacks and attacks from Intervention cards. Discard at the end of the activation." },
    { id: "defilade", name: "Defilade", type: "intervention", set: "core", notes: "Obstructed Base of Fire attack gets -2 instead of +1.", text: "Play when an Obstructed sector of fire attack is declared against one of your units in the Base of Fire Phase. The attacker loses the Base of Fire +1 and takes -2 instead. Discard after the attack." },
    { id: "trigger-warning", name: "Trigger Warning", type: "intervention", set: "core", notes: "An adversary CCT cannot move or reorient this turn.", text: "An adversary CCT malfunctions and cannot move this turn. Its weapons still work, but it cannot reorient. Discard at the end of the turn." },
    { id: "double-vision", name: "Double Vision", type: "intervention", set: "core", airspace: true, notes: "Keep a destroyed Munition in play.", text: "When a Munition is destroyed, play this to keep it in play. Other Emplacements or units that can attack it may try to intercept it again. Then discard." },
    { id: "skeet-shooter", name: "Skeet Shooter", type: "intervention", set: "core", airspace: true, notes: "2D10 attack on every adversary Munition in the Airspace.", text: "Play at the start of the Airspace Phase. Roll a 2D10 attack against every adversary Munition in the Airspace. On 14+ the Munition is destroyed. Then discard." },
    { id: "notice-me-senpai", name: "Notice Me Senpai", type: "intervention", set: "core", notes: "Adversary CCT cannot activate in Base of Fire or Reaction Fire this turn.", text: "Play at the start of a turn. Adversary CCT cannot activate in the Base of Fire Phase or use Reaction Fire in any phase of the turn. Discard at the end of the turn." },
    { id: "attritable-asset", name: "Attritable Asset", type: "intervention", set: "core", notes: "Use a CCT to block an adversary sector of fire.", text: "Play when picking a unit to activate in the Base of Fire Phase if a friendly unit can be targeted and your CCT can break at least one adversary sector of fire on your units. You must activate a CCT, maneuver it to break a sector of fire, and it can attack without the Base of Fire +1. Then it gains an ACT chit. Discard the card." },
    { id: "enfilade-fire", name: "Enfilade Fire", type: "intervention", set: "core", notes: "Second Base of Fire Phase.", text: "Play at the start of the Maneuver Phase. Remove all ACT chits and start a second Base of Fire Phase. Then discard." },
    { id: "cope-seethe-mald", name: "Cope, Seethe, Mald", type: "intervention", set: "core", airspace: true, roles: ["assault"], notes: "Assaulting force only. Add 3 decoys to the Airspace.", text: "Play at any point in the Airspace Phase. Add 3 ACT chits to the Airspace as decoys. Emplacements automatically win interceptions against decoys but must target them before any other Munition. Decoys stay until destroyed. Then discard." },
    { id: "deep-pockets", name: "Deep Pockets", type: "intervention", set: "core", airspace: true, roles: ["defense"], notes: "Defending force only. A second ammo die for SHORAD.", text: "Play at any time. Add a second ammo die to a SHORAD Emplacement, starting at 10. Then discard." },

    // ---- Munitions ----
    { id: "strike-missile", name: "Strike Missile", type: "munition", set: "core", ep: 50, attrs: ["Kinetic", "Offensive"],
      stats: ["Attack 2D10: 6 or less miss, 7+ direct hit", "Save 2D10: 13 or less destroyed, 14+ unaffected"],
      notes: "Hits an Emplacement or Structure the turn it arrives.",
      text: "Must attack an Emplacement or Structure in the Airspace Phase it enters. A hit on a Structure forces saves for every unit inside and within 2 in. Upper-story units drop to the first story, interior walls become micro-terrain, stairwells become impassable, doors are destroyed and the Structure counts as exterior for the rest of the contract. A miss has no effect." },
    { id: "flux-missile", name: "Flux Missile", type: "munition", set: "core", ep: 25, attrs: ["Kinetic", "Offensive"],
      stats: ["Save 2D10: 13 or less destroyed, 14+ unaffected"],
      notes: "Switches off an Emplacement for the turn.",
      text: "Must attack an Emplacement in the Airspace Phase it enters. If not intercepted, the Emplacement cannot activate or give passive bonuses for the rest of the turn. It is removed at the end of the turn and discarded for the contract." },
    { id: "isr-uas", name: "ISR UAS", type: "munition", set: "core", ep: 40, attrs: ["Launch Tube"],
      stats: ["Save 2D10: 14 or less destroyed, 15+ unaffected"],
      notes: "Lets FPV and Loitering Munitions hit anything in the Target Area.",
      text: "While it stays in the Airspace, FPV UAS and Loitering Munitions can attack units or exterior points anywhere in the Target Area during the Airspace Phase." },
    { id: "air-to-air-fpv", name: "Air-to-Air FPV UAS", type: "munition", set: "core", ep: 10, attrs: ["Kinetic", "Launch Tube"],
      stats: ["Attack 2D10: 6 or less miss, 7+ hit", "No save roll"],
      notes: "Shoots down other Munitions, but not Missiles.",
      text: "Can attack other Munitions in the Airspace during the Airspace Phase, or take Reaction Fire against incoming Munitions in any phase at the standard -3. It cannot be used against any Munition with Missile in its name." },
    { id: "fpv-uas", name: "FPV UAS", type: "munition", set: "core", ep: 20, attrs: ["Kinetic", "Launch Tube"],
      stats: ["Attack 2D10: 8 or less miss, 9+ hit", "Save 2D10: 15 or less destroyed, 16+ unaffected"],
      notes: "Single-unit, window or door strike. Only HPM can shoot it down.",
      text: "Targets single units, windows or doors within friendly sectors of fire. Emplacements cannot attack it except HPM, and it has no save roll against them." },
    { id: "loitering-munition", name: "Loitering Munition", type: "munition", set: "core", ep: 50, attrs: ["Kinetic", "Launch Tube"],
      stats: ["Attack 2D10: 11 or less miss, 12+ hit", "Save 2D10: 15 or less destroyed, 16+ unaffected"],
      notes: "Destroys an Emplacement or makes a 3 in. blast.",
      text: "Can attack Emplacements, units, wall segments or exterior points. A hit on a unit or point makes a 3 in. blast. A hit on an Emplacement destroys it. A miss scatters with the Radial Effect Template. In the Airspace Phase it can only hit Emplacements unless a friendly ISR UAS is present. Infantry cannot Reaction Fire at it, a CCT can." },

    // ---- Emplacements ----
    { id: "sensor-mast", name: "Sensor Mast", type: "emplacement", set: "core", ep: 40,
      stats: ["Save 2D10: 14 or less destroyed, 15+ no effect"],
      notes: "+3 to your Emplacement attacks, +3 to attacks against it.",
      text: "At the start of each Airspace Phase the defender can activate it. For the rest of the turn add +3 to all friendly Emplacement attack rolls, and +3 to adversary Munition attack rolls against this Emplacement." },
    { id: "hpm", name: "High-Power Microwave (HPM)", type: "emplacement", set: "core", ep: 80,
      stats: ["Charge die d10 (set to 2)", "Save 2D10: 14 or less destroyed, 15+ no effect"],
      notes: "Wipes every Munition from the Airspace after two turns.",
      text: "When activated, place a die showing 2. At the start of each new Airspace Phase reduce it by one. When it reaches zero, remove it and destroy all Munitions in the Airspace." },
    { id: "cram", name: "Counter Rocket Artillery Mortar (C-RAM)", type: "emplacement", set: "core", ep: 20,
      stats: ["Attack 2D10: 9 or less miss, 10+ hit", "Save 2D10: 13 or less destroyed, 14+ no effect"],
      notes: "Two interceptions per turn, and no other Emplacement helps on the same target.",
      text: "Twice per turn it can try to intercept any Munition in the Airspace. When it is used for an interception, no other Emplacement can be used against the Munition it attacks." },
    { id: "shorad", name: "Short Range Air Defense TEL (SHORAD)", type: "emplacement", set: "core", ep: 40,
      stats: ["Ammo die d10 (start full)", "Attack 2D10: 11 or less miss, 12+ hit", "Save 2D10: 14 or less destroyed, 15+ no effect"],
      notes: "Spend ammo for extra intercept attacks.",
      text: "Starts with one full d10 ammo counter. It can intercept or Reaction Fire against Munitions any number of times a turn. Before rolling, spend ammo: each ammo gives one attack roll against the targeted Munition." }
  ],

  // Rules for how many of each card a force can hold.
  maxCopies: { munition: 16, emplacement: 8, intervention: 1 }
};
