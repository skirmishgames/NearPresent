/*
 * Rules index: keywords mapped to the book and printed page number.
 *
 * This is a finding aid, not a rules reference. Notes are short pointers
 * written for this index. Read the rule in the book itself.
 *
 *   books    id, name, short (shown on the page chip) and a coverage line
 *   entries  term     keyword shown in the list
 *            aliases  other words people search for (optional)
 *            note     one short line saying what the rule covers (optional)
 *            refs     [{ book, pages }] where pages is a printed page
 *                     number or a range as text, e.g. "36" or "30-31"
 *
 * Page numbers are the numbers printed on the pages of the Core Book, not the
 * PDF page positions. The book is laid out as two-page spreads, so a page here
 * is the spread it sits on. Check against your copy if a page looks off.
 * Run `node tools/validate-data.mjs` after editing.
 */
window.NEARPRESENT_RULES_INDEX = {
  books: [
    { id: "core", name: "Core Book", short: "Core", coverage: "Pages 42-103 (rules, units, munitions, cards)" }
  ],

  entries: [
    // ---- Basics ----
    { term: "Dice", aliases: ["D10", "2D10", "5D10", "modifiers"], note: "D10 rolls, shorthand and modifiers.", refs: [{ book: "core", pages: "42-43" }] },
    { term: "Capability Points", aliases: ["CP", "points cost", "capability value"], note: "What each unit costs, set on its spec sheet.", refs: [{ book: "core", pages: "42-43" }] },
    { term: "Radial Effect Template", aliases: ["template", "scatter", "AOE"], note: "Used for grenades, explosions and sectors of fire.", refs: [{ book: "core", pages: "42-43, 46-47" }] },
    { term: "ACT chit", aliases: ["ACT token", "activation chit"], note: "Marks a unit that has acted this turn.", refs: [{ book: "core", pages: "44-45, 56-57" }] },
    { term: "Turn counter", aliases: ["turn limit", "five turns"], note: "A contract lasts five turns.", refs: [{ book: "core", pages: "44-45, 66-67" }] },
    { term: "Objective token", aliases: ["token"], note: "Marks objects or structures in a contract.", refs: [{ book: "core", pages: "44-45" }] },
    { term: "Intervention card", aliases: ["hand", "cards"], note: "Context-activated, single-use cards. Hand of 3.", refs: [{ book: "core", pages: "44-45, 94-99" }] },
    { term: "Unit card", aliases: ["war fighter card", "spec sheet"], note: "Kept in front of you for quick reference.", refs: [{ book: "core", pages: "44-45" }] },
    { term: "Ranging", aliases: ["measuring", "distance"], note: "Measure from the closest point of the base.", refs: [{ book: "core", pages: "46-47" }] },

    // ---- Combat ----
    { term: "Sector of fire", aliases: ["arc", "line of sight"], note: "90 degrees left to 45 degrees right of the hips.", refs: [{ book: "core", pages: "48-49" }] },
    { term: "Direct attack", aliases: ["direct"], note: "Clear sector of fire with no micro-terrain in the way.", refs: [{ book: "core", pages: "48-49" }] },
    { term: "Obstructed attack", aliases: ["obstructed"], note: "A line that crosses a micro-terrain feature.", refs: [{ book: "core", pages: "48-49" }] },
    { term: "Micro-terrain", aliases: ["cover", "low cover"], note: "Any cover shorter than a full wall.", refs: [{ book: "core", pages: "48-49, 66-67" }] },
    { term: "Attack roll", aliases: ["hit", "headshot"], note: "How 2D10 and 3+ dice attacks resolve.", refs: [{ book: "core", pages: "52-53" }] },
    { term: "Save roll", aliases: ["save", "kill", "unaffected"], note: "Kill, stagger or unaffected.", refs: [{ book: "core", pages: "52-53" }] },
    { term: "Staggered", aliases: ["stagger"], note: "Cannot activate, auto-fails saves, stands up at cleanup.", refs: [{ book: "core", pages: "52-53, 54-55" }] },
    { term: "Explosions", aliases: ["blast", "radius", "area of effect"], note: "Radii stated from the point of impact.", refs: [{ book: "core", pages: "50-51" }] },
    { term: "Doors and windows", aliases: ["door", "window", "thresholds"], note: "All treated as closed. Defenders can open them.", refs: [{ book: "core", pages: "50-51" }] },
    { term: "Walls", aliases: ["wall segment", "destructible walls"], note: "Individually destructible wall segments.", refs: [{ book: "core", pages: "50-51" }] },
    { term: "Stairs", aliases: ["stairwell", "levels", "multi-level"], note: "A stairwell is in the sectors of fire of both levels.", refs: [{ book: "core", pages: "50-51" }] },

    // ---- Phases ----
    { term: "Phases", aliases: ["turn sequence", "turn structure"], note: "Airspace, Base of Fire, Maneuver, Finishing, Cleanup.", refs: [{ book: "core", pages: "56-57" }] },
    { term: "Alternating activation", aliases: ["activate", "passing", "eligible units"], note: "Players alternate one unit at a time. Passing is final.", refs: [{ book: "core", pages: "56-57" }] },
    { term: "Airspace Phase", aliases: ["airspace"], note: "Munitions and Emplacements fight first.", refs: [{ book: "core", pages: "54-55, 64-65" }] },
    { term: "Base of Fire", aliases: ["base of fire phase", "+1 modifier"], note: "Static shooting with +1 per die.", refs: [{ book: "core", pages: "64-65" }] },
    { term: "Maneuver Phase", aliases: ["movement", "moving"], note: "Move up to range and attack along the way.", refs: [{ book: "core", pages: "66-67" }] },
    { term: "Reaction Fire", aliases: ["overwatch"], note: "Fire at a unit entering your sector, at -3.", refs: [{ book: "core", pages: "66-67" }] },
    { term: "Surmounting cover", aliases: ["crossing cover", "vault"], note: "Roll 2D10 to cross a micro-terrain feature.", refs: [{ book: "core", pages: "66-67" }] },
    { term: "Finishing Phase", aliases: ["finishing attack"], note: "Frags detonate, then close-range attacks.", refs: [{ book: "core", pages: "66-67" }] },
    { term: "Frag chit", aliases: ["frag", "grenade"], note: "Placed in Base of Fire, detonates in Finishing.", refs: [{ book: "core", pages: "66-67" }] },
    { term: "Cleanup", aliases: ["end of turn"], note: "Remove ACT chits, stand up staggered units.", refs: [{ book: "core", pages: "66-67" }] },

    // ---- Munitions and emplacements ----
    { term: "Munitions", aliases: ["missiles", "drones", "UAS"], note: "Indirect fire launched into the Airspace.", refs: [{ book: "core", pages: "54-55, 88-91" }] },
    { term: "Enabler Points", aliases: ["EP"], note: "The budget for Munitions and Emplacements.", refs: [{ book: "core", pages: "54-55, 64-65" }] },
    { term: "Emplacements", aliases: ["air defense"], note: "Defensive systems outside the Target Area.", refs: [{ book: "core", pages: "54-55, 100-101" }] },
    { term: "Interception", aliases: ["intercept"], note: "Shoot down a Munition in the Airspace.", refs: [{ book: "core", pages: "64-65" }] },
    { term: "Kinetic", aliases: ["discarded"], note: "Discarded after use.", refs: [{ book: "core", pages: "54-55, 64-65" }] },
    { term: "Offensive", aliases: ["offensive munition"], note: "Only the Assaulting Player's, from outside the Target Area.", refs: [{ book: "core", pages: "54-55" }] },
    { term: "Launch Tube", aliases: ["launch tube munitions"], note: "Can be carried in and launched by units or CCT.", refs: [{ book: "core", pages: "54-55, 78-79" }] },
    { term: "Pusher", aliases: ["terminal guidance"], note: "A unit attribute that guides Munitions.", refs: [{ book: "core", pages: "54-55, 74-75, 80-81" }] },
    { term: "ISR UAS", aliases: ["ISR", "drone"], note: "Guides FPV and Loitering Munitions.", refs: [{ book: "core", pages: "90-91" }] },
    { term: "Strike Missile", aliases: ["strike"], note: "Hits an Emplacement or Structure.", refs: [{ book: "core", pages: "88-89" }] },
    { term: "Flux Missile", aliases: ["flux"], note: "Switches off an Emplacement for a turn.", refs: [{ book: "core", pages: "88-89" }] },
    { term: "FPV UAS", aliases: ["FPV"], note: "Single unit, window or door strike.", refs: [{ book: "core", pages: "90-91" }] },
    { term: "Loitering Munition", aliases: ["loitering"], note: "3 in. blast, or destroys an Emplacement.", refs: [{ book: "core", pages: "90-91" }] },
    { term: "SHORAD", aliases: ["ammo die", "air defense"], note: "Spend ammo for extra intercept attacks.", refs: [{ book: "core", pages: "100-101" }] },
    { term: "C-RAM", aliases: ["cram"], note: "Twice per turn interception.", refs: [{ book: "core", pages: "100-101" }] },
    { term: "HPM", aliases: ["high-power microwave", "charge die"], note: "Destroys all Munitions after its countdown.", refs: [{ book: "core", pages: "100-101" }] },
    { term: "Sensor Mast", aliases: ["sensor"], note: "+3 to your Emplacements, +3 to attacks on it.", refs: [{ book: "core", pages: "100-101" }] },

    // ---- CCT ----
    { term: "CCT", aliases: ["Collaborative Combat Troop", "robot"], note: "Chassis plus modules.", refs: [{ book: "core", pages: "54-55, 78-79, 84-85" }] },
    { term: "Load-Out Table", aliases: ["modules", "load-out"], note: "Where you mark a CCT's modules.", refs: [{ book: "core", pages: "54-55, 78-79, 84-85" }] },
    { term: "Heavy CCT", aliases: ["assault CCT", "light CCT"], note: "Front-arc armor and 32mm base.", refs: [{ book: "core", pages: "54-55, 78-79" }] },
    { term: "Breacher", aliases: ["breacher prime", "breach"], note: "Destroy a door or wall and blast the far side.", refs: [{ book: "core", pages: "54-55, 74-77, 80-85" }] },

    // ---- Contracts and campaign ----
    { term: "Operational Contract", aliases: ["contract", "mission"], note: "Setup, roll-off and Success Criteria.", refs: [{ book: "core", pages: "60-61, 64-65" }] },
    { term: "Strongpoint", aliases: ["objective"], note: "The defender's key structure.", refs: [{ book: "core", pages: "60-61" }] },
    { term: "Success Criteria", aliases: ["victory", "win"], note: "Positive Control, Shaping Objective, Ground Control, Kill Web, All Domain.", refs: [{ book: "core", pages: "60-61" }] },
    { term: "Positive Control", aliases: [], note: "Clear and hold the Strongpoint.", refs: [{ book: "core", pages: "60-61" }] },
    { term: "Kill Web", aliases: [], note: "Clear 150 CP and a defender CCT.", refs: [{ book: "core", pages: "60-61" }] },
    { term: "All Domain", aliases: [], note: "Hold one of two structures for a full turn.", refs: [{ book: "core", pages: "60-61, 70-71" }] },
    { term: "Target Area", aliases: ["table", "board", "terrain"], note: "42 x 26 in. battlespace.", refs: [{ book: "core", pages: "62-63, 64-65" }] },
    { term: "Setup", aliases: ["deployment", "assault", "defense"], note: "300 CP each, EP for Emplacements and Munitions.", refs: [{ book: "core", pages: "64-65" }] },
    { term: "Campaign", aliases: ["Pulse", "MCP", "Marine Contingency Platform"], note: "Three platforms, six Pulses.", refs: [{ book: "core", pages: "70-71" }] },
    { term: "Rapid Dragon Reserves", aliases: ["reserves", "magazine"], note: "1000 EP of Munitions for a campaign.", refs: [{ book: "core", pages: "70-71" }] },
    { term: "Seizure", aliases: ["stand-off strike", "spearhead pulse"], note: "Pulse types.", refs: [{ book: "core", pages: "70-71" }] },
    { term: "Sublevel Clearance", aliases: ["sublevel"], note: "26 x 26 in. interior fight, 200 CP.", refs: [{ book: "core", pages: "70-71" }] },

    // ---- Units ----
    { term: "Systems Operator", aliases: ["jammer", "cognitive jammer"], note: "Anchorage unit.", refs: [{ book: "core", pages: "74-75" }] },
    { term: "Scout", aliases: [], note: "Anchorage core unit.", refs: [{ book: "core", pages: "74-75" }] },
    { term: "Prime", aliases: [], note: "Anchorage unit.", refs: [{ book: "core", pages: "76-77" }] },
    { term: "Grenadier", aliases: ["flux grenade", "grenadier front"], note: "Anchorage unit.", refs: [{ book: "core", pages: "76-77" }] },
    { term: "Hound CCT", aliases: ["hound"], note: "Anchorage CCT.", refs: [{ book: "core", pages: "78-79" }] },
    { term: "Team Leader", aliases: [], note: "Hankou unit.", refs: [{ book: "core", pages: "80-81" }] },
    { term: "Rifleman", aliases: [], note: "Hankou core unit.", refs: [{ book: "core", pages: "80-81" }] },
    { term: "Pioneer", aliases: ["marksman"], note: "Hankou unit.", refs: [{ book: "core", pages: "82-83" }] },
    { term: "Automatic Rifleman", aliases: ["suppressing fire"], note: "Hankou unit.", refs: [{ book: "core", pages: "82-83" }] },
    { term: "ZQ44 CCT", aliases: ["zq44"], note: "Hankou CCT.", refs: [{ book: "core", pages: "84-85" }] }
  ]
};
