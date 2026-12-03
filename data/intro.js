/*
 * Introduction page content.
 *
 * A short orientation for people who have never played: what the game is,
 * what the war is about, and how a game runs. Written in plain English as a
 * summary, not a copy of the Core Book.
 *
 *   lead       one or two sentences under the page title
 *   sections   shown in order. Each has:
 *                id, title, kicker (optional)
 *                paras   paragraphs of text (optional)
 *                items   [{ term, text }] shown as a list of definitions (optional)
 *                steps   [{ title, text, items? }] shown as numbered steps (optional)
 *                blocs   true to show the two sides with their factions (optional)
 *                next    [{ view, label, text }] buttons to other pages (optional)
 *   factions   one line per faction id, used by the blocs section
 *
 * Run `node tools/validate-data.mjs` after editing.
 */
window.NEARPRESENT_INTRO = {
  lead: "NearPresent is a tabletop close combat game of private military teams fighting over storm-wrecked platforms. This page covers what the game is, who is fighting and why, and how a game plays out. It takes about five minutes to read.",

  sections: [
    {
      id: "game",
      title: "What the game is",
      kicker: "Small teams, robots and drones",
      paras: [
        "Each player commands a Multi-Function Response Team: a dozen or so warfighters and one or two Collaborative Combat Troops (CCT), which are fighting robots. Units are single models on 25mm or 32mm bases.",
        "Players alternate activating one unit at a time, so nobody sits and waits. Whatever you do, your opponent gets to answer, and a unit that moves into an enemy's sector of fire can be shot before it acts.",
        "There are no hit points. A hit either kills a unit or, if it has a save roll, gives it a chance to survive staggered. Dice are D10s, and you roll a lot of them."
      ],
      items: [
        { term: "Core Book", text: "The one rulebook. This site is a helper and does not replace it." },
        { term: "Units and CCT", text: "Ground units cost Capability Points (CP). CCT cost no CP but are limited in number, and you choose their modules." },
        { term: "Munitions and Emplacements", text: "Missiles, drones, and the air defenses that shoot at them. They cost Enabler Points (EP) and fight in the Airspace Phase before the ground units move." },
        { term: "Intervention cards", text: "A hand of 3 one-use cards for tricks like Pop Smoke or a second Base of Fire Phase." }
      ]
    },
    {
      id: "war",
      title: "The war",
      kicker: "2046: neither war nor peace",
      paras: [
        "The 72-Hour War ended in a stalemate. A US-built AI weapon crippled Chinese infrastructure, a huge object called Colossus fell on the region, and a permanent cyclone named Paracletus now sits over the South Pacific and Indian Ocean.",
        "The wrecks and drowned cities inside the storm hold valuable minerals. State navies are worn down, so private military contractors fight for the few Marine Contingency Platforms that survive along the storm wall. Machines are hard to replace and people are cheap, so each side tries to seize infrastructure rather than wreck it."
      ]
    },
    {
      id: "sides",
      title: "Who is fighting",
      kicker: "Two contractors",
      blocs: true
    },
    {
      id: "play",
      title: "How a game plays out",
      kicker: "Five turns, four phases",
      steps: [
        {
          title: "Set up the contract",
          text: "Roll off. The winner picks Assault or Defense, and the Success Criteria come from a roll on the table. Each side takes 300 CP of units plus its CCT. The defender also takes up to 200 EP of Emplacements and Munitions, and the assaulter has up to 400 EP of Munitions in reserve."
        },
        {
          title: "Airspace Phase",
          text: "Munitions and Emplacements fight. The assaulter rolls for how many EP of Munitions enter the Airspace this turn. Missiles and drones aim at air defenses, and an ISR UAS or a Pusher unit lets them hit the ground."
        },
        {
          title: "Base of Fire Phase",
          text: "Units alternate shooting from where they stand. They get a bonus for standing still, but cannot move or turn."
        },
        {
          title: "Maneuver Phase",
          text: "Units alternate moving and shooting. Walking into an enemy sector of fire invites Reaction Fire, so cover, doors and breaching matter."
        },
        {
          title: "Finishing Phase",
          text: "Frag grenades go off, then units close to an enemy make a last attack. Cleanup follows and the next turn begins.",
          items: [
            { term: "Winning", text: "The assaulter wins by meeting the Success Criteria, usually by clearing the Strongpoint, before the fifth turn ends. The defender wins by stopping that." },
            { term: "Campaign", text: "A series of contracts over three platforms, with limited Munitions that run out." }
          ]
        }
      ]
    },
    {
      id: "next",
      title: "Where next",
      kicker: "Build a force",
      next: [
        { view: "starters", label: "Starter forces", text: "Ready-made forces for each side." },
        { view: "build", label: "Build a force", text: "Pick units, CCT modules, Munitions and cards." },
        { view: "reference", label: "Quick reference", text: "Turn order reminders with Core Book pages." },
        { view: "rules", label: "Rules index", text: "Find a rule in the Core Book." }
      ]
    }
  ],

  factions: {
    anchorage: "US Navy contractor. Scouts, a Systems Operator who calls in Munitions, and the heavy Hound CCT.",
    hankou: "Chinese maritime company. Marksmen, an automatic rifleman and two light ZQ44 CCT."
  }
};
