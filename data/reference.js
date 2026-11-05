/*
 * Quick reference and Factions page content.
 *
 * Plain-English summaries of the Core Book rules. Edit freely; the app renders
 * whatever is here. Each section has a title, an optional kicker line, and items
 * of { term, text }. Page numbers are in the Rules index.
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
      items: [
        { term: "Units and distances", text: "A unit is one warfighter or CCT on a 25mm or 32mm base. All distances are in inches." },
        { term: "2D10 rolls", text: "Add both dice and compare the sum to the card." },
        { term: "3 or more dice", text: "Check each die on its own. Attack stats on the card are per die." },
        { term: "Modifiers", text: "Add or subtract from the roll. On a multi-die attack, spread the modifier across the dice." },
        { term: "Staggered", text: "A staggered unit cannot activate for the rest of the turn, auto-fails saves, and cannot be targeted through micro-terrain. It stands up at cleanup." }
      ]
    },
    {
      id: "attacks",
      title: "Attacking",
      kicker: "Hit, save, stagger or die",
      items: [
        { term: "Sector of fire", text: "Your sector runs from 90 degrees left to 45 degrees right of your hips. Friendly units do not block it. Adversary units do." },
        { term: "Direct or Obstructed", text: "A line that crosses micro-terrain is Obstructed. Micro-terrain touching your own base is ignored when you attack." },
        { term: "2D10 attack", text: "Compare the sum to the Direct or Obstructed number. 20+ kills with no save." },
        { term: "3+ dice attack", text: "Count hits. 1 or fewer is nothing. 2 hits stagger with no save. 3 or 4 is a normal hit and the target rolls a save. 5 hits is a headshot, a kill with no save. On a staggered or save-less target, 2 or more hits kill." },
        { term: "Saves", text: "Roll the target's save. Over the kill number staggers, kill number or less kills. 20+ leaves it unaffected." },
        { term: "Munition targets", text: "A hit that would stagger a Munition destroys it." }
      ]
    },
    {
      id: "airspace",
      number: 1,
      title: "Airspace Phase",
      kicker: "Munitions and Emplacements fight first",
      lead: "No ground unit activates in this phase. It runs Munitions against Emplacements and each other.",
      items: [
        { term: "EP roll", text: "At the start of each Airspace Phase the Assaulting Player rolls 2D10 x 10 and places that many EP of Munitions in the Airspace, from a pool of up to 400 EP for the game." },
        { term: "Alternating Munitions", text: "Players alternate activating one Munition and naming its target. Passing stops you activating more this phase." },
        { term: "Targets", text: "Without an ISR UAS or a unit with Pusher, Munitions can only hit Emplacements and other Munitions. With one, they can also hit units and points in the Target Area." },
        { term: "Interception", text: "The other player can try to intercept with Emplacements and Munitions. If the intercept hits, the Munition rolls a save. If it saves, the attack continues." },
        { term: "Emplacements", text: "Each Emplacement can target an activated Munition once. Using one gains an ACT chit and it is done for the turn, unless it has ammo to spend." },
        { term: "Kinetic", text: "Kinetic Munitions are discarded after use, hit or miss." },
        { term: "Reaction Fire", text: "Exterior units, or units within 1 in. of a door or window, can Reaction Fire at a Munition attacking the Target Area." }
      ]
    },
    {
      id: "base-of-fire",
      number: 2,
      title: "Base of Fire Phase",
      kicker: "Static shooting",
      lead: "Starting with the Assaulting Player, alternate activating one unit. The unit cannot move or rotate.",
      items: [
        { term: "+1 to every die", text: "Every attack in this phase gets +1 per die, including attacks from Intervention cards." },
        { term: "ACT chit", text: "A unit that activates gains an ACT chit and cannot activate again in this phase." },
        { term: "Other actions", text: "Units with no target can still use abilities and Intervention cards that work in this phase." },
        { term: "Frag", text: "Place a Frag chit within 13 in. instead of attacking. It goes off in the Finishing Phase." }
      ]
    },
    {
      id: "maneuver",
      number: 3,
      title: "Maneuver Phase",
      kicker: "Moving costs you",
      lead: "The active unit moves up to its range from any edge of its base, and can attack at any point in the move. It gains its ACT chit when you say it is done.",
      items: [
        { term: "Gaps", text: "Movement needs a gap at least 1 in. wide, or 1.25 in. for the Anchorage CCT." },
        { term: "Cover", text: "Once per activation, cross one micro-terrain feature up to 2 in. long. Roll 2D10: 10+ you keep moving, 9 or less you stagger on the far side and your activation ends. You cannot attack while crossing." },
        { term: "Reaction Fire", text: "If you enter, or start in, the sector of fire of an adversary with no ACT chit, they may fire first at -3. On 2D10 the -3 comes off the sum. On 5D10 spread 3 across the dice. They gain an ACT chit, hit or miss." },
        { term: "It is a choice", text: "Units are never forced to Reaction Fire. A player who has passed can still Reaction Fire." },
        { term: "UAS indoors", text: "UAS can open doors and windows for infantry. Work out the path of the UAS to see who can Reaction Fire at it." },
        { term: "Reaction Fire at UAS", text: "Exterior units can Reaction Fire at an FPV called into the Target Area, using a Direct roll. An interior target can fire back with an Obstructed roll." }
      ]
    },
    {
      id: "finishing",
      number: 4,
      title: "Finishing Phase",
      kicker: "Grenades and close fights",
      items: [
        { term: "Frag chits", text: "First, every Frag chit detonates. Centre the Radial Effect Template, roll 1D10 for where the grenade lands, and resolve a 2 in. blast. A wall or micro-terrain between the chit and the landing point means the blast happens on the chit's side." },
        { term: "Finishing attacks", text: "Starting with the Assaulting Player, alternate activating units that have an adversary in sector of fire within 3 in. They attack, and their ACT chit is removed." },
        { term: "Touching bases", text: "A unit touching an adversary's base can be activated for a Finishing attack even with ACT chits." }
      ]
    },
    {
      id: "cleanup",
      number: 5,
      title: "Cleanup",
      kicker: "End of the turn",
      items: [
        { term: "Reset", text: "Remove all ACT chits. Stand staggered units up, facing as you like. Seal intact doors and windows with no defender in range." },
        { term: "Turn counter", text: "Advance the counter and start the next Airspace Phase. When it passes 5 turns, the contract is over." },
        { term: "Success", text: "The Assaulting Player wins by meeting the Success Criteria in time. The Defending Player wins by stopping that." }
      ]
    },
    {
      id: "structures",
      title: "Structures and explosions",
      kicker: "Walls break",
      items: [
        { term: "Wall segments", text: "Walls are individually destructible. A destroyed segment becomes micro-terrain, except doors, which become open ground." },
        { term: "Doors and windows", text: "All are treated as closed. A door or window a defender opens stays open until the end of the turn." },
        { term: "Blast radius", text: "A blast is stated as a radius. Walls block it unless they are at the point of impact, where the segment is destroyed and the blast goes through." },
        { term: "Stairs", text: "A unit in a stairwell is in the sectors of fire of both levels. Explosions in a stairwell hit both levels." },
        { term: "Collapse", text: "If a multi-level structure loses too many wall segments (see the book for the threshold), its upper levels are removed and units there roll saves." },
        { term: "Placement", text: "A unit whose base cannot fit through a doorway cannot be placed inside that structure." }
      ]
    },
    {
      id: "cct",
      title: "Collaborative Combat Troops",
      kicker: "Robots with modules",
      items: [
        { term: "Chassis and modules", text: "A CCT is a chassis plus modules. One module per slot, and the slot must match the module's location." },
        { term: "ACT chits", text: "The chassis gains an ACT chit when it moves in the Maneuver Phase. Weapon modules gain ACT chits when they attack. Other modules gain them as their text says." },
        { term: "Damage", text: "When a CCT fails a save it may take damage. Roll 2D10 on the Stagger Roll and remove that module from the Load-Out Table for the rest of the contract." },
        { term: "Staggered CCT", text: "A CCT is pushed 1 in. in a 1D10 direction using the template, destroying any wall it overlaps. It does not stay staggered and can save and activate normally." },
        { term: "Heavy CCT", text: "Heavier front armor means better saves in the front arc. Hits from outside the arc, and from Munitions, roll standard 2D10 saves. Heavy CCT use 32mm bases." },
        { term: "Breacher Prime", text: "Every CCT can spend 2 in. of movement to breach an adjacent wall, with a 5 in. blast on the far side." },
        { term: "Movement", text: "Each module can reduce movement range, which the force builder adds up for you." }
      ]
    },
    {
      id: "contracts",
      title: "Operational Contracts",
      kicker: "Setting up a game",
      items: [
        { term: "Roll off", text: "Roll 1D10. The winner picks Assault or Defense. Match the winner's roll to the Success Criteria Table. The high roller can re-roll once to pick a different one." },
        { term: "Table", text: "The Target Area is 42 x 26 in. The Defending Player picks it and declares a Strongpoint, a structure that can be occupied." },
        { term: "Ground forces", text: "Each player takes 300 CP of units and their CCT: one for Anchorage, two for Hankou. The defender deploys anywhere in the Target Area. The assaulter deploys within 6 in. of the far edge, or at an HLZ." },
        { term: "Enabler Points", text: "The defender takes up to 200 EP of Emplacements and Munitions, never Offensive Munitions. The assaulter has up to 400 EP of Munitions in reserve." },
        { term: "Intervention", text: "Both players pick 3 Intervention cards in secret." },
        { term: "Positive Control", text: "Rolls 1, 5, 8. Enter the Strongpoint, clear it of defenders, and keep at least one unit inside before time runs out." },
        { term: "Shaping Objective", text: "Rolls 3, 6. Hold a designated structure empty of defenders over two Finishing Phases to switch off Emplacements. Positive Control still applies." },
        { term: "Ground Control", text: "Rolls 2, 7. The defender designates a structure. Clear it at the end of a Finishing Phase to lock doors and windows for defenders. Positive Control still applies." },
        { term: "Kill Web", text: "Rolls 4, 9. Clear the Target Area of 150 CP of defenders and at least one defender CCT. Positive Control does not apply." },
        { term: "All Domain", text: "Roll 0. Hold one of two defender-chosen structures for a full turn and have it clear of adversaries in the Finishing Phase. Positive Control does not apply." }
      ]
    },
    {
      id: "campaign",
      title: "Campaign",
      kicker: "Three Marine Contingency Platforms",
      items: [
        { term: "Goal", text: "Each player holds one platform and the third is contested. The campaign ends when one player holds all three, or after six Pulses. The majority holder wins." },
        { term: "Pulse", text: "The player who won the last contract is the Active Player and chooses the next: a Seizure or a Stand-Off Strike." },
        { term: "Spearhead", text: "The first Pulse. Fought on All Domain for the contested platform, using Rapid Dragon Reserves only. The winner places the platform's Emplacements." },
        { term: "Seizure", text: "Uses Positive Control, Shaping Objective, Ground Control or Kill Web. If the Active Player wins, both roll 2D10 to see whether a Sublevel Clearance follows." },
        { term: "Sublevel Clearance", text: "26 x 26 in. table, 200 CP each, no Munitions, Emplacements or Airspace Phases. Positive Control. No Frag, door charges or recoilless rifles. Breacher, Frag and Grenadier units cut through walls with a torch at 5 in. of movement and no blast." },
        { term: "Stand-Off Strike", text: "Airspace only. The Active Player commits 200 EP and rolls 2D10 x 10 for Munitions in the Airspace. They can only hit Emplacements and Munitions. It cannot be done twice in a row." },
        { term: "Rapid Dragon Reserves", text: "Each side has 1000 EP of Munitions, 32 at most. Munitions used are gone for the campaign." },
        { term: "Platform Emplacements", text: "Up to 3 per platform, one of each type, at no EP cost. Campaign-only: Palletized VLS and Distributed Fires Control System." }
      ]
    }
  ],

  war: "In 2046 the contested aftermath of the 72-Hour War seethes. China and the United States fought an all-domain air-sea battle, an autonomous US weapon called EVERGREEN gutted Chinese infrastructure, and the extrasolar object Colossus came down on the region as asteroid fragments and a tsunami. The storm Paracletus now sits over the South Pacific and Indian Ocean, and the wrecks inside it hold valuable minerals from Colossus. A grudging armistice holds between the states, so private military contractors fight over the Marine Contingency Platforms along the storm wall. Neither war nor peace, it is the Near Present.",

  blocs: [
    { name: "Anchorage", factions: ["anchorage"], note: "A US Navy contractor. Its forces are Multi-Function Response Teams of 9 Scouts and a CCT, built to reach and seize contested infrastructure." },
    { name: "Hankou", factions: ["hankou"], note: "A Chinese maritime company with PNLAN backing. Its teams are 9 warfighters in two SPEAR teams with a CCT permanently attached." }
  ],

  restriction: {
    title: "One force per side",
    text: "Each side fields a single faction. There are no allies, so everyone on your side is Anchorage or everyone is Hankou."
  }
};
