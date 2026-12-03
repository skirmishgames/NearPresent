/*
 * Quick reference and Factions page content.
 *
 * A memory aid for players who own the Core Book. It names each step and points
 * to the page, and leaves thresholds, modifiers and tables in the book. Each
 * section has a title, an optional kicker, `pages` and items of { term, text }.
 */
window.NEARPRESENT_REFERENCE = {
  turnLimits: [
    { mode: "assault", label: "Operational Contract", turns: 5 },
    { mode: "sublevel", label: "Sublevel Clearance", turns: 5 }
  ],

  phases: ["Airspace", "Base of Fire", "Maneuver", "Finishing", "Cleanup"],

  sections: [
    {
      id: "dice",
      title: "Dice and rolls",
      kicker: "Everything is a D10",
      pages: "42-43, 52-53",
      items: [
        { term: "Units and distances", text: "A unit is one warfighter or CCT. All distances are in inches, measured from the base." },
        { term: "2D10 or more dice", text: "Two dice are added together. Three or more are read die by die. The unit card tells you which." },
        { term: "Modifiers", text: "Apply to the roll. On multi-die rolls they are spread across the dice. See the book for how." },
        { term: "Staggered", text: "A staggered unit is out of action for the rest of the turn and stands up at Cleanup." }
      ]
    },
    {
      id: "attacks",
      title: "Attacking",
      kicker: "Hit, save, stagger or die",
      pages: "48-53",
      items: [
        { term: "Sector of fire", text: "Each unit fires into a sector set by its facing. Check it with the Radial Effect Template." },
        { term: "Direct or Obstructed", text: "Micro-terrain on the line makes an attack Obstructed. The unit card gives a number for each." },
        { term: "Order of play", text: "Attack roll, then the target's save roll if it has one. The result is a kill, a stagger or no effect." },
        { term: "Munition targets", text: "Munitions are destroyed by results that would stagger a unit." }
      ]
    },
    {
      id: "airspace",
      number: 1,
      title: "Airspace Phase",
      kicker: "Munitions and Emplacements fight first",
      pages: "54-55, 64-65",
      lead: "No ground unit activates. Munitions and Emplacements fight it out before anyone moves.",
      items: [
        { term: "Placing Munitions", text: "The Assaulting Player rolls to see how many EP of Munitions enter the Airspace this turn." },
        { term: "Alternate", text: "Players take turns activating one Munition and naming its target. Passing ends your activations this phase." },
        { term: "Targets", text: "Without an ISR UAS or a Pusher, Munitions can only go after Emplacements and other Munitions." },
        { term: "Interception", text: "The other player can try to intercept with Emplacements or their own Munitions. The Munition then rolls its save." },
        { term: "Kinetic", text: "Kinetic Munitions are discarded after use." }
      ]
    },
    {
      id: "base-of-fire",
      number: 2,
      title: "Base of Fire Phase",
      kicker: "Static shooting",
      pages: "64-65",
      lead: "The Assaulting Player starts. Alternate activating one unit at a time. Units shoot without moving or turning.",
      items: [
        { term: "Bonus", text: "Attacks in this phase are easier. Check the modifier in the book." },
        { term: "ACT chit", text: "A unit that activates takes an ACT chit and is done for the phase." },
        { term: "Frag", text: "Some units can place a Frag chit instead of attacking. It goes off in the Finishing Phase." }
      ]
    },
    {
      id: "maneuver",
      number: 3,
      title: "Maneuver Phase",
      kicker: "Moving costs you",
      pages: "66-67",
      lead: "The active unit moves up to its range and can attack at any point during the move, then takes its ACT chit.",
      items: [
        { term: "Crossing cover", text: "Once per activation a unit can try to cross a piece of micro-terrain. It rolls, and a failure ends the activation." },
        { term: "Reaction Fire", text: "Entering an adversary's sector of fire can draw Reaction Fire from a unit without an ACT chit. It fires first at a penalty and takes an ACT chit." },
        { term: "A choice", text: "Reaction Fire is never forced. A player who has passed can still use it." },
        { term: "UAS indoors", text: "Trace a UAS's path through doors and windows to see who can fire at it." }
      ]
    },
    {
      id: "finishing",
      number: 4,
      title: "Finishing Phase",
      kicker: "Grenades and close fights",
      pages: "66-67",
      items: [
        { term: "Frag chits first", text: "Every Frag chit goes off. Use the Radial Effect Template for where each grenade lands." },
        { term: "Finishing attacks", text: "Then, starting with the Assaulting Player, units close to an adversary make one more attack and drop their ACT chit." },
        { term: "Touching bases", text: "Units in base contact can make a Finishing attack even with an ACT chit." }
      ]
    },
    {
      id: "cleanup",
      number: 5,
      title: "Cleanup",
      kicker: "End of the turn",
      pages: "66-67",
      items: [
        { term: "Reset", text: "Remove ACT chits, stand staggered units up and reset doors and windows as the book describes." },
        { term: "Turn counter", text: "Advance the counter. A contract lasts five turns." },
        { term: "Winning", text: "The Assaulting Player wins by meeting the Success Criteria in time. The defender wins by stopping it." }
      ]
    },
    {
      id: "structures",
      title: "Structures and explosions",
      kicker: "Walls break",
      pages: "50-51",
      items: [
        { term: "Wall segments", text: "Walls break one segment at a time. Broken segments become micro-terrain, doors become open ground." },
        { term: "Doors and windows", text: "All start closed. Defenders can open them." },
        { term: "Blasts", text: "Explosions have a radius from the point of impact. Walls block them unless the wall is the point of impact." },
        { term: "Stairs and collapse", text: "Stairwells connect levels for fire and blasts. Upper floors can collapse if enough walls go." }
      ]
    },
    {
      id: "cct",
      title: "Collaborative Combat Troops",
      kicker: "Robots with modules",
      pages: "54-55, 78-79, 84-85",
      items: [
        { term: "Chassis and modules", text: "A CCT is a chassis plus one module per slot. The builder checks slots and movement for you." },
        { term: "ACT chits", text: "The chassis and each weapon module take ACT chits separately." },
        { term: "Damage", text: "A failed save can knock out a module. Roll on the Load-Out Table to see which." },
        { term: "Breacher Prime", text: "Every CCT can breach an adjacent wall." }
      ]
    },
    {
      id: "contracts",
      title: "Operational Contracts",
      kicker: "Setting up a game",
      pages: "60-65",
      items: [
        { term: "Roll off", text: "The winner picks Assault or Defense, then the roll sets the Success Criteria." },
        { term: "Forces", text: "300 CP of units each, plus CCT. The defender takes Emplacements and defensive Munitions, the assaulter a Munitions reserve. The builder applies the limits." },
        { term: "Intervention", text: "Both players pick a hand of 3 Intervention cards in secret." },
        { term: "Success Criteria", text: "Positive Control, Shaping Objective, Ground Control, Kill Web and All Domain. Each changes what the assaulter must do. See the book for the details." }
      ]
    },
    {
      id: "campaign",
      title: "Campaign",
      kicker: "Three Marine Contingency Platforms",
      pages: "70-71",
      items: [
        { term: "Goal", text: "Fight over three platforms across a series of Pulses. Hold the majority to win." },
        { term: "Pulses", text: "Spearhead first, then the winner of each contract picks a Seizure or a Stand-Off Strike." },
        { term: "Sublevel Clearance", text: "A smaller interior fight at 200 CP with no Airspace. It can follow a Seizure." },
        { term: "Rapid Dragon Reserves", text: "Each side has a limited stock of Munitions for the whole campaign." }
      ]
    }
  ],

  war: "In 2046 the contested aftermath of the 72-Hour War seethes. China and the United States fought an all-domain air-sea battle, an autonomous US weapon called EVERGREEN gutted Chinese infrastructure, and the extrasolar object Colossus came down on the region as asteroid fragments and a tsunami. The storm Paracletus now sits over the South Pacific and Indian Ocean, and the wrecks inside it hold valuable minerals from Colossus. A grudging armistice holds between the states, so private military contractors fight over the Marine Contingency Platforms along the storm wall. Neither war nor peace, it is the Near Present.",

  blocs: [
    { name: "Anchorage", factions: ["anchorage"], note: "A US Navy contractor. Its Multi-Function Response Teams are built to reach and seize contested infrastructure." },
    { name: "Hankou", factions: ["hankou"], note: "A Chinese maritime company with PNLAN backing. Its teams work in pairs of SPEAR teams with CCT attached." }
  ],

  restriction: {
    title: "One force per side",
    text: "Each side fields a single faction. There are no allies, so everyone on your side is Anchorage or everyone is Hankou."
  }
};
