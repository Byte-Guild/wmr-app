// AUTOGENEROVÁNO skriptem scripts/build.ts z packs/ (wmr-rules, wmr-armies) – needitovat ručně.
import type { ArmiesPack, RulesPack } from "./types.ts";

export const BUNDLED_RULES: RulesPack = {
  "schema": 3,
  "type": "rules",
  "id": "wmr-rules",
  "name": "Warmaster Revolution – Rulebook",
  "channel": "stable",
  "version": "2.1.0-r4",
  "source": {
    "book": "Warmaster Revolution Rulebook",
    "version": "2.1.0"
  },
  "items": {
    "source": {
      "book": "Warmaster Revolution Rulebook",
      "version": "2.1.0",
      "page": 77
    },
    "maxPerHost": 1,
    "uniquePerArmy": true,
    "troopTypes": [
      "infantry",
      "cavalry",
      "chariot"
    ],
    "flyingAllowed": false,
    "items": [
      {
        "id": "item-battle-banner",
        "name": "Battle Banner",
        "kind": "standard",
        "variants": [
          {
            "label": "superior",
            "points": 30,
            "requires": {
              "attacksMin": 5
            }
          },
          {
            "label": "major",
            "points": 20,
            "requires": {
              "attacks": [
                3
              ]
            }
          },
          {
            "label": "minor",
            "points": 15,
            "requires": {
              "attacks": [
                2
              ]
            }
          }
        ],
        "host": [
          {
            "kind": "troop",
            "types": [
              "infantry",
              "cavalry",
              "chariot"
            ]
          }
        ],
        "summary": "Each stand of the unit gets +1 Attack in close combat. Whenever the unit loses a stand, roll a D6: on 1-3 the banner is lost.",
        "page": 77
      },
      {
        "id": "item-banner-of-shielding",
        "name": "Banner of Shielding",
        "kind": "standard",
        "variants": [
          {
            "label": "major",
            "points": 30,
            "requires": {
              "armour": [
                5
              ]
            }
          },
          {
            "label": "minor",
            "points": 20,
            "requires": {
              "armour": [
                6,
                null
              ]
            }
          }
        ],
        "host": [
          {
            "kind": "troop",
            "types": [
              "infantry",
              "cavalry",
              "chariot"
            ]
          }
        ],
        "summary": "The unit's Armour is one step better (5+ becomes 4+ and so on). Whenever the unit loses a stand, roll a D6: on 1-3 the banner is lost.",
        "page": 77
      },
      {
        "id": "item-banner-of-fortitude",
        "name": "Banner of Fortitude",
        "kind": "standard",
        "points": 30,
        "host": [
          {
            "kind": "troop",
            "types": [
              "infantry",
              "cavalry",
              "chariot"
            ],
            "hits": [
              3
            ]
          }
        ],
        "summary": "Each stand of the unit has +1 Hit. Whenever the unit loses a stand, roll a D6: on 1-3 the banner is lost.",
        "page": 77
      },
      {
        "id": "item-banner-of-steadfastness",
        "name": "Banner of Steadfastness",
        "kind": "standard",
        "variants": [
          {
            "label": "superior",
            "points": 15,
            "requires": {
              "armour": [
                4
              ]
            }
          },
          {
            "label": "major",
            "points": 10,
            "requires": {
              "armour": [
                5
              ]
            }
          },
          {
            "label": "minor",
            "points": 5,
            "requires": {
              "armour": [
                6,
                null
              ]
            }
          }
        ],
        "host": [
          {
            "kind": "troop",
            "types": [
              "infantry",
              "cavalry",
              "chariot"
            ]
          }
        ],
        "summary": "In each turn one shooting hit that gets past the unit's armour is ignored, magic hits in the Shooting phase included. Whenever the unit loses a stand, roll a D6: on 1-3 the banner is lost.",
        "page": 77
      },
      {
        "id": "item-banner-of-fortune",
        "name": "Banner of Fortune",
        "kind": "standard",
        "variants": [
          {
            "label": "superior",
            "points": 15,
            "requires": {
              "attacksMin": 5
            }
          },
          {
            "label": "major",
            "points": 10,
            "requires": {
              "attacks": [
                3
              ]
            }
          },
          {
            "label": "minor",
            "points": 5,
            "requires": {
              "attacks": [
                2
              ]
            }
          }
        ],
        "host": [
          {
            "kind": "troop",
            "types": [
              "infantry",
              "cavalry",
              "chariot"
            ]
          }
        ],
        "summary": "Once per game the player may re-roll all the unit's Attack dice in the Shooting or Combat phase, bonus attacks included. All dice must be re-rolled, even those that scored hits.",
        "page": 77
      },
      {
        "id": "item-sword-of-destruction",
        "name": "Sword of Destruction",
        "kind": "weapon",
        "points": 10,
        "host": [
          {
            "kind": "troop",
            "types": [
              "infantry",
              "cavalry",
              "chariot"
            ]
          },
          {
            "kind": "character"
          }
        ],
        "summary": "One enemy unit touching the bearer must re-roll one successful Armour roll in each round of combat. Only one enemy unit is affected.",
        "page": 78
      },
      {
        "id": "item-sword-of-fate",
        "name": "Sword of Fate",
        "kind": "weapon",
        "points": 5,
        "host": [
          {
            "kind": "troop",
            "types": [
              "infantry",
              "cavalry",
              "chariot"
            ]
          },
          {
            "kind": "character"
          }
        ],
        "summary": "In the first round of the unit's first combat one stand gets +1 Attack (+1 in total, not per stand). Works once per game.",
        "page": 78
      },
      {
        "id": "item-sword-of-cleaving",
        "name": "Sword of Cleaving",
        "kind": "weapon",
        "points": 10,
        "host": [
          {
            "kind": "troop",
            "types": [
              "infantry",
              "cavalry",
              "chariot"
            ]
          },
          {
            "kind": "character"
          }
        ],
        "summary": "The unit may re-roll one unsuccessful Attack die in each round of combat.",
        "page": 78
      },
      {
        "id": "item-sword-of-might",
        "name": "Sword of Might",
        "kind": "weapon",
        "points": 10,
        "host": [
          {
            "kind": "troop",
            "types": [
              "infantry",
              "cavalry",
              "chariot"
            ]
          },
          {
            "kind": "character"
          }
        ],
        "summary": "One stand of the unit gets +1 Attack, like a character bonus (+1 in total, not per stand).",
        "page": 78
      },
      {
        "id": "item-crown-of-command",
        "name": "Crown of Command",
        "kind": "device",
        "points": 70,
        "host": [
          {
            "kind": "character",
            "roles": [
              "general"
            ]
          }
        ],
        "summary": "The General issues his first order each turn against an unmodified Command of 10, with no penalties. If that first order fails (an 11 or 12), the Crown stops working.",
        "page": 78
      },
      {
        "id": "item-helm-of-dominion",
        "name": "Helm of Dominion",
        "kind": "device",
        "points": 40,
        "host": [
          {
            "kind": "character",
            "roles": [
              "general"
            ]
          }
        ],
        "summary": "The General has +1 Command (maximum 10) for one turn of the battle, announced at the start of that turn.",
        "page": 78
      },
      {
        "id": "item-orb-of-majesty",
        "name": "Orb of Majesty",
        "kind": "device",
        "points": 30,
        "host": [
          {
            "kind": "character",
            "roles": [
              "general"
            ]
          }
        ],
        "summary": "Once per game the General may re-roll one failed Command test of his own as if his Command were 8 (usual modifiers; the failed roll does not count as a penalty). Not usable by Dark Elf and High Elf Generals.",
        "page": 78,
        "excludeArmies": [
          "dark-elves",
          "high-elves"
        ]
      },
      {
        "id": "item-ring-of-magic",
        "name": "Ring of Magic",
        "kind": "device",
        "points": 30,
        "host": [
          {
            "kind": "character",
            "roles": [
              "wizard"
            ]
          }
        ],
        "summary": "Once per game the Wizard casts a spell on a roll of 2+. It cannot be combined with another item that gives a casting bonus.",
        "page": 78
      },
      {
        "id": "item-staff-of-spellbinding",
        "name": "Staff of Spellbinding",
        "kind": "device",
        "points": 30,
        "host": [
          {
            "kind": "character",
            "roles": [
              "wizard",
              "antimagic"
            ]
          }
        ],
        "summary": "When an enemy Wizard fails to cast a spell, he is spellbound on a D6 of 4+ and gets -1 on all later casting rolls. The Staff stops working after its first success, so it affects only one enemy Wizard.",
        "page": 78
      },
      {
        "id": "item-sceptre-of-sovereignty",
        "name": "Sceptre of Sovereignty",
        "kind": "device",
        "points": 20,
        "host": [
          {
            "kind": "character",
            "roles": [
              "general"
            ]
          }
        ],
        "summary": "The General may ignore one double-6 blunder on an order given by himself or another character; for another character the blunder may be rolled first before deciding. Not usable by Dark Elf and High Elf Generals.",
        "page": 78,
        "excludeArmies": [
          "dark-elves",
          "high-elves"
        ]
      },
      {
        "id": "item-scroll-of-dispelling",
        "name": "Scroll of Dispelling",
        "kind": "device",
        "points": 20,
        "host": [
          {
            "kind": "character",
            "roles": [
              "wizard",
              "antimagic"
            ]
          }
        ],
        "summary": "Once per game the bearer cancels an enemy spell that has just worked on a roll of 2+. A Runesmith may use it after a failed anti-magic roll.",
        "page": 78
      },
      {
        "id": "item-wand-of-power",
        "name": "Wand of Power",
        "kind": "device",
        "points": 10,
        "host": [
          {
            "kind": "character",
            "roles": [
              "wizard"
            ]
          }
        ],
        "summary": "Once per game the Wizard adds +1 to one casting roll, announced before rolling. A 1 still fails.",
        "page": 78
      },
      {
        "id": "item-rod-of-repetition",
        "name": "Rod of Repetition",
        "kind": "device",
        "points": 10,
        "host": [
          {
            "kind": "character",
            "roles": [
              "wizard"
            ]
          }
        ],
        "summary": "Once per game, after a spell has worked, the Wizard may immediately cast another spell (the same or a different one). With spells that already allow a bonus spell it caps casting at three spells per turn.",
        "page": 78
      }
    ]
  },
  "magic": {
    "source": {
      "book": "Warmaster Revolution Rulebook",
      "version": "2.1.0",
      "page": 76
    },
    "rules": [
      {
        "id": "wizards",
        "title": "Who casts spells",
        "summary": "Only Wizards cast spells; the term covers every kind of spellcaster such as shamans, mages, sorcerers and liche priests. Each army has its own list of spells in the Armies book.",
        "page": 76
      },
      {
        "id": "casting",
        "title": "Casting a spell",
        "summary": "In his own Shooting phase each Wizard may cast one spell from his army's list, even while joined to a unit that is in combat. The target must be within the spell's range, but unlike shooting it does not have to be the closest enemy. The Wizard sees all round, though stands and terrain block his view as usual.",
        "page": 76
      },
      {
        "id": "casting-roll",
        "title": "Casting roll",
        "summary": "Name the target and roll one D6: score the spell's casting value or more (usually 4+, 5+ or 6+) and it works as described, otherwise nothing happens. Whatever the modifiers, a 1 always fails and a 6 always succeeds.",
        "page": 76
      },
      {
        "id": "same-spell-once",
        "title": "Same spell once per turn",
        "summary": "A unit can be affected by the same spell only once per turn. It counts as affected when the spell was cast successfully, was not dispelled or anti-magicked and was resolved on it, even if it caused no damage. Spells that strike everything along a line or in an area affect each unit there, so a second Ball of Flame crossing the same unit that turn is ignored for it.",
        "page": 76
      },
      {
        "id": "characters",
        "title": "Characters as targets",
        "summary": "Characters cannot be singled out as targets of spells, just as they cannot be shot at or attacked on their own.",
        "page": 60
      }
    ]
  },
  "aids": {
    "source": {
      "book": "Warmaster Revolution Rulebook",
      "version": "2.1.0"
    },
    "overview": [
      {
        "id": "aid-turn",
        "title": "The turn",
        "page": 11,
        "lines": [
          {
            "id": "players",
            "text": "Players take turns. In your turn you go through three phases in order: Command, Shooting and Combat."
          },
          {
            "id": "end",
            "text": "The battle ends after the agreed number of turns, when a player concedes, or when an army has to withdraw."
          }
        ]
      },
      {
        "id": "aid-command",
        "title": "Command phase",
        "page": 12,
        "lines": [
          {
            "id": "initiative",
            "text": "First, units within 20 cm of the enemy may use initiative: they must charge or evade the closest visible enemy. A unit that used initiative cannot take orders this turn."
          },
          {
            "id": "order-roll",
            "text": "Other units move only by orders. To give an order roll 2D6: equal to or under the character's Command value succeeds."
          },
          {
            "id": "penalties",
            "text": "-1 to Command for each full 20 cm to the unit, for each further order to the same unit, if enemy is within 20 cm of the unit, if the unit is in dense terrain, and per casualty (lost stand)."
          },
          {
            "id": "failure",
            "text": "A failed order ends orders from that character. If the General fails, no other character may give orders this turn."
          },
          {
            "id": "brigades",
            "text": "Up to four touching units can be ordered together as a brigade. A unit can take up to three orders from the same character."
          },
          {
            "id": "characters",
            "text": "At the end of the phase characters move up to 60 cm (flyers 100 cm) without an order."
          }
        ]
      },
      {
        "id": "aid-shooting",
        "title": "Shooting phase",
        "page": 26,
        "lines": [
          {
            "id": "target",
            "text": "Each unit shoots once at the closest visible enemy unit, usually up to 30 cm away."
          },
          {
            "id": "hits",
            "text": "Roll one dice per Attack: 4+ hits, 5+ against a defended target, 6+ against a fortified one. The target then rolls Armour for each hit."
          },
          {
            "id": "drive-back",
            "text": "The shooter rolls a dice per hit taken and drives the target back by the total. Any 6 confuses the unit; driven back further than its full pace move, it is destroyed."
          },
          {
            "id": "chargers",
            "text": "Hits on a charging unit carry over into the first round of combat and chargers are not driven back. Other unused hits are discarded at the end of the phase."
          }
        ]
      },
      {
        "id": "aid-combat",
        "title": "Combat phase",
        "page": 32,
        "lines": [
          {
            "id": "attacks",
            "text": "Roll the Attacks of every unit: 4+ hits (5+ defended, 6+ fortified), then Armour rolls."
          },
          {
            "id": "modifiers",
            "text": "Attack modifiers: +1 charging an enemy in the open, +1 more for a monster or chariot doing so, +1 pursuing (plus +1 per full 3 cm of pursuit), -1 against a terrifying enemy, -1 if enemy is on your flank or rear, -1 when confused."
          },
          {
            "id": "result",
            "text": "Compare hits; each supporting stand adds +1. On a draw both sides fall back. The loser retreats by the difference and the winner may pursue, hold or fall back."
          },
          {
            "id": "pursuit",
            "text": "A pursuit in the first round means another round is fought. Artillery and fortified troops never pursue."
          }
        ]
      },
      {
        "id": "aid-end",
        "title": "End of the battle",
        "page": 68,
        "lines": [
          {
            "id": "withdraw",
            "text": "An army withdraws when its General is slain or leaves the table for good, or when it has lost half of its units, rounded up (characters do not count; a unit reduced from three stands to one counts as half lost)."
          },
          {
            "id": "victory-points",
            "text": "Players score victory points for destroyed enemy units, characters and magic items, and half for units reduced from three or four stands to one. The most points wins; an army that withdraws cannot win."
          }
        ]
      }
    ],
    "tables": [
      {
        "id": "aid-scouting",
        "title": "Scouting",
        "page": 82,
        "when": "Optional way to deploy armies before the battle.",
        "valueLabel": "Points",
        "rows": [
          {
            "id": "flyers",
            "value": "3",
            "title": "Flyers",
            "text": "Flying units, flying characters or characters on a flying mount; Dwarf Rangers, Skaven Gutter Runners, Ogre Gorgers, Wood Elf Waywatchers."
          },
          {
            "id": "scouts",
            "value": "2",
            "title": "Scouts",
            "text": "Cavalry with Armour 6+; Ethereal Hosts, Warhounds, Huntsmen, Skirmishers, Beastmen Gor/Ungor deployed as ambushers; a non-flying General."
          },
          {
            "id": "patrols",
            "value": "1",
            "title": "Patrols",
            "text": "Cavalry with no Armour or Armour 5+; Skaven Rat Swarms, Lizardmen Skinks; a non-flying character with Command 8."
          }
        ],
        "notes": [
          {
            "id": "commit",
            "text": "Before the game each player marks on the army list which units and characters scout, and adds up their points."
          },
          {
            "id": "roll",
            "text": "Both players add 2D6 to their points. The higher total picks the table side and deploys the scouting units first (infiltrators and ambushers wait)."
          },
          {
            "id": "deploy",
            "text": "The lower total then deploys the whole army. The winner deploys the rest and takes the second turn."
          }
        ]
      },
      {
        "id": "aid-battle-length",
        "title": "Battle length",
        "page": 82,
        "when": "If you want a random length, roll before the battle.",
        "dice": "D6",
        "rows": [
          {
            "id": "short",
            "min": 1,
            "max": 2,
            "title": "5 turns",
            "text": "The battle lasts five turns."
          },
          {
            "id": "medium",
            "min": 3,
            "max": 4,
            "title": "6 turns",
            "text": "The battle lasts six turns."
          },
          {
            "id": "long",
            "min": 5,
            "max": 6,
            "title": "7 turns",
            "text": "The battle lasts seven turns."
          }
        ],
        "notes": [
          {
            "id": "variable",
            "text": "Alternative: from the end of turn 5 roll a dice after each turn; on 4+ the battle ends, and it always ends after turn 8."
          }
        ]
      },
      {
        "id": "aid-blunder",
        "title": "Blunder",
        "page": 61,
        "when": "A Wizard or Hero rolls 12 for an order. The order is not given and you roll on this table for the unit or brigade.",
        "dice": "D6",
        "rows": [
          {
            "id": "crazy",
            "min": 1,
            "max": 1,
            "title": "You must be crazy!",
            "text": "The unit gets -1 Command for the rest of the battle (in a brigade, one unit of your choice; the penalty stacks). It cannot move further this Command phase."
          },
          {
            "id": "thousands",
            "min": 2,
            "max": 3,
            "title": "Thousands of them!",
            "text": "With no visible enemy within a full pace move the unit just halts. Otherwise it moves by the shortest route out of full pace reach of every enemy (a brigade at the speed of its slowest unit) and halts."
          },
          {
            "id": "no-sense",
            "min": 4,
            "max": 5,
            "title": "No sense getting killed!",
            "text": "The unit or brigade does not move and cannot take any more orders this Command phase."
          },
          {
            "id": "at-them",
            "min": 6,
            "max": 6,
            "title": "Up and at them!",
            "text": "The unit moves its full pace towards the nearest visible enemy and charges it if it can; a brigade moves one unit at a time. Then it halts and takes no more orders this phase."
          }
        ],
        "notes": [
          {
            "id": "first-order",
            "text": "Even on a first order the free half pace move is lost."
          },
          {
            "id": "general",
            "text": "The General never blunders, but on his 12 the unit or brigade does not move at all."
          }
        ]
      },
      {
        "id": "aid-off-table",
        "title": "Leaving the table",
        "page": 25,
        "when": "A unit or character moves off the table edge (even partly), for example after a blunder or when driven back by shooting.",
        "dice": "D6",
        "modifier": {
          "label": "Each stand already lost",
          "step": -1,
          "max": 3
        },
        "rows": [
          {
            "id": "lost",
            "max": 0,
            "title": "Gone for good",
            "text": "It leaves and does not come back. It counts as destroyed."
          },
          {
            "id": "wandering",
            "min": 1,
            "max": 2,
            "title": "Wandering",
            "text": "It is off the table. At the start of your next turn, before initiative moves, roll on this table again."
          },
          {
            "id": "back-halt",
            "min": 3,
            "max": 4,
            "title": "Back, but halted",
            "text": "It returns at the point where it left and cannot move any further this turn."
          },
          {
            "id": "back",
            "min": 5,
            "title": "Back",
            "text": "It returns at the point where it left; if this happens at the start of a turn it moves as normal."
          }
        ],
        "notes": [
          {
            "id": "combat",
            "text": "A unit leaving the table because it retreated from combat is destroyed without a roll."
          },
          {
            "id": "formation",
            "text": "A returning unit keeps its formation and facing. Characters joined to the unit share its fate."
          },
          {
            "id": "general",
            "text": "If the General leaves and does not return straight away, his army withdraws."
          }
        ]
      }
    ]
  },
  "withdrawal": {
    "excludeKinds": [
      "character"
    ],
    "lossShare": 0.5,
    "title": "Break point",
    "summary": "At the start of the game count the units in your army; Generals, Wizards and Heroes do not count, even when they ride a monster or chariot. Once the army has lost half of that number, rounded up, it must withdraw and the game ends. A unit reduced from three stands to one counts as half a unit lost.",
    "page": 68
  },
  "translations": {
    "cs": {
      "language": "cs",
      "languageName": "Čeština",
      "name": "Warmaster Revolution – Pravidla",
      "withdrawal": {
        "title": "Bod zlomu",
        "summary": "Na začátku hry spočítej jednotky své armády; generál, čarodějové a hrdinové se nepočítají, ani když jedou na monstru nebo voze. Jakmile armáda ztratí polovinu tohoto počtu, zaokrouhleno nahoru, musí ustoupit a hra končí. Jednotka zredukovaná ze tří stojanů na jeden se počítá jako napůl ztracená."
      },
      "items": {
        "item-battle-banner": {
          "name": "Bitevní korouhev",
          "summary": "Každý stojan jednotky má +1 útok v boji zblízka. Kdykoli jednotka ztratí stojan, hoď K6: na 1–3 je korouhev ztracena."
        },
        "item-banner-of-shielding": {
          "name": "Korouhev ochrany",
          "summary": "Zbroj jednotky je o stupeň lepší (z 5+ je 4+ a tak dále). Kdykoli jednotka ztratí stojan, hoď K6: na 1–3 je korouhev ztracena."
        },
        "item-banner-of-fortitude": {
          "name": "Korouhev odolnosti",
          "summary": "Každý stojan jednotky má +1 zásah. Kdykoli jednotka ztratí stojan, hoď K6: na 1–3 je korouhev ztracena."
        },
        "item-banner-of-steadfastness": {
          "name": "Korouhev neochvějnosti",
          "summary": "V každém tahu se ignoruje jeden střelecký zásah, který projde zbrojí jednotky, včetně magických zásahů ve fázi střelby. Kdykoli jednotka ztratí stojan, hoď K6: na 1–3 je korouhev ztracena."
        },
        "item-banner-of-fortune": {
          "name": "Korouhev štěstěny",
          "summary": "Jednou za hru smí hráč přehodit všechny kostky útoků jednotky ve fázi střelby nebo boje, včetně bonusových útoků. Přehodit se musí všechny kostky, i ty, které zasáhly."
        },
        "item-sword-of-destruction": {
          "name": "Meč zkázy",
          "summary": "Jedna nepřátelská jednotka dotýkající se nositele musí v každém kole boje přehodit jeden úspěšný hod na zbroj. Ovlivněna je jen jedna nepřátelská jednotka."
        },
        "item-sword-of-fate": {
          "name": "Meč osudu",
          "summary": "V prvním kole prvního boje jednotky má jeden stojan +1 útok (celkem +1, ne na stojan). Funguje jednou za hru."
        },
        "item-sword-of-cleaving": {
          "name": "Meč rozetnutí",
          "summary": "Jednotka smí v každém kole boje přehodit jednu neúspěšnou kostku útoku."
        },
        "item-sword-of-might": {
          "name": "Meč síly",
          "summary": "Jeden stojan jednotky má +1 útok, jako bonus postavy (celkem +1, ne na stojan)."
        },
        "item-crown-of-command": {
          "name": "Koruna velení",
          "summary": "Generál vydává svůj první rozkaz v každém tahu proti nemodifikovanému velení 10, bez postihů. Pokud tento první rozkaz selže (11 nebo 12), koruna přestane fungovat."
        },
        "item-helm-of-dominion": {
          "name": "Přilba nadvlády",
          "summary": "Generál má na jeden tah bitvy +1 k velení (nejvýše 10), oznámí se na začátku tahu."
        },
        "item-orb-of-majesty": {
          "name": "Jablko majestátu",
          "summary": "Jednou za hru smí generál přehodit jeden svůj neúspěšný test velení, jako by měl velení 8 (běžné modifikátory; neúspěšný hod se nepočítá jako postih). Nesmějí použít generálové Temných elfů a Vznešených elfů."
        },
        "item-ring-of-magic": {
          "name": "Prsten magie",
          "summary": "Jednou za hru sešle čaroděj kouzlo na hod 2+. Nelze kombinovat s jiným předmětem, který dává bonus k sesílání."
        },
        "item-staff-of-spellbinding": {
          "name": "Hůl spoutání",
          "summary": "Když nepřátelskému čaroději nevyjde kouzlo, je na K6 4+ spoután a má −1 ke všem dalším hodům na sesílání. Hůl přestane fungovat po prvním úspěchu, takže ovlivní jen jednoho nepřátelského čaroděje."
        },
        "item-sceptre-of-sovereignty": {
          "name": "Žezlo svrchovanosti",
          "summary": "Generál smí ignorovat jeden přehmat (dvě šestky) u rozkazu, který vydal on nebo jiná postava; u jiné postavy se smí přehmat nejdřív hodit a pak rozhodnout. Nesmějí použít generálové Temných elfů a Vznešených elfů."
        },
        "item-scroll-of-dispelling": {
          "name": "Svitek rozptýlení",
          "summary": "Jednou za hru nositel zruší nepřátelské kouzlo, které právě uspělo, na hod 2+. Runový kovář ho smí použít po neúspěšném hodu proti magii."
        },
        "item-wand-of-power": {
          "name": "Hůlka moci",
          "summary": "Jednou za hru přičte čaroděj +1 k jednomu hodu na sesílání, oznámí se před hodem. Jednička stále selhává."
        },
        "item-rod-of-repetition": {
          "name": "Prut opakování",
          "summary": "Jednou za hru, poté co kouzlo uspěje, smí čaroděj ihned seslat další kouzlo (stejné nebo jiné). S kouzly, která už dovolují kouzlo navíc, je sesílání omezeno na tři kouzla za tah."
        }
      },
      "magic": {
        "rules": {
          "wizards": {
            "title": "Kdo sesílá kouzla",
            "summary": "Kouzla sesílají jen čarodějové; patří sem všechny druhy kouzelníků, např. šamani, mágové a kněží nemrtvých. Každá armáda má vlastní seznam kouzel v knize armád."
          },
          "casting": {
            "title": "Seslání kouzla",
            "summary": "Ve své fázi střelby smí každý čaroděj seslat jedno kouzlo ze seznamu své armády, i když je připojen k jednotce v boji. Cíl musí být v dosahu kouzla, ale na rozdíl od střelby nemusí jít o nejbližšího nepřítele. Čaroděj vidí na všechny strany, výhled mu ale jako obvykle blokují stojany a terén."
          },
          "casting-roll": {
            "title": "Hod na seslání",
            "summary": "Urči cíl a hoď K6: hodíš-li aspoň hodnotu seslání kouzla (obvykle 4+, 5+ nebo 6+), kouzlo působí podle popisu, jinak se nestane nic. Bez ohledu na modifikátory 1 vždy selže a 6 vždy uspěje."
          },
          "same-spell-once": {
            "title": "Stejné kouzlo jednou za tah",
            "summary": "Na jednotku smí v jednom tahu působit stejné kouzlo jen jednou. Zasažená je, když bylo kouzlo úspěšně sesláno, nebylo rozptýleno ani zrušeno antimagií a jeho účinek se na ní vyhodnotil, i když nezpůsobil žádnou škodu. Kouzla zasahující vše na čáře nebo v oblasti působí na každou jednotku v ní, takže druhá Ohnivá koule, která tutéž jednotku v tom tahu přetne, na ni už nepůsobí."
          },
          "characters": {
            "title": "Postavy jako cíl",
            "summary": "Postavy nelze zvolit za samostatný cíl kouzla, stejně jako na ně nelze samostatně střílet ani útočit."
          }
        }
      },
      "aids": {
        "overview": {
          "aid-turn": {
            "title": "Tah",
            "lines": {
              "players": "Hráči se střídají v tazích. Ve svém tahu projdeš tři fáze v tomto pořadí: velení, střelba a boj.",
              "end": "Bitva končí po dohodnutém počtu tahů, když se hráč vzdá, nebo když armáda musí ustoupit z bojiště."
            }
          },
          "aid-command": {
            "title": "Fáze velení",
            "lines": {
              "initiative": "Nejdřív smějí jednotky do 20 cm od nepřítele použít iniciativu: musí provést zteč na nejbližšího viditelného nepřítele, nebo před ním uhnout. Jednotka, která použila iniciativu, v tomto tahu nedostane rozkaz.",
              "order-roll": "Ostatní jednotky se pohybují jen na rozkaz. Na rozkaz hoď 2K6: hod rovný hodnotě velení postavy nebo nižší uspěje.",
              "penalties": "−1 k velení za každých celých 20 cm k jednotce, za každý další rozkaz téže jednotce, když je nepřítel do 20 cm od jednotky, když je jednotka v hustém terénu, a za každou ztrátu (ztracený stojan).",
              "failure": "Neúspěšný rozkaz ukončí rozkazy této postavy. Když neuspěje generál, v tomto tahu už nesmí rozkazovat žádná postava.",
              "brigades": "Až čtyři dotýkající se jednotky mohou dostat společný rozkaz jako brigáda. Jednotka smí od téže postavy dostat až tři rozkazy.",
              "characters": "Na konci fáze se postavy pohnou až o 60 cm (létající 100 cm) bez rozkazu."
            }
          },
          "aid-shooting": {
            "title": "Fáze střelby",
            "lines": {
              "target": "Každá jednotka střílí jednou na nejbližší viditelnou nepřátelskou jednotku, obvykle na vzdálenost až 30 cm.",
              "hits": "Za každý útok hoď kostkou: 4+ zasahuje, 5+ proti cíli v obraně, 6+ proti opevněnému. Cíl pak hází na zbroj za každý zásah.",
              "drive-back": "Střelec hodí kostkou za každý utržený zásah a zatlačí cíl o součet. Jakákoli šestka jednotku zmate; zatlačená dál, než je její plný pohyb, je zničena.",
              "chargers": "Zásahy na jednotku provádějící zteč se přenesou do prvního kola boje a taková jednotka se nezatlačuje. Ostatní nevyužité zásahy na konci fáze propadají."
            }
          },
          "aid-combat": {
            "title": "Fáze boje",
            "lines": {
              "attacks": "Hoď útoky všech jednotek: 4+ zasahuje (5+ v obraně, 6+ opevnění), pak hody na zbroj.",
              "modifiers": "Úpravy útoků: +1 při zteči na nepřítele v otevřeném terénu, další +1 pro monstrum nebo vůz, +1 při pronásledování (a +1 za každé celé 3 cm pronásledování), −1 proti děsivému nepříteli, −1 s nepřítelem v boku nebo týlu, −1 pro zmatenou jednotku.",
              "result": "Porovnejte zásahy; každý podpůrný stojan přidá +1. Při remíze obě strany couvnou. Poražený ustoupí o rozdíl a vítěz smí pronásledovat, stát, nebo couvnout.",
              "pursuit": "Pronásledování v prvním kole znamená další kolo boje. Dělostřelectvo a opevněné jednotky nikdy nepronásledují."
            }
          },
          "aid-end": {
            "title": "Konec bitvy",
            "lines": {
              "withdraw": "Armáda ustupuje, když její generál padne nebo natrvalo opustí stůl, nebo když ztratí polovinu jednotek, zaokrouhleno nahoru (postavy se nepočítají; jednotka zredukovaná ze tří stojanů na jeden se počítá jako napůl ztracená).",
              "victory-points": "Hráči získávají vítězné body za zničené nepřátelské jednotky, postavy a magické předměty a polovinu za jednotky zredukované ze tří nebo čtyř stojanů na jeden. Vyhrává více bodů; armáda, která ustoupila, vyhrát nemůže."
            }
          }
        },
        "tables": {
          "aid-scouting": {
            "title": "Průzkum",
            "when": "Volitelný způsob rozmístění armád před bitvou.",
            "valueLabel": "Body",
            "rows": {
              "flyers": {
                "title": "Letci",
                "text": "Létající jednotky, létající postavy nebo postavy na létajícím zvířeti; Dwarf Rangers, Skaven Gutter Runners, Ogre Gorgers, Wood Elf Waywatchers."
              },
              "scouts": {
                "title": "Zvědové",
                "text": "Jízda se zbrojí 6+; Ethereal Hosts, Warhounds, Huntsmen, Skirmishers, Beastmen Gor/Ungor rozmístění jako přepadové oddíly; nelétající generál."
              },
              "patrols": {
                "title": "Hlídky",
                "text": "Jízda bez zbroje nebo se zbrojí 5+; Skaven Rat Swarms, Lizardmen Skinks; nelétající postava s velením 8."
              }
            },
            "notes": {
              "commit": "Před hrou si každý hráč označí v soupisce jednotky a postavy na průzkum a sečte jejich body.",
              "roll": "Oba hráči přičtou ke svým bodům 2K6. Vyšší součet vybírá stranu stolu a jako první rozmístí průzkumníky (infiltrující jednotky a zálohy čekají).",
              "deploy": "Nižší součet pak rozmístí celou armádu. Vítěz rozmístí zbytek a hraje druhý."
            }
          },
          "aid-battle-length": {
            "title": "Délka bitvy",
            "when": "Chcete-li náhodnou délku, hoďte před bitvou.",
            "rows": {
              "short": {
                "title": "5 tahů",
                "text": "Bitva trvá pět tahů."
              },
              "medium": {
                "title": "6 tahů",
                "text": "Bitva trvá šest tahů."
              },
              "long": {
                "title": "7 tahů",
                "text": "Bitva trvá sedm tahů."
              }
            },
            "notes": {
              "variable": "Jiná možnost: od konce 5. tahu se po každém tahu hází kostkou; na 4+ bitva končí a po 8. tahu končí vždy."
            }
          },
          "aid-blunder": {
            "title": "Přehmat",
            "when": "Čaroděj nebo hrdina hodí na rozkaz 12. Rozkaz neplatí a za jednotku nebo brigádu se hází na tuto tabulku.",
            "rows": {
              "crazy": {
                "title": "To snad nemyslíte vážně!",
                "text": "Jednotka má do konce bitvy −1 k velení (v brigádě jedna jednotka podle tvé volby; postih se sčítá). V této fázi velení se už nepohne."
              },
              "thousands": {
                "title": "Je jich tisíce!",
                "text": "Bez viditelného nepřítele v dosahu plného pohybu se jednotka jen zastaví. Jinak se nejkratší cestou stáhne z dosahu plného pohybu všech nepřátel (brigáda rychlostí nejpomalejší jednotky) a zastaví se."
              },
              "no-sense": {
                "title": "Nemá smysl umírat!",
                "text": "Jednotka nebo brigáda se nepohne a v této fázi velení už nedostane žádný rozkaz."
              },
              "at-them": {
                "title": "Na ně!",
                "text": "Jednotka se pohne plným pohybem k nejbližšímu viditelnému nepříteli a provede zteč, pokud může; brigáda se hýbe po jednotkách. Pak se zastaví a v této fázi už rozkaz nedostane."
              }
            },
            "notes": {
              "first-order": "I u prvního rozkazu se ztrácí volný pohyb o polovinu.",
              "general": "Generál přehmat nedělá, ale při jeho hodu 12 se jednotka nebo brigáda vůbec nepohne."
            }
          },
          "aid-off-table": {
            "title": "Opuštění stolu",
            "when": "Jednotka nebo postava vyjede za okraj stolu (i jen částečně), například po přehmatu nebo zatlačení střelbou.",
            "modifier": {
              "label": "Každý už ztracený stojan"
            },
            "rows": {
              "lost": {
                "title": "Navždy pryč",
                "text": "Odchází a nevrátí se. Počítá se jako zničená."
              },
              "wandering": {
                "title": "Bloudí",
                "text": "Je mimo stůl. Na začátku tvého dalšího tahu, před pohyby z iniciativy, hoď na tuto tabulku znovu."
              },
              "back-halt": {
                "title": "Vrací se, ale stojí",
                "text": "Vrátí se v místě, kde odešla, a v tomto tahu se už nepohne."
              },
              "back": {
                "title": "Vrací se",
                "text": "Vrátí se v místě, kde odešla; děje-li se to na začátku tahu, hýbe se normálně."
              }
            },
            "notes": {
              "combat": "Jednotka, která opustí stůl při ústupu z boje, je zničena bez hodu.",
              "formation": "Vracející se jednotka si zachová formaci a natočení. Připojené postavy sdílejí její osud.",
              "general": "Když generál odejde a hned se nevrátí, jeho armáda ustupuje."
            }
          }
        }
      }
    }
  }
};

export const BUNDLED_ARMIES: ArmiesPack = {
  "schema": 3,
  "type": "armies",
  "id": "wmr-armies",
  "name": "Warmaster Revolution – Armies",
  "channel": "stable",
  "version": "2.26-r10",
  "source": {
    "book": "Warmaster Revolution Armies",
    "version": "2.26"
  },
  "rulesCompat": {
    "id": "wmr-rules",
    "versions": [
      "2.1.0",
      "2.1.0-r1",
      "2.1.0-r2",
      "2.1.0-r3",
      "2.1.0-r4"
    ]
  },
  "selection": {
    "tierPoints": 1000,
    "generals": 1
  },
  "armies": [
    {
      "id": "empire",
      "name": "Empire",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 7
      },
      "emblem": {
        "shapes": [
          {
            "el": "g",
            "transform": "rotate(0 32 32)",
            "children": [
              {
                "el": "path",
                "d": "M30 31L22 8.5L32 14L42 8.5L34 31Z",
                "fill": "ink"
              }
            ]
          },
          {
            "el": "g",
            "transform": "rotate(90 32 32)",
            "children": [
              {
                "el": "path",
                "d": "M30 31L22 8.5L32 14L42 8.5L34 31Z",
                "fill": "ink"
              }
            ]
          },
          {
            "el": "g",
            "transform": "rotate(180 32 32)",
            "children": [
              {
                "el": "path",
                "d": "M30 31L22 8.5L32 14L42 8.5L34 31Z",
                "fill": "ink"
              }
            ]
          },
          {
            "el": "g",
            "transform": "rotate(270 32 32)",
            "children": [
              {
                "el": "path",
                "d": "M30 31L22 8.5L32 14L42 8.5L34 31Z",
                "fill": "ink"
              }
            ]
          },
          {
            "el": "circle",
            "cx": 32,
            "cy": 32,
            "r": 4,
            "fill": "gold"
          }
        ],
        "shield": {
          "scale": 0.724,
          "x": 8.84,
          "y": 7.34
        },
        "symbol": {
          "scale": 1.241,
          "x": -7.7,
          "y": -7.7
        }
      },
      "units": [
        {
          "id": "unit-halberdiers",
          "name": "Halberdiers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-crossbowmen",
          "name": "Crossbowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-handgunners",
          "name": "Handgunners",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 3,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-flagellants",
          "name": "Flagellants",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 1,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-skirmishers",
          "name": "Skirmishers",
          "kind": "addon",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "+1",
          "points": 20,
          "min": null,
          "max": null,
          "armourAlt": 6,
          "attach": {
            "types": [
              "infantry"
            ],
            "excludeUnits": [
              "unit-flagellants"
            ]
          },
          "rules": [
            "r3"
          ],
          "notes": "Armour is the same as the unit this stand is added to (printed as 'none or X+' in the book)."
        },
        {
          "id": "unit-knights",
          "name": "Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": null
        },
        {
          "id": "unit-pistoliers",
          "name": "Pistoliers",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "move": "30",
          "range": 15,
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": null,
          "max": 4,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-helblaster",
          "name": "Helblaster",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/8-4-2",
          "move": "10",
          "range": 30,
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "1",
          "points": 50,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "unit-cannon",
          "name": "Cannon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2+ bounce",
          "move": "10",
          "range": 60,
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 85,
          "min": null,
          "max": 1
        },
        {
          "id": "unit-steam-tank",
          "name": "Steam Tank",
          "kind": "troop",
          "type": "machine",
          "attacks": "3/3",
          "move": "20",
          "range": 30,
          "hits": 4,
          "armour": 3,
          "command": null,
          "unitSize": "1",
          "points": 130,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ]
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "char-wizard",
          "name": "Wizard",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-griffon",
          "name": "Griffon",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+2",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-wizard"
            ]
          },
          "rules": [
            "r7"
          ]
        },
        {
          "id": "mount-war-altar",
          "name": "War Altar",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+2",
          "move": "30",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-wizard"
            ]
          },
          "rules": [
            "r8"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Handgunners",
          "summary": "Enemy Armour counts one worse when shot by a handgun (3+ becomes 4+, 5+ becomes 6+, and 6+ cannot save). One Crossbowmen unit per full 1000 points may be replaced by Handgunners (paying the 10 points extra) and still count toward the Crossbowmen min/max; it also counts toward the Handgunners min/max.",
          "page": 7
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Flagellants",
          "summary": "They always use initiative to charge when possible (cannot be ordered instead) and never evade. They cannot be driven back by shooting, must pursue or advance when victorious and ignore the terror penalty.",
          "page": 7
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Skirmishers",
          "summary": "Not deployed alone: any infantry unit except Flagellants may add one Skirmisher stand (unit becomes 4 stands). It has the unit's Armour, fights as part of it, can be taken as a casualty and never causes command penalties or irregular formation.",
          "page": 7
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Pistoliers",
          "summary": "Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers). Front-edge line of sight is still needed to charge.",
          "page": 7
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Helblaster",
          "summary": "A crank-driven machine gun with 30 cm range and 8, 4 or 2 Attacks at 1-10, 11-20 and 21-30 cm. Targets count their Armour one worse. Count the 1s rolled to hit before resolving hits: one or two fizzle (attacks as normal), three is a misfire (no hits), four or more explodes and destroys the Helblaster (no hits unless it was shooting a charger, in which case 6 hits land automatically).",
          "page": 7
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Steam Tank",
          "summary": "A unit on its own that moves up to 20 cm, needs its own order, cannot be brigaded or joined by a character and has 360 degree vision (front-edge line of sight is still needed to charge). It shoots 30 cm at the closest target, may shoot at chargers and makes enemy Armour count one worse. It always counts as defended, cannot be driven back or routed by shooting, and a double 6 on its order triggers the Malfunction chart (D6: 1 destroyed, 2 broken down for good, 3 stuck this turn and no shooting, 4 commander slain for -1 Command from now on, 5 halts this turn, 6 steam overload with double Attacks (6) when shooting). Even a General rolls for malfunctions.",
          "page": 7
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Griffons",
          "summary": "Generals, Wizards and Heroes may ride a Griffon. It flies (rider's move 60 to 100 cm), adds +2 Attacks and makes the joined unit cause terror.",
          "page": 8
        },
        {
          "id": "r8",
          "number": 8,
          "title": "War Altar",
          "summary": "A Wizard may ride a War Altar, which cuts his movement to 30 cm. Only one per army, and only if the army has at least one Flagellants unit. It adds +2 Attacks and once per battle +1 to a spell casting roll, announced before rolling.",
          "page": 8
        }
      ],
      "spells": [
        {
          "id": "spell-ball-of-flame",
          "name": "Ball of Flame",
          "cast": 5,
          "range": 30,
          "summary": "Draw a 30cm line from the Wizard in any direction; it passes through units but stops at terrain that would block shooting. Every unit under the line, friend or foe, takes 3 shooting attacks. Unengaged units can be driven back; engaged units cannot, but their hits carry over into the first round of combat.",
          "page": 8
        },
        {
          "id": "spell-voice-of-command",
          "name": "Voice of Command",
          "cast": 5,
          "range": 30,
          "summary": "Target one unengaged friendly unit within range, seen or not. It moves as if it had received an order in the Command phase. Single unit only (never a brigade), no supporting charge; characters that have joined it stay where they are.",
          "page": 8
        },
        {
          "id": "spell-weird-enchantment",
          "name": "Weird Enchantment",
          "cast": 4,
          "range": 30,
          "summary": "Target an enemy unit within range, seen or not, until the end of the opponent's next turn. It moves at half pace in every situation (charges too) and counts all enemies as terrifying (-1 Attack) even if normally immune; a unit that causes terror loses it. Undead and Daemons ignore the terror part but suffer the rest.",
          "page": 8
        },
        {
          "id": "spell-teleport",
          "name": "Teleport",
          "cast": 2,
          "range": null,
          "summary": "The Wizard moves anywhere on the table and may leave or join a unit (even into or out of combat). Afterwards he may cast one more spell that turn, rolled as normal, but it must not be another Teleport.",
          "page": 8
        }
      ],
      "constraints": [
        {
          "kind": "requires",
          "unit": "mount-war-altar",
          "anyOf": [
            "unit-flagellants"
          ]
        },
        {
          "kind": "absoluteMax",
          "unit": "mount-war-altar",
          "max": 1
        }
      ],
      "minCredits": [
        {
          "unit": "unit-handgunners",
          "countsTowardMinOf": "unit-crossbowmen",
          "perThousand": 1
        }
      ]
    },
    {
      "id": "tomb-kings",
      "name": "Tomb Kings",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 10
      },
      "emblem": {
        "shapes": [
          {
            "el": "circle",
            "cx": 32,
            "cy": 17,
            "r": 6.5,
            "fill": "gold"
          },
          {
            "el": "path",
            "d": "M21 17C24 13 26 15 25.5 17M43 17C40 13 38 15 38.5 17",
            "fill": "none",
            "stroke": "gold",
            "strokeWidth": 2
          },
          {
            "el": "path",
            "d": "M32 25L52 50H12Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M32 25L40 50H52Z",
            "fill": "accent"
          },
          {
            "el": "path",
            "d": "M22 38H42M17 44H47",
            "stroke": "field",
            "strokeWidth": 1.2,
            "opacity": 0.6
          }
        ],
        "shield": {
          "scale": 0.747,
          "x": 8.11,
          "y": 6.87
        },
        "symbol": {
          "scale": 1.459,
          "x": -14.69,
          "y": -12.14
        }
      },
      "units": [
        {
          "id": "unit-skeletons",
          "name": "Skeletons",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-skeleton-bowmen",
          "name": "Skeleton Bowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-skeleton-cavalry",
          "name": "Skeleton Cavalry",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "2",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": null
        },
        {
          "id": "unit-skeletal-chariots",
          "name": "Skeletal Chariots",
          "kind": "troop",
          "type": "chariot",
          "attacks": "3/1",
          "move": "30",
          "range": 30,
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3
        },
        {
          "id": "unit-carrion",
          "name": "Carrion",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "move": "100",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r1"
          ],
          "flying": true
        },
        {
          "id": "unit-bone-giant",
          "name": "Bone Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "6",
          "move": "20",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 110,
          "min": null,
          "max": 1,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-sphinx",
          "name": "Sphinx",
          "kind": "troop",
          "type": "monster",
          "attacks": "4",
          "move": "20",
          "hits": 6,
          "armour": 3,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-skull-chukka",
          "name": "Skull Chukka",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "move": "10",
          "range": 60,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "1",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-bone-thrower",
          "name": "Bone Thrower",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2 + skewer",
          "move": "10",
          "range": 40,
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "char-tomb-king",
          "name": "Tomb King",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 130,
          "min": 1,
          "max": 1,
          "rules": [
            "r6"
          ]
        },
        {
          "id": "char-liche-priest",
          "name": "Liche Priest",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 2
        },
        {
          "id": "mount-zombie-dragon",
          "name": "Zombie Dragon",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+3",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 100,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-tomb-king",
              "char-liche-priest"
            ]
          },
          "rules": [
            "r7"
          ]
        },
        {
          "id": "mount-liche-chariot",
          "name": "Liche Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-tomb-king",
              "char-liche-priest"
            ]
          },
          "rules": [
            "r8"
          ]
        }
      ],
      "rules": [
        {
          "id": "undead",
          "title": "Undead",
          "summary": "Undead never act on initiative and move in the Command phase only when given orders (Carrion may also home back). They ignore the -1 Command penalty for enemies within 20 cm and the -1 Combat penalty for fighting terrifying troops, and can never become confused.",
          "page": 10
        },
        {
          "id": "r1",
          "number": 1,
          "title": "Carrion",
          "summary": "Carrion fly and can always return to a character by homing back at the start of the Command phase.",
          "page": 10
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Bone Giant",
          "summary": "Bone Giants cause terror. Orders from a Tomb King to a Bone Giant (or to a brigade containing one) take -1 Command; a Liche Priest gives them without penalty.",
          "page": 10
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Sphinx",
          "summary": "Causes terror. If it holds 4-5 hits at the end of the Shooting or Combat phase and is out of combat, it counts as badly hurt: the hits are wiped and its maximum Hits and Attacks halve (to 3 and 2) for the rest of the battle.",
          "page": 10
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Skull Chukka",
          "summary": "A Stone Thrower (Rulebook p.75). A unit driven back by its hits becomes confused on a 4, 5 or 6 instead of only a 6; those dice are rolled separately from other hits.",
          "page": 10
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Bone Thrower",
          "summary": "A Bolt Thrower as described in the Rulebook (p.75).",
          "page": 10
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Tomb King",
          "summary": "Once per battle he can raise the Combat Attacks of every stand in one unit within 20 cm by +1 for one Combat phase.",
          "page": 10
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Zombie Dragon",
          "summary": "A Tomb King or Liche Priest may ride it. It flies (rider's move 60 to 100 cm), adds +3 Attacks and makes the joined unit cause terror. It also has a 20 cm corrosive breath with 3 Attacks, usable only when the rider has joined a unit and is not in combat.",
          "page": 10
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Liche Chariot",
          "summary": "A Tomb King or Liche Priest may ride it; the rider adds +1 to his Attacks.",
          "page": 10
        }
      ],
      "spells": [
        {
          "id": "spell-raise-dead",
          "name": "Raise Dead",
          "cast": 5,
          "range": 30,
          "summary": "Target a combat engagement within 30cm, seen or not (each engagement at most once per turn). Create a new 3-stand Skeleton unit whose stands touch enemy stands of that engagement or support friends in it, without splitting the engagement; if not all stands fit, the spell fails. Raised units do not count as charging and are ignored for break points and victory points.",
          "page": 11
        },
        {
          "id": "spell-touch-of-death",
          "name": "Touch of Death",
          "cast": 4,
          "range": null,
          "summary": "Only when the Wizard has joined a unit in combat: one enemy unit touching that unit takes 3 attacks. Hits count as struck in the first round of combat.",
          "page": 11
        },
        {
          "id": "spell-doom-and-despair",
          "name": "Doom and Despair",
          "cast": 4,
          "range": 60,
          "summary": "Target an enemy unit within range, seen or not. Until the end of the opponent's next turn it cannot charge, and in combat it will not pursue or advance, even if it is normally obliged to. Even Undead are affected.",
          "page": 11
        },
        {
          "id": "spell-death-bolt",
          "name": "Death Bolt",
          "cast": 5,
          "range": 30,
          "summary": "Target an enemy unit the Wizard can see that is not engaged in combat. It takes 3 shooting attacks that ignore armour, and it can be driven back as by normal shooting.",
          "page": 11
        }
      ]
    },
    {
      "id": "chaos",
      "name": "Chaos",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 13
      },
      "emblem": {
        "shapes": [
          {
            "el": "g",
            "transform": "translate(0 -2.5)",
            "children": [
              {
                "el": "g",
                "transform": "rotate(0 32 32)",
                "children": [
                  {
                    "el": "path",
                    "d": "M32 32V13",
                    "stroke": "ink",
                    "strokeWidth": 3.4
                  },
                  {
                    "el": "path",
                    "d": "M32 5L37.5 14H26.5Z",
                    "fill": "ink"
                  }
                ]
              },
              {
                "el": "g",
                "transform": "rotate(45 32 32)",
                "children": [
                  {
                    "el": "path",
                    "d": "M32 32V13",
                    "stroke": "ink",
                    "strokeWidth": 3.4
                  },
                  {
                    "el": "path",
                    "d": "M32 5L37.5 14H26.5Z",
                    "fill": "ink"
                  }
                ]
              },
              {
                "el": "g",
                "transform": "rotate(90 32 32)",
                "children": [
                  {
                    "el": "path",
                    "d": "M32 32V13",
                    "stroke": "ink",
                    "strokeWidth": 3.4
                  },
                  {
                    "el": "path",
                    "d": "M32 5L37.5 14H26.5Z",
                    "fill": "ink"
                  }
                ]
              },
              {
                "el": "g",
                "transform": "rotate(135 32 32)",
                "children": [
                  {
                    "el": "path",
                    "d": "M32 32V13",
                    "stroke": "ink",
                    "strokeWidth": 3.4
                  },
                  {
                    "el": "path",
                    "d": "M32 5L37.5 14H26.5Z",
                    "fill": "ink"
                  }
                ]
              },
              {
                "el": "g",
                "transform": "rotate(180 32 32)",
                "children": [
                  {
                    "el": "path",
                    "d": "M32 32V13",
                    "stroke": "ink",
                    "strokeWidth": 3.4
                  },
                  {
                    "el": "path",
                    "d": "M32 5L37.5 14H26.5Z",
                    "fill": "ink"
                  }
                ]
              },
              {
                "el": "g",
                "transform": "rotate(225 32 32)",
                "children": [
                  {
                    "el": "path",
                    "d": "M32 32V13",
                    "stroke": "ink",
                    "strokeWidth": 3.4
                  },
                  {
                    "el": "path",
                    "d": "M32 5L37.5 14H26.5Z",
                    "fill": "ink"
                  }
                ]
              },
              {
                "el": "g",
                "transform": "rotate(270 32 32)",
                "children": [
                  {
                    "el": "path",
                    "d": "M32 32V13",
                    "stroke": "ink",
                    "strokeWidth": 3.4
                  },
                  {
                    "el": "path",
                    "d": "M32 5L37.5 14H26.5Z",
                    "fill": "ink"
                  }
                ]
              },
              {
                "el": "g",
                "transform": "rotate(315 32 32)",
                "children": [
                  {
                    "el": "path",
                    "d": "M32 32V13",
                    "stroke": "ink",
                    "strokeWidth": 3.4
                  },
                  {
                    "el": "path",
                    "d": "M32 5L37.5 14H26.5Z",
                    "fill": "ink"
                  }
                ]
              },
              {
                "el": "circle",
                "cx": 32,
                "cy": 32,
                "r": 6.5,
                "fill": "ink"
              },
              {
                "el": "circle",
                "cx": 32,
                "cy": 32,
                "r": 2.6,
                "fill": "accent"
              }
            ]
          }
        ],
        "shield": {
          "scale": 0.645,
          "x": 11.36,
          "y": 11.47
        },
        "symbol": {
          "scale": 1.079,
          "x": -2.53,
          "y": 0.17
        }
      },
      "units": [
        {
          "id": "unit-chaos-warriors",
          "name": "Chaos Warriors",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 140,
          "min": 1,
          "max": null
        },
        {
          "id": "unit-chaos-marauders",
          "name": "Chaos Marauders",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 1,
          "max": null
        },
        {
          "id": "unit-ogres",
          "name": "Ogres",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 105,
          "min": null,
          "max": 1,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-trolls",
          "name": "Trolls",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-marauder-horsemen",
          "name": "Marauder Horsemen",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 4
        },
        {
          "id": "unit-chaos-knights",
          "name": "Chaos Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "4",
          "move": "30",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 180,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-chaos-hounds",
          "name": "Chaos Hounds",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-chaos-chariots",
          "name": "Chaos Chariots",
          "kind": "troop",
          "type": "chariot",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": null,
          "max": 3
        },
        {
          "id": "unit-harpies",
          "name": "Harpies",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "move": "100",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r3"
          ],
          "flying": true
        },
        {
          "id": "unit-dragon-ogres",
          "name": "Dragon Ogres",
          "kind": "troop",
          "type": "monster",
          "attacks": "6",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 230,
          "min": null,
          "max": 1,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-chaos-spawn",
          "name": "Chaos Spawn",
          "kind": "troop",
          "type": "monster",
          "attacks": "3/3",
          "move": "20",
          "range": 15,
          "hits": 4,
          "armour": 3,
          "command": null,
          "unitSize": "1",
          "points": 110,
          "min": null,
          "max": 2,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "char-sorcerer",
          "name": "Sorcerer",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-chaos-dragon",
          "name": "Chaos Dragon",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+3",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 100,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-sorcerer"
            ]
          },
          "rules": [
            "r6"
          ]
        },
        {
          "id": "mount-chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-sorcerer"
            ]
          },
          "rules": [
            "r7"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Ogres",
          "summary": "If Ogres could use initiative to charge an enemy unit of humans at the start of the Command phase, they must do so automatically. 'Humans' means all men, including Chaos Warriors and Marauders, but not Dwarfs, Elves and the like.",
          "page": 13
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Trolls",
          "summary": "Command penalties for distance to a Troll unit (or its brigade) are doubled: none at 20 cm, -2 at 40 cm, -4 at 60 cm. After whole stands are removed in a combat round, Trolls regenerate one outstanding hit (only if hits remain); regenerated hits still count for the combat result.",
          "page": 13
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Harpies",
          "summary": "Harpies fly and are based facing the long edge like infantry. A character cannot join a Harpy unit.",
          "page": 13
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Dragon Ogres",
          "summary": "Dragon Ogres are immune to terror.",
          "page": 13
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Spawn",
          "summary": "Spawn cause terror in combat, cannot be driven back by shooting and must pursue or advance when victorious where permitted. They shoot at 15 cm with 360 degree vision (front-edge line of sight is still needed to charge). They take -1 Command unless their brigade has more non-Spawn than Spawn units; up to two Spawn can join any brigade without counting toward its size.",
          "page": 13
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Chaos Dragon",
          "summary": "Generals, Wizards and Heroes may ride it. It flies (rider's move 60 to 100 cm), adds +3 Attacks and makes the joined unit cause terror. Its 20 cm fire breath has 3 Attacks and works only when the rider has joined a unit and is not in combat.",
          "page": 13
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Chariot Mount",
          "summary": "Generals, Sorcerers and Heroes may ride a Chariot; the rider adds +1 to his Attacks.",
          "page": 13
        }
      ],
      "spells": [
        {
          "id": "spell-boon-of-chaos",
          "name": "Boon of Chaos",
          "cast": 4,
          "range": null,
          "summary": "Only when the Sorcerer has joined a unit in combat. For the following Combat phase every stand of that unit, joined characters included, gets +1 Attack.",
          "page": 14
        },
        {
          "id": "spell-anger-of-the-gods",
          "name": "Anger of the Gods",
          "cast": 4,
          "range": 30,
          "summary": "Cast on the Sorcerer himself. Until the end of the opponent's next turn every order given to an enemy unit within 30cm of him suffers a -1 Command penalty (checked at each order separately).",
          "page": 14
        },
        {
          "id": "spell-rage-of-chaos",
          "name": "Rage of Chaos",
          "cast": 5,
          "range": 30,
          "summary": "Target a friendly unit engaged in combat within range, seen or not. Roll D6s one at a time, up to one per stand, and stop whenever you like; the total is added as bonus attacks in every round of the following Combat phase. If a later die repeats an earlier score, the whole total instead strikes your own unit, once, in the first round.",
          "page": 14
        },
        {
          "id": "spell-curse-of-chaos",
          "name": "Curse of Chaos",
          "cast": 5,
          "range": 30,
          "summary": "Target an enemy unit the Sorcerer can see that is not engaged in combat. It takes 3 shooting attacks that ignore armour, and it can be driven back as by normal shooting.",
          "page": 14
        }
      ]
    },
    {
      "id": "orcs",
      "name": "Orcs",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 16
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M19 25L5 18L9 25L6 27L17 34Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M45 25L59 18L55 25L58 27L47 34Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M20 15C26 10 38 10 44 15L47 25L48 36L51 46C49 52 42 56 32 56C22 56 15 52 13 46L16 36L17 25Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M19 23L30 28M45 23L34 28",
            "stroke": "field",
            "strokeWidth": 2.6,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M21 27.5L29.5 30.5L23 34Z",
            "fill": "accent"
          },
          {
            "el": "path",
            "d": "M43 27.5L34.5 30.5L41 34Z",
            "fill": "accent"
          },
          {
            "el": "path",
            "d": "M28.5 34C28.5 38 30 40 32 40C34 40 35.5 38 35.5 34",
            "fill": "none",
            "stroke": "field",
            "strokeWidth": 1.6,
            "strokeLinecap": "round"
          },
          {
            "el": "circle",
            "cx": 30.3,
            "cy": 39,
            "r": 1,
            "fill": "field"
          },
          {
            "el": "circle",
            "cx": 33.7,
            "cy": 39,
            "r": 1,
            "fill": "field"
          },
          {
            "el": "path",
            "d": "M19 47C25 45 39 45 45 47",
            "fill": "none",
            "stroke": "field",
            "strokeWidth": 2,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M28 46.5L29.5 43.5L31 46M33 46L34.5 43.5L36 46.5",
            "fill": "field",
            "stroke": "field",
            "strokeWidth": 1,
            "strokeLinejoin": "round"
          },
          {
            "el": "path",
            "d": "M22 47.5C21 44 21.5 40 23.5 36.5C25 40 26 43 26.5 46.5Z",
            "fill": "gold"
          },
          {
            "el": "path",
            "d": "M42 47.5C43 44 42.5 40 40.5 36.5C39 40 38 43 37.5 46.5Z",
            "fill": "gold"
          },
          {
            "el": "path",
            "d": "M25 15L28 21M39 14L37 19",
            "stroke": "field",
            "strokeWidth": 1.2,
            "strokeLinecap": "round",
            "opacity": 0.5
          }
        ],
        "shield": {
          "scale": 0.645,
          "x": 11.36,
          "y": 8.81
        },
        "symbol": {
          "scale": 1.079,
          "x": -2.53,
          "y": -4.28
        }
      },
      "units": [
        {
          "id": "unit-orc-warriors",
          "name": "Orc Warriors",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-goblins",
          "name": "Goblins",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "move": "20",
          "range": 15,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": 2,
          "max": null,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-black-orcs",
          "name": "Black Orcs",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1
        },
        {
          "id": "unit-trolls",
          "name": "Trolls",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-ogres",
          "name": "Ogres",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 105,
          "min": null,
          "max": 1,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-boar-riders",
          "name": "Boar Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "4",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": null
        },
        {
          "id": "unit-wolf-riders",
          "name": "Wolf Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "2/1",
          "move": "30",
          "range": 15,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": null,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-wolf-chariots",
          "name": "Wolf Chariots",
          "kind": "troop",
          "type": "chariot",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": null,
          "max": 3
        },
        {
          "id": "unit-giant",
          "name": "Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "move": "20",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "unit-rock-lobber",
          "name": "Rock Lobber",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "move": "10",
          "range": 60,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "1",
          "points": 75,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ]
        },
        {
          "id": "char-orc-general",
          "name": "Orc General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 95,
          "min": 1,
          "max": 1,
          "rules": [
            "r7"
          ]
        },
        {
          "id": "char-orc-hero",
          "name": "Orc Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "char-orc-shaman",
          "name": "Orc Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "char-goblin-hero",
          "name": "Goblin Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 2
        },
        {
          "id": "char-goblin-shaman",
          "name": "Goblin Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 6,
          "unitSize": "1",
          "points": 30,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-wyvern",
          "name": "Wyvern",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+2",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-orc-general",
              "char-orc-hero",
              "char-orc-shaman",
              "char-goblin-hero",
              "char-goblin-shaman"
            ]
          },
          "rules": [
            "r8"
          ]
        },
        {
          "id": "mount-chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-orc-general",
              "char-orc-hero",
              "char-orc-shaman",
              "char-goblin-hero",
              "char-goblin-shaman"
            ]
          },
          "rules": [
            "r9"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Goblins",
          "summary": "Goblin units may shoot as if armed with bows, but only up to 15 cm.",
          "page": 16
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Trolls",
          "summary": "Command penalties for distance to a Troll unit (or its brigade) are doubled: none at 20 cm, -2 at 40 cm, -4 at 60 cm. After whole stands are removed in a combat round, Trolls regenerate one outstanding hit (only if hits remain); regenerated hits still count for the combat result.",
          "page": 16
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Ogres",
          "summary": "If Ogres could use initiative to charge an enemy unit of humans at the start of the Command phase, they must do so automatically. 'Humans' means all men, including Chaos Warriors and Marauders, but not Dwarfs, Elves and the like.",
          "page": 16
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Wolf Riders",
          "summary": "Shooting range is only 15 cm. They have 360 degree vision for evading and shooting (even at chargers), but still need front-edge line of sight to charge.",
          "page": 16
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Giants",
          "summary": "Giants always get their own order and can only be brigaded with other Giants. A failed order means rolling on the Giant Goes Wild chart (blunders are ignored). With 5-7 hits at the end of a Shooting or Combat phase and out of combat, a Giant is badly hurt: hits are wiped and its Hits and Attacks halve (to 4 each). Giants cause terror.",
          "page": 16
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Rock Lobber",
          "summary": "A Stone Thrower as described in the Rulebook (p.75).",
          "page": 16
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Orc General",
          "summary": "Once per game, at any time in the Command phase, he ignores the Command penalty for an enemy within 20 cm of a unit for the rest of that phase.",
          "page": 16
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Wyverns",
          "summary": "Generals, Wizards and Heroes may ride one. It flies (rider's move 60 to 100 cm), adds +2 Attacks and makes the joined unit cause terror.",
          "page": 16
        },
        {
          "id": "r9",
          "number": 9,
          "title": "Chariots",
          "summary": "A General, Wizard or Hero may ride a Chariot and adds +1 to his Attacks.",
          "page": 16
        }
      ],
      "spells": [
        {
          "id": "spell-foot-of-gork",
          "name": "Foot of Gork",
          "cast": 6,
          "range": 50,
          "summary": "Target an unengaged enemy unit within range, seen or not. It takes 6 attacks and cannot be driven back by them.",
          "page": 17
        },
        {
          "id": "spell-gotcha",
          "name": "Gotcha!",
          "cast": 5,
          "range": 30,
          "summary": "Draw a 30cm line from the Shaman in any direction; it passes through units but stops at terrain that would block shooting. Every unit under the line, friend or foe, takes 3 shooting attacks. Unengaged units can be driven back; engaged units cannot, but their hits carry over into the first round of combat.",
          "page": 17
        },
        {
          "id": "spell-gerroff",
          "name": "Gerroff!!!",
          "cast": 5,
          "range": 60,
          "summary": "Target an unengaged enemy unit within range, seen or not. It is driven back D6 x 5cm by the shortest route towards its own table edge, like a drive back from shooting, but it cannot be routed by it. Leaving the table follows the normal rules.",
          "page": 17
        },
        {
          "id": "spell-waaagh",
          "name": "Waaagh!",
          "cast": 4,
          "range": 30,
          "summary": "Target a friendly Orc or Goblin (greenskins only, not Trolls, Ogres or Giants) unit engaged in combat, seen or not. For the following Combat phase every stand, joined characters included, gets +1 Attack.",
          "page": 17
        }
      ]
    },
    {
      "id": "high-elves",
      "name": "High Elves",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 19
      },
      "emblem": {
        "shapes": [
          {
            "el": "g",
            "transform": "translate(32 44) scale(1.32) translate(-32 -42.5)",
            "children": [
              {
                "el": "path",
                "d": "M32 9L37 20H27Z",
                "fill": "gold"
              },
              {
                "el": "path",
                "d": "M28 20H36L38 42H26Z",
                "fill": "ink"
              },
              {
                "el": "path",
                "d": "M30.5 26C30.5 24 33.5 24 33.5 26V30H30.5Z",
                "fill": "gold"
              },
              {
                "el": "path",
                "d": "M24 22L28 25M40 22L36 25",
                "stroke": "ink",
                "strokeWidth": 2,
                "strokeLinecap": "round"
              }
            ]
          },
          {
            "el": "path",
            "d": "M13 45C17 41 21 41 25 45C29 49 35 49 39 45C43 41 47 41 51 45",
            "fill": "none",
            "stroke": "accent",
            "strokeWidth": 3,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M16 51C19 48.5 22 48.5 25 51C29 54 35 54 39 51C42 48.5 45 48.5 48 51",
            "fill": "none",
            "stroke": "accent",
            "strokeWidth": 2.4,
            "strokeLinecap": "round"
          }
        ],
        "shield": {
          "scale": 0.662,
          "x": 10.82,
          "y": 12.54
        },
        "symbol": {
          "scale": 1.064,
          "x": -2.06,
          "y": 3.13
        }
      },
      "units": [
        {
          "id": "unit-spearmen",
          "name": "Spearmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-archers",
          "name": "Archers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": 1,
          "max": null,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-silver-helms",
          "name": "Silver Helms",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3
        },
        {
          "id": "unit-reavers",
          "name": "Reavers",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "move": "30",
          "range": 30,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 3
        },
        {
          "id": "unit-chariots",
          "name": "Chariots",
          "kind": "troop",
          "type": "chariot",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": null,
          "max": 3
        },
        {
          "id": "unit-giant-eagles",
          "name": "Giant Eagles",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "move": "100",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 1,
          "rules": [
            "r2"
          ],
          "flying": true
        },
        {
          "id": "unit-dragon-rider",
          "name": "Dragon Rider",
          "kind": "troop",
          "type": "monster",
          "attacks": "6/3",
          "move": "100",
          "range": 20,
          "hits": 6,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 270,
          "min": null,
          "max": 1,
          "rules": [
            "r3"
          ],
          "flying": true
        },
        {
          "id": "unit-elven-bolt-thrower",
          "name": "Elven Bolt Thrower",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "move": "10",
          "range": 40,
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 55,
          "min": null,
          "max": 1,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 10,
          "unitSize": "1",
          "points": 180,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "char-mage",
          "name": "Mage",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "mount-giant-eagle",
          "name": "Giant Eagle",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+2",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 20,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-mage"
            ]
          },
          "rules": [
            "r6"
          ]
        },
        {
          "id": "mount-dragon",
          "name": "Dragon",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+3",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 100,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-mage"
            ]
          },
          "rules": [
            "r3"
          ]
        },
        {
          "id": "mount-chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-mage"
            ]
          },
          "rules": [
            "r7"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Archers",
          "summary": "High Elf archers add +1 to shooting dice, so they hit on 3+ in the open, 4+ against defended and 5+ against fortified targets.",
          "page": 19
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Giant Eagles",
          "summary": "Giant Eagles can fly.",
          "page": 19
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Dragons",
          "summary": "Dragons fly. Dragon Riders, and any unit joined by a Dragon-riding character, cause terror. With 4-5 hits at the end of a Shooting or Combat phase and out of combat, a Dragon Rider is badly hurt: hits are wiped and Hits and Attacks halve (to 3 Hits, 3/2 Attacks). Fire breath: 20 cm, 3 Attacks hitting on 4+, for Dragon Riders and for dragons ridden by a character who has joined a unit that is not in combat. Generals, Wizards and Heroes may ride a Dragon (move 60 to 100 cm, +3 Attacks).",
          "page": 19
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Elven Bolt Thrower",
          "summary": "Uses the Bolt Thrower rules in the Rulebook (p.75).",
          "page": 19
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Wizard",
          "summary": "High Elf Mages may re-roll a failed spell on any result except a 1.",
          "page": 19
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Giant Eagle Mount",
          "summary": "Generals, Wizards and Heroes may ride a Giant Eagle. It flies (rider's move 60 to 100 cm) and adds +2 Attacks.",
          "page": 19
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Chariot Mount",
          "summary": "Generals, Wizards and Heroes may ride a Chariot and add +1 to their Attacks.",
          "page": 19
        }
      ],
      "spells": [
        {
          "id": "spell-storm-of-stone",
          "name": "Storm of Stone",
          "cast": 6,
          "range": 30,
          "summary": "Every enemy unit within 30cm takes 3 attacks. Unengaged units are not driven back; engaged units carry their hits over into the first round of combat.",
          "page": 20
        },
        {
          "id": "spell-light-of-battle",
          "name": "Light of Battle",
          "cast": 5,
          "range": 30,
          "summary": "Every friendly unit within 30cm, and every character joined to one, gets a bonus +1 Attack in the following Combat phase; it can go to any stand and move to another stand each round.",
          "page": 20
        },
        {
          "id": "spell-heavens-fire",
          "name": "Heaven's Fire",
          "cast": 4,
          "range": 30,
          "summary": "Target a friendly unengaged infantry or cavalry (not artillery) unit with missiles within range; neither it nor its target needs to be seen. It may shoot twice this turn (once more if it has already shot); the second shot is at -1 to hit.",
          "page": 20
        },
        {
          "id": "spell-hail-of-destruction",
          "name": "Hail of Destruction",
          "cast": 5,
          "range": 30,
          "summary": "Target an enemy unit the Mage can see that is not engaged in combat. It takes 3 shooting attacks hitting on 4+ that ignore armour, and it can be driven back as by normal shooting.",
          "page": 20
        }
      ]
    },
    {
      "id": "dwarfs",
      "name": "Dwarfs",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 22
      },
      "emblem": {
        "shapes": [
          {
            "el": "g",
            "transform": "translate(32 31.5) scale(0.94) translate(-30.5 -37.5)",
            "children": [
              {
                "el": "path",
                "d": "M6 21C14 21 18 22 22 22H55V31H44C41 31 39 33 39 36V39C39 41 41 43 43 44L46 46V50H18V46L21 44C23 43 25 41 25 39V36C25 33 23 31 21 31H19C13 31 9 26 6 21Z",
                "fill": "ink"
              },
              {
                "el": "path",
                "d": "M16 25H52",
                "stroke": "gold",
                "strokeWidth": 2,
                "strokeLinecap": "round"
              },
              {
                "el": "rect",
                "x": 14,
                "y": 50,
                "width": 36,
                "height": 4,
                "rx": 1,
                "fill": "accent"
              }
            ]
          }
        ],
        "shield": {
          "scale": 0.759,
          "x": 7.71,
          "y": 6.59
        },
        "symbol": {
          "scale": 1.268,
          "x": -8.57,
          "y": -7.93
        }
      },
      "units": [
        {
          "id": "unit-warriors",
          "name": "Warriors",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-miners",
          "name": "Miners",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 4,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-handgunners",
          "name": "Handgunners",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 4,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": null,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-rangers",
          "name": "Rangers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 2,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-troll-slayers",
          "name": "Troll Slayers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 2,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-cannon",
          "name": "Cannon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2+bounce",
          "move": "10",
          "range": 60,
          "hits": 2,
          "armour": 6,
          "command": null,
          "unitSize": "2",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-flame-cannon",
          "name": "Flame Cannon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2D6",
          "move": "10",
          "range": 30,
          "hits": 2,
          "armour": 6,
          "command": null,
          "unitSize": "1",
          "points": 50,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "unit-gyrocopter",
          "name": "Gyrocopter",
          "kind": "troop",
          "type": "machine",
          "attacks": "1/3",
          "move": "100",
          "range": 30,
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 75,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ],
          "flying": true
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 10,
          "unitSize": "1",
          "points": 155,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r7"
          ]
        },
        {
          "id": "char-runesmith",
          "name": "Runesmith",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r8"
          ],
          "itemRoles": [
            "antimagic"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Handgunners",
          "summary": "Handguns pierce armour easily: enemy Armour counts one worse when shot by them. One Handgunners unit per full 1000 points may replace a Warriors unit and still count toward the Warriors min/max (it also counts toward the Handgunners max).",
          "page": 22
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Rangers",
          "summary": "One Rangers unit per full 1000 points may skip deployment and infiltrate later: name a point and issue an infiltration order from any character (range covers the whole table; distance and enemy modifiers apply, dense terrain penalties do not). The point must be in dense terrain on the table or on a base edge other than the enemy's own; on success place the unit there, not touching enemies, and the order counts as its first. If it fails, try again later. Rangers ignore the -1 Command penalty for dense terrain and can pursue any type of retreating enemy.",
          "page": 22
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Troll Slayers",
          "summary": "They always use initiative to charge when possible (cannot be ordered instead) and never evade. Cannot be driven back by shooting, must pursue or advance when victorious, ignore the terror penalty and add +1 Attack against Monsters. If any stand survives, the enemy gets the unit's full points as victory points; if the unit is destroyed nobody scores for it (it still counts as a Dwarf loss for withdrawal).",
          "page": 22
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Cannons",
          "summary": "Full Cannon rules are in the Rulebook (p.74).",
          "page": 22
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Flame Cannon",
          "summary": "Range 30 cm and 2D6 Attacks. Rolling a double causes a misfire: it explodes with no attacks, explodes after 4+2D6 attacks, shoots 6 attacks and then only 1D6 in future, fails to shoot this turn, shoots 10 attacks, or shoots 12+D6 attacks (doubles 1 to 6 in that order). It may shoot at chargers normally.",
          "page": 22
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Gyrocopter",
          "summary": "A flying machine that is always a single unit, gets individual orders, cannot be brigaded and cannot be joined by a character. Its light gun counts enemy Armour as one worse. It has 360 degree vision for evading and shooting but needs front-edge line of sight to charge.",
          "page": 22
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Hero",
          "summary": "One Hero in the army may carry an Oathstone for +15 points. Once per game it inspires the unit he has joined (not Troll Slayers): the Hero and unit get +1 Attack per stand and are immune to terror until the end of the Combat phase.",
          "page": 23
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Runesmith",
          "summary": "Not a Wizard, but can anti-magic: when an enemy Wizard within 50 cm casts any spell, roll a D6; on 4+ the spell is dispelled. Any number of spells per turn, but each spell can be challenged only once even with several Runesmiths in range.",
          "page": 23
        },
        {
          "id": "r9",
          "number": 9,
          "title": "Anvil",
          "summary": "Only one Anvil per army, carried on a Runesmith stand. Once per battle that Runesmith adds +1 to an anti-magic roll. In his own Shooting phase he may strike the Anvil: on a D6 of 4+ all Dwarf units within 20 cm ignore terror until the start of the Dwarf player's next turn.",
          "page": 23
        }
      ],
      "items": [
        {
          "id": "item-anvil",
          "name": "Anvil",
          "kind": "upgrade",
          "points": 30,
          "host": [
            {
              "units": [
                "char-runesmith"
              ]
            }
          ],
          "max": 1,
          "attacks": "+1",
          "rules": [
            "r9"
          ]
        },
        {
          "id": "item-oathstone",
          "name": "Oathstone",
          "kind": "upgrade",
          "points": 15,
          "host": [
            {
              "units": [
                "char-hero"
              ]
            }
          ],
          "max": 1,
          "rules": [
            "r7"
          ]
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "item-anvil",
          "max": 1
        },
        {
          "kind": "absoluteMax",
          "unit": "item-oathstone",
          "max": 1
        }
      ],
      "minCredits": [
        {
          "unit": "unit-handgunners",
          "countsTowardMinOf": "unit-warriors",
          "perThousand": 1
        }
      ]
    },
    {
      "id": "skaven",
      "name": "Skaven",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 25
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M14 13H50",
            "stroke": "ink",
            "strokeWidth": 3.4,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M19 13V9M45 13V9",
            "stroke": "ink",
            "strokeWidth": 3,
            "strokeLinecap": "round"
          },
          {
            "el": "rect",
            "x": 29,
            "y": 13,
            "width": 6,
            "height": 5,
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M32 17C24 17 21 23 21 30V39L15 46H49L43 39V30C43 23 40 17 32 17Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M21 39H43",
            "stroke": "gold",
            "strokeWidth": 1.8
          },
          {
            "el": "path",
            "d": "M34 19L29.5 26L34.5 30.5L30 38L33 44",
            "fill": "none",
            "stroke": "accent",
            "strokeWidth": 2.6,
            "strokeLinejoin": "round",
            "strokeLinecap": "round"
          },
          {
            "el": "circle",
            "cx": 32,
            "cy": 50,
            "r": 3.4,
            "fill": "gold"
          }
        ],
        "shield": {
          "scale": 0.816,
          "x": 5.89,
          "y": 5.61
        },
        "symbol": {
          "scale": 1.268,
          "x": -8.57,
          "y": -6.67
        }
      },
      "units": [
        {
          "id": "unit-clanrats",
          "name": "Clanrats",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-stormvermin",
          "name": "Stormvermin",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-jezzails",
          "name": "Jezzails",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 2,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-plague-monks",
          "name": "Plague Monks",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 2,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-rat-swarms",
          "name": "Rat Swarms",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2",
          "move": "20",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 25,
          "min": 2,
          "max": null,
          "rules": [
            "r3"
          ],
          "noItems": true
        },
        {
          "id": "unit-gutter-runners",
          "name": "Gutter Runners",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 15,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 2,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-rat-ogres",
          "name": "Rat Ogres",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-warp-lightning-cannon",
          "name": "Warp Lightning Cannon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "move": "20",
          "range": 40,
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 60,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "unit-doom-wheel",
          "name": "Doom Wheel",
          "kind": "troop",
          "type": "machine",
          "attacks": "5",
          "move": "20",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 125,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ]
        },
        {
          "id": "char-grey-seer",
          "name": "Grey Seer",
          "kind": "character",
          "type": "general",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 130,
          "min": 1,
          "max": 1,
          "rules": [
            "r7"
          ],
          "itemRoles": [
            "wizard"
          ]
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 70,
          "min": null,
          "max": 2
        },
        {
          "id": "char-warlock",
          "name": "Warlock",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 6,
          "unitSize": "1",
          "points": 30,
          "min": null,
          "max": 1
        },
        {
          "id": "unit-screaming-bell",
          "name": "Screaming Bell",
          "kind": "troop",
          "type": "machine",
          "attacks": "0",
          "move": "20",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 125,
          "min": null,
          "max": 1,
          "rules": [
            "r8"
          ]
        },
        {
          "id": "mount-rat-ogre-bodyguard",
          "name": "Rat Ogre Bodyguard",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 10,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-grey-seer",
              "char-hero",
              "char-warlock"
            ]
          },
          "rules": [
            "r9"
          ]
        }
      ],
      "rules": [
        {
          "id": "strength-in-numbers",
          "title": "Strength in Numbers",
          "summary": "Skaven brigades may be of any size; the usual four-unit maximum does not apply.",
          "page": 25
        },
        {
          "id": "vermintide",
          "title": "Vermintide",
          "summary": "A Skaven unit that wins a combat round may pursue any retreating enemy regardless of troop type (artillery too, and even flyers, cavalry and chariots), though terrain and fortified status still limit pursuit.",
          "page": 25
        },
        {
          "id": "under-the-lash",
          "title": "Under the Lash",
          "summary": "All Skaven characters, Generals included, have a Command range of only 20 cm.",
          "page": 25
        },
        {
          "id": "r1",
          "number": 1,
          "title": "Jezzails",
          "summary": "Enemy Armour counts one worse when shot by Jezzails (3+ becomes 4+, 5+ becomes 6+, and 6+ cannot save).",
          "page": 25
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Plague Monks",
          "summary": "They always use initiative to charge when possible (cannot be ordered instead) and never evade. They cannot be driven back by shooting, must pursue or advance when victorious and ignore the terror penalty.",
          "page": 25
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Rat Swarms",
          "summary": "Cannot be driven back by shooting. A Rat Swarm stand can only be supported by other Rat Swarm stands (though it can support other infantry) and cannot carry magic items.",
          "page": 25
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Gutter Runners",
          "summary": "They shoot as if with bows, but only 15 cm, with 360 degree vision (front-edge line of sight is still needed to charge). They need not deploy: name a point and issue an infiltration order from any character (range covers the whole table; distance and enemy modifiers apply, dense terrain penalties do not). The point must be in dense terrain on the table or on a base edge other than the enemy's own; place the unit there, not touching enemies. The order counts as its first, and characters ignore Under the Lash when ordering them. Failed attempts may be retried. No Command penalty for dense terrain.",
          "page": 25
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Warp Lightning Cannon",
          "summary": "Follows the Elven Bolt Thrower rules (Rulebook p.75) but moves 20 cm (half pace 10 cm). Rolling double 1s to hit makes the unit confused, including when it stands and shoots.",
          "page": 25
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Doom Wheel",
          "summary": "When it charges targets in the open it gains D6 extra Attacks on top of the normal charge bonus (charging only, not pursuits, advances or when charged). Moves 20 cm and causes terror.",
          "page": 26
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Grey Seer",
          "summary": "The army's General. Uses Skaven magic like a Warlock and can carry a magic item meant for either a General or a Wizard.",
          "page": 26
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Screaming Bell",
          "summary": "Uses a 40 x 60 mm base (short edge front) and cannot move alone: it moves 20 cm only in the Command phase as part of a brigade with infantry. It cannot be driven back by shooting and is destroyed if forced to retreat. It can pursue, advance or fall back only while touching Skaven infantry. Skaven units touching it ignore terror; Skaven Heroes and Warlocks within 30 cm get +1 Command, enemy characters within 30 cm get -1. Maximum one per army.",
          "page": 26
        },
        {
          "id": "r9",
          "number": 9,
          "title": "Rat Ogre Bodyguard",
          "summary": "The Grey Seer, Heroes and Warlocks may have a Rat Ogre Bodyguard, which adds +1 to the character's Attacks.",
          "page": 26
        }
      ],
      "spells": [
        {
          "id": "spell-wither",
          "name": "Wither",
          "cast": 4,
          "range": 30,
          "summary": "Target an enemy unit engaged in combat within range, seen or not. In the following Combat phase every stand, joined characters included, has -1 Attack.",
          "page": 26
        },
        {
          "id": "spell-warp-lightning",
          "name": "Warp Lightning",
          "cast": 5,
          "range": 30,
          "summary": "Target an enemy unit the Wizard can see that is not engaged in combat. It takes 3 shooting attacks that ignore armour, and it can be driven back as by normal shooting.",
          "page": 26
        },
        {
          "id": "spell-death-frenzy",
          "name": "Death Frenzy",
          "cast": 5,
          "range": 30,
          "summary": "Target a friendly unit engaged in combat within range, seen or not. Roll D6s one at a time, up to one per stand, and stop whenever you like; the total is added as bonus attacks in every round of the following Combat phase. If a later die repeats an earlier score, the whole total instead strikes your own unit, once, in the first round.",
          "page": 26
        },
        {
          "id": "spell-plague",
          "name": "Plague",
          "cast": 6,
          "range": 30,
          "summary": "Target an unengaged enemy unit within range, seen or not. It takes 6 attacks and cannot be driven back by them.",
          "page": 26
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "unit-screaming-bell",
          "max": 1
        }
      ]
    },
    {
      "id": "lizardmen",
      "name": "Lizardmen",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 28
      },
      "emblem": {
        "shapes": [
          {
            "el": "g",
            "transform": "translate(32 30) scale(0.84) translate(-31 -33)",
            "children": [
              {
                "el": "path",
                "d": "M53 33C52 29 48 26 43 24C36 19 26 13 14 10C12 18 13 25 15 30C13 38 12 47 12 56H34C34 50 37 46 42 43C47 41 53 39 53 35Z",
                "fill": "ink"
              },
              {
                "el": "path",
                "d": "M13.5 34L9.5 36L13 39L9 41.5L12.5 44L8.5 47L12 49",
                "fill": "ink",
                "stroke": "ink",
                "strokeWidth": 1.2,
                "strokeLinejoin": "round"
              },
              {
                "el": "path",
                "d": "M17 13C25 15 32 19 37 23",
                "fill": "none",
                "stroke": "field",
                "strokeWidth": 1.6,
                "strokeLinecap": "round",
                "opacity": 0.6
              },
              {
                "el": "path",
                "d": "M53 36C47 38.5 41 38.5 35 36.5",
                "fill": "none",
                "stroke": "accent",
                "strokeWidth": 2.4,
                "strokeLinecap": "round"
              },
              {
                "el": "circle",
                "cx": 38,
                "cy": 29,
                "r": 7.5,
                "fill": "gold"
              },
              {
                "el": "circle",
                "cx": 38.5,
                "cy": 29,
                "r": 4.8,
                "fill": "none",
                "stroke": "ink",
                "strokeWidth": 1.3
              },
              {
                "el": "circle",
                "cx": 40,
                "cy": 28.5,
                "r": 2.4,
                "fill": "ink"
              },
              {
                "el": "g",
                "fill": "field",
                "opacity": 0.5,
                "children": [
                  {
                    "el": "circle",
                    "cx": 21,
                    "cy": 40,
                    "r": 1.3
                  },
                  {
                    "el": "circle",
                    "cx": 26,
                    "cy": 44,
                    "r": 1.3
                  },
                  {
                    "el": "circle",
                    "cx": 20,
                    "cy": 47,
                    "r": 1.3
                  },
                  {
                    "el": "circle",
                    "cx": 26,
                    "cy": 51,
                    "r": 1.3
                  },
                  {
                    "el": "circle",
                    "cx": 22,
                    "cy": 33,
                    "r": 1.3
                  }
                ]
              }
            ]
          }
        ],
        "shield": {
          "scale": 0.834,
          "x": 5.31,
          "y": 5.23
        },
        "symbol": {
          "scale": 1.497,
          "x": -15.9,
          "y": -13.09
        }
      },
      "units": [
        {
          "id": "unit-skinks",
          "name": "Skinks",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "move": "20",
          "range": 15,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 35,
          "min": 2,
          "max": null,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-saurus",
          "name": "Saurus",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": 2,
          "max": null,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-temple-guard",
          "name": "Temple Guard",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-salamander",
          "name": "Salamander",
          "kind": "addon",
          "type": "infantry",
          "attacks": "2/2",
          "range": 15,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "+1",
          "points": 20,
          "min": null,
          "max": 2,
          "attach": {
            "units": [
              "unit-skinks"
            ]
          },
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-kroxigor",
          "name": "Kroxigor",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 135,
          "min": null,
          "max": 2,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-cold-one-riders",
          "name": "Cold One Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "4",
          "move": "30",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 140,
          "min": null,
          "max": 2,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-terradons",
          "name": "Terradons",
          "kind": "troop",
          "type": "monster",
          "attacks": "2/1",
          "move": "100",
          "range": 15,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r4"
          ],
          "flying": true
        },
        {
          "id": "unit-stegadon",
          "name": "Stegadon",
          "kind": "troop",
          "type": "monster",
          "attacks": "10/3",
          "move": "20",
          "range": 15,
          "hits": 10,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 225,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "char-slann-mage-palanquin",
          "name": "Slann Mage Palanquin",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 0,
          "unitSize": "1",
          "points": 95,
          "min": 1,
          "max": 1,
          "rules": [
            "r6"
          ],
          "itemRoles": [
            "wizard"
          ]
        },
        {
          "id": "char-saurus-hero",
          "name": "Saurus Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 6,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "char-skink-hero",
          "name": "Skink Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 70,
          "min": null,
          "max": 3
        },
        {
          "id": "char-skink-shaman",
          "name": "Skink Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 6,
          "unitSize": "1",
          "points": 30,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-stegadon",
          "name": "Stegadon",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+3",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 90,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-slann-mage-palanquin"
            ]
          },
          "rules": [
            "r7"
          ]
        },
        {
          "id": "mount-carnosaur",
          "name": "Carnosaur",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 65,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-saurus-hero"
            ]
          },
          "rules": [
            "r8"
          ]
        }
      ],
      "rules": [
        {
          "id": "born-in-jungle",
          "title": "Born in Jungle",
          "summary": "Lizardmen units take no Command penalty for dense terrain.",
          "page": 28
        },
        {
          "id": "r1",
          "number": 1,
          "title": "Skinks",
          "summary": "Skinks shoot only 15 cm but have 360 degree vision for evading and shooting (also at chargers). They still need front-edge line of sight to charge.",
          "page": 28
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Reptilian",
          "summary": "Reptilian units can be ordered only by a character within 20 cm; for a brigade, every reptilian unit must be within 20 cm of the ordering character.",
          "page": 28
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Salamander",
          "summary": "Not deployed alone: any Skink infantry unit may add one Salamander stand (unit becomes 4 stands). It has the unit's Armour, fights as part of it, can be taken as a casualty and never causes command penalties or irregular formation. The whole unit then shoots with Salamander Venom (enemy saves suffer -1). The Salamander stand has 2 shooting attacks, 15 cm range and 360 degree vision, and can shoot at chargers.",
          "page": 28
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Terradon",
          "summary": "Terradons fly. Their riders shoot only 15 cm but with 360 degree vision (front-edge line of sight is still needed to charge).",
          "page": 28
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Stegadon",
          "summary": "Uses a 40 x 60 mm base (short edge front) and causes terror. It can be brigaded only with Skink units that have no Salamander (never with other Stegadons). Its crew shoots 15 cm with 360 degree vision. With 6-9 hits at the end of a Shooting or Combat phase and out of combat it is badly hurt: hits are wiped and Hits and Attacks halve (5 Hits, 5/2 Attacks).",
          "page": 28
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Slann Mage",
          "summary": "The General, but he cannot give orders. Any Skink character within 20 cm can use Divine Guidance and subtract 1 from his command roll (such a roll cannot blunder; a double 6 is just a fail). If it fails, other characters who have not yet ordered that turn cannot use it and get +1 on their first order. The Slann casts spells as a Wizard, re-rolling a failure unless it was a 1, may use a Skink Shaman as the focus of a spell, and can carry a General's or Wizard's magic item.",
          "page": 28
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Stegadon Mount",
          "summary": "Only the Slann Mage may ride a Stegadon. It adds +3 Attacks and any unit he joins causes terror.",
          "page": 29
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Carnosaur",
          "summary": "Only a Saurus Hero may ride a Carnosaur; any unit he joins causes terror.",
          "page": 29
        }
      ],
      "spells": [
        {
          "id": "spell-gaze-of-sotek",
          "name": "Gaze of Sotek",
          "cast": 5,
          "range": 30,
          "summary": "Target an enemy unit the Wizard can see that is not engaged in combat. It takes 3 shooting attacks that ignore armour, and it can be driven back as by normal shooting.",
          "page": 29
        },
        {
          "id": "spell-mazdamundis-revenge",
          "name": "Mazdamundi's Revenge",
          "cast": 4,
          "range": 60,
          "summary": "Target an enemy unit within range, seen or not. Until the end of the opponent's next turn it cannot charge, and in combat it will not pursue or advance, even if it is normally obliged to.",
          "page": 29
        },
        {
          "id": "spell-wings-of-the-jungle",
          "name": "Wings of the Jungle",
          "cast": 5,
          "range": null,
          "summary": "Target an unengaged friendly unit the Wizard has joined. It moves as if it had received an order in the Command phase, carrying the Wizard with it; other joined characters stay behind. Single unit only, no supporting charge.",
          "page": 29
        },
        {
          "id": "spell-shield-of-the-old-ones",
          "name": "Shield of the Old Ones",
          "cast": 5,
          "range": 30,
          "summary": "Target a friendly unit engaged in combat within range, seen or not. For the following Combat phase its Armour is one step better, up to 4+ at most (none to 6+, 6+ to 5+, 5+ to 4+); no effect if it already has 4+.",
          "page": 29
        }
      ]
    },
    {
      "id": "bretonnia",
      "name": "Bretonnia",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 31
      },
      "emblem": {
        "shapes": [
          {
            "el": "g",
            "transform": "translate(32 32) scale(1.08) translate(-32 -31)",
            "children": [
              {
                "el": "path",
                "d": "M32 6C38.5 14 39.5 26 34.5 37H29.5C24.5 26 25.5 14 32 6Z",
                "fill": "ink"
              },
              {
                "el": "path",
                "d": "M33.5 37C35 27 41 19 49 20C56 21 57 31 51 35C47 37.5 42.5 34 45 30.5C42 31.5 39 34 37 38Z",
                "fill": "ink"
              },
              {
                "el": "path",
                "d": "M34 41.5C37 45 41 47 46 46C45 42.5 40 41.5 36 41.5Z",
                "fill": "ink"
              },
              {
                "el": "g",
                "transform": "translate(64 0) scale(-1 1)",
                "children": [
                  {
                    "el": "path",
                    "d": "M33.5 37C35 27 41 19 49 20C56 21 57 31 51 35C47 37.5 42.5 34 45 30.5C42 31.5 39 34 37 38Z",
                    "fill": "ink"
                  },
                  {
                    "el": "path",
                    "d": "M34 41.5C37 45 41 47 46 46C45 42.5 40 41.5 36 41.5Z",
                    "fill": "ink"
                  }
                ]
              },
              {
                "el": "path",
                "d": "M30 41.5H34C34 46.5 33.5 51 32 55C30.5 51 30 46.5 30 41.5Z",
                "fill": "ink"
              },
              {
                "el": "rect",
                "x": 22.5,
                "y": 36,
                "width": 19,
                "height": 5.5,
                "rx": 1.5,
                "fill": "gold"
              },
              {
                "el": "path",
                "d": "M32 12C34.5 18 35 25 32.5 33",
                "fill": "none",
                "stroke": "field",
                "strokeWidth": 1.3,
                "strokeLinecap": "round",
                "opacity": 0.5
              }
            ]
          }
        ],
        "shield": {
          "scale": 0.705,
          "x": 9.43,
          "y": 8.37
        },
        "symbol": {
          "scale": 1.105,
          "x": -3.35,
          "y": -2.66
        }
      },
      "withdrawal": {
        "countOnly": [
          "unit-knights",
          "unit-grail-knights",
          "unit-pegasus-knights"
        ],
        "rule": "feudal-society"
      },
      "units": [
        {
          "id": "unit-men-at-arms",
          "name": "Men-at-Arms",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 1,
          "max": null
        },
        {
          "id": "unit-bowmen",
          "name": "Bowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": null
        },
        {
          "id": "unit-peasants",
          "name": "Peasants",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": null,
          "max": 4,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-squires",
          "name": "Squires",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "move": "30",
          "range": 30,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": 1,
          "max": 4
        },
        {
          "id": "unit-knights",
          "name": "Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": 1,
          "max": null,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-grail-knights",
          "name": "Grail Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 120,
          "min": null,
          "max": 1,
          "rules": [
            "r2",
            "r3"
          ]
        },
        {
          "id": "unit-pegasus-knights",
          "name": "Pegasus Knights",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "move": "100",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r2",
            "r4"
          ],
          "flying": true
        },
        {
          "id": "unit-trebuchet",
          "name": "Trebuchet",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/4",
          "move": "10",
          "range": 80,
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "1",
          "points": 100,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "char-enchantress",
          "name": "Enchantress",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-unicorn",
          "name": "Unicorn",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-enchantress"
            ]
          },
          "rules": [
            "r6"
          ]
        },
        {
          "id": "mount-pegasus",
          "name": "Pegasus",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+1",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-enchantress"
            ]
          },
          "rules": [
            "r7"
          ]
        },
        {
          "id": "mount-hippogriff",
          "name": "Hippogriff",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+2",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-general",
              "char-hero"
            ]
          },
          "rules": [
            "r8"
          ]
        },
        {
          "id": "unit-grail-reliquae",
          "name": "Grail Reliquae",
          "kind": "addon",
          "type": "special-bonus",
          "attacks": "-",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 60,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "unit-peasants"
            ]
          },
          "rules": [
            "r9"
          ]
        }
      ],
      "rules": [
        {
          "id": "feudal-society",
          "title": "Feudal Society",
          "summary": "Bretonnia withdraws by a different count: only units of Knights, Grail Knights and Pegasus Knights are counted at the start, and the army must withdraw once half or more of those units are lost.",
          "page": 31
        },
        {
          "id": "r1",
          "number": 1,
          "title": "Peasants",
          "summary": "Peasants take an extra -1 Command penalty, waived if their brigade includes a non-Peasant unit. They cannot charge on initiative (but may evade), can make supporting charges and get no charge bonus.",
          "page": 31
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Knights",
          "summary": "Knights always use initiative to charge when possible (cannot be ordered instead) and never evade. They ignore the terror penalty.",
          "page": 31
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Grail Knights",
          "summary": "When charging an enemy in the open, Grail Knights get an extra +1 Attack, as chariots and monsters do.",
          "page": 31
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Pegasus Knights",
          "summary": "Pegasus Knights can fly.",
          "page": 31
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Trebuchet",
          "summary": "Uses a 40 x 60 mm base (short edge front). It may move or shoot, not both in one turn, and is destroyed if driven back more than 10 cm by shooting or forced to retreat from combat; the Gerroff!!! spell does not affect it. Range 80 cm; fortified targets count as defended, defended as open, and no armour save is allowed. It cannot shoot at chargers but can shoot over friends and obstacles on lower ground. With no visible target it may shoot blind at the nearest enemy in range, hitting on 6+ always.",
          "page": 31
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Unicorn",
          "summary": "Only an Enchantress may ride a Unicorn; it adds +1 Attacks. Once per battle its magic gives +1 to a spell casting roll, announced before rolling.",
          "page": 31
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Pegasus",
          "summary": "A General, Hero or Enchantress may ride a Pegasus, gaining +1 Attack and flight.",
          "page": 31
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Hippogriff",
          "summary": "A single General or Hero may ride a Hippogriff. It flies (rider's move 60 to 100 cm), adds +2 Attacks and makes the joined unit cause terror.",
          "page": 32
        },
        {
          "id": "r9",
          "number": 9,
          "title": "Grail Reliquae",
          "summary": "Given to one Peasant unit only in the whole army. That unit and all Peasant units touching it are Grail Pilgrims while in contact: immune to terror, no Command penalty, +1 Attack (still no charge bonus in the open), must attack on initiative if possible and cannot be driven back or confused. Check contact before each action; without it they are ordinary Peasants.",
          "page": 32
        }
      ],
      "spells": [
        {
          "id": "spell-shield-of-combat",
          "name": "Shield of Combat",
          "cast": 4,
          "range": null,
          "summary": "Cast on a unit the Enchantress has joined. Until the end of the opponent's next turn it may re-roll failed armour rolls in the Combat phase (not against shooting during a charge). A re-roll can never be re-rolled again.",
          "page": 32
        },
        {
          "id": "spell-eerie-mist",
          "name": "Eerie Mist",
          "cast": 4,
          "range": 30,
          "summary": "Target an enemy unit within range, seen or not, until the end of the opponent's next turn. It cannot use initiative, and any order to it or to its brigade suffers -1 Command.",
          "page": 32
        },
        {
          "id": "spell-aerial-shield",
          "name": "Aerial Shield",
          "cast": 5,
          "range": 30,
          "summary": "Target a friendly unit within range, seen or not. Until the start of the next Bretonnian Shooting phase enemies shooting at it get -1 to hit, but never worse than needing 6+.",
          "page": 32
        },
        {
          "id": "spell-ladys-favour",
          "name": "Lady's Favour",
          "cast": 5,
          "range": 30,
          "summary": "Target one unengaged friendly unit within range, seen or not. It moves as if it had received an order in the Command phase. Single unit only (never a brigade), no supporting charge; characters that have joined it stay where they are.",
          "page": 32
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "mount-hippogriff",
          "max": 1
        },
        {
          "kind": "absoluteMax",
          "unit": "unit-grail-reliquae",
          "max": 1
        }
      ]
    },
    {
      "id": "kislev",
      "name": "Kislev",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 34
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M17 38C17 33 23 31 32 31C41 31 47 33 47 38C47 44 43 51 38 51C35 51 34 49 32 49C30 49 29 51 26 51C21 51 17 44 17 38Z",
            "fill": "ink"
          },
          {
            "el": "g",
            "fill": "ink",
            "children": [
              {
                "el": "ellipse",
                "cx": 15,
                "cy": 27,
                "rx": 3.8,
                "ry": 4.4
              },
              {
                "el": "ellipse",
                "cx": 23,
                "cy": 21.5,
                "rx": 4,
                "ry": 4.6
              },
              {
                "el": "ellipse",
                "cx": 32,
                "cy": 19.5,
                "rx": 4.2,
                "ry": 4.8
              },
              {
                "el": "ellipse",
                "cx": 41,
                "cy": 21.5,
                "rx": 4,
                "ry": 4.6
              },
              {
                "el": "ellipse",
                "cx": 49,
                "cy": 27,
                "rx": 3.8,
                "ry": 4.4
              }
            ]
          },
          {
            "el": "path",
            "d": "M13.5 21.5L12.5 18.5M22 15.5L21.5 12.5M32 13.5V10.5M42 15.5L42.5 12.5M50.5 21.5L51.5 18.5",
            "stroke": "accent",
            "strokeWidth": 2.4,
            "strokeLinecap": "round"
          }
        ],
        "shield": {
          "scale": 0.842,
          "x": 5.04,
          "y": 5.12
        },
        "symbol": {
          "scale": 1.398,
          "x": -12.72,
          "y": -10.1
        }
      },
      "units": [
        {
          "id": "unit-winged-lancers",
          "name": "Winged Lancers",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-horse-archers",
          "name": "Horse Archers",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "move": "30",
          "range": 15,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": 2,
          "max": null,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-cossacks",
          "name": "Cossacks",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "move": "30",
          "range": 15,
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": null,
          "max": 2,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-bowmen",
          "name": "Bowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": null,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-red-guard",
          "name": "Red Guard",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-axemen",
          "name": "Axemen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-bears",
          "name": "Bears",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "unit-war-wagon",
          "name": "War Wagon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "4/4",
          "move": "20",
          "range": 30,
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 125,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ]
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "char-shaman",
          "name": "Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-bear",
          "name": "Bear",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 10,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-shaman"
            ]
          },
          "rules": [
            "r7"
          ]
        },
        {
          "id": "mount-yozhin",
          "name": "Yozhin",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 40,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-shaman"
            ]
          },
          "rules": [
            "r8"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Winged Lancers",
          "summary": "Winged Lancers get +1 Attack in the first round of every combat when fighting to the front, and are immune to terror.",
          "page": 34
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Horse Archers, Cossacks",
          "summary": "Kislevite horsemen shoot only 15 cm but have 360 degree vision for evading and shooting (also at chargers). They still need front-edge line of sight to charge.",
          "page": 34
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Bowmen",
          "summary": "One Bowmen unit per full 1000 points may replace an Axemen unit and still count toward the Axemen min/max.",
          "page": 34
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Red Guard",
          "summary": "Armed with handguns as well as axes: enemy Armour counts one worse when shot by them (3+ becomes 4+, 6+ cannot save).",
          "page": 34
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Bears",
          "summary": "Bears are infantry for rules purposes but get +1 Attack when charging enemies in the open, like monsters and chariots. They can support and be supported only by Bear units, must pursue and advance when possible, and never count as defended outside dense terrain. This applies only to Bear units, not to characters riding Bears or Shamans in Monster Bear form.",
          "page": 34
        },
        {
          "id": "r6",
          "number": 6,
          "title": "War Wagon",
          "summary": "A wagon stand plus a horse team stand, always in column (team in front) or laager (team beside the wagon). It cannot charge and moves 20 cm; moving over 5 cm means ending in column, and if one stand moves 5 cm or less it may end in laager (also as an evade). In laager it neither pursues nor retreats, is never destroyed by retreat and counts as defended. Losing the horse team leaves the wagon in laager; losing the wagon leaves the team with no armour or attacks. Kislev infantry touching a laagered wagon's short edge count as defended in the first combat round. Attacks are shared between stands: 4 melee attacks and 4 shooting attacks with 360 degree vision; enemy Armour counts one worse; cannot be driven back or routed by shooting but rolls defended drive-backs for confusion. A column wagon cannot pursue.",
          "page": 34
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Bear Mount",
          "summary": "Generals, Heroes and Shamans may ride a Bear, which adds +1 Attack to the rider.",
          "page": 35
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Yozhin",
          "summary": "A swamp creature that hates Chaos. A single Shaman in the army may be assisted by a Yozhin, which moves freely through water, boggy and swamp terrain, adds +1 Attack and makes the joined unit cause terror.",
          "page": 35
        },
        {
          "id": "r9",
          "number": 9,
          "title": "Tzarina",
          "summary": "The General may be a Tzarina, who rides a horse-drawn sled (not a chariot). She casts spells like a Wizard, may carry a Wizard's magic item and once per battle adds +1 to a spell casting roll, announced beforehand.",
          "page": 35
        }
      ],
      "items": [
        {
          "id": "item-tzarina",
          "name": "Tzarina",
          "kind": "upgrade",
          "points": 25,
          "host": [
            {
              "units": [
                "char-general"
              ]
            }
          ],
          "max": 1,
          "attacks": "+0",
          "grantsRoles": [
            "wizard"
          ],
          "rules": [
            "r9"
          ]
        }
      ],
      "spells": [
        {
          "id": "spell-monster-bear",
          "name": "Monster Bear!",
          "cast": 5,
          "range": null,
          "summary": "Cast by the Wizard on himself while he has joined a unit in combat. For the following Combat phase the unit causes terror and the Wizard adds a further +2 Attacks (the Tzarina thus adds +4 in total).",
          "page": 35
        },
        {
          "id": "spell-icy-blast",
          "name": "Icy Blast",
          "cast": 5,
          "range": 30,
          "summary": "Target an enemy unit the Wizard can see that is not engaged in combat. It takes 3 shooting attacks that ignore armour, and it can be driven back as by normal shooting.",
          "page": 35
        },
        {
          "id": "spell-chill",
          "name": "Chill",
          "cast": 4,
          "range": 30,
          "summary": "Target an enemy unit engaged in combat within range, seen or not. In the following Combat phase every stand, joined characters included, has -1 Attack.",
          "page": 35
        },
        {
          "id": "spell-freeze",
          "name": "Freeze",
          "cast": 6,
          "range": 60,
          "summary": "Target an unengaged enemy unit within range, seen or not. Roll a D6: if it beats the unit's Hits value, one stand is destroyed; otherwise nothing happens. The unit is not driven back.",
          "page": 35
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "mount-yozhin",
          "max": 1
        },
        {
          "kind": "absoluteMax",
          "unit": "item-tzarina",
          "max": 1
        }
      ],
      "minCredits": [
        {
          "unit": "unit-bowmen",
          "countsTowardMinOf": "unit-axemen",
          "perThousand": 1
        }
      ]
    },
    {
      "id": "dark-elves",
      "name": "Dark Elves",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 37
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M44 16A17 17 0 1 0 44 48A13.5 13.5 0 1 1 44 16Z",
            "fill": "accent"
          },
          {
            "el": "path",
            "d": "M32 12L35 18V40H29V18Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M32 14V38",
            "stroke": "field",
            "strokeWidth": 1
          },
          {
            "el": "path",
            "d": "M24 40H40",
            "stroke": "ink",
            "strokeWidth": 3.2,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M32 42V49",
            "stroke": "ink",
            "strokeWidth": 3.4
          },
          {
            "el": "circle",
            "cx": 32,
            "cy": 52,
            "r": 2.6,
            "fill": "gold"
          }
        ],
        "shield": {
          "scale": 0.966,
          "x": 0.62,
          "y": -1.71
        },
        "symbol": {
          "scale": 1.365,
          "x": -12.35,
          "y": -13.55
        }
      },
      "units": [
        {
          "id": "unit-spearmen",
          "name": "Spearmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-crossbowmen",
          "name": "Crossbowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/2",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": 1,
          "max": null,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-witch-elves",
          "name": "Witch Elves",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 2,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-dark-riders",
          "name": "Dark Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/2",
          "move": "30",
          "range": 30,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": null,
          "max": 3,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-cold-one-knights",
          "name": "Cold One Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 130,
          "min": null,
          "max": 3,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-harpies",
          "name": "Harpies",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "move": "100",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r4"
          ],
          "flying": true
        },
        {
          "id": "unit-war-hydra",
          "name": "War Hydra",
          "kind": "troop",
          "type": "monster",
          "attacks": "6/2",
          "move": "20",
          "range": 20,
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 125,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "unit-bolt-thrower",
          "name": "Bolt Thrower",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "move": "10",
          "range": 40,
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 55,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ]
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 10,
          "unitSize": "1",
          "points": 155,
          "min": 1,
          "max": 1,
          "rules": [
            "r7"
          ]
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "char-sorceress",
          "name": "Sorceress",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-manticore",
          "name": "Manticore",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+2",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-sorceress"
            ]
          },
          "rules": [
            "r8"
          ]
        },
        {
          "id": "mount-chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-sorceress"
            ]
          }
        },
        {
          "id": "mount-cauldron-of-blood",
          "name": "Cauldron of Blood",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+2",
          "move": "30",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-sorceress"
            ]
          },
          "rules": [
            "r9"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Crossbowmen and Dark Riders",
          "summary": "Repeating crossbows: one shot per stand up to 30 cm and two per stand up to 15 cm (a three-stand unit shoots 6 Attacks at 15 cm or less, 3 beyond). Against chargers they shoot 1 Attack per stand regardless of range.",
          "page": 37
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Witch Elves",
          "summary": "They always use initiative to charge when possible (cannot be ordered instead) and never evade. They cannot be driven back by shooting, must pursue or advance when victorious and ignore the terror penalty.",
          "page": 37
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Cold One Knights",
          "summary": "+1 Attack in the first round of each combat when fighting to the front (touching the enemy in the front arc with the frontal edge or corners). They can be brigaded only with other Cold One Knights.",
          "page": 37
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Harpies",
          "summary": "Harpies fly and are based facing the long edge like infantry. A character cannot join a Harpy unit.",
          "page": 37
        },
        {
          "id": "r5",
          "number": 5,
          "title": "War Hydra",
          "summary": "Cannot be in any brigade, not even with other Hydras, and causes terror. Fire breath: 20 cm, 2 Attacks. After a combat round, if it survives, it regenerates 1 hit suffered that round (the hit still counts for the result).",
          "page": 37
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Bolt Thrower",
          "summary": "Dark Elf Bolt Throwers are Elven Bolt Throwers (Rulebook p.75).",
          "page": 37
        },
        {
          "id": "r7",
          "number": 7,
          "title": "General",
          "summary": "If a Hero or Sorceress rolls a double 6 on an order, the General must lose 1 level of Command (e.g. 10 to 9) or execute the character (removed without giving the enemy victory points). A General who blunders also loses 1 level. He can drop at most 2 levels (to 8); after that every blundering subordinate is executed and his own blunders just end the phase.",
          "page": 37
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Manticore",
          "summary": "Generals, Heroes and the Sorceress may ride one. It flies (rider's move 100 cm), adds +2 Attacks and makes the joined unit cause terror.",
          "page": 37
        },
        {
          "id": "r9",
          "number": 9,
          "title": "Cauldron of Blood",
          "summary": "A Sorceress may carry it, which reduces her movement to 30 cm. Only one per army, and only if the army has at least one Witch Elves unit. It adds +2 Attacks and once per battle +1 to a spell casting roll, announced before rolling.",
          "page": 37
        }
      ],
      "spells": [
        {
          "id": "spell-doom-bolt",
          "name": "Doom Bolt",
          "cast": 5,
          "range": 30,
          "summary": "Draw a 30cm line from the Sorceress in any direction; it passes through units but stops at terrain that would block shooting. Every unit under the line, friend or foe, takes 3 shooting attacks. Unengaged units can be driven back; engaged units cannot, but their hits carry over into the first round of combat.",
          "page": 38
        },
        {
          "id": "spell-black-horror",
          "name": "Black Horror",
          "cast": 6,
          "range": 50,
          "summary": "Target an enemy unit the Sorceress can see that is not engaged in combat. It takes 4 attacks with no armour saves and is not driven back by them.",
          "page": 38
        },
        {
          "id": "spell-dominion",
          "name": "Dominion",
          "cast": 4,
          "range": 60,
          "summary": "Target an enemy unit within range, seen or not. Until the end of the opponent's next turn it cannot charge, and in combat it will not pursue or advance, even if it is normally obliged to.",
          "page": 38
        },
        {
          "id": "spell-soul-stealer",
          "name": "Soul Stealer",
          "cast": 5,
          "range": null,
          "summary": "Only when the Sorceress has joined a unit in combat: one enemy unit touching that unit takes 3 attacks with no armour saves. Hits count as struck in the first round of combat.",
          "page": 38
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "mount-cauldron-of-blood",
          "max": 1
        },
        {
          "kind": "requires",
          "unit": "mount-cauldron-of-blood",
          "anyOf": [
            "unit-witch-elves"
          ]
        }
      ]
    },
    {
      "id": "daemons",
      "name": "Daemons",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 40
      },
      "emblem": {
        "shapes": [
          {
            "el": "g",
            "transform": "translate(14.5 34) scale(-0.55 0.55)",
            "children": [
              {
                "el": "path",
                "d": "M0 0C-5 0 -6.2 -5.5 -3.6 -9.5C-2.2 -11.6 -2.8 -14 -1.6 -16.4C-0.9 -14.4 0.2 -13.8 0.6 -15.8C1 -17.6 1.6 -19 2.6 -21C3.4 -18.2 2.4 -16 3.2 -13.6C3.9 -14.2 4.6 -15.4 5.2 -16.6C6.6 -12.6 5.6 -9.6 5.4 -6.8C5.2 -2.6 3.2 0 0 0Z",
                "fill": "accent"
              }
            ]
          },
          {
            "el": "g",
            "transform": "translate(22.5 30.5) scale(-0.78 0.78)",
            "children": [
              {
                "el": "path",
                "d": "M0 0C-5 0 -6.2 -5.5 -3.6 -9.5C-2.2 -11.6 -2.8 -14 -1.6 -16.4C-0.9 -14.4 0.2 -13.8 0.6 -15.8C1 -17.6 1.6 -19 2.6 -21C3.4 -18.2 2.4 -16 3.2 -13.6C3.9 -14.2 4.6 -15.4 5.2 -16.6C6.6 -12.6 5.6 -9.6 5.4 -6.8C5.2 -2.6 3.2 0 0 0Z",
                "fill": "accent"
              },
              {
                "el": "path",
                "d": "M0 0C-2.6 0 -3.2 -3 -1.8 -5.4C-1 -6.8 -0.6 -8.4 0.2 -10.4C1 -8.6 2.8 -6.8 2.8 -4C2.8 -1.6 1.6 0 0 0Z",
                "fill": "gold"
              }
            ]
          },
          {
            "el": "g",
            "transform": "translate(32 29) scale(1.0 1.0)",
            "children": [
              {
                "el": "path",
                "d": "M0 0C-5 0 -6.2 -5.5 -3.6 -9.5C-2.2 -11.6 -2.8 -14 -1.6 -16.4C-0.9 -14.4 0.2 -13.8 0.6 -15.8C1 -17.6 1.6 -19 2.6 -21C3.4 -18.2 2.4 -16 3.2 -13.6C3.9 -14.2 4.6 -15.4 5.2 -16.6C6.6 -12.6 5.6 -9.6 5.4 -6.8C5.2 -2.6 3.2 0 0 0Z",
                "fill": "accent"
              },
              {
                "el": "path",
                "d": "M0 0C-2.6 0 -3.2 -3 -1.8 -5.4C-1 -6.8 -0.6 -8.4 0.2 -10.4C1 -8.6 2.8 -6.8 2.8 -4C2.8 -1.6 1.6 0 0 0Z",
                "fill": "gold"
              }
            ]
          },
          {
            "el": "g",
            "transform": "translate(41.5 30.5) scale(0.78 0.78)",
            "children": [
              {
                "el": "path",
                "d": "M0 0C-5 0 -6.2 -5.5 -3.6 -9.5C-2.2 -11.6 -2.8 -14 -1.6 -16.4C-0.9 -14.4 0.2 -13.8 0.6 -15.8C1 -17.6 1.6 -19 2.6 -21C3.4 -18.2 2.4 -16 3.2 -13.6C3.9 -14.2 4.6 -15.4 5.2 -16.6C6.6 -12.6 5.6 -9.6 5.4 -6.8C5.2 -2.6 3.2 0 0 0Z",
                "fill": "accent"
              },
              {
                "el": "path",
                "d": "M0 0C-2.6 0 -3.2 -3 -1.8 -5.4C-1 -6.8 -0.6 -8.4 0.2 -10.4C1 -8.6 2.8 -6.8 2.8 -4C2.8 -1.6 1.6 0 0 0Z",
                "fill": "gold"
              }
            ]
          },
          {
            "el": "g",
            "transform": "translate(49.5 34) scale(0.55 0.55)",
            "children": [
              {
                "el": "path",
                "d": "M0 0C-5 0 -6.2 -5.5 -3.6 -9.5C-2.2 -11.6 -2.8 -14 -1.6 -16.4C-0.9 -14.4 0.2 -13.8 0.6 -15.8C1 -17.6 1.6 -19 2.6 -21C3.4 -18.2 2.4 -16 3.2 -13.6C3.9 -14.2 4.6 -15.4 5.2 -16.6C6.6 -12.6 5.6 -9.6 5.4 -6.8C5.2 -2.6 3.2 0 0 0Z",
                "fill": "accent"
              }
            ]
          },
          {
            "el": "path",
            "d": "M10 39C16 30 24 27 32 27C40 27 48 30 54 39C48 48 40 51 32 51C24 51 16 48 10 39Z",
            "fill": "ink",
            "stroke": "field",
            "strokeWidth": 1.6
          },
          {
            "el": "ellipse",
            "cx": 32,
            "cy": 39,
            "rx": 8.5,
            "ry": 9,
            "fill": "gold"
          },
          {
            "el": "path",
            "d": "M32 30.5C29.8 34.5 29.8 43.5 32 47.5C34.2 43.5 34.2 34.5 32 30.5Z",
            "fill": "ink"
          }
        ],
        "shield": {
          "scale": 0.744,
          "x": 8.18,
          "y": 8.17
        },
        "symbol": {
          "scale": 1.268,
          "x": -8.57,
          "y": -6.03
        }
      },
      "units": [
        {
          "id": "unit-daemon-horde",
          "name": "Daemon Horde",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": 3,
          "max": null
        },
        {
          "id": "unit-daemon-swarm",
          "name": "Daemon Swarm",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2",
          "move": "20",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": null,
          "max": 4,
          "rules": [
            "r1"
          ],
          "noItems": true
        },
        {
          "id": "unit-daemon-cavalry",
          "name": "Daemon Cavalry",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "4",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3
        },
        {
          "id": "unit-daemon-hounds",
          "name": "Daemon Hounds",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-daemon-beasts",
          "name": "Daemon Beasts",
          "kind": "troop",
          "type": "monster",
          "attacks": "5",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 200,
          "min": null,
          "max": 1
        },
        {
          "id": "unit-daemon-flyers",
          "name": "Daemon Flyers",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "move": "100",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r2"
          ],
          "flying": true
        },
        {
          "id": "unit-greater-daemon",
          "name": "Greater Daemon",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "move": "100",
          "hits": 6,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 280,
          "min": null,
          "max": 1,
          "rules": [
            "r3"
          ],
          "flying": true
        },
        {
          "id": "char-daemon-overlord",
          "name": "Daemon Overlord",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "char-daemon-lord-hero",
          "name": "Daemon Lord Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "char-daemon-sorcerer",
          "name": "Daemon Sorcerer",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-daemon-overlord",
              "char-daemon-lord-hero",
              "char-daemon-sorcerer"
            ]
          },
          "rules": [
            "r7"
          ]
        }
      ],
      "rules": [
        {
          "id": "ignore-terror",
          "title": "Ignore Terror",
          "summary": "Daemon units ignore the -1 Attack penalty for fighting terrifying troops.",
          "page": 40
        },
        {
          "id": "daemonic-instability",
          "title": "Daemonic Instability",
          "summary": "At the start of your Command phase, before initiative moves, every Daemon unit that has lost at least one stand tests on a D6 (-1 if only one stand of three remains and no friendly Daemon Wizard is within 20 cm). On 0-1 a stand is removed (and a joined character with the last stand is destroyed), on 2-3 the unit becomes confused, on 4-5 nothing happens unless it is confused, in which case it recovers, and on 6+ the unit regains one stand placed against another stand, facing the same way, if there is room.",
          "page": 40
        },
        {
          "id": "r1",
          "number": 1,
          "title": "Daemon Swarms",
          "summary": "Cannot be driven back by shooting and never roll for drive backs. A Daemon Swarm cannot carry a magic item.",
          "page": 40
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Daemon Flyers",
          "summary": "They fly and, unlike other monsters, are based facing the long edge like infantry.",
          "page": 40
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Greater Daemons",
          "summary": "They fly whatever the model looks like and cause terror. With 4-5 hits at the end of a Shooting or Combat phase and out of combat they are badly hurt: hits are wiped and Hits and Attacks halve (to 3 Hits, 4 Attacks).",
          "page": 40
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Daemon Overlord",
          "summary": "The General. For +25 points he gains Wizard powers and may then carry a magic item for a General or a Wizard. His command range still covers the whole battlefield.",
          "page": 40
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Daemonic Wings",
          "summary": "Daemon characters may be given the ability to fly (wings, hovering discs or teleporting, as the model suggests).",
          "page": 40
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Favour of the Gods",
          "summary": "The Daemon Overlord, Lord Heroes or Sorcerers may take it: +1 Attack and the character causes terror.",
          "page": 40
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Chariot Mount",
          "summary": "Generals, Wizards and Heroes may ride a Chariot and add +1 to their Attacks.",
          "page": 40
        }
      ],
      "items": [
        {
          "id": "item-daemonic-wings",
          "name": "Daemonic Wings",
          "kind": "upgrade",
          "points": 10,
          "move": "100",
          "host": [
            {
              "units": [
                "char-daemon-overlord",
                "char-daemon-lord-hero",
                "char-daemon-sorcerer"
              ]
            }
          ],
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "item-favour-of-the-gods",
          "name": "Favour of the Gods",
          "kind": "upgrade",
          "points": 50,
          "host": [
            {
              "units": [
                "char-daemon-overlord",
                "char-daemon-lord-hero",
                "char-daemon-sorcerer"
              ]
            }
          ],
          "max": 1,
          "attacks": "+1",
          "rules": [
            "r6"
          ]
        },
        {
          "id": "item-wizard-powers",
          "name": "Wizard Powers",
          "kind": "upgrade",
          "points": 25,
          "host": [
            {
              "units": [
                "char-daemon-overlord"
              ]
            }
          ],
          "max": 1,
          "grantsRoles": [
            "wizard"
          ],
          "rules": [
            "r4"
          ]
        }
      ],
      "spells": [
        {
          "id": "spell-summon-daemons",
          "name": "Summon Daemons",
          "cast": 4,
          "range": 60,
          "summary": "Target a friendly Daemon unit, originally of 3 stands, that has lost 1 or 2 stands; it need not be seen. It regains one stand, placed behind, in front of or beside another of its stands and facing the same way. In combat the stand may be placed touching the enemy and counts as charging if the unit charged. If it cannot be placed, the spell fails.",
          "page": 41
        },
        {
          "id": "spell-daemonic-rage",
          "name": "Daemonic Rage",
          "cast": 5,
          "range": 30,
          "summary": "Every friendly unit within 30cm gets a bonus +1 Attack in the following Combat phase; it can go to any stand and move to another stand each round.",
          "page": 41
        },
        {
          "id": "spell-sorcerous-blast",
          "name": "Sorcerous Blast",
          "cast": 5,
          "range": 30,
          "summary": "Target an enemy unit the Wizard can see that is not engaged in combat. It takes 3 shooting attacks that ignore armour, and it can be driven back as by normal shooting.",
          "page": 41
        },
        {
          "id": "spell-frenzy-of-chaos",
          "name": "Frenzy of Chaos",
          "cast": 6,
          "range": 30,
          "summary": "Target a friendly unit engaged in combat within range, seen or not. Until the end of the following Combat phase it re-rolls failed attack dice in combat; a die that was already re-rolled cannot be re-rolled again.",
          "page": 41
        }
      ]
    },
    {
      "id": "vampire-counts",
      "name": "Vampire Counts",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 43
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M32 22C29 22 28 25 28 27C24 22 17 20 10 22C14 25 15 28 14 32C18 30 21 31 23 34C24 31 27 31 28 33C29 36 31 38 32 40C33 38 35 36 36 33C37 31 40 31 41 34C43 31 46 30 50 32C49 28 50 25 54 22C47 20 40 22 36 27C36 25 35 22 32 22Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M29.5 21L29 17L31 20.5M34.5 21L35 17L33 20.5",
            "fill": "ink",
            "stroke": "ink",
            "strokeWidth": 1.2,
            "strokeLinejoin": "round"
          },
          {
            "el": "path",
            "d": "M32 42C35 46 36 48 36 50C36 52.5 34 54 32 54C30 54 28 52.5 28 50C28 48 29 46 32 42Z",
            "fill": "accent"
          },
          {
            "el": "circle",
            "cx": 30.5,
            "cy": 26,
            "r": 1,
            "fill": "gold"
          },
          {
            "el": "circle",
            "cx": 33.5,
            "cy": 26,
            "r": 1,
            "fill": "gold"
          }
        ],
        "shield": {
          "scale": 0.796,
          "x": 6.53,
          "y": 2.54
        },
        "symbol": {
          "scale": 1.326,
          "x": -10.42,
          "y": -14.57
        }
      },
      "units": [
        {
          "id": "unit-skeletons",
          "name": "Skeletons",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-zombies",
          "name": "Zombies",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2",
          "move": "20",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 35,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-ghouls",
          "name": "Ghouls",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": null
        },
        {
          "id": "unit-grave-guard",
          "name": "Grave Guard",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 4
        },
        {
          "id": "unit-ethereal-host",
          "name": "Ethereal Host",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 2,
          "rules": [
            "r1"
          ],
          "noItems": true
        },
        {
          "id": "unit-black-knights",
          "name": "Black Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 4
        },
        {
          "id": "unit-dire-wolves",
          "name": "Dire Wolves",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "2",
          "move": "30",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 4,
          "rules": [
            "r2"
          ],
          "noItems": true
        },
        {
          "id": "unit-fell-bats",
          "name": "Fell Bats",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "move": "100",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r3"
          ],
          "flying": true
        },
        {
          "id": "char-vampire-lord",
          "name": "Vampire Lord",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 150,
          "min": 1,
          "max": 1,
          "rules": [
            "r4"
          ],
          "itemRoles": [
            "wizard"
          ]
        },
        {
          "id": "char-vampire",
          "name": "Vampire",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "char-necromancer",
          "name": "Necromancer",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-winged-nightmare",
          "name": "Winged Nightmare",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+2",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-vampire-lord",
              "char-vampire",
              "char-necromancer"
            ]
          },
          "rules": [
            "r5"
          ]
        },
        {
          "id": "mount-black-coach",
          "name": "Black Coach",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 40,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-vampire-lord",
              "char-vampire"
            ]
          },
          "rules": [
            "r6"
          ]
        }
      ],
      "rules": [
        {
          "id": "undead",
          "title": "Undead",
          "summary": "All units except Ghouls are Undead: they never act on initiative (so cannot make a supporting charge for Ghouls charging on initiative) and move in the Command phase only when ordered (Fell Bats may home back). They ignore the -1 Command penalty for enemies within 20 cm and the -1 Combat penalty for terrifying troops, and can never become confused. Ghouls count as ordinary mortals.",
          "page": 43
        },
        {
          "id": "r1",
          "number": 1,
          "title": "Ethereal Host",
          "summary": "Always hit on 4+ whether the enemy is in the open, defended or fortified (the enemy still counts as such for everything else, like charge bonuses). Cannot be driven back by shooting, causes terror and cannot carry magic items.",
          "page": 43
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Dire Wolves",
          "summary": "When charging an enemy in the open they get an extra +1 Attack, as chariots and monsters do. Dire Wolves cannot carry magic items.",
          "page": 43
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Fell Bats",
          "summary": "Fell Bats fly and may home back without an order, though they cannot use initiative. They are based on the long edge like infantry.",
          "page": 43
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Vampire Lords",
          "summary": "The General is also a sorcerer: casts spells like a Wizard and can carry a magic item for a General or a Wizard. His command range still covers the whole battlefield.",
          "page": 43
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Winged Nightmare",
          "summary": "Any character may ride one. It flies (rider's move 100 cm), adds +2 Attacks and makes the joined unit cause terror.",
          "page": 43
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Black Coach",
          "summary": "A Vampire Lord or Vampire may ride in it, adding +1 to his Attacks. The joined unit causes terror.",
          "page": 43
        }
      ],
      "spells": [
        {
          "id": "spell-raise-dead",
          "name": "Raise Dead",
          "cast": 5,
          "range": 30,
          "summary": "Target a combat engagement within 30cm, seen or not (each engagement at most once per turn). Create a new 3-stand Skeleton unit whose stands touch enemy stands of that engagement or support friends in it, without splitting the engagement; if not all stands fit, the spell fails. Raised units do not count as charging and are ignored for break points and victory points.",
          "page": 44
        },
        {
          "id": "spell-vanhels-danse-macabre",
          "name": "Vanhel's Danse Macabre",
          "cast": 5,
          "range": 40,
          "summary": "Target one friendly unit other than Ghouls within range, seen or not. It moves as if it had received an order in the Command phase. Single unit only (never a brigade), no supporting charge; characters that have joined it stay where they are.",
          "page": 44
        },
        {
          "id": "spell-death-bolt",
          "name": "Death Bolt",
          "cast": 5,
          "range": 30,
          "summary": "Target an enemy unit the Necromancer can see that is not engaged in combat. It takes 3 shooting attacks that ignore armour, and it can be driven back as by normal shooting.",
          "page": 44
        },
        {
          "id": "spell-curse-of-years",
          "name": "Curse of Years",
          "cast": 6,
          "range": null,
          "summary": "Only when the Wizard has joined a unit in combat: one enemy unit touching that unit takes 6 attacks. Hits count as struck in the first round of combat.",
          "page": 44
        }
      ]
    },
    {
      "id": "araby",
      "name": "Araby",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 46
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M15 43C20 37 30 38 33 41H44L51 35C52 34 53.5 35 53 36.5L48 44C46 48 40 50 32 50C24 50 17 48 15 43Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M26 50H38L40 54H24Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M15 43C13 42 12 40 13.5 39",
            "fill": "none",
            "stroke": "ink",
            "strokeWidth": 2.4,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M28 38C26 36 27 34 29 33",
            "fill": "none",
            "stroke": "ink",
            "strokeWidth": 2.4,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M51.5 33.5C50 30 45 30 44 26",
            "fill": "none",
            "stroke": "accent",
            "strokeWidth": 2,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M44 26C43 22 47 20 46 16",
            "fill": "none",
            "stroke": "accent",
            "strokeWidth": 3.2,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M46 16C45 10 37 8 32 11C27 14 28 21 33 21C37 21 37 16 34 16",
            "fill": "none",
            "stroke": "accent",
            "strokeWidth": 4.2,
            "strokeLinecap": "round"
          },
          {
            "el": "circle",
            "cx": 22,
            "cy": 22,
            "r": 1.6,
            "fill": "gold"
          },
          {
            "el": "circle",
            "cx": 18,
            "cy": 15,
            "r": 1.1,
            "fill": "gold"
          },
          {
            "el": "circle",
            "cx": 25,
            "cy": 12,
            "r": 1.1,
            "fill": "gold"
          }
        ],
        "shield": {
          "scale": 0.788,
          "x": 6.49,
          "y": 6.27
        },
        "symbol": {
          "scale": 1.254,
          "x": -8.6,
          "y": -6.56
        }
      },
      "units": [
        {
          "id": "unit-spearmen",
          "name": "Spearmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-bowmen",
          "name": "Bowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-guards",
          "name": "Guards",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 4,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-knights",
          "name": "Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": null
        },
        {
          "id": "unit-desert-riders",
          "name": "Desert Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "move": "30",
          "range": 15,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": null,
          "max": null,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-camel-riders",
          "name": "Camel Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "move": "30",
          "range": 30,
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 100,
          "min": null,
          "max": 2,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-magic-carpets",
          "name": "Magic Carpets",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "1/2",
          "move": "100",
          "range": 15,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r4"
          ],
          "flying": true
        },
        {
          "id": "unit-elephants",
          "name": "Elephants",
          "kind": "troop",
          "type": "monster",
          "attacks": "5",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 200,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "char-wizard",
          "name": "Wizard",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-flying-carpet",
          "name": "Flying Carpet",
          "kind": "mount",
          "type": "chariot-mount",
          "flying": true,
          "attacks": "+0",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 10,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-wizard"
            ]
          },
          "rules": [
            "r6"
          ]
        },
        {
          "id": "mount-elephant",
          "name": "Elephant",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 65,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-wizard"
            ]
          },
          "rules": [
            "r7"
          ]
        },
        {
          "id": "mount-djinn",
          "name": "Djinn",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+2/+2",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 90,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-wizard"
            ]
          },
          "rules": [
            "r8"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Guards",
          "summary": "The first order given to Guards each turn succeeds on a command roll of 10 or less if it comes from the General himself, with no penalties. Further orders use the General's normal value and penalties. Applies to Guards alone, not to brigades that include them.",
          "page": 46
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Desert Riders",
          "summary": "Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers); front-edge line of sight is still needed to charge.",
          "page": 46
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Camel Riders",
          "summary": "Orders to Camel Riders ignore distance modifiers (characters still need to be in range), but every order to them or to a brigade containing them takes -1 Command.",
          "page": 46
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Magic Carpets",
          "summary": "They fly, are rated as aerial cavalry and can be pursued by any enemy type. They shoot 15 cm with 360 degree vision, but still need front-edge line of sight to charge.",
          "page": 46
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Elephants",
          "summary": "Elephants cause terror and cannot be brigaded with cavalry. Instead of becoming confused they stampede until the end of their player's next Command phase: they cannot be ordered or use initiative, and at the start of the Command phase each rolls a D6 (1-2 toward the nearest enemy, 3-4 away from the nearest enemy, 5 toward the nearest friend, 6 away from the nearest friend), charging or bursting through whatever they meet. A stampeding Elephant that charges fights as an enemy to everyone, must pursue when winning and halts if the foe is destroyed.",
          "page": 46
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Flying Carpet",
          "summary": "Counts as a flying chariot mount.",
          "page": 46
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Elephant",
          "summary": "A standard monster mount, except that a character riding it cannot join a friendly cavalry unit. A unit joined by the rider causes terror.",
          "page": 46
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Djinn",
          "summary": "The Djinn turns master and Djinn into a whirlwind so the stand flies like any flying mount. A Wizard with a Djinn casts the Curse of the Djinn with +1, and the Djinn adds +2 shooting Attacks to a stand of the unit he has joined (only when joined). A unit joined by the Wizard causes terror.",
          "page": 46
        }
      ],
      "spells": [
        {
          "id": "spell-sand-storm",
          "name": "Sand Storm",
          "cast": 4,
          "range": 30,
          "summary": "Cast on the Wizard himself. Until the end of the opponent's next turn every order given to an enemy unit within 30cm of him suffers a -1 Command penalty (checked at each order separately).",
          "page": 47
        },
        {
          "id": "spell-mirage",
          "name": "Mirage",
          "cast": 4,
          "range": 60,
          "summary": "Place an extra unit from the Araby list (infantry, cavalry or monsters) as an illusion within 60cm of the Wizard and more than 20cm from any enemy. It cannot move, fight or be harmed, but the enemy must treat it as real (command penalties for proximity, shooting at it as the closest target) until an enemy unit touches it in any way or an Araby unit or character moves through it. While it is on the table the Wizard cannot cast other spells; casting a new one ends the Mirage.",
          "page": 47
        },
        {
          "id": "spell-sunstrike",
          "name": "Sunstrike",
          "cast": 5,
          "range": 30,
          "summary": "Draw a 30cm line from the Wizard in any direction; it passes through units but stops at terrain that would block shooting. Every unit under the line, friend or foe, takes 3 shooting attacks. Unengaged units can be driven back; engaged units cannot, but their hits carry over into the first round of combat.",
          "page": 47
        },
        {
          "id": "spell-curse-of-the-djinn",
          "name": "Curse of the Djinn",
          "cast": 6,
          "range": 30,
          "summary": "Target an enemy unit within range. During the following Combat phase it must re-roll all its successful armour saves. A Wizard with a Djinn adds +1 to the casting roll (casts on 5+).",
          "page": 47
        }
      ]
    },
    {
      "id": "dogs-of-war",
      "name": "Dogs of War",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 49
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M19 45L47 17M45 45L17 17",
            "stroke": "ink",
            "strokeWidth": 3.4,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M47 17L49 13L50 15Z M17 17L15 13L14 15Z",
            "fill": "ink",
            "stroke": "ink",
            "strokeWidth": 2.4,
            "strokeLinejoin": "round"
          },
          {
            "el": "path",
            "d": "M14 40L24 50M50 40L40 50",
            "stroke": "ink",
            "strokeWidth": 3,
            "strokeLinecap": "round"
          },
          {
            "el": "circle",
            "cx": 15,
            "cy": 49,
            "r": 2.6,
            "fill": "ink"
          },
          {
            "el": "circle",
            "cx": 49,
            "cy": 49,
            "r": 2.6,
            "fill": "ink"
          },
          {
            "el": "circle",
            "cx": 32,
            "cy": 31,
            "r": 10.5,
            "fill": "gold",
            "stroke": "ink",
            "strokeWidth": 2.2
          },
          {
            "el": "circle",
            "cx": 32,
            "cy": 31,
            "r": 6.5,
            "fill": "none",
            "stroke": "ink",
            "strokeWidth": 1.2
          },
          {
            "el": "path",
            "d": "M32 26.5L33.3 29.7L36.6 30L34.1 32.1L34.9 35.4L32 33.6L29.1 35.4L29.9 32.1L27.4 30L30.7 29.7Z",
            "fill": "accent"
          }
        ],
        "shield": {
          "scale": 0.768,
          "x": 7.42,
          "y": 5.58
        },
        "symbol": {
          "scale": 1.459,
          "x": -14.69,
          "y": -14.33
        }
      },
      "units": [
        {
          "id": "unit-pikemen",
          "name": "Pikemen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 50,
          "min": 2,
          "max": null,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-crossbowmen",
          "name": "Crossbowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-handgunners",
          "name": "Handgunners",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 2,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-swordsmen",
          "name": "Swordsmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": null,
          "max": 4
        },
        {
          "id": "unit-ogres",
          "name": "Ogres",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 105,
          "min": null,
          "max": 1,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-dwarfs",
          "name": "Dwarfs",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-marauders",
          "name": "Marauders",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-light-cavalry",
          "name": "Light Cavalry",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "move": "30",
          "range": 15,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": null,
          "max": 4,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-knights",
          "name": "Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-galloper-guns",
          "name": "Galloper Guns",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2+ bounce",
          "move": "20",
          "range": 40,
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "unit-giant",
          "name": "Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "move": "20",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ]
        },
        {
          "id": "unit-birdmen",
          "name": "Birdmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "move": "100",
          "range": 30,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r7"
          ],
          "flying": true
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "char-paymaster",
          "name": "Paymaster",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r8"
          ]
        },
        {
          "id": "char-wizard",
          "name": "Wizard",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-griffon",
          "name": "Griffon",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+2",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-paymaster",
              "char-wizard"
            ]
          },
          "rules": [
            "r9"
          ]
        },
        {
          "id": "mount-pay-wagon",
          "name": "Pay Wagon",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 20,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-paymaster"
            ]
          },
          "rules": [
            "r8"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Pikemen",
          "summary": "Pikemen are based facing the short edge like cavalry, cannot enter dense terrain (even partially) and are defended only when fighting to the front on higher ground or behind a low obstacle. Enemies get no charge bonus charging their front, and Pikemen get none themselves. They can support and be supported only by other Pikemen; otherwise they count as infantry.",
          "page": 49
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Handgunners",
          "summary": "Enemy Armour counts one worse when shot by Handgunners. One Crossbowmen unit per full 1000 points may be replaced by Handgunners (paying their extra cost) and still count toward the Crossbowmen min/max, while also counting toward the Handgunners min/max.",
          "page": 49
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Ogres",
          "summary": "An Ogre unit must use initiative to charge an enemy unit of humans (men, not Dwarfs, Elves and the like) that is within 20 cm at the start of the Command phase and can be reached. This is automatic.",
          "page": 49
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Light Cavalry",
          "summary": "Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers). Front-edge line of sight is still needed to charge.",
          "page": 49
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Galloper Guns",
          "summary": "Light artillery that moves 20 cm (half pace 10 cm) and uses cannon shooting rules (bounce through, no saves, reduced cover; Rulebook p.74) with a range of only 40 cm. They may shoot grapeshot at chargers as usual.",
          "page": 49
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Giants",
          "summary": "Giants always get their own order and can only be brigaded with other Giants. A failed order means rolling on the Giant Goes Wild chart (blunders are ignored). With 5-7 hits at the end of a Shooting or Combat phase and out of combat, a Giant is badly hurt: hits are wiped and its Hits and Attacks halve (to 4 each). Giants cause terror.",
          "page": 49
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Birdmen",
          "summary": "Birdmen fly and still shoot their crossbows, but can be pursued by any enemy type. They are based on the long edge like other infantry.",
          "page": 50
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Paymaster, Pay Wagon",
          "summary": "At most one Paymaster per army, and only the Paymaster may use the Pay Wagon. With the wagon he may bribe nearby units, adding +1 to all his Command checks for a single turn.",
          "page": 50
        },
        {
          "id": "r9",
          "number": 9,
          "title": "Griffon",
          "summary": "Generals, Wizards and Heroes may ride a Griffon. It flies (rider's move 100 cm), adds +2 Attacks and makes the joined unit cause terror.",
          "page": 50
        }
      ],
      "spells": [
        {
          "id": "spell-ball-of-flame",
          "name": "Ball of Flame",
          "cast": 5,
          "range": 30,
          "summary": "Draw a 30cm line from the Wizard in any direction; it passes through units but stops at terrain that would block shooting. Every unit under the line, friend or foe, takes 3 shooting attacks. Unengaged units can be driven back; engaged units cannot, but their hits carry over into the first round of combat.",
          "page": 51
        },
        {
          "id": "spell-voice-of-command",
          "name": "Voice of Command",
          "cast": 5,
          "range": 30,
          "summary": "Target one unengaged friendly unit within range, seen or not. It moves as if it had received an order in the Command phase. Single unit only (never a brigade), no supporting charge; characters that have joined it stay where they are.",
          "page": 51
        },
        {
          "id": "spell-weird-enchantment",
          "name": "Weird Enchantment",
          "cast": 4,
          "range": 30,
          "summary": "Target an enemy unit within range, seen or not, until the end of the opponent's next turn. It moves at half pace in every situation (charges too) and counts all enemies as terrifying (-1 Attack) even if normally immune; a unit that causes terror loses it. Undead and Daemons ignore the terror part but suffer the rest.",
          "page": 51
        },
        {
          "id": "spell-teleport",
          "name": "Teleport",
          "cast": 2,
          "range": null,
          "summary": "The Wizard moves anywhere on the table and may leave or join a unit (even into or out of combat). Afterwards he may cast one more spell that turn, rolled as normal, but it must not be another Teleport.",
          "page": 51
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "char-paymaster",
          "max": 1
        },
        {
          "kind": "absoluteMax",
          "unit": "mount-pay-wagon",
          "max": 1
        }
      ],
      "minCredits": [
        {
          "unit": "unit-handgunners",
          "countsTowardMinOf": "unit-crossbowmen",
          "perThousand": 1
        }
      ]
    },
    {
      "id": "ogre-kingdoms",
      "name": "Ogre Kingdoms",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 53
      },
      "emblem": {
        "shapes": [
          {
            "el": "g",
            "transform": "translate(0 -3)",
            "children": [
              {
                "el": "g",
                "transform": "translate(32 32) rotate(-45) translate(-32 -30)",
                "children": [
                  {
                    "el": "path",
                    "d": "M24 2H40V27C40 29 39 30 37 30H27C25 30 24 29 24 27Z",
                    "fill": "ink"
                  },
                  {
                    "el": "circle",
                    "cx": 35.5,
                    "cy": 7,
                    "r": 2,
                    "fill": "field"
                  },
                  {
                    "el": "path",
                    "d": "M25 27H39",
                    "stroke": "gold",
                    "strokeWidth": 2
                  },
                  {
                    "el": "rect",
                    "x": 29,
                    "y": 30,
                    "width": 6,
                    "height": 28,
                    "rx": 2,
                    "fill": "ink"
                  },
                  {
                    "el": "path",
                    "d": "M29 48H35M29 53H35",
                    "stroke": "field",
                    "strokeWidth": 1
                  }
                ]
              },
              {
                "el": "g",
                "transform": "translate(32 32) scale(0.86) translate(-34 -32)",
                "children": [
                  {
                    "el": "path",
                    "d": "M26 40L15 51",
                    "stroke": "ink",
                    "strokeWidth": 7,
                    "strokeLinecap": "round"
                  },
                  {
                    "el": "path",
                    "d": "M26 40L15 51",
                    "stroke": "gold",
                    "strokeWidth": 3.6,
                    "strokeLinecap": "round"
                  },
                  {
                    "el": "circle",
                    "cx": 11.5,
                    "cy": 50,
                    "r": 3.6,
                    "fill": "gold",
                    "stroke": "ink",
                    "strokeWidth": 1.8
                  },
                  {
                    "el": "circle",
                    "cx": 16,
                    "cy": 54.5,
                    "r": 3.6,
                    "fill": "gold",
                    "stroke": "ink",
                    "strokeWidth": 1.8
                  },
                  {
                    "el": "path",
                    "d": "M22 43C19 34 22 22 31 15C39 9 50 9 54 14C58 19 56 30 49 38C42 45 30 49 22 43Z",
                    "fill": "accent",
                    "stroke": "ink",
                    "strokeWidth": 3,
                    "strokeLinejoin": "round"
                  },
                  {
                    "el": "path",
                    "d": "M24 37C26 41 30 42 33 41",
                    "fill": "none",
                    "stroke": "gold",
                    "strokeWidth": 3,
                    "strokeLinecap": "round"
                  },
                  {
                    "el": "path",
                    "d": "M36 20C42 17 48 17 50 20M33 27C40 24 46 25 48 28",
                    "fill": "none",
                    "stroke": "field",
                    "strokeWidth": 1.6,
                    "strokeLinecap": "round",
                    "opacity": 0.55
                  }
                ]
              }
            ]
          }
        ],
        "shield": {
          "scale": 0.655,
          "x": 12.42,
          "y": 12.23
        },
        "symbol": {
          "scale": 1.196,
          "x": -3.73,
          "y": -1.34
        }
      },
      "units": [
        {
          "id": "unit-bull-ogres",
          "name": "Bull Ogres",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 105,
          "min": 2,
          "max": null,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-leadbelchers",
          "name": "Leadbelchers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/2",
          "move": "20",
          "range": 15,
          "hits": 4,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 2,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-ironguts",
          "name": "Ironguts",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 140,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-yhetees",
          "name": "Yhetees",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 2,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-gnoblars",
          "name": "Gnoblars",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "move": "20",
          "range": 15,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": null,
          "max": 4,
          "rules": [
            "r4"
          ],
          "noItems": true
        },
        {
          "id": "unit-gorgers",
          "name": "Gorgers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "unit-rhinox-riders",
          "name": "Rhinox Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "5",
          "move": "30",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 200,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ]
        },
        {
          "id": "unit-sabretusks",
          "name": "Sabretusks",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 1
        },
        {
          "id": "unit-slave-giant",
          "name": "Slave Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "move": "20",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r7"
          ]
        },
        {
          "id": "unit-scrap-launcher",
          "name": "Scrap Launcher",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "move": "10",
          "range": 60,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "1",
          "points": 75,
          "min": null,
          "max": 1,
          "rules": [
            "r8"
          ]
        },
        {
          "id": "char-tyrant",
          "name": "Tyrant",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-bruiser",
          "name": "Bruiser",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "char-butcher",
          "name": "Butcher",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-bull-rhinox",
          "name": "Bull Rhinox",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 65,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-tyrant",
              "char-bruiser",
              "char-butcher"
            ]
          },
          "rules": [
            "r9"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Bull Ogres",
          "summary": "If Bull Ogres could use initiative to charge an enemy unit of humans at the start of the Command phase, they must do so automatically. 'Humans' means all men, including Chaos Warriors and Marauders, but not Dwarfs, Elves and the like.",
          "page": 53
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Leadbelchers",
          "summary": "Their cannons reach only 15 cm; the unit has 2 shooting attacks, and its hits impose -1 on armour saves.",
          "page": 53
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Yhetees",
          "summary": "When charging an enemy in the open they get an extra +1 Attack, like chariots and monsters. They can support and be supported only by other Yhetee units, and must pursue retreating enemies and advance into combat when able.",
          "page": 53
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Gnoblars",
          "summary": "May shoot as if with bows, but only 15 cm. A Gnoblar stand can be supported only by other Gnoblar stands (though it can support other infantry). Gnoblars cannot carry magic items and characters cannot join them.",
          "page": 53
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Gorgers",
          "summary": "Orders to Gorgers (or to a brigade with them) take -1 Command, but distance modifiers are ignored, and they can pursue any retreating enemy. They need not deploy: name a point and issue an infiltration order from any character (range covers the whole table; the standard -1 and enemy proximity apply). The point must be in dense terrain on the table or on a base edge other than the enemy's own; place the unit there, not touching enemies. The order counts as its first and failed attempts may be repeated. No Command penalty for dense terrain.",
          "page": 53
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Rhinox Riders",
          "summary": "Immune to terror, and +1 Attack when charging an enemy in the open, like chariots and monsters.",
          "page": 53
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Slave Giant",
          "summary": "Giants always get their own order and can only be brigaded with other Giants. A failed order means rolling on the Giant Goes Wild chart (blunders are ignored). With 5-7 hits at the end of a Shooting or Combat phase and out of combat, a Giant is badly hurt: hits are wiped and its Hits and Attacks halve (to 4 each). Giants cause terror.",
          "page": 53
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Scrap Launcher",
          "summary": "A Stone Thrower as described in the Rulebook (p.75).",
          "page": 53
        },
        {
          "id": "r9",
          "number": 9,
          "title": "Bull Rhinox",
          "summary": "The Tyrant, Bruisers and Butchers may ride it. A unit joined by a character on this beast causes terror.",
          "page": 53
        }
      ],
      "spells": [
        {
          "id": "spell-tooth-cracker",
          "name": "Tooth Cracker",
          "cast": 3,
          "range": 30,
          "summary": "Target an unengaged friendly unit within range, seen or not. Until your next turn it cannot be driven back by enemy shooting, and until the end of your next Command phase it cannot become confused.",
          "page": 54
        },
        {
          "id": "spell-bone-cruncher",
          "name": "Bone Cruncher",
          "cast": 5,
          "range": 30,
          "summary": "Target an enemy unit the Butcher can see that is not engaged in combat. It takes 3 shooting attacks that ignore armour, and it can be driven back as by normal shooting.",
          "page": 54
        },
        {
          "id": "spell-bull-gorger",
          "name": "Bull Gorger",
          "cast": 4,
          "range": null,
          "summary": "Only when the Butcher has joined a unit in combat. For the following Combat phase every stand of that unit, joined characters included, gets +1 Attack.",
          "page": 54
        },
        {
          "id": "spell-troll-guts",
          "name": "Troll Guts",
          "cast": 5,
          "range": 30,
          "summary": "Target one friendly unit engaged in combat within range. Its Hits value is +1 until the end of the following Combat phase; then it returns to normal and any outstanding hits are applied, which may remove stands.",
          "page": 54
        }
      ]
    },
    {
      "id": "albion",
      "name": "Albion",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 56
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M14 47Q32 40 50 47V50H14Z",
            "fill": "accent"
          },
          {
            "el": "rect",
            "x": 18,
            "y": 24,
            "width": 7,
            "height": 21,
            "rx": 1.5,
            "fill": "ink"
          },
          {
            "el": "rect",
            "x": 39,
            "y": 24,
            "width": 7,
            "height": 21,
            "rx": 1.5,
            "fill": "ink"
          },
          {
            "el": "rect",
            "x": 15.5,
            "y": 17,
            "width": 33,
            "height": 6,
            "rx": 1.5,
            "fill": "ink"
          },
          {
            "el": "rect",
            "x": 29,
            "y": 31,
            "width": 6,
            "height": 14,
            "rx": 1.5,
            "fill": "gold"
          }
        ],
        "shield": {
          "scale": 0.864,
          "x": 4.37,
          "y": 0.31
        },
        "symbol": {
          "scale": 1.622,
          "x": -19.92,
          "y": -22.35
        }
      },
      "units": [
        {
          "id": "unit-warriors",
          "name": "Warriors",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-slingers",
          "name": "Slingers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": 1,
          "max": 6
        },
        {
          "id": "unit-ogres",
          "name": "Ogres",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 105,
          "min": null,
          "max": 2,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-wolfhounds",
          "name": "Wolfhounds",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 6
        },
        {
          "id": "unit-riders",
          "name": "Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 4
        },
        {
          "id": "unit-chariots",
          "name": "Chariots",
          "kind": "troop",
          "type": "chariot",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": 1,
          "max": 4
        },
        {
          "id": "unit-giant",
          "name": "Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "move": "20",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-giant-eagles",
          "name": "Giant Eagles",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "move": "100",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 1,
          "rules": [
            "r3"
          ],
          "flying": true
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "char-druid",
          "name": "Druid",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-giant-eagle",
          "name": "Giant Eagle",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+2",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 20,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-druid"
            ]
          },
          "rules": [
            "r4"
          ]
        },
        {
          "id": "mount-chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-druid"
            ]
          },
          "rules": [
            "r5"
          ]
        },
        {
          "id": "unit-fenbeast",
          "name": "Fenbeast",
          "kind": "troop",
          "type": "monster",
          "attacks": "6",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 0,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ],
          "notes": "Cannot be fielded in the standard way: it appears only through the Druid's Summon Fenbeast spell, so it costs no points."
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Ogres",
          "summary": "If Ogres could use initiative to charge an enemy unit of humans at the start of the Command phase, they must do so automatically. 'Humans' means all men, including Chaos Warriors and Marauders, but not Dwarfs, Elves and the like.",
          "page": 56
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Giant",
          "summary": "Giants always get their own order and can only be brigaded with other Giants. A failed order means rolling on the Giant Goes Wild chart (blunders are ignored). With 5-7 hits at the end of a Shooting or Combat phase and out of combat, a Giant is badly hurt: hits are wiped and its Hits and Attacks halve (to 4 each). Giants cause terror.",
          "page": 56
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Giant Eagle",
          "summary": "Giant Eagles can fly.",
          "page": 56
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Giant Eagle Mount",
          "summary": "Only Druids may ride a Giant Eagle. It flies (rider's move 60 to 100 cm) and adds +2 Attacks.",
          "page": 56
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Chariot Mount",
          "summary": "Generals, Druids and Heroes may ride a Chariot and add +1 to their Attacks.",
          "page": 56
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Fenbeast",
          "summary": "Not fielded in the standard way: it appears only through the Druid's Summon Fenbeast spell. It cannot be brigaded (not even with other Fenbeasts) and never uses initiative to move. The Druid commands it at Command 8 (one better than his own 7). It moves through bogs as open terrain, makes way for friendly troops and causes terror.",
          "page": 56
        }
      ],
      "spells": [
        {
          "id": "spell-downpour",
          "name": "Downpour",
          "cast": 4,
          "range": 30,
          "summary": "Cast on the Druid himself. Until the end of the opponent's next turn every order given to an enemy unit within 30cm of him suffers a -1 Command penalty (checked at each order separately).",
          "page": 57
        },
        {
          "id": "spell-storm-of-hail",
          "name": "Storm of Hail",
          "cast": 5,
          "range": 30,
          "summary": "Target one enemy unit within range that the Druid can see. It takes 3 shooting attacks that ignore armour, and it can be driven back as by normal shooting.",
          "page": 57
        },
        {
          "id": "spell-mists-of-albion",
          "name": "Mists of Albion",
          "cast": 5,
          "range": 30,
          "summary": "Target one unengaged friendly infantry unit within range, seen or not. It counts as defended even in the open, until the start of your next turn or until it moves.",
          "page": 57
        },
        {
          "id": "spell-summon-fenbeast",
          "name": "Summon Fenbeast",
          "cast": 6,
          "range": 30,
          "summary": "The Druid summons a Fenbeast under your control. It cannot be given orders until the next turn and may be placed in contact with an enemy only if that enemy is already in combat. It has no points value, does not count for army withdrawal, can be ordered only by Druids and cannot be brigaded. You may never have more Fenbeasts than Druids; if a Druid is lost, remove a Fenbeast of your choice.",
          "page": 57
        }
      ]
    },
    {
      "id": "goblins",
      "name": "Goblins",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 59
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M10 33C10 20 20 13 32 13C44 13 54 20 54 33C46 30 18 30 10 33Z",
            "fill": "accent"
          },
          {
            "el": "circle",
            "cx": 24,
            "cy": 22,
            "r": 3,
            "fill": "field"
          },
          {
            "el": "circle",
            "cx": 37,
            "cy": 19,
            "r": 2.4,
            "fill": "field"
          },
          {
            "el": "circle",
            "cx": 44,
            "cy": 26,
            "r": 2.2,
            "fill": "field"
          },
          {
            "el": "circle",
            "cx": 17,
            "cy": 28,
            "r": 1.8,
            "fill": "field"
          },
          {
            "el": "path",
            "d": "M26 32C26 40 24 46 22 50H42C40 46 38 40 38 32Z",
            "fill": "ink"
          },
          {
            "el": "circle",
            "cx": 29,
            "cy": 40,
            "r": 1.6,
            "fill": "gold"
          },
          {
            "el": "circle",
            "cx": 35,
            "cy": 40,
            "r": 1.6,
            "fill": "gold"
          }
        ],
        "shield": {
          "scale": 0.796,
          "x": 6.53,
          "y": 5.43
        },
        "symbol": {
          "scale": 1.326,
          "x": -10.42,
          "y": -9.76
        }
      },
      "withdrawal": {
        "exclude": [
          "unit-pump-wagon"
        ],
        "rule": "r4"
      },
      "units": [
        {
          "id": "unit-goblins",
          "name": "Goblins",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "move": "20",
          "range": 15,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": 4,
          "max": null,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-squig-herd",
          "name": "Squig Herd",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": null,
          "max": null
        },
        {
          "id": "unit-trolls",
          "name": "Trolls",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 4,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-wolf-riders",
          "name": "Wolf Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "2/1",
          "move": "30",
          "range": 15,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-wolf-chariots",
          "name": "Wolf Chariots",
          "kind": "troop",
          "type": "chariot",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": null,
          "max": 4
        },
        {
          "id": "unit-pump-wagon",
          "name": "Pump Wagon",
          "kind": "troop",
          "type": "chariot",
          "attacks": "D6",
          "move": "1D6x10",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 50,
          "min": null,
          "max": 2,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-giant",
          "name": "Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "move": "20",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "unit-doom-diver",
          "name": "Doom Diver",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "move": "10",
          "range": 60,
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ]
        },
        {
          "id": "unit-spear-chukka",
          "name": "Spear Chukka",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2 + skewer",
          "move": "10",
          "range": 40,
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 65,
          "min": null,
          "max": 2,
          "rules": [
            "r7"
          ]
        },
        {
          "id": "char-goblin-warboss",
          "name": "Goblin Warboss",
          "kind": "character",
          "type": "general",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-goblin-hero",
          "name": "Goblin Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 4
        },
        {
          "id": "char-goblin-shaman",
          "name": "Goblin Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 6,
          "unitSize": "1",
          "points": 30,
          "min": null,
          "max": 2
        },
        {
          "id": "mount-chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-goblin-warboss",
              "char-goblin-hero",
              "char-goblin-shaman"
            ]
          },
          "rules": [
            "r8"
          ]
        },
        {
          "id": "mount-wyvern",
          "name": "Wyvern",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+2",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-goblin-warboss",
              "char-goblin-hero",
              "char-goblin-shaman"
            ]
          },
          "rules": [
            "r9"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Goblins",
          "summary": "Goblin units may shoot as if armed with bows, but only up to 15 cm. Up to two Goblin units per full 1000 points may be replaced by Squig Herd and still count toward the Goblin min/max.",
          "page": 59
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Trolls",
          "summary": "Command penalties for distance to a Troll unit (or its brigade) are doubled: none at 20 cm, -2 at 40 cm, -4 at 60 cm. After whole stands are removed in a combat round, Trolls regenerate one outstanding hit (only if hits remain); regenerated hits still count for the combat result.",
          "page": 59
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Wolf Riders",
          "summary": "Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers). Front-edge line of sight is still needed to charge.",
          "page": 59
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Pump Wagon",
          "summary": "It never moves by initiative or orders; instead it moves automatically once per Command phase 1D6 x 10 cm at any point, without interrupting orders or other moves. It gets D6 extra Attacks when charging, pursuing or advancing (D3 when charged or retreating), rolled every round. It cannot be driven back by shooting, ignores confusion, cannot be brigaded or joined by characters, gives no victory points when destroyed and never counts toward the army's break value.",
          "page": 59
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Giant",
          "summary": "Giants always get their own order and can only be brigaded with other Giants. A failed order means rolling on the Giant Goes Wild chart (blunders are ignored). With 5-7 hits at the end of a Shooting or Combat phase and out of combat, a Giant is badly hurt: hits are wiped and its Hits and Attacks halve (to 4 each). Giants cause terror.",
          "page": 59
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Doom Diver",
          "summary": "Range 60 cm; the target may make its normal armour save. It shoots on such a high trajectory that it cannot shoot at chargers.",
          "page": 59
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Spear Chukka",
          "summary": "A Bolt Thrower (Rulebook p.75).",
          "page": 59
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Wolf Chariot",
          "summary": "A General, Hero or Wizard may ride a Wolf Chariot and adds +1 to his Attacks.",
          "page": 59
        },
        {
          "id": "r9",
          "number": 9,
          "title": "Wyvern",
          "summary": "Characters may ride a Wyvern. It flies (rider's move 60 to 100 cm), adds +2 Attacks and makes the joined unit cause terror.",
          "page": 59
        }
      ],
      "spells": [
        {
          "id": "spell-mork-save-uz",
          "name": "Mork Save Uz!",
          "cast": 5,
          "range": 30,
          "summary": "Target a friendly unit within 30cm. Until the start of its next turn it has a 5+ save; if it already has a save, it uses one or the other, never both.",
          "page": 60
        },
        {
          "id": "spell-gerroff",
          "name": "Gerroff!!!",
          "cast": 5,
          "range": 60,
          "summary": "Target an unengaged enemy unit within range, seen or not. It is driven back D6 x 5cm by the shortest route towards its own table edge, like a drive back from shooting, but it cannot be routed by it. Leaving the table follows the normal rules.",
          "page": 60
        },
        {
          "id": "spell-brain-busta",
          "name": "Brain Busta",
          "cast": 5,
          "range": 30,
          "summary": "Target an enemy unit the Shaman can see that is not engaged in combat. It takes 3 shooting attacks that ignore armour, and it can be driven back as by normal shooting.",
          "page": 60
        },
        {
          "id": "spell-waaagh",
          "name": "Waaagh!",
          "cast": 4,
          "range": 30,
          "summary": "Target a friendly Goblin (including Squig Herds, Wolf Riders, Wolf Chariots and Pump Wagons; not Trolls, Giants or other non-greenskins) unit engaged in combat, seen or not. For the following Combat phase every stand, joined characters included, gets +1 Attack.",
          "page": 60
        }
      ],
      "minCredits": [
        {
          "unit": "unit-squig-herd",
          "countsTowardMinOf": "unit-goblins",
          "perThousand": 2
        }
      ]
    },
    {
      "id": "witch-hunters",
      "name": "Witch Hunters",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 62
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M32 4C36 10 42 13 40 21C44 19 45 16 45 14C49 20 47 29 42 32H22C17 29 15 21 20 15C20 18 22 20 24 21C23 14 29 10 32 4Z",
            "fill": "accent"
          },
          {
            "el": "path",
            "d": "M32 13C35 18 37 21 35 26C34 28 30 28 29 26C27 21 29 18 32 13Z",
            "fill": "gold"
          },
          {
            "el": "path",
            "d": "M21 31H43L40 37H24Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M23 33.5H41",
            "stroke": "gold",
            "strokeWidth": 1.4
          },
          {
            "el": "path",
            "d": "M27 37H37L34.5 58H29.5Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M28 43L36 46M28.5 49L35.5 52",
            "stroke": "field",
            "strokeWidth": 1.4,
            "opacity": 0.6
          }
        ],
        "shield": {
          "scale": 0.76,
          "x": 7.59,
          "y": 6.95
        },
        "symbol": {
          "scale": 1.079,
          "x": -2.67,
          "y": -1.45
        }
      },
      "units": [
        {
          "id": "unit-zealots",
          "name": "Zealots",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 35,
          "min": 3,
          "max": null,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-halberdiers",
          "name": "Halberdiers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": null,
          "max": 4
        },
        {
          "id": "unit-crossbowmen",
          "name": "Crossbowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-handgunners",
          "name": "Handgunners",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 4,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-flagellants",
          "name": "Flagellants",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 4,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-warhounds",
          "name": "Warhounds",
          "kind": "addon",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "+1",
          "points": 20,
          "min": null,
          "max": null,
          "armourAlt": 6,
          "attach": {
            "types": [
              "infantry"
            ],
            "excludeUnits": [
              "unit-warhounds"
            ]
          },
          "rules": [
            "r4"
          ],
          "notes": "Armour is the same as the unit this stand is added to (printed as 'none or X+' in the book)."
        },
        {
          "id": "unit-knights",
          "name": "Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1
        },
        {
          "id": "unit-pistoliers",
          "name": "Pistoliers",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "move": "30",
          "range": 15,
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "unit-cannon",
          "name": "Cannon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2+ bounce",
          "move": "10",
          "range": 60,
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ]
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "char-warrior-priest",
          "name": "Warrior Priest",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 55,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-war-altar",
          "name": "War Altar",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+2",
          "move": "30",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-warrior-priest"
            ]
          },
          "rules": [
            "r7"
          ]
        }
      ],
      "rules": [
        {
          "id": "chaos-and-undead",
          "title": "Chaos and Undead",
          "summary": "Some Witch Hunter abilities affect 'Chaos' (the Chaos, Daemons, Beastmen, Chaos Dwarfs and Skaven armies) and 'Undead' (the Tomb Kings and Vampire Counts armies, Ghouls included).",
          "page": 62
        },
        {
          "id": "r1",
          "number": 1,
          "title": "Zealots",
          "summary": "+1 Attack in the first round of combat against Undead or Chaos (whoever charged). They always use initiative to charge such enemies when possible and must pursue or advance when victorious against them.",
          "page": 62
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Handgunners",
          "summary": "Enemy Armour counts one worse when shot by a handgun (3+ becomes 4+, 5+ becomes 6+, and 6+ cannot save).",
          "page": 62
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Flagellants",
          "summary": "They always use initiative to charge when possible (cannot be ordered instead) and never evade. They cannot be driven back by shooting, must pursue or advance when victorious and ignore the terror penalty.",
          "page": 62
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Warhounds",
          "summary": "Not deployed alone: any infantry unit may add one Warhound stand (unit becomes 4 stands). It has the unit's Armour, fights as part of it, can be taken as a casualty, never causes command penalties or irregular formation, and lets the unit pursue Cavalry and Chariots.",
          "page": 62
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Pistoliers",
          "summary": "Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers). Front-edge line of sight is still needed to charge.",
          "page": 62
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Cannons",
          "summary": "Cannon rules are in the Rulebook (p.74).",
          "page": 62
        },
        {
          "id": "r7",
          "number": 7,
          "title": "War Altar",
          "summary": "A Warrior Priest may ride a War Altar, which cuts his movement to 30 cm. Only one per army, and only if the army has at least one Flagellants unit. It adds +2 Attacks and once per battle +1 to a spell casting roll, announced before rolling.",
          "page": 62
        }
      ],
      "spells": [
        {
          "id": "spell-sanctuary",
          "name": "Sanctuary",
          "cast": 5,
          "range": null,
          "summary": "Affects the unit the Warrior Priest is with. It counts as defended even in the open, or fortified if already defended; this works for cavalry too. It lasts until the unit moves, the Priest leaves it or he casts another spell.",
          "page": 63
        },
        {
          "id": "spell-doctrine-of-sigmar",
          "name": "Doctrine of Sigmar",
          "cast": 5,
          "range": 30,
          "summary": "Target one unengaged friendly unit within range, seen or not. It moves as if it had received an order in the Command phase. Single unit only (never a brigade), no supporting charge; characters that have joined it stay where they are.",
          "page": 63
        },
        {
          "id": "spell-holy-fervour",
          "name": "Holy Fervour",
          "cast": 4,
          "range": null,
          "summary": "Affects the friendly unit the Priest is with. Every stand, character stands included, gets +1 Attack in the following Combat phase.",
          "page": 63
        },
        {
          "id": "spell-divine-curse",
          "name": "Divine Curse",
          "cast": 4,
          "range": 30,
          "summary": "Target an enemy unit within range, seen or not, until the end of the opponent's next turn. It moves at half pace in every situation (charges too) and counts all enemies as terrifying (-1 Attack) even if normally immune; a unit that causes terror loses it. Undead and Daemons ignore the terror part but suffer the rest.",
          "page": 63
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "mount-war-altar",
          "max": 1
        },
        {
          "kind": "requires",
          "unit": "mount-war-altar",
          "anyOf": [
            "unit-flagellants"
          ]
        }
      ]
    },
    {
      "id": "chaos-dwarfs",
      "name": "Chaos Dwarfs",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 65
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M20 46C18 40 23 38 22 33C26 36 26 40 28 40C27 35 30 31 32 29C34 31 37 35 36 40C38 40 38 36 42 33C41 38 46 40 44 46Z",
            "fill": "accent"
          },
          {
            "el": "path",
            "d": "M24 20C18 20 13 17 13 12C17 16 21 15 25 15Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M40 20C46 20 51 17 51 12C47 16 43 15 39 15Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M24 15H40L41 27L37 36H27L23 27Z",
            "fill": "ink"
          },
          {
            "el": "circle",
            "cx": 28.5,
            "cy": 23,
            "r": 2,
            "fill": "gold"
          },
          {
            "el": "circle",
            "cx": 35.5,
            "cy": 23,
            "r": 2,
            "fill": "gold"
          },
          {
            "el": "circle",
            "cx": 32,
            "cy": 35,
            "r": 2.4,
            "fill": "none",
            "stroke": "gold",
            "strokeWidth": 1.6
          },
          {
            "el": "path",
            "d": "M18 49H46",
            "stroke": "ink",
            "strokeWidth": 2.4,
            "strokeLinejoin": "round",
            "strokeLinecap": "round"
          }
        ],
        "shield": {
          "scale": 0.861,
          "x": 4.46,
          "y": 3.71
        },
        "symbol": {
          "scale": 1.526,
          "x": -16.84,
          "y": -15.51
        }
      },
      "units": [
        {
          "id": "unit-chaos-dwarfs",
          "name": "Chaos Dwarfs",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": 2,
          "max": 4
        },
        {
          "id": "unit-blunderbusses",
          "name": "Blunderbusses",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/2",
          "move": "20",
          "range": 15,
          "hits": 4,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 2,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-hobgoblins",
          "name": "Hobgoblins",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 15,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": null,
          "max": null,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-black-orcs",
          "name": "Black Orcs",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1
        },
        {
          "id": "unit-orc-slaves",
          "name": "Orc Slaves",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 2,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-hobgoblin-wolf-riders",
          "name": "Hobgoblin Wolf Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "move": "30",
          "range": 15,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": null,
          "max": null,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-bull-centaurs",
          "name": "Bull Centaurs",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "4",
          "move": "30",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 140,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-earthshaker-cannon",
          "name": "Earthshaker Cannon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "move": "10",
          "range": 60,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-death-rocket",
          "name": "Death Rocket",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/1D6",
          "move": "10",
          "range": 60,
          "hits": 2,
          "armour": 6,
          "command": null,
          "unitSize": "1",
          "points": 60,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "unit-bolt-thrower",
          "name": "Bolt Thrower",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2+skewer",
          "move": "10",
          "range": 40,
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ]
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "char-sorcerer",
          "name": "Sorcerer",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-great-taurus",
          "name": "Great Taurus",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+2",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-sorcerer"
            ]
          },
          "rules": [
            "r7"
          ]
        },
        {
          "id": "mount-lammasu",
          "name": "Lammasu",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+1",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 35,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-sorcerer"
            ]
          },
          "rules": [
            "r8"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Blunderbusses",
          "summary": "Range only 15 cm, with 2 shooting attacks; units hit take -1 on armour saves. One Blunderbusses unit per full 1000 points may replace a Chaos Dwarfs unit and still count toward the Chaos Dwarfs min/max (it also counts toward the Blunderbusses max).",
          "page": 65
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Hobgoblins",
          "summary": "Hobgoblins and Hobgoblin Wolf Riders shoot only 15 cm, with 360 degree vision for evading and shooting (also at chargers); front-edge line of sight is still needed to charge. They hate Orcs: they cannot brigade with Black Orcs or Orc Slaves unless a Chaos Dwarfs or Blunderbusses unit is in the brigade.",
          "page": 65
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Orc Slaves",
          "summary": "Orders to Orc Slaves take an extra -1 Command penalty, waived if they are brigaded with Black Orcs, Chaos Dwarfs or Blunderbusses.",
          "page": 65
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Earthshaker Cannon",
          "summary": "A Stone Thrower (Rulebook p.75) whose drive backs confuse on 4+ instead of 6, and units touching the victim become confused on a 6 (rolled per unit). Earthshakers and Death Rockets together are limited to 1 per 1000 points.",
          "page": 65
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Death Rocket",
          "summary": "Acts like a Stone Thrower but shoots 1D6 times per phase and hits may still be saved with -1. Rolling a 1 for the number of shots is a misfire (D6: 1 explodes, 2-3 a dud with one attack, 4-5 overshoots for D6 attacks on the first unit beyond the target, 6 gives 2D6 attacks). Earthshakers and Death Rockets together are limited to 1 per 1000 points.",
          "page": 65
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Bolt Thrower",
          "summary": "The Hobgoblin Bolt Thrower is a Bolt Thrower as in the Rulebook (p.75).",
          "page": 65
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Great Taurus",
          "summary": "Any character may ride one. It causes terror and flies.",
          "page": 65
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Lammasu",
          "summary": "Only a Chaos Dwarf Sorcerer may ride one. It flies, and once per turn it may try to dispel one hostile spell cast on a friendly unit within 30 cm on a D6 of 4+. Only one Lammasu per army.",
          "page": 65
        },
        {
          "id": "r9",
          "number": 9,
          "title": "Sorcerer Lord",
          "summary": "The General may be a Sorcerer Lord: he casts spells like a Wizard, may carry a Wizard's magic item and once per battle adds +1 to a spell casting roll, announced beforehand.",
          "page": 65
        }
      ],
      "items": [
        {
          "id": "item-sorcerer-lord",
          "name": "Sorcerer Lord",
          "kind": "upgrade",
          "points": 25,
          "host": [
            {
              "units": [
                "char-general"
              ]
            }
          ],
          "max": 1,
          "grantsRoles": [
            "wizard"
          ],
          "rules": [
            "r9"
          ]
        }
      ],
      "spells": [
        {
          "id": "spell-flaming-hand",
          "name": "Flaming Hand",
          "cast": 4,
          "range": null,
          "summary": "Only when the Sorcerer has joined a unit in combat: one enemy unit touching that unit takes 3 attacks. Hits count as struck in the first round of combat.",
          "page": 66
        },
        {
          "id": "spell-volcanic-eruption",
          "name": "Volcanic Eruption",
          "cast": 6,
          "range": 30,
          "summary": "Every enemy unit within 30cm of the Sorcerer takes 3 attacks. Units are not driven back; engaged units carry their hits over into the first round of combat.",
          "page": 66
        },
        {
          "id": "spell-word-of-fear",
          "name": "Word of Fear",
          "cast": 4,
          "range": 30,
          "summary": "Target a friendly unit within range, seen or not. It causes terror during the Combat phase.",
          "page": 66
        },
        {
          "id": "spell-meteor-storm",
          "name": "Meteor Storm",
          "cast": 5,
          "range": 30,
          "summary": "Draw a 30cm line from the Sorcerer in any direction; it passes through units but stops at terrain that would block shooting. Every unit under the line, friend or foe, takes 3 shooting attacks. Unengaged units can be driven back; engaged units cannot, but their hits carry over into the first round of combat.",
          "page": 66
        }
      ],
      "minCredits": [
        {
          "unit": "unit-blunderbusses",
          "countsTowardMinOf": "unit-chaos-dwarfs",
          "perThousand": 1
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "mount-lammasu",
          "max": 1
        },
        {
          "kind": "combinedMax",
          "units": [
            "unit-earthshaker-cannon",
            "unit-death-rocket"
          ],
          "perThousand": 1
        }
      ]
    },
    {
      "id": "wood-elves",
      "name": "Wood Elves",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 68
      },
      "emblem": {
        "shapes": [
          {
            "el": "g",
            "transform": "translate(32 32) scale(1.16) translate(-32 -31.5)",
            "children": [
              {
                "el": "path",
                "d": "M35 27.5C40 25 44.5 20 45.5 14C46 11 45.5 8.5 44.5 6.5",
                "fill": "none",
                "stroke": "ink",
                "strokeWidth": 3.2,
                "strokeLinecap": "round"
              },
              {
                "el": "path",
                "d": "M37.5 26C40 26.5 42.5 26 44.5 24.5M41.5 22.5C40.5 20 40 17 40.5 14M44.5 17.5C46.5 16 48.5 14 49.5 11M45.5 11C47 9.5 48 8 48.5 5.5",
                "fill": "none",
                "stroke": "ink",
                "strokeWidth": 2.3,
                "strokeLinecap": "round"
              },
              {
                "el": "g",
                "transform": "translate(64 0) scale(-1 1)",
                "children": [
                  {
                    "el": "path",
                    "d": "M35 27.5C40 25 44.5 20 45.5 14C46 11 45.5 8.5 44.5 6.5",
                    "fill": "none",
                    "stroke": "ink",
                    "strokeWidth": 3.2,
                    "strokeLinecap": "round"
                  },
                  {
                    "el": "path",
                    "d": "M37.5 26C40 26.5 42.5 26 44.5 24.5M41.5 22.5C40.5 20 40 17 40.5 14M44.5 17.5C46.5 16 48.5 14 49.5 11M45.5 11C47 9.5 48 8 48.5 5.5",
                    "fill": "none",
                    "stroke": "ink",
                    "strokeWidth": 2.3,
                    "strokeLinecap": "round"
                  }
                ]
              },
              {
                "el": "path",
                "d": "M32 26C36 28 38 30 36 32C40 32 41 35 38 37C41 38 41 42 37 42C39 45 36 48 32 52C28 48 25 45 27 42C23 42 23 38 26 37C23 35 24 32 28 32C26 30 28 28 32 26Z",
                "fill": "accent"
              },
              {
                "el": "path",
                "d": "M32 30V54",
                "stroke": "gold",
                "strokeWidth": 1.8,
                "strokeLinecap": "round"
              }
            ]
          }
        ],
        "shield": {
          "scale": 0.711,
          "x": 9.24,
          "y": 9.56
        },
        "symbol": {
          "scale": 0.991,
          "x": 0.27,
          "y": 2.38
        }
      },
      "units": [
        {
          "id": "unit-glade-guard",
          "name": "Glade Guard",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": 2,
          "max": 4,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-eternal-guard",
          "name": "Eternal Guard",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 3
        },
        {
          "id": "unit-wardancers",
          "name": "Wardancers",
          "kind": "addon",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "+1",
          "points": 25,
          "min": null,
          "max": 4,
          "armourAlt": 5,
          "attach": {
            "units": [
              "unit-glade-guard",
              "unit-eternal-guard"
            ]
          },
          "rules": [
            "r2"
          ],
          "notes": "Armour is the same as the unit this stand is added to (printed as 'none or X+' in the book)."
        },
        {
          "id": "unit-waywatchers",
          "name": "Waywatchers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "1/2",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 60,
          "min": null,
          "max": 1,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-dryads",
          "name": "Dryads",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 1,
          "max": null,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-treekin",
          "name": "Treekin",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 2,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-glade-riders",
          "name": "Glade Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "move": "30",
          "range": 30,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 3
        },
        {
          "id": "unit-wild-riders",
          "name": "Wild Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 2,
          "rules": [
            "r4",
            "r5"
          ]
        },
        {
          "id": "unit-warhawk-riders",
          "name": "Warhawk Riders",
          "kind": "troop",
          "type": "monster",
          "attacks": "2/1",
          "move": "100",
          "range": 15,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ],
          "flying": true
        },
        {
          "id": "unit-treeman",
          "name": "Treeman",
          "kind": "troop",
          "type": "monster",
          "attacks": "6",
          "move": "20",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 130,
          "min": null,
          "max": 1,
          "rules": [
            "r4",
            "r7"
          ]
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 10,
          "unitSize": "1",
          "points": 155,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-noble",
          "name": "Noble",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "char-treeman-ancient",
          "name": "Treeman Ancient",
          "kind": "character",
          "type": "hero",
          "attacks": "+3",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 130,
          "min": null,
          "max": 1,
          "rules": [
            "r8"
          ],
          "noItems": true
        },
        {
          "id": "char-branchwraith",
          "name": "Branchwraith",
          "kind": "character",
          "type": "hero",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r9"
          ],
          "noItems": true
        },
        {
          "id": "char-spellweaver",
          "name": "Spellweaver",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-giant-stag",
          "name": "Giant Stag",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 10,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-general",
              "char-noble",
              "char-spellweaver"
            ]
          },
          "rules": [
            "r10"
          ]
        },
        {
          "id": "mount-unicorn",
          "name": "Unicorn",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-spellweaver"
            ]
          },
          "rules": [
            "r11"
          ]
        },
        {
          "id": "mount-warhawk",
          "name": "Warhawk",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+1",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-general",
              "char-noble",
              "char-spellweaver"
            ]
          },
          "rules": [
            "r12"
          ]
        },
        {
          "id": "mount-forest-dragon",
          "name": "Forest Dragon",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+3",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 100,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-general",
              "char-noble",
              "char-spellweaver"
            ]
          },
          "rules": [
            "r13"
          ]
        }
      ],
      "rules": [
        {
          "id": "woodland-folk",
          "title": "Woodland Folk",
          "summary": "Wood Elf infantry takes no -1 Command penalty when within woodland.",
          "page": 68
        },
        {
          "id": "r1",
          "number": 1,
          "title": "Glade Guard",
          "summary": "Add +1 to shooting dice, so they hit on 3+ in the open, 4+ against defended and 5+ against fortified targets.",
          "page": 68
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Wardancers",
          "summary": "Not deployed alone: any Glade Guard or Eternal Guard unit may add one Wardancers stand (unit becomes 4 stands). It has the unit's Armour, fights as part of it, can be taken as a casualty and never causes command penalties or irregular formation.",
          "page": 68
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Waywatchers",
          "summary": "Add +1 to shooting dice and their hits count the enemy's Armour one worse. They need not deploy: name a point and issue an infiltration order from any character (range covers the whole table; distance and enemy modifiers apply, dense terrain penalties do not). The point must be in dense terrain on the table or on a base edge other than the enemy's own; place the unit there, not touching enemies. The order counts as its first, and failed attempts may be retried. No Command penalty for dense terrain.",
          "page": 68
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Forest Spirits",
          "summary": "Forest Spirits are immune to terror and take -1 Command when ordered by the General or a Noble.",
          "page": 68
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Wild Riders",
          "summary": "+1 Attack in the first round of every combat when fighting to the front.",
          "page": 68
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Warhawk Riders",
          "summary": "They fly. Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers); front-edge line of sight is still needed to charge.",
          "page": 68
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Treeman",
          "summary": "Can enter woods without a Command penalty but gets no defended status there. Causes terror.",
          "page": 68
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Treeman Ancient",
          "summary": "-1 Command when ordering anything but Forest Spirits. Can join only Forest Spirit units, casts the Tree Singing spell and makes the joined unit cause terror. Only one per army; no magic items.",
          "page": 68
        },
        {
          "id": "r9",
          "number": 9,
          "title": "Branchwraith",
          "summary": "-1 Command when ordering anything but Forest Spirits. Can join only Forest Spirit units and casts the Tree Singing spell. No magic items.",
          "page": 69
        },
        {
          "id": "r10",
          "number": 10,
          "title": "Giant Stag",
          "summary": "The General, Nobles and Spellweavers may ride a Giant Stag, which adds +1 Attack.",
          "page": 69
        },
        {
          "id": "r11",
          "number": 11,
          "title": "Unicorn",
          "summary": "Only a Spellweaver may ride it: +1 Attack, and once per battle +1 to a spell casting roll, announced beforehand. Only one Unicorn per army.",
          "page": 69
        },
        {
          "id": "r12",
          "number": 12,
          "title": "Warhawk",
          "summary": "The General, Nobles and Spellweavers may ride a Warhawk. It flies (rider's move 60 to 100 cm) and adds +1 Attack.",
          "page": 69
        },
        {
          "id": "r13",
          "number": 13,
          "title": "Forest Dragon",
          "summary": "The General, Nobles and Spellweavers may ride one. It flies (rider's move 100 cm), adds +3 Attacks and makes the joined unit cause terror. While attached to a unit it has a 20 cm corrosive breath with 3 Attacks.",
          "page": 69
        }
      ],
      "spells": [
        {
          "id": "spell-tree-singing",
          "name": "Tree Singing",
          "cast": 5,
          "range": 30,
          "summary": "Target one unengaged friendly infantry unit within range, seen or not. It counts as defended even in the open, until the start of your next turn or until it moves.",
          "page": 69
        },
        {
          "id": "spell-twilight-host",
          "name": "Twilight Host",
          "cast": 4,
          "range": 30,
          "summary": "Target a friendly unit within range, seen or not. It causes terror during the Combat phase.",
          "page": 69
        },
        {
          "id": "spell-call-of-the-hunt",
          "name": "Call of the Hunt",
          "cast": 5,
          "range": 30,
          "summary": "Target one unengaged friendly unit within range, seen or not. It must charge the nearest visible enemy unit under the normal charge rules. Single unit only, no supporting charge; it cannot be hit by stand-and-shoot until the end of the Shooting phase, and joined characters stay behind.",
          "page": 69
        },
        {
          "id": "spell-fury-of-the-forest",
          "name": "Fury of the Forest",
          "cast": 6,
          "range": 60,
          "summary": "Pick a wood within range. Every enemy unit within 10cm of it takes 3 shooting attacks, with no armour save if at least one of its stands is completely inside that wood. Units are not driven back; engaged units carry their hits over into the first round of combat.",
          "page": 69
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "mount-unicorn",
          "max": 1
        },
        {
          "kind": "absoluteMax",
          "unit": "char-treeman-ancient",
          "max": 1
        }
      ]
    },
    {
      "id": "beastmen",
      "name": "Beastmen",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 71
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M25 21C17 12 8 18 11 27C13 33 21 32 21 27C21 24 18 24 18 26",
            "fill": "none",
            "stroke": "ink",
            "strokeWidth": 4,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M39 21C47 12 56 18 53 27C51 33 43 32 43 27C43 24 46 24 46 26",
            "fill": "none",
            "stroke": "ink",
            "strokeWidth": 4,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M23 20C26 18 38 18 41 20L42 33L38 46L35 52L32 50L29 52L26 46L22 33Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M24 26L31 31.5L25.5 33Z",
            "fill": "accent"
          },
          {
            "el": "path",
            "d": "M40 26L33 31.5L38.5 33Z",
            "fill": "accent"
          },
          {
            "el": "path",
            "d": "M23 25L31 30M41 25L33 30",
            "stroke": "ink",
            "strokeWidth": 2.2,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M30 39L32 37L34 39",
            "fill": "none",
            "stroke": "field",
            "strokeWidth": 1.4,
            "strokeLinejoin": "round"
          },
          {
            "el": "path",
            "d": "M27 44L29 47L31 44.5L33 47L35 44.5L37 44",
            "fill": "none",
            "stroke": "field",
            "strokeWidth": 1.5,
            "strokeLinejoin": "round"
          },
          {
            "el": "path",
            "d": "M28 21L30 25M36 21L34 25",
            "stroke": "field",
            "strokeWidth": 1.2,
            "strokeLinecap": "round",
            "opacity": 0.5
          }
        ],
        "shield": {
          "scale": 0.736,
          "x": 8.45,
          "y": 6.03
        },
        "symbol": {
          "scale": 1.228,
          "x": -7.28,
          "y": -8.81
        }
      },
      "units": [
        {
          "id": "unit-gor",
          "name": "Gor",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-ungor",
          "name": "Ungor",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 15,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 2,
          "max": null,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-bestigors",
          "name": "Bestigors",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-minotaurs",
          "name": "Minotaurs",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 2,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-centigors",
          "name": "Centigors",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "move": "30",
          "range": 15,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": null,
          "max": 2,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-chaos-hounds",
          "name": "Chaos Hounds",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 6
        },
        {
          "id": "unit-dragon-ogres",
          "name": "Dragon Ogres",
          "kind": "troop",
          "type": "monster",
          "attacks": "6",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 230,
          "min": null,
          "max": 1,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-chaos-spawn",
          "name": "Chaos Spawn",
          "kind": "troop",
          "type": "monster",
          "attacks": "3/3",
          "move": "20",
          "range": 15,
          "hits": 4,
          "armour": 3,
          "command": null,
          "unitSize": "1",
          "points": 110,
          "min": null,
          "max": 2,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "unit-dragon-ogre-shaggoth",
          "name": "Dragon Ogre Shaggoth",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "move": "20",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 160,
          "min": null,
          "max": 1,
          "rules": [
            "r6"
          ]
        },
        {
          "id": "char-beastlord",
          "name": "Beastlord",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-doombull",
          "name": "Doombull",
          "kind": "character",
          "type": "hero",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 6,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r7"
          ]
        },
        {
          "id": "char-wargor",
          "name": "Wargor",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "char-bray-shaman",
          "name": "Bray Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-tuskgor-chariot",
          "name": "Tuskgor Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-beastlord",
              "char-wargor"
            ]
          },
          "rules": [
            "r8"
          ]
        }
      ],
      "rules": [
        {
          "id": "the-thing-in-the-woods",
          "title": "The Thing in the Woods",
          "summary": "Beastmen infantry takes no -1 Command penalty when within woodland.",
          "page": 71
        },
        {
          "id": "r1",
          "number": 1,
          "title": "Gor/Ungor",
          "summary": "Up to half the Gor units and half the Ungor units (rounded down) may be Ambushers; tell your opponent how many before the game. They are deployed in a Command phase instead of at the start: name a character, the ambushing units and a point in dense terrain or on any board edge but the enemy's, then issue an Ambush order (range ignored; distance and enemy modifiers apply, dense terrain penalties do not). On success place one stand there and form up the rest around it (brigades within a full pace; in dense terrain every stand must be at least partly inside), never within 1 cm of an enemy. The order counts as their first, failed attempts may be retried, and afterwards they act as normal units. Ungor shoot 15 cm.",
          "page": 71
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Minotaurs",
          "summary": "Bloodlust: they always use initiative to charge when possible (cannot be ordered instead), never evade and must pursue or advance. They are immune to terror and cannot be driven back by shooting.",
          "page": 71
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Centigors",
          "summary": "Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers); front-edge line of sight is still needed to charge.",
          "page": 71
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Dragon Ogres",
          "summary": "Dragon Ogres are immune to terror.",
          "page": 71
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Chaos Spawn",
          "summary": "-1 Command unless the brigade has more non-Spawn than Spawn units; up to two Spawn per brigade do not count toward its size. They cause terror, cannot be driven back by shooting and must pursue or advance when victorious. They shoot 15 cm with 360 degree vision (front-edge line of sight is still needed to charge).",
          "page": 71
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Dragon Ogre Shaggoth",
          "summary": "Always gets its own order and cannot be brigaded, not even with other Shaggoths. With 5-7 hits at the end of a Shooting or Combat phase and out of combat it is badly hurt: hits are wiped and Hits and Attacks halve (to 4 each). It causes terror.",
          "page": 71
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Doombull",
          "summary": "A unit joined by a Doombull causes terror, and joined Gors, Ungors and Bestigors suffer Bloodlust like Minotaurs until the end of the following Beastmen Command phase.",
          "page": 72
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Tuskgor Chariot",
          "summary": "The Beastlord or Wargors may ride a Tuskgor Chariot and add +1 to their Attacks.",
          "page": 72
        }
      ],
      "spells": [
        {
          "id": "spell-traitor-kin",
          "name": "Traitor Kin",
          "cast": 4,
          "range": 30,
          "summary": "Target an enemy cavalry, chariot or monster unit within range, seen or not, until the end of the opponent's next turn. It cannot use initiative, and any order to it or to its brigade suffers -1 Command.",
          "page": 72
        },
        {
          "id": "spell-hunting-for-gore",
          "name": "Hunting for Gore",
          "cast": 5,
          "range": 30,
          "summary": "Target one unengaged friendly unit within range, seen or not. It moves as if it had received an order in the Command phase. Single unit only (never a brigade), no supporting charge; characters that have joined it stay where they are.",
          "page": 72
        },
        {
          "id": "spell-chaos-bolt",
          "name": "Chaos Bolt",
          "cast": 5,
          "range": 30,
          "summary": "Target an enemy unit the Shaman can see that is not engaged in combat. It takes 3 shooting attacks that ignore armour, and it can be driven back as by normal shooting.",
          "page": 72
        },
        {
          "id": "spell-power-of-herd",
          "name": "Power of Herd",
          "cast": 6,
          "range": 30,
          "summary": "Affects every Gor, Ungor and Centigor unit engaged in combat within range, seen or not. Each gets +1 Attack per stand (character stands too) for its next combat engagement, but not when advancing into new enemies.",
          "page": 72
        }
      ]
    },
    {
      "id": "norse",
      "name": "Norse",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 74
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M11 39H53C51 46 45 49 32 49C19 49 13 46 11 39Z",
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M11 39C9 35 9 31 12 29C14 28 15 30 14 31",
            "fill": "none",
            "stroke": "ink",
            "strokeWidth": 2.8,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M53 39C55 35 55 31 52 29",
            "fill": "none",
            "stroke": "ink",
            "strokeWidth": 2.8,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M32 12V39",
            "stroke": "ink",
            "strokeWidth": 2.4,
            "strokeLinejoin": "round",
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M21 15H43L45 33H19Z",
            "fill": "accent"
          },
          {
            "el": "path",
            "d": "M26.5 15L26 33M37.5 15L38 33",
            "stroke": "field",
            "strokeWidth": 2
          },
          {
            "el": "g",
            "fill": "gold",
            "children": [
              {
                "el": "circle",
                "cx": 19,
                "cy": 43,
                "r": 2
              },
              {
                "el": "circle",
                "cx": 26,
                "cy": 43.5,
                "r": 2
              },
              {
                "el": "circle",
                "cx": 33,
                "cy": 43.5,
                "r": 2
              },
              {
                "el": "circle",
                "cx": 40,
                "cy": 43.5,
                "r": 2
              },
              {
                "el": "circle",
                "cx": 46,
                "cy": 43,
                "r": 2
              }
            ]
          }
        ],
        "shield": {
          "scale": 0.736,
          "x": 8.45,
          "y": 8.52
        },
        "symbol": {
          "scale": 1.228,
          "x": -7.28,
          "y": -4.67
        }
      },
      "units": [
        {
          "id": "unit-bondsmen",
          "name": "Bondsmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null
        },
        {
          "id": "unit-huscarls",
          "name": "Huscarls",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": 1,
          "max": 4
        },
        {
          "id": "unit-huntsmen",
          "name": "Huntsmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": null
        },
        {
          "id": "unit-berserkers",
          "name": "Berserkers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 1,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-ulfwerener",
          "name": "Ulfwerener",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1,
          "rules": [
            "r2"
          ],
          "noItems": true
        },
        {
          "id": "unit-hird-horsemen",
          "name": "Hird Horsemen",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 4
        },
        {
          "id": "unit-storm-giant",
          "name": "Storm Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "move": "20",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-war-mammoth",
          "name": "War Mammoth",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "move": "20",
          "hits": 10,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 180,
          "min": null,
          "max": 1,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-valkyries",
          "name": "Valkyries",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "move": "100",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ],
          "flying": true
        },
        {
          "id": "char-jarl",
          "name": "Jarl",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "char-shaman",
          "name": "Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-were-kin",
          "name": "Were Kin",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 40,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-jarl",
              "char-hero",
              "char-shaman"
            ]
          },
          "rules": [
            "r6"
          ]
        },
        {
          "id": "mount-horn-of-resounding",
          "name": "Horn of Resounding",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 20,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-shaman"
            ]
          },
          "rules": [
            "r7"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1",
          "number": 1,
          "title": "Berserkers",
          "summary": "They always use initiative to charge when possible (cannot be ordered instead) and never evade. They cannot be driven back by shooting, must pursue or advance when victorious and ignore the terror penalty.",
          "page": 74
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Ulfwerener",
          "summary": "Based facing the short edge like cavalry. +1 Attack when charging an enemy in the open (like monsters and chariots) and they can pursue cavalry and chariots. They can never support or be supported. Only characters with the Were Kin upgrade may join them, and they cannot carry magic items.",
          "page": 74
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Storm Giant",
          "summary": "Giants always get their own order and can only be brigaded with other Giants. A failed order means rolling on the Giant Goes Wild chart (blunders are ignored). With 5-7 hits at the end of a Shooting or Combat phase and out of combat, a Giant is badly hurt: hits are wiped and its Hits and Attacks halve (to 4 each). Giants cause terror.",
          "page": 74
        },
        {
          "id": "r4",
          "number": 4,
          "title": "War Mammoth",
          "summary": "Uses a 40 x 60 mm base (short edge front) and causes terror. In a siege it can hit troops on ramparts with its trunk like a Giant, batter a wall or gate with its tusks like a battering ram, or let one Norse infantry unit assault the wall over its back (the defenders then count as defended rather than fortified), in which case the Mammoth does nothing else. With 6-9 hits at the end of a Shooting or Combat phase and out of combat it is badly hurt: hits are wiped and Hits and Attacks halve (to 5 Hits, 4 Attacks).",
          "page": 74
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Valkyries",
          "summary": "Valkyries fly. They always use initiative to charge when possible (cannot be ordered instead), never evade and ignore the terror penalty.",
          "page": 74
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Were Kin",
          "summary": "Any Norse character may take this upgrade; it is not really a mount. The character gets +1 Attack and the joined unit causes terror. No terrain restrictions apply.",
          "page": 74
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Horn of Resounding",
          "summary": "A single Shaman may take this chariot upgrade for +1 Attack. Once per battle it adds +1 to all his Command checks for one turn.",
          "page": 74
        }
      ],
      "spells": [
        {
          "id": "spell-aspect-of-wulfen",
          "name": "Aspect of Wulfen",
          "cast": 4,
          "range": 30,
          "summary": "Target a friendly unit within range, seen or not. It causes terror during the Combat phase.",
          "page": 75
        },
        {
          "id": "spell-thunder-of-fowor",
          "name": "Thunder of Fo'Wor",
          "cast": 5,
          "range": 30,
          "summary": "Draw a 30cm line from the Shaman in any direction; it passes through units but stops at terrain that would block shooting. Every unit under the line, friend or foe, takes 3 shooting attacks. Unengaged units can be driven back; engaged units cannot, but their hits carry over into the first round of combat.",
          "page": 75
        },
        {
          "id": "spell-eye-of-the-raven",
          "name": "Eye of the Raven",
          "cast": 5,
          "range": null,
          "summary": "You may re-roll one D6 at any time until the end of your next Command phase. That re-roll cannot be changed or re-rolled again, cannot be used on a die already re-rolled, and cannot be used on the command roll that blundered (but can be used on the Blunder chart roll). Only one Eye of the Raven may be in effect per turn.",
          "page": 75
        },
        {
          "id": "spell-spite-of-lowkey",
          "name": "Spite of Low'Key",
          "cast": 5,
          "range": 30,
          "summary": "Until the end of the enemy Command phase, any enemy character within 30cm of the Shaman, except the General, who rolls any double for an order blunders, and the order fails.",
          "page": 75
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "mount-horn-of-resounding",
          "max": 1
        }
      ]
    },
    {
      "id": "cathay",
      "name": "Cathay",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 78
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M32 11V16",
            "stroke": "ink",
            "strokeWidth": 2.4,
            "strokeLinejoin": "round",
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M14 23Q32 17 50 23L46 25H18Z",
            "fill": "accent"
          },
          {
            "el": "rect",
            "x": 22,
            "y": 25,
            "width": 20,
            "height": 7,
            "fill": "ink"
          },
          {
            "el": "path",
            "d": "M11 36Q32 29 53 36L49 38H15Z",
            "fill": "accent"
          },
          {
            "el": "rect",
            "x": 20,
            "y": 38,
            "width": 24,
            "height": 10,
            "fill": "ink"
          },
          {
            "el": "rect",
            "x": 29,
            "y": 41,
            "width": 6,
            "height": 7,
            "fill": "gold"
          },
          {
            "el": "rect",
            "x": 15,
            "y": 48,
            "width": 34,
            "height": 3,
            "fill": "ink"
          }
        ],
        "shield": {
          "scale": 0.778,
          "x": 7.1,
          "y": 6.82
        },
        "symbol": {
          "scale": 1.389,
          "x": -12.46,
          "y": -10.2
        }
      },
      "units": [
        {
          "id": "unit-bannermen",
          "name": "Bannermen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 50,
          "min": 3,
          "max": null
        },
        {
          "id": "unit-crossbows",
          "name": "Crossbows",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": 1,
          "max": null
        },
        {
          "id": "unit-handguns",
          "name": "Handguns",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 50,
          "min": null,
          "max": null,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-terracotta-warriors",
          "name": "Terracotta Warriors",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": null,
          "max": 6,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-maneaters",
          "name": "Maneaters",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 140,
          "min": null,
          "max": 1
        },
        {
          "id": "unit-imperial-cavalry",
          "name": "Imperial Cavalry",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 2
        },
        {
          "id": "unit-hu-cavalry",
          "name": "Hu Cavalry",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "2/1",
          "move": "30",
          "range": 15,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 3,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-rocket-launcher",
          "name": "Rocket Launcher",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/1D6",
          "move": "10",
          "range": 60,
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "1",
          "points": 55,
          "min": null,
          "max": 1,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-triple-bows",
          "name": "Triple Bows",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2+skewer",
          "move": "10",
          "range": 40,
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ]
        },
        {
          "id": "char-general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "char-hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "char-sorcerer",
          "name": "Sorcerer",
          "kind": "character",
          "type": "wizard",
          "attacks": "0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "mount-chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-general",
              "char-hero",
              "char-sorcerer"
            ]
          }
        },
        {
          "id": "mount-celestial-dragon",
          "name": "Celestial Dragon",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+3",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": 1,
          "unitSize": "-",
          "points": 100,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-sorcerer"
            ]
          },
          "rules": [
            "r6"
          ]
        },
        {
          "id": "mount-tiger",
          "name": "Tiger",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 20,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-general",
              "char-hero"
            ]
          },
          "rules": [
            "r7"
          ]
        },
        {
          "id": "mount-qilin",
          "name": "Qilin",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "char-sorcerer"
            ]
          },
          "rules": [
            "r8"
          ]
        }
      ],
      "rules": [
        {
          "id": "structure-and-discipline",
          "title": "Structure and Discipline",
          "summary": "Cathay commanders may order brigades of up to 6 units instead of 4, but such a brigade must include at least 2 Bannermen units and cannot include chariots, cavalry or Terracotta Warriors.",
          "page": 78
        },
        {
          "id": "r1",
          "number": 1,
          "title": "Handguns",
          "summary": "Any or all Crossbows units may be replaced by Handguns and still count toward the Crossbows min/max. Units hit by Handguns take -1 on armour saves.",
          "page": 78
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Terracotta Warriors",
          "summary": "Undead: they cannot act on initiative, ignore terror and the enemy-within-20-cm penalty, and cannot be confused. They can only brigade with each other and support only each other. Only Sorcerers can order them, and do so with +1 Command.",
          "page": 78
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Hu Cavalry",
          "summary": "Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers). Front-edge line of sight is still needed to charge.",
          "page": 78
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Rocket Launcher",
          "summary": "A Stone Thrower (Rulebook p.75) that shoots 1D6 times per phase with hits still saved at -1. Rolling a 1 for the number of shots is a misfire (D6: 1 explodes, 2-3 a dud with one attack, 4-5 overshoots for D6 attacks on the first unit beyond the target, 6 gives 2D6 attacks).",
          "page": 78
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Triple Bows",
          "summary": "Bolt Throwers as described in the Rulebook (p.75).",
          "page": 78
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Celestial Dragon",
          "summary": "One Sorcerer per army may become a dragon: he flies, gives orders, casts spells and causes terror. He cannot order Terracotta Warriors.",
          "page": 78
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Tiger",
          "summary": "Tigers cannot be ridden by Sorcerers.",
          "page": 78
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Qilin",
          "summary": "Only a Sorcerer may ride a Qilin. Once per battle its magic adds +1 to a spell casting roll, announced beforehand.",
          "page": 78
        }
      ],
      "spells": [
        {
          "id": "spell-glory-of-cathay",
          "name": "Glory of Cathay",
          "cast": 4,
          "range": 30,
          "summary": "Target a friendly unengaged infantry or chariot unit with missiles within range; neither it nor its target needs to be seen. It may shoot twice this turn (once more if it has already shot); the second shot is at -1 to hit (5+).",
          "page": 79
        },
        {
          "id": "spell-lion-dogs-attack",
          "name": "Lion Dogs Attack",
          "cast": 4,
          "range": 30,
          "summary": "Target an enemy unit within range, seen or not. Until the end of the opponent's next turn it cannot charge, and in combat it will not pursue or advance, even if it is normally obliged to.",
          "page": 79
        },
        {
          "id": "spell-ferocity-of-tigers",
          "name": "Ferocity of Tigers",
          "cast": 5,
          "range": 30,
          "summary": "Target a friendly unit engaged in combat, seen or not. For the following Combat phase every stand gets +1 Attack and the unit is immune to terror.",
          "page": 79
        },
        {
          "id": "spell-tranquility-of-heaven",
          "name": "Tranquility of Heaven",
          "cast": 5,
          "range": 15,
          "summary": "All friendly units within 15cm of the Sorcerer are immune to terror until the end of the enemy's next turn.",
          "page": 79
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "mount-celestial-dragon",
          "max": 1
        }
      ],
      "minCredits": [
        {
          "unit": "unit-handguns",
          "countsTowardMinOf": "unit-crossbows",
          "perThousand": null
        }
      ]
    },
    {
      "id": "nippon",
      "name": "Nippon",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 81
      },
      "emblem": {
        "shapes": [
          {
            "el": "path",
            "d": "M14 48L50 14",
            "stroke": "ink",
            "strokeWidth": 2.6,
            "strokeLinecap": "round"
          },
          {
            "el": "path",
            "d": "M50 48L14 14",
            "stroke": "ink",
            "strokeWidth": 2.6,
            "strokeLinecap": "round"
          },
          {
            "el": "circle",
            "cx": 32,
            "cy": 31,
            "r": 14,
            "fill": "field",
            "stroke": "ink",
            "strokeWidth": 2.4
          },
          {
            "el": "g",
            "fill": "accent",
            "children": [
              {
                "el": "ellipse",
                "cx": 32,
                "cy": 24.5,
                "rx": 4,
                "ry": 6,
                "transform": "rotate(0 32 31)"
              },
              {
                "el": "ellipse",
                "cx": 32,
                "cy": 24.5,
                "rx": 4,
                "ry": 6,
                "transform": "rotate(72 32 31)"
              },
              {
                "el": "ellipse",
                "cx": 32,
                "cy": 24.5,
                "rx": 4,
                "ry": 6,
                "transform": "rotate(144 32 31)"
              },
              {
                "el": "ellipse",
                "cx": 32,
                "cy": 24.5,
                "rx": 4,
                "ry": 6,
                "transform": "rotate(216 32 31)"
              },
              {
                "el": "ellipse",
                "cx": 32,
                "cy": 24.5,
                "rx": 4,
                "ry": 6,
                "transform": "rotate(288 32 31)"
              }
            ]
          },
          {
            "el": "circle",
            "cx": 32,
            "cy": 31,
            "r": 2.6,
            "fill": "gold"
          }
        ],
        "shield": {
          "scale": 0.798,
          "x": 6.48,
          "y": 4.73
        },
        "symbol": {
          "scale": 1.516,
          "x": -16.52,
          "y": -15.01
        }
      },
      "withdrawal": {
        "extraLosses": 1,
        "rule": "honour-and-duty"
      },
      "units": [
        {
          "id": "unit-ashigaru",
          "name": "Ashigaru",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "move": "20",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 1,
          "max": null
        },
        {
          "id": "unit-ashigaru-bowmen",
          "name": "Ashigaru Bowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": null
        },
        {
          "id": "unit-ashigaru-teppo",
          "name": "Ashigaru Teppo",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 30,
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 2,
          "rules": [
            "r1"
          ]
        },
        {
          "id": "unit-samurai",
          "name": "Samurai",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": 2,
          "max": 4,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-mikata-ronin-monks",
          "name": "Mikata (Ronin & Monks)",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "move": "20",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 2,
          "rules": [
            "r3"
          ]
        },
        {
          "id": "unit-ninja",
          "name": "Ninja",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "move": "20",
          "range": 15,
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 2,
          "rules": [
            "r4"
          ]
        },
        {
          "id": "unit-oni",
          "name": "Oni",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "move": "20",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1,
          "rules": [
            "r5"
          ],
          "noItems": true
        },
        {
          "id": "unit-samurai-cavalry",
          "name": "Samurai Cavalry",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "4",
          "move": "30",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3,
          "rules": [
            "r2"
          ]
        },
        {
          "id": "unit-komainu",
          "name": "Komainu",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "2",
          "move": "30",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 3,
          "rules": [
            "r5",
            "r6"
          ],
          "noItems": true
        },
        {
          "id": "unit-tengu",
          "name": "Tengu",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "move": "100",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r5",
            "r7"
          ],
          "noItems": true,
          "flying": true
        },
        {
          "id": "char-shogun",
          "name": "Shogun",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1,
          "rules": [
            "r8"
          ]
        },
        {
          "id": "char-daimyo",
          "name": "Daimyo",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "char-shugenja",
          "name": "Shugenja",
          "kind": "character",
          "type": "hero",
          "attacks": "0",
          "move": "60",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r9"
          ],
          "itemRoles": [
            "antimagic"
          ]
        },
        {
          "id": "mount-tatsu",
          "name": "Tatsu",
          "kind": "mount",
          "type": "monstrous-mount",
          "flying": true,
          "attacks": "+2",
          "move": "100",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "terror": true,
          "attach": {
            "units": [
              "char-shogun",
              "char-daimyo"
            ]
          },
          "rules": [
            "r10"
          ]
        }
      ],
      "rules": [
        {
          "id": "honour-and-duty",
          "title": "Honour and Duty",
          "summary": "A Nippon army withdraws one unit later than normal: it adds 1 to the number of lost units needed before it must withdraw (16 units normally withdraw at 8 losses, Nippon at 9).",
          "page": 81
        },
        {
          "id": "r1",
          "number": 1,
          "title": "Ashigaru Teppo",
          "summary": "Black powder handguns: units hit take -1 on armour saves.",
          "page": 81
        },
        {
          "id": "r2",
          "number": 2,
          "title": "Bushido",
          "summary": "Samurai cannot use initiative to evade and roll one die fewer for drive backs.",
          "page": 81
        },
        {
          "id": "r3",
          "number": 3,
          "title": "Mikata",
          "summary": "They always use initiative to charge when possible (cannot be ordered instead) and never evade. They cannot be driven back by shooting, must pursue or advance when victorious and ignore the terror penalty.",
          "page": 81
        },
        {
          "id": "r4",
          "number": 4,
          "title": "Ninja",
          "summary": "Shoot only 15 cm but with 360 degree vision for evading and shooting (front-edge line of sight is still needed to charge). They need not deploy: name a point and issue an infiltration order from any character (range covers the whole table; distance and enemy modifiers apply, dense terrain penalties do not). The point must be in dense terrain on the table or on a base edge other than the enemy's own; place the unit there, not touching enemies. The order counts as its first, and failed attempts may be retried. Ninja ignore dense terrain penalties and count as Gutter Runners for the Scout rules.",
          "page": 81
        },
        {
          "id": "r5",
          "number": 5,
          "title": "Temple Daemons",
          "summary": "Immune to terror and cannot carry magic items. At the start of the Nippon Command phase, every such unit that has lost a stand tests on a D6 (-1 if only one stand of three remains): 0-1 removes a stand (and a joined character with the last stand is destroyed), 2-3 makes the unit confused, 4-5 does nothing unless it is confused, in which case it recovers, and a 6 returns a lost stand into formation if there is room.",
          "page": 81
        },
        {
          "id": "r6",
          "number": 6,
          "title": "Komainu",
          "summary": "+1 Attack when charging an enemy in the open, like chariots and monsters. Affected by Instability and immune to terror like other Temple Daemons.",
          "page": 82
        },
        {
          "id": "r7",
          "number": 7,
          "title": "Tengu",
          "summary": "Tengu fly and, unlike other monsters, are based facing the long edge like infantry. Affected by Instability and immune to terror like other Temple Daemons.",
          "page": 82
        },
        {
          "id": "r8",
          "number": 8,
          "title": "Shogun",
          "summary": "If a Daimyo or Shugenja rolls a double 6 on an order, roll on the Blunder table at -1. A 'You must be crazy' result puts the -1 Command penalty on a Samurai or Samurai Cavalry unit in the order or brigade (the player chooses if several).",
          "page": 82
        },
        {
          "id": "r9",
          "number": 9,
          "title": "Shugenja",
          "summary": "Anti-magic: when an enemy Wizard within 50 cm casts any spell, roll a D6; on 4+ it is dispelled. Any number of spells per turn, but each spell only once even with several Shugenja in range. He adds +1 to Daemonic Instability rolls of friendly Temple Daemon units within 20 cm and may take a Dispel scroll.",
          "page": 82
        },
        {
          "id": "r10",
          "number": 10,
          "title": "Tatsu",
          "summary": "Generals and Heroes may ride a Tatsu, a Nippon dragon. It flies, causes terror and adds +2 Attacks.",
          "page": 82
        },
        {
          "id": "r11",
          "number": 11,
          "title": "Shrine",
          "summary": "Only one Shrine per army, carried on a Shugenja stand. Once per battle he adds +1 to an anti-magic roll. In his own Shooting phase he may invoke the gods: on a D6 of 4+ all Nippon units within 20 cm ignore terror until the start of the Nippon player's next turn.",
          "page": 82
        }
      ],
      "items": [
        {
          "id": "item-shrine",
          "name": "Shrine",
          "kind": "upgrade",
          "points": 30,
          "host": [
            {
              "units": [
                "char-shugenja"
              ]
            }
          ],
          "max": 1,
          "rules": [
            "r11"
          ]
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "item-shrine",
          "max": 1
        }
      ]
    }
  ],
  "regiments": {
    "source": {
      "book": "Warmaster Revolution Armies",
      "version": "2.26",
      "page": 84
    },
    "maxPerThousand": 1,
    "units": [
      {
        "id": "unit-pirazzos-lost-legion",
        "name": "Pirazzo's Lost Legion",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "move": "20",
        "range": 30,
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 85,
        "min": null,
        "max": 1,
        "rules": [
          "pikemen"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [
          "unit-tichi-huichis-raiders"
        ],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "infantry"
          },
          {
            "rule": "anyOf",
            "category": "monster",
            "armies": [
              "tomb-kings"
            ],
            "additional": true
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited infantry unit; if there is none, hiring restricts nothing. In a Tomb Kings army it also takes the place of any one monster type (player's choice)."
      },
      {
        "id": "unit-alcatani-fellowship",
        "name": "Alcatani Fellowship",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3",
        "move": "20",
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 60,
        "min": null,
        "max": 1,
        "rules": [
          "pikemen"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "infantry"
          },
          {
            "rule": "anyOf",
            "category": "monster",
            "armies": [
              "tomb-kings"
            ],
            "additional": true
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited infantry unit; if there is none, hiring restricts nothing. In a Tomb Kings army it also takes the place of any one monster type (player's choice)."
      },
      {
        "id": "unit-riccos-republican-guard",
        "name": "Ricco's Republican Guard",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3",
        "move": "20",
        "hits": 3,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 75,
        "min": null,
        "max": 1,
        "rules": [
          "pikemen"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "infantry"
          },
          {
            "rule": "anyOf",
            "category": "monster",
            "armies": [
              "tomb-kings"
            ],
            "additional": true
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited infantry unit; if there is none, hiring restricts nothing. In a Tomb Kings army it also takes the place of any one monster type (player's choice)."
      },
      {
        "id": "unit-leopolds-leopard-company",
        "name": "Leopold's Leopard Company",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3",
        "move": "20",
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 60,
        "min": null,
        "max": 1,
        "rules": [
          "pikemen"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "infantry"
          },
          {
            "rule": "anyOf",
            "category": "monster",
            "armies": [
              "tomb-kings"
            ],
            "additional": true
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited infantry unit; if there is none, hiring restricts nothing. In a Tomb Kings army it also takes the place of any one monster type (player's choice)."
      },
      {
        "id": "unit-marksmen-of-miragliano",
        "name": "Marksmen of Miragliano",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "move": "20",
        "range": 30,
        "hits": 3,
        "armour": null,
        "command": null,
        "unitSize": "3",
        "points": 65,
        "min": null,
        "max": 1,
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "shootingInfantry"
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited shooting infantry unit; if there is none, hiring restricts nothing."
      },
      {
        "id": "unit-braganzas-besiegers",
        "name": "Braganza's Besiegers",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "move": "20",
        "range": 30,
        "hits": 3,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 90,
        "min": null,
        "max": 1,
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "infantry"
          },
          {
            "rule": "anyOf",
            "category": "monster",
            "armies": [
              "tomb-kings"
            ],
            "additional": true
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited infantry unit; if there is none, hiring restricts nothing. In a Tomb Kings army it also takes the place of any one monster type (player's choice)."
      },
      {
        "id": "unit-lumpin-croops-cocks",
        "name": "Lumpin Croop's Cocks",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "move": "20",
        "range": 30,
        "hits": 3,
        "armour": null,
        "command": null,
        "unitSize": "3",
        "points": 70,
        "min": null,
        "max": 1,
        "rules": [
          "dense-terrain"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "shootingInfantry"
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited shooting infantry unit; if there is none, hiring restricts nothing."
      },
      {
        "id": "unit-vesperos-vendetta",
        "name": "Vespero's Vendetta",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "move": "20",
        "range": 15,
        "hits": 3,
        "armour": null,
        "command": null,
        "unitSize": "3",
        "points": 60,
        "min": null,
        "max": 1,
        "rules": [
          "throwing-weapons"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": [],
        "countsAsText": "Hiring restricts no other units."
      },
      {
        "id": "unit-the-cursed-company",
        "name": "The Cursed Company",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3",
        "move": "20",
        "hits": 3,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 70,
        "min": null,
        "max": 1,
        "rules": [
          "undead"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "wood-elves"
        ],
        "incompatibleWith": [
          "char-the-witch-hunters"
        ],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "infantry"
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited infantry unit; if there is none, hiring restricts nothing."
      },
      {
        "id": "unit-mengils-manflyers",
        "name": "Mengil's Manflyers",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/2",
        "move": "20",
        "range": 30,
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 85,
        "min": null,
        "max": 1,
        "rules": [
          "repeating-crossbows"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "empire",
          "goblins",
          "kislev",
          "lizardmen",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts"
        ],
        "incompatibleWith": [
          "char-asarnil-the-dragonlord",
          "char-gotrek-and-felix",
          "unit-long-drongs-slayer-pirates"
        ],
        "incompatibleArmyUnits": [
          {
            "army": "dogs-of-war",
            "unit": "unit-dwarfs"
          }
        ],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "infantry"
          },
          {
            "rule": "anyOf",
            "category": "monster",
            "armies": [
              "tomb-kings"
            ],
            "additional": true
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited infantry unit; if there is none, hiring restricts nothing. In a Tomb Kings army it also takes the place of any one monster type (player's choice)."
      },
      {
        "id": "unit-anakondas-amazons",
        "name": "Anakonda's Amazons",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "move": "20",
        "range": 15,
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 75,
        "min": null,
        "max": 1,
        "rules": [
          "throwing-weapons"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": [],
        "countsAsText": "Hiring restricts no other units."
      },
      {
        "id": "unit-bearmen-of-urslo",
        "name": "Bearmen of Urslo",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3",
        "move": "20",
        "hits": 3,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 70,
        "min": null,
        "max": 1,
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "kislev",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts"
        ],
        "incompatibleWith": [],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "infantry"
          },
          {
            "rule": "anyOf",
            "category": "monster",
            "armies": [
              "tomb-kings"
            ],
            "additional": true
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited infantry unit; if there is none, hiring restricts nothing. In a Tomb Kings army it also takes the place of any one monster type (player's choice)."
      },
      {
        "id": "unit-rugluds-armoured-orcs",
        "name": "Ruglud's Armoured Orcs",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "move": "20",
        "range": 30,
        "hits": 3,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 90,
        "min": null,
        "max": 1,
        "alliedWith": [
          "beastmen",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dogs-of-war",
          "goblins",
          "kislev",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts"
        ],
        "incompatibleWith": [
          "char-gotrek-and-felix",
          "unit-long-drongs-slayer-pirates"
        ],
        "incompatibleArmyUnits": [
          {
            "army": "dogs-of-war",
            "unit": "unit-dwarfs"
          }
        ],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "infantry"
          },
          {
            "rule": "anyOf",
            "category": "monster",
            "armies": [
              "tomb-kings"
            ],
            "additional": true
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited infantry unit; if there is none, hiring restricts nothing. In a Tomb Kings army it also takes the place of any one monster type (player's choice)."
      },
      {
        "id": "unit-long-drongs-slayer-pirates",
        "name": "Long Drong's Slayer Pirates",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "move": "20",
        "range": 15,
        "hits": 4,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 120,
        "min": null,
        "max": 1,
        "rules": [
          "pistols"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "cathay",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "kislev",
          "lizardmen",
          "ogre-kingdoms",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters"
        ],
        "incompatibleWith": [
          "char-asarnil-the-dragonlord",
          "unit-mengils-manflyers",
          "unit-oglah-khans-wolfboyz",
          "unit-rugluds-armoured-orcs"
        ],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "infantry"
          },
          {
            "rule": "anyOf",
            "category": "monster",
            "armies": [
              "tomb-kings"
            ],
            "additional": true
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited infantry unit; if there is none, hiring restricts nothing. In a Tomb Kings army it also takes the place of any one monster type (player's choice)."
      },
      {
        "id": "unit-golgfags-mercenary-ogres",
        "name": "Golgfag's Mercenary Ogres",
        "kind": "troop",
        "type": "infantry",
        "attacks": "4",
        "move": "20",
        "hits": 4,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 115,
        "min": null,
        "max": 1,
        "rules": [
          "ogres"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "infantry"
          },
          {
            "rule": "anyOf",
            "category": "monster",
            "armies": [
              "tomb-kings"
            ],
            "additional": true
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited infantry unit; if there is none, hiring restricts nothing. In a Tomb Kings army it also takes the place of any one monster type (player's choice)."
      },
      {
        "id": "unit-volands-venators",
        "name": "Voland's Venators",
        "kind": "troop",
        "type": "cavalry",
        "attacks": "3",
        "move": "30",
        "hits": 3,
        "armour": 4,
        "command": null,
        "unitSize": "3",
        "points": 120,
        "min": null,
        "max": 1,
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "cavalryOrChariot"
          },
          {
            "rule": "unit",
            "unit": "unit-chariots",
            "armies": [
              "high-elves"
            ]
          },
          {
            "rule": "unit",
            "unit": "unit-rangers",
            "armies": [
              "dwarfs"
            ]
          },
          {
            "rule": "unit",
            "unit": "unit-gutter-runners",
            "armies": [
              "skaven"
            ]
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited cavalry or chariot unit. In a Dwarfs army it counts as a Rangers unit, in a Skaven army as a Gutter Runners unit."
      },
      {
        "id": "unit-al-muktars-desert-dogs",
        "name": "Al Muktar's Desert Dogs",
        "kind": "troop",
        "type": "cavalry",
        "attacks": "3/1",
        "move": "30",
        "range": 15,
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 85,
        "min": null,
        "max": 1,
        "rules": [
          "light-cavalry"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "cavalryOrChariot"
          },
          {
            "rule": "unit",
            "unit": "unit-chariots",
            "armies": [
              "high-elves"
            ]
          },
          {
            "rule": "unit",
            "unit": "unit-rangers",
            "armies": [
              "dwarfs"
            ]
          },
          {
            "rule": "unit",
            "unit": "unit-gutter-runners",
            "armies": [
              "skaven"
            ]
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited cavalry or chariot unit. In a Dwarfs army it counts as a Rangers unit, in a Skaven army as a Gutter Runners unit."
      },
      {
        "id": "unit-oglah-khans-wolfboyz",
        "name": "Oglah Khan's Wolfboyz",
        "kind": "troop",
        "type": "cavalry",
        "attacks": "2/1",
        "move": "30",
        "range": 15,
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 70,
        "min": null,
        "max": 1,
        "rules": [
          "light-cavalry"
        ],
        "alliedWith": [
          "beastmen",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "goblins",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts"
        ],
        "incompatibleWith": [
          "char-gotrek-and-felix",
          "unit-long-drongs-slayer-pirates"
        ],
        "incompatibleArmyUnits": [
          {
            "army": "dogs-of-war",
            "unit": "unit-dwarfs"
          }
        ],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "cavalryOrChariot"
          },
          {
            "rule": "unit",
            "unit": "unit-chariots",
            "armies": [
              "high-elves"
            ]
          },
          {
            "rule": "unit",
            "unit": "unit-gutter-runners",
            "armies": [
              "skaven"
            ]
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited cavalry or chariot unit. In a Skaven army it counts as a Gutter Runners unit."
      },
      {
        "id": "unit-tichi-huichis-raiders",
        "name": "Tichi-Huichi's Raiders",
        "kind": "troop",
        "type": "cavalry",
        "attacks": "3/1",
        "move": "30",
        "range": 15,
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 85,
        "min": null,
        "max": 1,
        "rules": [
          "light-cavalry"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "cathay",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "high-elves",
          "kislev",
          "lizardmen",
          "ogre-kingdoms",
          "tomb-kings",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [
          "unit-pirazzos-lost-legion"
        ],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "cavalryOrChariot"
          },
          {
            "rule": "unit",
            "unit": "unit-chariots",
            "armies": [
              "high-elves"
            ]
          },
          {
            "rule": "unit",
            "unit": "unit-rangers",
            "armies": [
              "dwarfs"
            ]
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value limited cavalry or chariot unit. In a Dwarfs army it counts as a Rangers unit."
      },
      {
        "id": "unit-birdmen-of-catrazza",
        "name": "Birdmen of Catrazza",
        "kind": "troop",
        "type": "infantry",
        "flying": true,
        "attacks": "2/1",
        "move": "100",
        "range": 30,
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 95,
        "min": null,
        "max": 1,
        "rules": [
          "birdmen"
        ],
        "alliedWith": [
          "araby",
          "bretonnia",
          "dogs-of-war",
          "high-elves",
          "nippon",
          "norse"
        ],
        "incompatibleWith": [],
        "countsAs": [
          {
            "rule": "anyOf",
            "category": "flyingOfThree"
          }
        ],
        "countsAsText": "Takes the place of one limited flying unit of three stands in the army (player's choice); if there is none, hiring restricts nothing."
      },
      {
        "id": "unit-bronzinos-galloper-guns",
        "name": "Bronzino's Galloper Guns",
        "kind": "troop",
        "type": "artillery",
        "attacks": "1/2 + bounce",
        "move": "20",
        "range": 40,
        "hits": 2,
        "armour": null,
        "command": null,
        "unitSize": "2",
        "points": 95,
        "min": null,
        "max": 1,
        "rules": [
          "galloper-guns"
        ],
        "alliedWith": [
          "bretonnia",
          "cathay",
          "chaos-dwarfs",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "kislev",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "witch-hunters"
        ],
        "incompatibleWith": [],
        "countsAs": [
          {
            "rule": "highestLimited",
            "category": "artillery"
          }
        ],
        "countsAsText": "Takes the place of the army's highest-point-value artillery unit."
      },
      {
        "id": "char-asarnil-the-dragonlord",
        "name": "Asarnil The Dragonlord",
        "kind": "character",
        "type": "hero",
        "flying": true,
        "attacks": "+4",
        "move": "100",
        "hits": null,
        "armour": null,
        "command": 8,
        "unitSize": "1",
        "points": 190,
        "min": null,
        "max": 1,
        "rules": [
          "dragons"
        ],
        "alliedWith": [
          "araby",
          "dogs-of-war",
          "empire",
          "high-elves",
          "wood-elves"
        ],
        "incompatibleWith": [
          "char-gotrek-and-felix",
          "unit-long-drongs-slayer-pirates",
          "unit-mengils-manflyers"
        ],
        "incompatibleArmyUnits": [
          {
            "army": "dogs-of-war",
            "unit": "unit-dwarfs"
          }
        ],
        "countsAs": [
          {
            "rule": "anyOf",
            "category": "hero"
          },
          {
            "rule": "highestLimited",
            "category": "monstrousMountTerror"
          }
        ],
        "countsAsText": "Takes the place of one Hero of any type and of the army's highest-point-value limited Monstrous Mount that causes terror."
      },
      {
        "id": "char-gotrek-and-felix",
        "name": "Gotrek and Felix",
        "kind": "character",
        "type": "hero",
        "attacks": "+2",
        "move": "60",
        "hits": null,
        "armour": null,
        "command": 8,
        "unitSize": "1",
        "points": 100,
        "min": null,
        "max": 1,
        "alliedWith": [
          "albion",
          "araby",
          "bretonnia",
          "cathay",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "kislev",
          "witch-hunters"
        ],
        "incompatibleWith": [
          "char-asarnil-the-dragonlord",
          "unit-mengils-manflyers",
          "unit-oglah-khans-wolfboyz",
          "unit-rugluds-armoured-orcs"
        ],
        "countsAs": [
          {
            "rule": "anyOf",
            "category": "hero"
          }
        ],
        "countsAsText": "Takes the place of one Hero of any type."
      },
      {
        "id": "char-the-witch-hunters",
        "name": "The Witch Hunters",
        "kind": "character",
        "type": "hero",
        "attacks": "+1",
        "move": "60",
        "hits": null,
        "armour": null,
        "command": 8,
        "unitSize": "1",
        "points": 90,
        "min": null,
        "max": 1,
        "alliedWith": [
          "albion",
          "araby",
          "bretonnia",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "high-elves",
          "kislev",
          "lizardmen",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [
          "unit-the-cursed-company"
        ],
        "countsAs": [
          {
            "rule": "anyOf",
            "category": "hero"
          }
        ],
        "countsAsText": "Takes the place of one Hero of any type."
      }
    ],
    "rules": [
      {
        "id": "for-hire",
        "title": "For hire",
        "summary": "An army may hire at most one Regiment of Renown per full 1000 points, chosen as the Allies Table allows. Each hired unit uses up a slot of the unit type named in its hiring entry.",
        "page": 84
      },
      {
        "id": "led-by-the-hero",
        "title": "Led by the Hero",
        "summary": "Regiments (artillery and heroes included) cost 10 points more than the matching standard units; the extra points are already in the listed cost. One stand also gets +1 Attack in total (not per stand), which is not in the profile. Hired units and heroes cannot carry magic items.",
        "page": 84
      },
      {
        "id": "independent-and-exclusive",
        "title": "Independent and Exclusive",
        "summary": "Regiments ignore the racial rules of the army they join, good and bad. They are ordered and brigaded without penalties, but a blunder is rolled separately for them when they are brigaded with ordinary troops. Friendly Wizards cannot target them and they gain nothing from friendly spells or effects, area effects included. Each regiment can appear only once per army; if both players hire the same one, a die roll for fun decides who has the authentic one.",
        "page": 84
      },
      {
        "id": "pikemen",
        "title": "Pikemen",
        "summary": "Based facing the short edge like cavalry, cannot enter dense terrain (even partially) and are defended only when fighting to the front on higher ground or behind a low obstacle. Enemies get no charge bonus charging their front, and Pikemen get none themselves. They can support and be supported only by other Pikemen; otherwise they count as infantry.",
        "number": 1,
        "page": 85
      },
      {
        "id": "dense-terrain",
        "title": "Dense Terrain",
        "summary": "No Command penalty for dense terrain.",
        "number": 2,
        "page": 85
      },
      {
        "id": "throwing-weapons",
        "title": "Throwing weapons",
        "summary": "Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers). The unit still needs front-edge line of sight to charge.",
        "number": 3,
        "page": 85
      },
      {
        "id": "undead",
        "title": "Undead",
        "summary": "Never acts on initiative and moves in the Command phase only when ordered. Ignores the -1 Command penalty for enemies within 20 cm and the -1 Combat penalty for fighting terrifying troops, and can never become confused.",
        "number": 4,
        "page": 85
      },
      {
        "id": "repeating-crossbows",
        "title": "Repeating crossbows",
        "summary": "Shoots once at up to 30 cm and twice at up to 15 cm (a three-stand unit has 6 Attacks within 15 cm, 3 beyond). Against chargers it shoots 1 Attack per stand regardless of range.",
        "number": 5,
        "page": 85
      },
      {
        "id": "pistols",
        "title": "Pistols",
        "summary": "Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers). The unit still needs front-edge line of sight to charge.",
        "number": 6,
        "page": 85
      },
      {
        "id": "ogres",
        "title": "Ogres",
        "summary": "If an Ogre unit could use initiative to charge an enemy unit of humans at the start of the Command phase, it must do so automatically (not against Dwarfs, Elves and the like).",
        "number": 7,
        "page": 85
      },
      {
        "id": "light-cavalry",
        "title": "Light Cavalry",
        "summary": "Shooting range is only 15 cm, with 360 degree vision for evading and shooting (also at chargers). The unit still needs front-edge line of sight to charge.",
        "number": 8,
        "page": 85
      },
      {
        "id": "birdmen",
        "title": "Birdmen",
        "summary": "Birdmen fly and still shoot their crossbows, but can be pursued by any enemy type. They are based on the long edge like other infantry.",
        "number": 9,
        "page": 85
      },
      {
        "id": "galloper-guns",
        "title": "Galloper Guns",
        "summary": "Light artillery that moves 20 cm and uses the cannon shooting rules (bounce through, no saves, reduced cover) with a range of only 40 cm. They may shoot grapeshot at chargers as usual.",
        "number": 10,
        "page": 85
      },
      {
        "id": "dragons",
        "title": "Dragons",
        "summary": "Asarnil rides a Dragon: it flies (rider's move 100 cm) and its +3 Attacks are already in his profile. It breathes fire (20 cm, 3 Attacks) if he has joined a unit that is not in combat, and Asarnil causes terror.",
        "number": 11,
        "page": 85
      }
    ]
  },
  "translations": {
    "cs": {
      "language": "cs",
      "languageName": "Čeština",
      "name": "Warmaster Revolution – Armády",
      "armies": {
        "albion": {
          "name": "Albion",
          "units": {
            "unit-warriors": {
              "name": "Válečníci"
            },
            "unit-slingers": {
              "name": "Prakovníci"
            },
            "unit-ogres": {
              "name": "Zlobři"
            },
            "unit-wolfhounds": {
              "name": "Vlkodavové"
            },
            "unit-riders": {
              "name": "Jezdci"
            },
            "unit-chariots": {
              "name": "Válečné vozy"
            },
            "unit-giant": {
              "name": "Obr"
            },
            "unit-giant-eagles": {
              "name": "Obří orli"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-druid": {
              "name": "Druid"
            },
            "mount-giant-eagle": {
              "name": "Obří orel"
            },
            "mount-chariot": {
              "name": "Válečný vůz"
            },
            "unit-fenbeast": {
              "name": "Bažinná bestie",
              "notes": "Nelze postavit běžným způsobem: objeví se jen díky kouzlu druida Přivolání bažinné bestie, takže nestojí žádné body."
            }
          },
          "rules": {
            "r1": {
              "title": "Zlobři",
              "summary": "Pokud by zlobři mohli na začátku fáze velení využít iniciativu ke zteči na nepřátelskou jednotku lidí, musí tak automaticky učinit. „Lidmi“ se rozumějí všichni lidé včetně válečníků a nájezdníků Chaosu, ale ne trpaslíci, elfové a podobně."
            },
            "r2": {
              "title": "Obr",
              "summary": "Obři vždy dostávají vlastní rozkaz a do brigády je lze spojit jen s jinými obry. Neúspěšný rozkaz znamená hod v tabulce Obr šílí (přehmaty se ignorují). S 5–7 zásahy na konci fáze střelby nebo boje a mimo boj je obr těžce raněn: zásahy se odstraní a jeho zásahy a útoky se sníží na polovinu (na 4). Obři působí hrůzu."
            },
            "r3": {
              "title": "Obří orel",
              "summary": "Obří orli létají."
            },
            "r4": {
              "title": "Obří orel jako nosič",
              "summary": "Na obřím orlu smějí jezdit jen druidové. Létá (pohyb jezdce 60 až 100 cm) a přidává +2 útoky."
            },
            "r5": {
              "title": "Válečný vůz jako nosič",
              "summary": "Generálové, druidové a hrdinové smějí jet na válečném voze a přičíst si +1 k útokům."
            },
            "r6": {
              "title": "Bažinná bestie",
              "summary": "Nestaví se běžným způsobem: objeví se jen díky kouzlu druida Přivolání bažinné bestie. Nelze ji spojit do brigády (ani s jinými bažinnými bestiemi) a nikdy se nepohybuje z iniciativy. Druid jí velí s velením 8 (o jedno lepším než jeho vlastní 7). Bažinami se pohybuje jako otevřeným terénem, uvolní cestu spřáteleným jednotkám a působí hrůzu."
            }
          },
          "spells": {
            "spell-downpour": {
              "name": "Liják",
              "summary": "Sesílá se na druida samotného. Do konce příštího tahu soupeře má každý rozkaz nepřátelské jednotce do 30 cm od něj postih -1 k velení (posuzuje se u každého rozkazu zvlášť)."
            },
            "spell-storm-of-hail": {
              "name": "Krupobití",
              "summary": "Cíl je jedna nepřátelská jednotka v dosahu, kterou druid vidí. Dostane 3 střelecké útoky, proti kterým neplatí zbroj, a může být zatlačena jako při běžné střelbě."
            },
            "spell-mists-of-albion": {
              "name": "Mlhy Albionu",
              "summary": "Cíl je jedna nezapojená přátelská pěší jednotka v dosahu, viditelná i neviditelná. Počítá se jako krytá i v otevřeném terénu, do začátku tvého příštího tahu nebo dokud se nepohne."
            },
            "spell-summon-fenbeast": {
              "name": "Přivolání bažinné bestie",
              "summary": "Druid přivolá bažinnou bestii (Fenbeast) pod tvým velením. Rozkazy smí dostat až v příštím tahu a do kontaktu s nepřítelem ji lze umístit, jen když je ten nepřítel už v boji. Nemá bodovou hodnotu, nepočítá se do ústupu armády, rozkazy jí dávají jen druidové a nesmí být v brigádě. Nikdy nesmíš mít víc bestií než druidů; při ztrátě druida odstraň bestii podle své volby."
            }
          }
        },
        "araby": {
          "name": "Arábie",
          "units": {
            "unit-spearmen": {
              "name": "Kopiníci"
            },
            "unit-bowmen": {
              "name": "Lučištníci"
            },
            "unit-guards": {
              "name": "Gardisté"
            },
            "unit-knights": {
              "name": "Rytíři"
            },
            "unit-desert-riders": {
              "name": "Pouštní jezdci"
            },
            "unit-camel-riders": {
              "name": "Jezdci na velbloudech"
            },
            "unit-magic-carpets": {
              "name": "Kouzelné koberce"
            },
            "unit-elephants": {
              "name": "Sloni"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-wizard": {
              "name": "Čaroděj"
            },
            "mount-flying-carpet": {
              "name": "Létající koberec"
            },
            "mount-elephant": {
              "name": "Slon"
            },
            "mount-djinn": {
              "name": "Džin"
            }
          },
          "rules": {
            "r1": {
              "title": "Gardisté",
              "summary": "První rozkaz vydaný gardistům v každém tahu uspěje na hod velení 10 nebo méně, pokud ho vydá sám generál, bez postihů. Další rozkazy používají generálovu běžnou hodnotu a postihy. Platí jen pro samotné gardisty, ne pro brigády, jejichž jsou součástí."
            },
            "r2": {
              "title": "Pouštní jezdci",
              "summary": "Dostřel je jen 15 cm, s výhledem 360 stupňů pro uhýbání a střelbu (i na útočící při zteči); ke zteči je stále potřeba přímá viditelnost z přední hrany."
            },
            "r3": {
              "title": "Jezdci na velbloudech",
              "summary": "Rozkazy jezdcům na velbloudech ignorují modifikátory za vzdálenost (postavy ale musí být v dosahu), ale každý rozkaz jim nebo brigádě, která je obsahuje, má −1 k velení."
            },
            "r4": {
              "title": "Kouzelné koberce",
              "summary": "Létají, počítají se jako vzdušná jízda a může je pronásledovat jakýkoli typ nepřítele. Střílejí na 15 cm s výhledem 360 stupňů, ale ke zteči stále potřebují přímou viditelnost z přední hrany."
            },
            "r5": {
              "title": "Sloni",
              "summary": "Sloni působí hrůzu a nelze je spojit do brigády s jízdou. Místo zmatení se splaší až do konce příští fáze velení svého hráče: nelze jim velet ani nemohou použít iniciativu a na začátku fáze velení každý hodí K6 (1–2 k nejbližšímu nepříteli, 3–4 od nejbližšího nepřítele, 5 k nejbližší spřátelené jednotce, 6 od nejbližší spřátelené jednotky) a provede zteč nebo se prodere čímkoli, na co narazí. Splašený slon, který provede zteč, bojuje jako nepřítel všech, při vítězství musí pronásledovat a zastaví se, pokud je protivník zničen."
            },
            "r6": {
              "title": "Létající koberec",
              "summary": "Počítá se jako létající válečný vůz jako nosič."
            },
            "r7": {
              "title": "Slon",
              "summary": "Běžný nosič – monstrum, jen postava na něm se nemůže připojit ke spřátelené jízdní jednotce. Jednotka, ke které se jezdec připojí, působí hrůzu."
            },
            "r8": {
              "title": "Džin",
              "summary": "Džin promění pána i sebe ve vír, takže stojan létá jako s jakýmkoli létajícím nosičem. Čaroděj s džinem sesílá Kletbu džina s +1 a džin přidává +2 střelecké útoky jednomu stojanu jednotky, ke které se připojil (jen když je připojen). Jednotka, ke které se čaroděj připojí, působí hrůzu."
            }
          },
          "spells": {
            "spell-sand-storm": {
              "name": "Písečná bouře",
              "summary": "Sesílá se na čaroděje samotného. Do konce příštího tahu soupeře má každý rozkaz nepřátelské jednotce do 30 cm od něj postih -1 k velení (posuzuje se u každého rozkazu zvlášť)."
            },
            "spell-mirage": {
              "name": "Fata morgána",
              "summary": "Umísti navíc jednotku ze seznamu Araby (pěchotu, jízdu nebo monstra) jako přelud do 60 cm od čaroděje a dál než 20 cm od nepřátel. Nemůže se hýbat, bojovat ani utrpět zranění, ale soupeř s ní musí zacházet jako se skutečnou (postihy k velení za blízkost, střelba na ni jako na nejbližší cíl), dokud se jí nepřátelská jednotka jakkoli nedotkne nebo jí neprojde jednotka či postava Araby. Dokud je na stole, čaroděj nesmí sesílat jiná kouzla; seslání nového přelud ukončí."
            },
            "spell-sunstrike": {
              "name": "Sluneční paprsek",
              "summary": "Od čaroděje veď 30cm čáru libovolným směrem; prochází jednotkami, ale končí u terénu, který by zastavil střelbu. Každá jednotka pod čarou, přátelská i nepřátelská, dostane 3 střelecké útoky. Nezapojené jednotky lze zatlačit; zapojené ne, ale jejich zásahy se přenesou do prvního kola boje."
            },
            "spell-curse-of-the-djinn": {
              "name": "Džinova kletba",
              "summary": "Cíl je nepřátelská jednotka v dosahu. V následující fázi boje musí přehodit všechny úspěšné hody na zbroj. Čaroděj s džinem má +1 k hodu na seslání (sešle na 5+)."
            }
          }
        },
        "beastmen": {
          "name": "Bestie",
          "units": {
            "unit-gor": {
              "name": "Gorové"
            },
            "unit-ungor": {
              "name": "Ungorové"
            },
            "unit-bestigors": {
              "name": "Bestigorové"
            },
            "unit-minotaurs": {
              "name": "Minotauři"
            },
            "unit-centigors": {
              "name": "Kentigorové"
            },
            "unit-chaos-hounds": {
              "name": "Psi Chaosu"
            },
            "unit-dragon-ogres": {
              "name": "Dračí zlobři"
            },
            "unit-chaos-spawn": {
              "name": "Zplozenci Chaosu"
            },
            "unit-dragon-ogre-shaggoth": {
              "name": "Dračí zlobr Shaggoth"
            },
            "char-beastlord": {
              "name": "Pán zvěře"
            },
            "char-doombull": {
              "name": "Zkázobýk"
            },
            "char-wargor": {
              "name": "Wargor"
            },
            "char-bray-shaman": {
              "name": "Šaman bestií"
            },
            "mount-tuskgor-chariot": {
              "name": "Kančí vůz"
            }
          },
          "rules": {
            "the-thing-in-the-woods": {
              "title": "Věc z lesů",
              "summary": "Pěchota bestií nemá v lese postih −1 k velení."
            },
            "r1": {
              "title": "Gorové/Ungorové",
              "summary": "Až polovina jednotek gorů a polovina jednotek ungorů (zaokrouhleno dolů) mohou být záložníci v úkrytu; před hrou řekni soupeři kolik. Rozmisťují se ve fázi velení místo na začátku: urči postavu, jednotky v záloze a bod v hustém terénu nebo u kteréhokoli okraje stolu kromě nepřítelova a vydej rozkaz k přepadu (dosah se ignoruje; modifikátory za vzdálenost a nepřítele platí, postihy za hustý terén ne). Při úspěchu tam polož jeden stojan a ostatní seřaď kolem něj (brigády do jednoho plného kroku; v hustém terénu musí být každý stojan aspoň zčásti uvnitř), nikdy ne blíže než 1 cm k nepříteli. Rozkaz se počítá jako jejich první, neúspěšné pokusy lze opakovat a potom se chovají jako běžné jednotky. Ungorové střílejí na 15 cm."
            },
            "r2": {
              "title": "Minotauři",
              "summary": "Krvežíznivost: když je to možné, vždy využijí iniciativu ke zteči (nelze jim místo toho velet), nikdy neuhýbají a musí pronásledovat nebo postoupit. Jsou imunní vůči hrůze a střelba je nemůže zatlačit."
            },
            "r3": {
              "title": "Kentigorové",
              "summary": "Dostřel je jen 15 cm, s výhledem 360 stupňů pro uhýbání a střelbu (i na útočící při zteči); ke zteči je stále potřeba přímá viditelnost z přední hrany."
            },
            "r4": {
              "title": "Dračí zlobři",
              "summary": "Dračí zlobři jsou imunní vůči hrůze."
            },
            "r5": {
              "title": "Zplozenci Chaosu",
              "summary": "−1 k velení, pokud brigáda nemá víc jednotek, které nejsou zplozenci, než zplozenců; až dva zplozenci v brigádě se nezapočítávají do její velikosti. Působí hrůzu, střelba je nemůže zatlačit a po vítězství musí pronásledovat nebo postoupit. Střílejí na 15 cm s výhledem 360 stupňů (ke zteči je stále potřeba přímá viditelnost z přední hrany)."
            },
            "r6": {
              "title": "Dračí zlobr Shaggoth",
              "summary": "Vždy dostává vlastní rozkaz a nelze ho spojit do brigády, ani s jinými shaggothy. S 5–7 zásahy na konci fáze střelby nebo boje a mimo boj je těžce raněn: zásahy se odstraní a jeho zásahy a útoky se sníží na polovinu (na 4). Působí hrůzu."
            },
            "r7": {
              "title": "Zkázobýk",
              "summary": "Jednotka, ke které se připojí zkázobýk, působí hrůzu a připojení gorové, ungorové a bestigorové trpí krvežíznivostí jako minotauři až do konce následující fáze velení bestií."
            },
            "r8": {
              "title": "Kančí vůz",
              "summary": "Pán zvěře nebo wargorové smějí jet na kančím voze a přičíst si +1 k útokům."
            }
          },
          "spells": {
            "spell-traitor-kin": {
              "name": "Zrádní příbuzní",
              "summary": "Cíl je nepřátelská jízdní, vozová nebo monstrózní jednotka v dosahu, viditelná i neviditelná, do konce příštího tahu soupeře. Nemůže použít iniciativu a každý rozkaz jí nebo její brigádě má postih -1 k velení."
            },
            "spell-hunting-for-gore": {
              "name": "Lov krve",
              "summary": "Cíl je jedna nezapojená přátelská jednotka v dosahu, viditelná i neviditelná. Pohne se, jako by dostala rozkaz ve fázi velení. Jen jedna jednotka (nikdy brigáda), bez podpůrné zteče; připojené postavy zůstanou stát."
            },
            "spell-chaos-bolt": {
              "name": "Blesk Chaosu",
              "summary": "Cíl je nepřátelská jednotka, kterou šaman vidí a která není zapojená v boji. Dostane 3 střelecké útoky, proti kterým neplatí zbroj, a může být zatlačena jako při běžné střelbě."
            },
            "spell-power-of-herd": {
              "name": "Síla stáda",
              "summary": "Působí na každou jednotku Gorů, Ungorů a Centigorů zapojenou v boji v dosahu, viditelnou i neviditelnou. Každá dostane +1 útok na stojan (i na stojany postav) na své nejbližší střetnutí, ne však při postupu na další nepřátele."
            }
          }
        },
        "bretonnia": {
          "name": "Bretonnie",
          "units": {
            "unit-men-at-arms": {
              "name": "Zbrojnoši"
            },
            "unit-bowmen": {
              "name": "Lučištníci"
            },
            "unit-peasants": {
              "name": "Sedláci"
            },
            "unit-squires": {
              "name": "Panoši"
            },
            "unit-knights": {
              "name": "Rytíři"
            },
            "unit-grail-knights": {
              "name": "Grálští rytíři"
            },
            "unit-pegasus-knights": {
              "name": "Rytíři na pegasech"
            },
            "unit-trebuchet": {
              "name": "Trebuchet"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-enchantress": {
              "name": "Čarodějka"
            },
            "mount-unicorn": {
              "name": "Jednorožec"
            },
            "mount-pegasus": {
              "name": "Pegas"
            },
            "mount-hippogriff": {
              "name": "Hipogryf"
            },
            "unit-grail-reliquae": {
              "name": "Grálová relikvie"
            }
          },
          "rules": {
            "feudal-society": {
              "title": "Feudální společnost",
              "summary": "Bretonnie ustupuje podle jiného počtu: na začátku se počítají jen jednotky rytířů, grálských rytířů a rytířů na pegasech a armáda musí ustoupit, jakmile ztratí polovinu nebo více těchto jednotek."
            },
            "r1": {
              "title": "Sedláci",
              "summary": "Sedláci mají navíc postih −1 k velení, který odpadá, pokud jejich brigáda obsahuje jednotku, která není sedláky. Nemohou provést zteč z iniciativy (ale mohou uhnout), mohou provádět podpůrné zteče a nedostávají bonus za zteč."
            },
            "r2": {
              "title": "Rytíři",
              "summary": "Rytíři vždy využijí iniciativu ke zteči, když je to možné (nelze jim místo toho velet), a nikdy neuhýbají. Ignorují postih za hrůzu."
            },
            "r3": {
              "title": "Grálští rytíři",
              "summary": "Při zteči na nepřítele v otevřeném terénu mají grálští rytíři navíc +1 útok, stejně jako vozy a monstra."
            },
            "r4": {
              "title": "Rytíři na pegasech",
              "summary": "Rytíři na pegasech létají."
            },
            "r5": {
              "title": "Trebuchet",
              "summary": "Používá podstavec 40 × 60 mm (krátkou hranou dopředu). Smí se pohnout nebo střílet, ne obojí v jednom tahu, a je zničen, pokud ho střelba zatlačí o více než 10 cm nebo musí ustoupit z boje; kouzlo Gerroff!!! na něj nepůsobí. Dostřel 80 cm; opevněné cíle se počítají jako bráněné, bráněné jako otevřené a hod na zbroj není povolen. Nemůže střílet na útočící při zteči, ale smí střílet přes spřátelené jednotky a překážky na nižším terénu. Bez viditelného cíle smí střílet naslepo na nejbližšího nepřítele v dosahu, vždy zasahuje na 6+."
            },
            "r6": {
              "title": "Jednorožec",
              "summary": "Na jednorožci smí jet jen čarodějka; přidává +1 útok. Jednou za bitvu jeho magie dá +1 k hodu na seslání kouzla, oznámí se před hodem."
            },
            "r7": {
              "title": "Pegas",
              "summary": "Generál, hrdina nebo čarodějka smějí jet na pegasovi, získají +1 útok a schopnost létat."
            },
            "r8": {
              "title": "Hipogryf",
              "summary": "Na hipogryfovi smí jet jediný generál nebo hrdina. Létá (pohyb jezdce 60 až 100 cm), přidává +2 útoky a jednotka, ke které se připojí, působí hrůzu."
            },
            "r9": {
              "title": "Grálová relikvie",
              "summary": "Dostane ji jen jedna jednotka sedláků v celé armádě. Ta a všechny jednotky sedláků, které se jí dotýkají, jsou po dobu kontaktu grálovými poutníky: imunní vůči hrůze, bez postihu k velení, +1 útok (stále bez bonusu za zteč v otevřeném terénu), musí útočit z iniciativy, když je to možné, a nelze je zatlačit ani zmást. Kontakt se ověřuje před každou akcí; bez něj jsou to obyčejní sedláci."
            }
          },
          "spells": {
            "spell-shield-of-combat": {
              "name": "Bojový štít",
              "summary": "Sesílá se na jednotku, ke které je čarodějka připojena. Do konce příštího tahu soupeře smí ve fázi boje přehazovat neúspěšné hody na zbroj (ne proti střelbě při zteči). Přehoz se nikdy nesmí přehodit znovu."
            },
            "spell-eerie-mist": {
              "name": "Tajemná mlha",
              "summary": "Cíl je nepřátelská jednotka v dosahu, viditelná i neviditelná, do konce příštího tahu soupeře. Nemůže použít iniciativu a každý rozkaz jí nebo její brigádě má postih -1 k velení."
            },
            "spell-aerial-shield": {
              "name": "Vzdušný štít",
              "summary": "Cíl je přátelská jednotka v dosahu, viditelná i neviditelná. Do začátku příští bretonské fáze střelby mají nepřátelé střílející na ni -1 k zásahu, nikdy však hůř než na 6+."
            },
            "spell-ladys-favour": {
              "name": "Přízeň Paní",
              "summary": "Cíl je jedna nezapojená přátelská jednotka v dosahu, viditelná i neviditelná. Pohne se, jako by dostala rozkaz ve fázi velení. Jen jedna jednotka (nikdy brigáda), bez podpůrné zteče; připojené postavy zůstanou stát."
            }
          }
        },
        "cathay": {
          "name": "Kitaj",
          "units": {
            "unit-bannermen": {
              "name": "Praporečníci"
            },
            "unit-crossbows": {
              "name": "Kušiníci"
            },
            "unit-handguns": {
              "name": "Pušky"
            },
            "unit-terracotta-warriors": {
              "name": "Terakotoví válečníci"
            },
            "unit-maneaters": {
              "name": "Lidožrouti"
            },
            "unit-imperial-cavalry": {
              "name": "Císařská jízda"
            },
            "unit-hu-cavalry": {
              "name": "Jízda Hu"
            },
            "unit-rocket-launcher": {
              "name": "Raketomet"
            },
            "unit-triple-bows": {
              "name": "Trojité luky"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-sorcerer": {
              "name": "Mág"
            },
            "mount-chariot": {
              "name": "Válečný vůz"
            },
            "mount-celestial-dragon": {
              "name": "Nebeský drak"
            },
            "mount-tiger": {
              "name": "Tygr"
            },
            "mount-qilin": {
              "name": "Čchi-lin"
            }
          },
          "rules": {
            "structure-and-discipline": {
              "title": "Struktura a disciplína",
              "summary": "Velitelé Kitaje smějí velet brigádám až o 6 jednotkách místo 4, ale taková brigáda musí obsahovat aspoň 2 jednotky praporečníků a nesmí obsahovat vozy, jízdu ani terakotové válečníky."
            },
            "r1": {
              "title": "Pušky",
              "summary": "Kteroukoli nebo všechny jednotky kušiníků lze nahradit puškami, které se stále počítají do min/max kušiníků. Jednotky zasažené puškami mají −1 k hodu na zbroj."
            },
            "r2": {
              "title": "Terakotoví válečníci",
              "summary": "Nemrtví: nemohou jednat z iniciativy, ignorují hrůzu a postih za nepřítele do 20 cm a nelze je zmást. Do brigády je lze spojit a podporovat se mohou jen navzájem. Velet jim mohou jen mágové, a to s +1 k velení."
            },
            "r3": {
              "title": "Jízda Hu",
              "summary": "Dostřel je jen 15 cm, s výhledem 360 stupňů pro uhýbání a střelbu (i na útočící při zteči). Ke zteči je stále potřeba přímá viditelnost z přední hrany."
            },
            "r4": {
              "title": "Raketomet",
              "summary": "Vrhač kamenů (Pravidla str. 75), který střílí 1K6krát za fázi a proti jeho zásahům se hází na zbroj s −1. Hod 1 na počet výstřelů znamená selhání (K6: 1 exploduje, 2–3 nevydařený výstřel s jedním útokem, 4–5 přestřel s K6 útoky na první jednotku za cílem, 6 dává 2K6 útoků)."
            },
            "r5": {
              "title": "Trojité luky",
              "summary": "Vrhače šipek podle Pravidel (str. 75)."
            },
            "r6": {
              "title": "Nebeský drak",
              "summary": "Jeden mág v armádě se smí stát drakem: létá, vydává rozkazy, sesílá kouzla a působí hrůzu. Nemůže velet terakotovým válečníkům."
            },
            "r7": {
              "title": "Tygr",
              "summary": "Na tygrech nesmějí jezdit mágové."
            },
            "r8": {
              "title": "Čchi-lin",
              "summary": "Na čchi-linovi smí jet jen mág. Jednou za bitvu jeho magie přidá +1 k hodu na seslání kouzla, oznámí se předem."
            }
          },
          "spells": {
            "spell-glory-of-cathay": {
              "name": "Sláva Cathaye",
              "summary": "Cíl je přátelská nezapojená pěší nebo vozová jednotka se střelnými zbraněmi v dosahu; ji ani její cíl není třeba vidět. Tento tah smí střílet dvakrát (ještě jednou, pokud už střílela); druhá střelba má -1 k zásahu (5+)."
            },
            "spell-lion-dogs-attack": {
              "name": "Útok lvích psů",
              "summary": "Cíl je nepřátelská jednotka v dosahu, viditelná i neviditelná. Do konce příštího tahu soupeře nesmí provést zteč a v boji nepronásleduje ani nepostupuje, i kdyby to jinak musela."
            },
            "spell-ferocity-of-tigers": {
              "name": "Tygří zuřivost",
              "summary": "Cíl je přátelská jednotka zapojená v boji, viditelná i neviditelná. Na následující fázi boje dostane každý stojan +1 útok a jednotka je imunní vůči hrůze."
            },
            "spell-tranquility-of-heaven": {
              "name": "Nebeský klid",
              "summary": "Všechny přátelské jednotky do 15 cm od mága jsou do konce příštího tahu soupeře imunní vůči hrůze."
            }
          }
        },
        "chaos-dwarfs": {
          "name": "Chaotičtí trpaslíci",
          "units": {
            "unit-chaos-dwarfs": {
              "name": "Chaotičtí trpaslíci"
            },
            "unit-blunderbusses": {
              "name": "Hromovnice"
            },
            "unit-hobgoblins": {
              "name": "Hobgoblini"
            },
            "unit-black-orcs": {
              "name": "Černí skřeti"
            },
            "unit-orc-slaves": {
              "name": "Skřetí otroci"
            },
            "unit-hobgoblin-wolf-riders": {
              "name": "Hobgoblini na vlcích"
            },
            "unit-bull-centaurs": {
              "name": "Býčí kentauři"
            },
            "unit-earthshaker-cannon": {
              "name": "Dělo Zemětřas"
            },
            "unit-death-rocket": {
              "name": "Raketa smrti"
            },
            "unit-bolt-thrower": {
              "name": "Vrhač šipek"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-sorcerer": {
              "name": "Mág"
            },
            "mount-great-taurus": {
              "name": "Velký býk"
            },
            "mount-lammasu": {
              "name": "Lamassu"
            }
          },
          "rules": {
            "r1": {
              "title": "Hromovnice",
              "summary": "Dostřel jen 15 cm, se 2 střeleckými útoky; zasažené jednotky mají −1 k hodu na zbroj. Jedna jednotka hromovnic na každých celých 1000 bodů smí nahradit jednotku chaotických trpaslíků a stále se počítat do jejich min/max (počítá se i do max hromovnic)."
            },
            "r2": {
              "title": "Hobgoblini",
              "summary": "Hobgoblini a hobgoblini na vlcích střílejí jen na 15 cm, s výhledem 360 stupňů pro uhýbání a střelbu (i na útočící při zteči); ke zteči je stále potřeba přímá viditelnost z přední hrany. Nenávidí skřety: nelze je spojit do brigády s černými skřety ani skřetími otroky, pokud v brigádě není jednotka chaotických trpaslíků nebo hromovnic."
            },
            "r3": {
              "title": "Skřetí otroci",
              "summary": "Rozkazy skřetím otrokům mají navíc postih −1 k velení, který odpadá, pokud jsou v brigádě s černými skřety, chaotickými trpaslíky nebo hromovnicemi."
            },
            "r4": {
              "title": "Dělo Zemětřas",
              "summary": "Vrhač kamenů (Pravidla str. 75), jehož zatlačení zmate na 4+ místo 6 a jednotky dotýkající se oběti se zmatou na 6 (hází se za každou jednotku). Zemětřasy a rakety smrti jsou dohromady omezeny na 1 na 1000 bodů."
            },
            "r5": {
              "title": "Raketa smrti",
              "summary": "Chová se jako vrhač kamenů, ale střílí 1K6krát za fázi a proti zásahům se hází na zbroj s −1. Hod 1 na počet výstřelů znamená selhání (K6: 1 exploduje, 2–3 nevydařený výstřel s jedním útokem, 4–5 přestřel s K6 útoky na první jednotku za cílem, 6 dává 2K6 útoků). Zemětřasy a rakety smrti jsou dohromady omezeny na 1 na 1000 bodů."
            },
            "r6": {
              "title": "Vrhač šipek",
              "summary": "Hobgoblinský vrhač šipek je vrhač šipek podle Pravidel (str. 75)."
            },
            "r7": {
              "title": "Velký býk",
              "summary": "Smí na něm jet kterákoli postava. Působí hrůzu a létá."
            },
            "r8": {
              "title": "Lamassu",
              "summary": "Jet na něm smí jen mág chaotických trpaslíků. Létá a jednou za tah se smí pokusit rozptýlit jedno nepřátelské kouzlo seslané na spřátelenou jednotku do 30 cm na K6 4+. Jen jeden lamassu v armádě."
            },
            "r9": {
              "title": "Pán mágů",
              "summary": "Generál smí být pánem mágů: sesílá kouzla jako čaroděj, smí nést magický předmět čaroděje a jednou za bitvu přidá +1 k hodu na seslání kouzla, oznámí se předem."
            }
          },
          "items": {
            "item-sorcerer-lord": {
              "name": "Pán mágů"
            }
          },
          "spells": {
            "spell-flaming-hand": {
              "name": "Plamenná ruka",
              "summary": "Jen když je mág připojen k jednotce v boji: jedna nepřátelská jednotka, která se jí dotýká, dostane 3 útoky. Zásahy se počítají jako zasazené v prvním kole boje."
            },
            "spell-volcanic-eruption": {
              "name": "Sopečná erupce",
              "summary": "Každá nepřátelská jednotka do 30 cm od mága dostane 3 útoky. Jednotky nejsou zatlačeny; zapojené přenesou zásahy do prvního kola boje."
            },
            "spell-word-of-fear": {
              "name": "Slovo strachu",
              "summary": "Cíl je přátelská jednotka v dosahu, viditelná i neviditelná. Během fáze boje působí hrůzu."
            },
            "spell-meteor-storm": {
              "name": "Meteorický déšť",
              "summary": "Od mága veď 30cm čáru libovolným směrem; prochází jednotkami, ale končí u terénu, který by zastavil střelbu. Každá jednotka pod čarou, přátelská i nepřátelská, dostane 3 střelecké útoky. Nezapojené jednotky lze zatlačit; zapojené ne, ale jejich zásahy se přenesou do prvního kola boje."
            }
          }
        },
        "chaos": {
          "name": "Chaos",
          "units": {
            "unit-chaos-warriors": {
              "name": "Válečníci Chaosu"
            },
            "unit-chaos-marauders": {
              "name": "Nájezdníci Chaosu"
            },
            "unit-ogres": {
              "name": "Zlobři"
            },
            "unit-trolls": {
              "name": "Trollové"
            },
            "unit-marauder-horsemen": {
              "name": "Jízdní nájezdníci"
            },
            "unit-chaos-knights": {
              "name": "Rytíři Chaosu"
            },
            "unit-chaos-hounds": {
              "name": "Psi Chaosu"
            },
            "unit-chaos-chariots": {
              "name": "Vozy Chaosu"
            },
            "unit-harpies": {
              "name": "Harpyje"
            },
            "unit-dragon-ogres": {
              "name": "Dračí zlobři"
            },
            "unit-chaos-spawn": {
              "name": "Zplozenci Chaosu"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-sorcerer": {
              "name": "Mág"
            },
            "mount-chaos-dragon": {
              "name": "Drak Chaosu"
            },
            "mount-chariot": {
              "name": "Válečný vůz"
            }
          },
          "rules": {
            "r1": {
              "title": "Zlobři",
              "summary": "Pokud by zlobři mohli na začátku fáze velení využít iniciativu ke zteči na nepřátelskou jednotku lidí, musí tak automaticky učinit. „Lidmi“ se rozumějí všichni lidé včetně válečníků a nájezdníků Chaosu, ale ne trpaslíci, elfové a podobně."
            },
            "r2": {
              "title": "Trollové",
              "summary": "Postihy k velení za vzdálenost k jednotce trollů (nebo jejich brigádě) jsou dvojnásobné: žádný na 20 cm, −2 na 40 cm, −4 na 60 cm. Po odstranění celých stojanů v kole boje se trollům zregeneruje jeden zbývající zásah (jen pokud nějaké zásahy zbývají); zregenerované zásahy se stále počítají do výsledku boje."
            },
            "r3": {
              "title": "Harpyje",
              "summary": "Harpyje létají a mají podstavec dlouhou hranou dopředu jako pěchota. Postava se nemůže připojit k jednotce harpyjí."
            },
            "r4": {
              "title": "Dračí zlobři",
              "summary": "Dračí zlobři jsou imunní vůči hrůze."
            },
            "r5": {
              "title": "Zplozenci",
              "summary": "Zplozenci v boji působí hrůzu, střelba je nemůže zatlačit a po vítězství musí pronásledovat nebo postoupit, kde je to dovoleno. Střílejí na 15 cm s výhledem 360 stupňů (ke zteči je stále potřeba přímá viditelnost z přední hrany). Mají −1 k velení, pokud jejich brigáda nemá víc jednotek, které nejsou zplozenci, než zplozenců; až dva zplozenci se smějí připojit k jakékoli brigádě, aniž by se počítali do její velikosti."
            },
            "r6": {
              "title": "Drak Chaosu",
              "summary": "Smějí na něm jet generálové, čarodějové a hrdinové. Létá (pohyb jezdce 60 až 100 cm), přidává +3 útoky a jednotka, ke které se připojí, působí hrůzu. Jeho ohnivý dech na 20 cm má 3 útoky a funguje jen tehdy, když je jezdec připojen k jednotce a není v boji."
            },
            "r7": {
              "title": "Válečný vůz jako nosič",
              "summary": "Generálové, mágové a hrdinové smějí jet na válečném voze; jezdec si přičte +1 k útokům."
            }
          },
          "spells": {
            "spell-boon-of-chaos": {
              "name": "Dar Chaosu",
              "summary": "Jen když je mág připojen k jednotce v boji. Na následující fázi boje dostane každý stojan té jednotky včetně připojených postav +1 útok."
            },
            "spell-anger-of-the-gods": {
              "name": "Hněv bohů",
              "summary": "Sesílá se na mága samotného. Do konce příštího tahu soupeře má každý rozkaz nepřátelské jednotce do 30 cm od něj postih -1 k velení (posuzuje se u každého rozkazu zvlášť)."
            },
            "spell-rage-of-chaos": {
              "name": "Běsnění Chaosu",
              "summary": "Cíl je přátelská jednotka zapojená v boji v dosahu, viditelná i neviditelná. Házej K6 po jedné, nejvýš jednu za stojan, a kdykoli přestaň; součet se přičte jako útoky navíc v každém kole následující fáze boje. Padne-li na další kostce hodnota, která už padla, celý součet místo toho jednou zasáhne tvou vlastní jednotku v prvním kole."
            },
            "spell-curse-of-chaos": {
              "name": "Kletba Chaosu",
              "summary": "Cíl je nepřátelská jednotka, kterou mág vidí a která není zapojená v boji. Dostane 3 střelecké útoky, proti kterým neplatí zbroj, a může být zatlačena jako při běžné střelbě."
            }
          }
        },
        "daemons": {
          "name": "Démoni",
          "units": {
            "unit-daemon-horde": {
              "name": "Démonská horda"
            },
            "unit-daemon-swarm": {
              "name": "Démonský roj"
            },
            "unit-daemon-cavalry": {
              "name": "Démonská jízda"
            },
            "unit-daemon-hounds": {
              "name": "Démonští psi"
            },
            "unit-daemon-beasts": {
              "name": "Démonské bestie"
            },
            "unit-daemon-flyers": {
              "name": "Démonští letci"
            },
            "unit-greater-daemon": {
              "name": "Velký démon"
            },
            "char-daemon-overlord": {
              "name": "Démonský vládce"
            },
            "char-daemon-lord-hero": {
              "name": "Démonský pán hrdina"
            },
            "char-daemon-sorcerer": {
              "name": "Démonský mág"
            },
            "mount-chariot": {
              "name": "Válečný vůz"
            }
          },
          "rules": {
            "ignore-terror": {
              "title": "Ignorují hrůzu",
              "summary": "Démonské jednotky ignorují postih −1 k útokům za boj proti děsivým jednotkám."
            },
            "daemonic-instability": {
              "title": "Démonská nestálost",
              "summary": "Na začátku tvé fáze velení, před pohyby z iniciativy, testuje každá démonská jednotka, která ztratila aspoň jeden stojan, hodem K6 (−1, pokud zbývá jen jeden stojan ze tří a do 20 cm není spřátelený démonský čaroděj). Na 0–1 se odstraní stojan (a připojená postava s posledním stojanem je zničena), na 2–3 se jednotka zmate, na 4–5 se nic nestane, pokud není zmatená, jinak se vzpamatuje, a na 6+ jednotka získá zpět jeden stojan, postavený k jinému stojanu se stejným natočením, pokud je místo."
            },
            "r1": {
              "title": "Démonské roje",
              "summary": "Střelba je nemůže zatlačit a nikdy se na zatlačení nehází. Démonský roj nesmí nést magický předmět."
            },
            "r2": {
              "title": "Démonští letci",
              "summary": "Létají a na rozdíl od jiných monster mají podstavec dlouhou hranou dopředu jako pěchota."
            },
            "r3": {
              "title": "Velcí démoni",
              "summary": "Létají, ať model vypadá jakkoli, a působí hrůzu. Se 4–5 zásahy na konci fáze střelby nebo boje a mimo boj jsou těžce raněni: zásahy se odstraní a zásahy a útoky se sníží na polovinu (na 3 zásahy a 4 útoky)."
            },
            "r4": {
              "title": "Démonský vládce",
              "summary": "Generál. Za +25 bodů získá schopnosti čaroděje a pak smí nést magický předmět pro generála nebo čaroděje. Jeho dosah velení stále pokrývá celé bojiště."
            },
            "r5": {
              "title": "Démonská křídla",
              "summary": "Démonským postavám lze dát schopnost létat (křídla, vznášející se disky nebo teleportace, podle modelu)."
            },
            "r6": {
              "title": "Přízeň bohů",
              "summary": "Smí ji získat démonský vládce, páni hrdinové nebo mágové: +1 útok a postava působí hrůzu."
            },
            "r7": {
              "title": "Válečný vůz jako nosič",
              "summary": "Generálové, čarodějové a hrdinové smějí jet na válečném voze a přičíst si +1 k útokům."
            }
          },
          "items": {
            "item-daemonic-wings": {
              "name": "Démonská křídla"
            },
            "item-favour-of-the-gods": {
              "name": "Přízeň bohů"
            },
            "item-wizard-powers": {
              "name": "Schopnosti čaroděje"
            }
          },
          "spells": {
            "spell-summon-daemons": {
              "name": "Přivolání démonů",
              "summary": "Cíl je přátelská démonická jednotka původně o 3 stojanech, která přišla o 1 nebo 2 stojany; nemusí být vidět. Získá zpět jeden stojan, umístěný za, před nebo vedle jiného svého stojanu a natočený stejně. V boji smí stojan přiléhat k nepříteli a počítá se jako útočící zteči, pokud jednotka zaútočila zteči. Nejde-li umístit, kouzlo selže."
            },
            "spell-daemonic-rage": {
              "name": "Démonický vztek",
              "summary": "Každá přátelská jednotka do 30 cm dostane v následující fázi boje +1 útok navíc; může ho dostat kterýkoli stojan a v každém kole jiný."
            },
            "spell-sorcerous-blast": {
              "name": "Čarodějný výboj",
              "summary": "Cíl je nepřátelská jednotka, kterou čaroděj vidí a která není zapojená v boji. Dostane 3 střelecké útoky, proti kterým neplatí zbroj, a může být zatlačena jako při běžné střelbě."
            },
            "spell-frenzy-of-chaos": {
              "name": "Šílenství Chaosu",
              "summary": "Cíl je přátelská jednotka zapojená v boji v dosahu, viditelná i neviditelná. Do konce následující fáze boje přehazuje neúspěšné kostky útoků; kostku, která už byla přehozena, znovu přehodit nelze."
            }
          }
        },
        "dark-elves": {
          "name": "Temní elfové",
          "units": {
            "unit-spearmen": {
              "name": "Kopiníci"
            },
            "unit-crossbowmen": {
              "name": "Kušiníci"
            },
            "unit-witch-elves": {
              "name": "Čarodějnice"
            },
            "unit-dark-riders": {
              "name": "Temní jezdci"
            },
            "unit-cold-one-knights": {
              "name": "Rytíři na studenokrevných"
            },
            "unit-harpies": {
              "name": "Harpyje"
            },
            "unit-war-hydra": {
              "name": "Válečná hydra"
            },
            "unit-bolt-thrower": {
              "name": "Vrhač šipek"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-sorceress": {
              "name": "Čarodějka"
            },
            "mount-manticore": {
              "name": "Mantikora"
            },
            "mount-chariot": {
              "name": "Válečný vůz"
            },
            "mount-cauldron-of-blood": {
              "name": "Kotel krve"
            }
          },
          "rules": {
            "r1": {
              "title": "Kušiníci a temní jezdci",
              "summary": "Opakovací kuše: jeden výstřel na stojan do 30 cm a dva na stojan do 15 cm (jednotka o třech stojanech střílí 6 útoky na 15 cm a méně, 3 dál). Na útočící při zteči střílejí 1 útokem na stojan bez ohledu na vzdálenost."
            },
            "r2": {
              "title": "Čarodějnice",
              "summary": "Vždy využijí iniciativu ke zteči, když je to možné (nelze jim místo toho velet), a nikdy neuhýbají. Střelba je nemůže zatlačit, po vítězství musí pronásledovat nebo postoupit a ignorují postih za hrůzu."
            },
            "r3": {
              "title": "Rytíři na studenokrevných",
              "summary": "+1 útok v prvním kole každého boje, když bojují dopředu (dotýkají se nepřítele v předním oblouku přední hranou nebo rohy). Do brigády je lze spojit jen s jinými rytíři na studenokrevných."
            },
            "r4": {
              "title": "Harpyje",
              "summary": "Harpyje létají a mají podstavec dlouhou hranou dopředu jako pěchota. Postava se nemůže připojit k jednotce harpyjí."
            },
            "r5": {
              "title": "Válečná hydra",
              "summary": "Nesmí být v žádné brigádě, ani s jinými hydrami, a působí hrůzu. Ohnivý dech: 20 cm, 2 útoky. Po kole boje, pokud přežije, se jí zregeneruje 1 zásah utržený v tom kole (zásah se stále počítá do výsledku)."
            },
            "r6": {
              "title": "Vrhač šipek",
              "summary": "Vrhače šipek temných elfů jsou elfské vrhače šipek (Pravidla str. 75)."
            },
            "r7": {
              "title": "Generál",
              "summary": "Pokud hrdina nebo čarodějka hodí u rozkazu dvě šestky, musí generál ztratit 1 úroveň velení (např. z 10 na 9) nebo postavu popravit (odstraní se, aniž by nepřítel získal vítězné body). Generál, který se dopustí přehmatu, také ztratí 1 úroveň. Klesnout smí nejvýše o 2 úrovně (na 8); pak je každý podřízený s přehmatem popraven a jeho vlastní přehmaty jen ukončí fázi."
            },
            "r8": {
              "title": "Mantikora",
              "summary": "Smějí na ní jet generálové, hrdinové a čarodějka. Létá (pohyb jezdce 100 cm), přidává +2 útoky a jednotka, ke které se připojí, působí hrůzu."
            },
            "r9": {
              "title": "Kotel krve",
              "summary": "Smí ho nést čarodějka, čímž se její pohyb sníží na 30 cm. Jen jeden v armádě a jen pokud má armáda aspoň jednu jednotku čarodějnic. Přidává +2 útoky a jednou za bitvu +1 k hodu na seslání kouzla, oznámí se před hodem."
            }
          },
          "spells": {
            "spell-doom-bolt": {
              "name": "Blesk zkázy",
              "summary": "Od čarodějky veď 30cm čáru libovolným směrem; prochází jednotkami, ale končí u terénu, který by zastavil střelbu. Každá jednotka pod čarou, přátelská i nepřátelská, dostane 3 střelecké útoky. Nezapojené jednotky lze zatlačit; zapojené ne, ale jejich zásahy se přenesou do prvního kola boje."
            },
            "spell-black-horror": {
              "name": "Černá hrůza",
              "summary": "Cíl je nepřátelská jednotka, kterou čarodějka vidí a která není zapojená v boji. Dostane 4 útoky bez hodů na zbroj a není jimi zatlačena."
            },
            "spell-dominion": {
              "name": "Nadvláda",
              "summary": "Cíl je nepřátelská jednotka v dosahu, viditelná i neviditelná. Do konce příštího tahu soupeře nesmí provést zteč a v boji nepronásleduje ani nepostupuje, i kdyby to jinak musela."
            },
            "spell-soul-stealer": {
              "name": "Zloděj duší",
              "summary": "Jen když je čarodějka připojena k jednotce v boji: jedna nepřátelská jednotka, která se jí dotýká, dostane 3 útoky bez hodů na zbroj. Zásahy se počítají jako zasazené v prvním kole boje."
            }
          }
        },
        "dogs-of-war": {
          "name": "Psi války",
          "units": {
            "unit-pikemen": {
              "name": "Pikenýři"
            },
            "unit-crossbowmen": {
              "name": "Kušiníci"
            },
            "unit-handgunners": {
              "name": "Arkebuzíři"
            },
            "unit-swordsmen": {
              "name": "Šermíři"
            },
            "unit-ogres": {
              "name": "Zlobři"
            },
            "unit-dwarfs": {
              "name": "Trpaslíci"
            },
            "unit-marauders": {
              "name": "Nájezdníci"
            },
            "unit-light-cavalry": {
              "name": "Lehká jízda"
            },
            "unit-knights": {
              "name": "Rytíři"
            },
            "unit-galloper-guns": {
              "name": "Jízdní děla"
            },
            "unit-giant": {
              "name": "Obr"
            },
            "unit-birdmen": {
              "name": "Ptačí muži"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-paymaster": {
              "name": "Pokladník"
            },
            "char-wizard": {
              "name": "Čaroděj"
            },
            "mount-griffon": {
              "name": "Gryf"
            },
            "mount-pay-wagon": {
              "name": "Vůz s žoldem"
            }
          },
          "rules": {
            "r1": {
              "title": "Pikenýři",
              "summary": "Pikenýři mají podstavec krátkou hranou dopředu jako jízda, nesmějí vstoupit do hustého terénu (ani zčásti) a jsou bránění, jen když bojují dopředu na vyvýšeném terénu nebo za nízkou překážkou. Nepřátelé nedostávají bonus za zteč do jejich čela a pikenýři sami také ne. Podporovat a být podporováni mohou jen jinými pikenýři; jinak se počítají jako pěchota."
            },
            "r2": {
              "title": "Arkebuzíři",
              "summary": "Zbroj nepřítele se při střelbě arkebuzírů počítá o stupeň horší. Jednu jednotku kušiníků na každých celých 1000 bodů lze nahradit arkebuzíry (za příplatek) a stále se počítá do min/max kušiníků a zároveň do min/max arkebuzírů."
            },
            "r3": {
              "title": "Zlobři",
              "summary": "Jednotka zlobrů musí využít iniciativu ke zteči na nepřátelskou jednotku lidí (lidí, ne trpaslíků, elfů a podobně), která je na začátku fáze velení do 20 cm a lze na ni dosáhnout. Je to automatické."
            },
            "r4": {
              "title": "Lehká jízda",
              "summary": "Dostřel je jen 15 cm, s výhledem 360 stupňů pro uhýbání a střelbu (i na útočící při zteči). Ke zteči je stále potřeba přímá viditelnost z přední hrany."
            },
            "r5": {
              "title": "Jízdní děla",
              "summary": "Lehké dělostřelectvo, které se pohybuje 20 cm (poloviční krok 10 cm) a střílí podle pravidel pro děla (odraz, bez hodu na zbroj, menší krytí; Pravidla str. 74) s dostřelem jen 40 cm. Na útočící při zteči smějí jako obvykle střílet kartáčem."
            },
            "r6": {
              "title": "Obři",
              "summary": "Obři vždy dostávají vlastní rozkaz a do brigády je lze spojit jen s jinými obry. Neúspěšný rozkaz znamená hod v tabulce Obr šílí (přehmaty se ignorují). S 5–7 zásahy na konci fáze střelby nebo boje a mimo boj je obr těžce raněn: zásahy se odstraní a jeho zásahy a útoky se sníží na polovinu (na 4). Obři působí hrůzu."
            },
            "r7": {
              "title": "Ptačí muži",
              "summary": "Ptačí muži létají a stále střílejí z kuší, ale může je pronásledovat jakýkoli typ nepřítele. Mají podstavec dlouhou hranou dopředu jako jiná pěchota."
            },
            "r8": {
              "title": "Pokladník, vůz s žoldem",
              "summary": "Nejvýše jeden pokladník v armádě a vůz s žoldem smí použít jen pokladník. S vozem smí podplatit blízké jednotky a na jeden tah si přičíst +1 ke všem svým testům velení."
            },
            "r9": {
              "title": "Gryf",
              "summary": "Generálové, čarodějové a hrdinové smějí jet na gryfovi. Létá (pohyb jezdce 100 cm), přidává +2 útoky a jednotka, ke které se připojí, působí hrůzu."
            }
          },
          "spells": {
            "spell-ball-of-flame": {
              "name": "Ohnivá koule",
              "summary": "Od čaroděje veď 30cm čáru libovolným směrem; prochází jednotkami, ale končí u terénu, který by zastavil střelbu. Každá jednotka pod čarou, přátelská i nepřátelská, dostane 3 střelecké útoky. Nezapojené jednotky lze zatlačit; zapojené ne, ale jejich zásahy se přenesou do prvního kola boje."
            },
            "spell-voice-of-command": {
              "name": "Hlas velení",
              "summary": "Cíl je jedna nezapojená přátelská jednotka v dosahu, viditelná i neviditelná. Pohne se, jako by dostala rozkaz ve fázi velení. Jen jedna jednotka (nikdy brigáda), bez podpůrné zteče; připojené postavy zůstanou stát."
            },
            "spell-weird-enchantment": {
              "name": "Podivné kouzlo",
              "summary": "Cíl je nepřátelská jednotka v dosahu, viditelná i neviditelná, do konce příštího tahu soupeře. Ve všech situacích se pohybuje polovičním tempem (i při zteči) a všechny nepřátele považuje za děsivé (-1 útok), i když je jinak vůči hrůze imunní; jednotka, která hrůzu působí, ji ztrácí. Nemrtví a démoni ignorují část o hrůze, zbytek platí."
            },
            "spell-teleport": {
              "name": "Teleport",
              "summary": "Čaroděj se přesune kamkoli na stůl a může opustit jednotku nebo se k ní připojit (i do boje nebo z něj). Poté smí v tomto tahu seslat ještě jedno kouzlo s běžným hodem, ale ne další Teleport."
            }
          }
        },
        "dwarfs": {
          "name": "Trpaslíci",
          "units": {
            "unit-warriors": {
              "name": "Válečníci"
            },
            "unit-miners": {
              "name": "Horníci"
            },
            "unit-handgunners": {
              "name": "Arkebuzíři"
            },
            "unit-rangers": {
              "name": "Hraničáři"
            },
            "unit-troll-slayers": {
              "name": "Zabijáci trollů"
            },
            "unit-cannon": {
              "name": "Dělo"
            },
            "unit-flame-cannon": {
              "name": "Plamenné dělo"
            },
            "unit-gyrocopter": {
              "name": "Gyrokoptéra"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-runesmith": {
              "name": "Runový kovář"
            }
          },
          "rules": {
            "r1": {
              "title": "Arkebuzíři",
              "summary": "Pušky snadno probijí zbroj: zbroj nepřítele se při jejich střelbě počítá o stupeň horší. Jedna jednotka arkebuzírů na každých celých 1000 bodů smí nahradit jednotku válečníků a stále se počítat do jejich min/max (počítá se i do max arkebuzírů)."
            },
            "r2": {
              "title": "Hraničáři",
              "summary": "Jedna jednotka hraničářů na každých celých 1000 bodů smí vynechat rozmístění a proniknout později: urči bod a vydej rozkaz k proniknutí od kterékoli postavy (dosah pokrývá celý stůl; modifikátory za vzdálenost a nepřítele platí, postihy za hustý terén ne). Bod musí být v hustém terénu na stole nebo u okraje stolu jiného než nepřítelova; při úspěchu tam jednotku postav tak, aby se nedotýkala nepřátel, a rozkaz se počítá jako její první. Při neúspěchu to zkus později. Hraničáři ignorují postih −1 k velení za hustý terén a smějí pronásledovat jakýkoli typ ustupujícího nepřítele."
            },
            "r3": {
              "title": "Zabijáci trollů",
              "summary": "Vždy využijí iniciativu ke zteči, když je to možné (nelze jim místo toho velet), a nikdy neuhýbají. Střelba je nemůže zatlačit, po vítězství musí pronásledovat nebo postoupit, ignorují postih za hrůzu a mají +1 útok proti monstrům. Pokud přežije kterýkoli stojan, nepřítel získá plnou cenu jednotky jako vítězné body; pokud je jednotka zničena, nikdo za ni body nezíská (stále se počítá jako ztráta trpaslíků pro ústup)."
            },
            "r4": {
              "title": "Děla",
              "summary": "Úplná pravidla pro děla jsou v Pravidlech (str. 74)."
            },
            "r5": {
              "title": "Plamenné dělo",
              "summary": "Dostřel 30 cm a 2K6 útoků. Hod dvou stejných čísel znamená selhání: exploduje bez útoků, exploduje po 4+2K6 útocích, vystřelí 6 útoků a dál jen 1K6, tento tah nevystřelí, vystřelí 10 útoků, nebo vystřelí 12+K6 útoků (dvojice 1 až 6 v tomto pořadí). Na útočící při zteči smí střílet normálně."
            },
            "r6": {
              "title": "Gyrokoptéra",
              "summary": "Létající stroj, který je vždy samostatnou jednotkou, dostává vlastní rozkazy, nelze ho spojit do brigády a nemůže se k němu připojit postava. Jeho lehké dělo počítá zbroj nepřítele o stupeň horší. Má výhled 360 stupňů pro uhýbání a střelbu, ale ke zteči potřebuje přímou viditelnost z přední hrany."
            },
            "r7": {
              "title": "Hrdina",
              "summary": "Jeden hrdina v armádě smí nést kámen přísahy za +15 bodů. Jednou za hru povzbudí jednotku, ke které se připojil (ne zabijáky trollů): hrdina i jednotka mají +1 útok na stojan a jsou imunní vůči hrůze až do konce fáze boje."
            },
            "r8": {
              "title": "Runový kovář",
              "summary": "Není čaroděj, ale umí působit proti magii: když nepřátelský čaroděj do 50 cm sesílá jakékoli kouzlo, hoď K6; na 4+ je kouzlo rozptýleno. Libovolný počet kouzel za tah, ale každé kouzlo lze zkusit zrušit jen jednou, i když je v dosahu víc runových kovářů."
            },
            "r9": {
              "title": "Kovadlina",
              "summary": "Jen jedna kovadlina v armádě, nesená na stojanu runového kováře. Jednou za bitvu tento runový kovář přidá +1 k hodu proti magii. Ve své fázi střelby smí udeřit do kovadliny: na K6 4+ ignorují všechny trpasličí jednotky do 20 cm hrůzu až do začátku dalšího tahu trpasličího hráče."
            }
          },
          "items": {
            "item-anvil": {
              "name": "Kovadlina"
            },
            "item-oathstone": {
              "name": "Kámen přísahy"
            }
          }
        },
        "empire": {
          "name": "Císařství",
          "units": {
            "unit-halberdiers": {
              "name": "Halapartníci"
            },
            "unit-crossbowmen": {
              "name": "Kušiníci"
            },
            "unit-handgunners": {
              "name": "Arkebuzíři"
            },
            "unit-flagellants": {
              "name": "Flagelanti"
            },
            "unit-skirmishers": {
              "name": "Šiky střelců",
              "notes": "Zbroj je stejná jako u jednotky, ke které se stojan přidá (v knize uvedeno jako „žádná nebo X+“)."
            },
            "unit-knights": {
              "name": "Rytíři"
            },
            "unit-pistoliers": {
              "name": "Pistolníci"
            },
            "unit-helblaster": {
              "name": "Pekelná salva"
            },
            "unit-cannon": {
              "name": "Dělo"
            },
            "unit-steam-tank": {
              "name": "Parní tank"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-wizard": {
              "name": "Čaroděj"
            },
            "mount-griffon": {
              "name": "Gryf"
            },
            "mount-war-altar": {
              "name": "Válečný oltář"
            }
          },
          "rules": {
            "r1": {
              "title": "Arkebuzíři",
              "summary": "Zbroj nepřítele se při zásahu z pušky počítá o stupeň horší (z 3+ je 4+, z 5+ je 6+ a 6+ nemá hod na zbroj). Jednu jednotku kušiníků na každých celých 1000 bodů lze nahradit arkebuzíry (za příplatek 10 bodů) a stále se počítá do min/max kušiníků; počítá se i do min/max arkebuzírů."
            },
            "r2": {
              "title": "Flagelanti",
              "summary": "Vždy využijí iniciativu ke zteči, když je to možné (nelze jim místo toho velet), a nikdy neuhýbají. Střelba je nemůže zatlačit, po vítězství musí pronásledovat nebo postoupit a ignorují postih za hrůzu."
            },
            "r3": {
              "title": "Šiky střelců",
              "summary": "Nerozmisťuje se samostatně: kterákoli pěší jednotka kromě flagelantů si smí přidat jeden stojan šiků střelců (jednotka má pak 4 stojany). Má zbroj jednotky, bojuje jako její součást, může padnout jako ztráta a nikdy nezpůsobuje postihy k velení ani nepravidelnou formaci."
            },
            "r4": {
              "title": "Pistolníci",
              "summary": "Dostřel je jen 15 cm, s výhledem 360 stupňů pro uhýbání a střelbu (i na útočící při zteči). Ke zteči je stále potřeba přímá viditelnost z přední hrany."
            },
            "r5": {
              "title": "Pekelná salva",
              "summary": "Kulomet poháněný klikou s dostřelem 30 cm a 8, 4 nebo 2 útoky na 1–10, 11–20 a 21–30 cm. Cíle počítají svou zbroj o stupeň horší. Před vyhodnocením zásahů spočítej jedničky hozené na zásah: jedna nebo dvě znamenají zadrhnutí (útoky normálně), tři selhání (žádné zásahy), čtyři a víc výbuch, který pekelnou salvu zničí (žádné zásahy, ledaže střílela na útočící při zteči; pak automaticky dopadne 6 zásahů)."
            },
            "r6": {
              "title": "Parní tank",
              "summary": "Samostatná jednotka, která se pohybuje až 20 cm, potřebuje vlastní rozkaz, nelze ji spojit do brigády ani se k ní nemůže připojit postava a má výhled 360 stupňů (ke zteči je stále potřeba přímá viditelnost z přední hrany). Střílí na 30 cm na nejbližší cíl, smí střílet na útočící při zteči a zbroj nepřítele se počítá o stupeň horší. Vždy se počítá jako bráněný, střelba ho nemůže zatlačit ani rozprášit a dvě šestky u jeho rozkazu znamenají hod v tabulce poruch (K6: 1 zničen, 2 natrvalo porouchaný, 3 tento tah uvízl a nestřílí, 4 velitel zabit, od teď −1 k velení, 5 tento tah se zastaví, 6 přetlak páry s dvojnásobnými útoky (6) při střelbě). Na poruchy hází i generál."
            },
            "r7": {
              "title": "Gryfové",
              "summary": "Generálové, čarodějové a hrdinové smějí jet na gryfovi. Létá (pohyb jezdce 60 až 100 cm), přidává +2 útoky a jednotka, ke které se připojí, působí hrůzu."
            },
            "r8": {
              "title": "Válečný oltář",
              "summary": "Čaroděj smí jet na válečném oltáři, který mu sníží pohyb na 30 cm. Jen jeden v armádě a jen pokud má armáda aspoň jednu jednotku flagelantů. Přidává +2 útoky a jednou za bitvu +1 k hodu na seslání kouzla, oznámí se před hodem."
            }
          },
          "spells": {
            "spell-ball-of-flame": {
              "name": "Ohnivá koule",
              "summary": "Od čaroděje veď 30cm čáru libovolným směrem; prochází jednotkami, ale končí u terénu, který by zastavil střelbu. Každá jednotka pod čarou, přátelská i nepřátelská, dostane 3 střelecké útoky. Nezapojené jednotky lze zatlačit; zapojené ne, ale jejich zásahy se přenesou do prvního kola boje."
            },
            "spell-voice-of-command": {
              "name": "Hlas velení",
              "summary": "Cíl je jedna nezapojená přátelská jednotka v dosahu, viditelná i neviditelná. Pohne se, jako by dostala rozkaz ve fázi velení. Jen jedna jednotka (nikdy brigáda), bez podpůrné zteče; připojené postavy zůstanou stát."
            },
            "spell-weird-enchantment": {
              "name": "Podivné kouzlo",
              "summary": "Cíl je nepřátelská jednotka v dosahu, viditelná i neviditelná, do konce příštího tahu soupeře. Ve všech situacích se pohybuje polovičním tempem (i při zteči) a všechny nepřátele považuje za děsivé (-1 útok), i když je jinak vůči hrůze imunní; jednotka, která hrůzu působí, ji ztrácí. Nemrtví a démoni ignorují část o hrůze, zbytek platí."
            },
            "spell-teleport": {
              "name": "Teleport",
              "summary": "Čaroděj se přesune kamkoli na stůl a může opustit jednotku nebo se k ní připojit (i do boje nebo z něj). Poté smí v tomto tahu seslat ještě jedno kouzlo s běžným hodem, ale ne další Teleport."
            }
          }
        },
        "goblins": {
          "name": "Goblini",
          "units": {
            "unit-goblins": {
              "name": "Goblini"
            },
            "unit-squig-herd": {
              "name": "Stádo squigů"
            },
            "unit-trolls": {
              "name": "Trollové"
            },
            "unit-wolf-riders": {
              "name": "Vlčí jezdci"
            },
            "unit-wolf-chariots": {
              "name": "Vlčí vozy"
            },
            "unit-pump-wagon": {
              "name": "Pumpovací vůz"
            },
            "unit-giant": {
              "name": "Obr"
            },
            "unit-doom-diver": {
              "name": "Potápěč zkázy"
            },
            "unit-spear-chukka": {
              "name": "Oštěpomet"
            },
            "char-goblin-warboss": {
              "name": "Goblinský náčelník"
            },
            "char-goblin-hero": {
              "name": "Goblinský hrdina"
            },
            "char-goblin-shaman": {
              "name": "Goblinský šaman"
            },
            "mount-chariot": {
              "name": "Válečný vůz"
            },
            "mount-wyvern": {
              "name": "Wyverna"
            }
          },
          "rules": {
            "r1": {
              "title": "Goblini",
              "summary": "Goblinské jednotky smějí střílet, jako by měly luky, ale jen na 15 cm. Až dvě goblinské jednotky na každých celých 1000 bodů lze nahradit stádem squigů a stále se počítají do min/max goblinů."
            },
            "r2": {
              "title": "Trollové",
              "summary": "Postihy k velení za vzdálenost k jednotce trollů (nebo jejich brigádě) jsou dvojnásobné: žádný na 20 cm, −2 na 40 cm, −4 na 60 cm. Po odstranění celých stojanů v kole boje se trollům zregeneruje jeden zbývající zásah (jen pokud nějaké zásahy zbývají); zregenerované zásahy se stále počítají do výsledku boje."
            },
            "r3": {
              "title": "Vlčí jezdci",
              "summary": "Dostřel je jen 15 cm, s výhledem 360 stupňů pro uhýbání a střelbu (i na útočící při zteči). Ke zteči je stále potřeba přímá viditelnost z přední hrany."
            },
            "r4": {
              "title": "Pumpovací vůz",
              "summary": "Nikdy se nepohybuje z iniciativy ani na rozkaz; místo toho se automaticky jednou za fázi velení kdykoli posune o 1K6 × 10 cm, aniž by přerušil rozkazy nebo jiné pohyby. Při zteči, pronásledování nebo postupu má K6 útoků navíc (K3, když na něj někdo provede zteč nebo ustupuje), hází se každé kolo. Střelba ho nemůže zatlačit, ignoruje zmatení, nelze ho spojit do brigády ani se k němu nemohou připojit postavy, při zničení nedává vítězné body a nikdy se nepočítá do hranice zlomení armády."
            },
            "r5": {
              "title": "Obr",
              "summary": "Obři vždy dostávají vlastní rozkaz a do brigády je lze spojit jen s jinými obry. Neúspěšný rozkaz znamená hod v tabulce Obr šílí (přehmaty se ignorují). S 5–7 zásahy na konci fáze střelby nebo boje a mimo boj je obr těžce raněn: zásahy se odstraní a jeho zásahy a útoky se sníží na polovinu (na 4). Obři působí hrůzu."
            },
            "r6": {
              "title": "Potápěč zkázy",
              "summary": "Dostřel 60 cm; cíl smí provést běžný hod na zbroj. Střílí po tak vysoké dráze, že nemůže střílet na útočící při zteči."
            },
            "r7": {
              "title": "Oštěpomet",
              "summary": "Vrhač šipek (Pravidla str. 75)."
            },
            "r8": {
              "title": "Vlčí vůz",
              "summary": "Generál, hrdina nebo čaroděj smí jet na vlčím voze a přičíst si +1 k útokům."
            },
            "r9": {
              "title": "Wyverna",
              "summary": "Postavy smějí jet na wyverně. Létá (pohyb jezdce 60 až 100 cm), přidává +2 útoky a jednotka, ke které se připojí, působí hrůzu."
            }
          },
          "spells": {
            "spell-mork-save-uz": {
              "name": "Mork nás chraň!",
              "summary": "Cíl je přátelská jednotka do 30 cm. Do začátku svého příštího tahu má záchranný hod 5+; pokud už nějaký má, použije jeden nebo druhý, nikdy oba."
            },
            "spell-gerroff": {
              "name": "Vypadni!!!",
              "summary": "Cíl je nezapojená nepřátelská jednotka v dosahu, viditelná i neviditelná. Je zatlačena o K6 x 5 cm nejkratší cestou ke svému okraji stolu jako při zatlačení střelbou, ale nemůže se tím dát na útěk. Opuštění stolu se řeší podle běžných pravidel."
            },
            "spell-brain-busta": {
              "name": "Mozkotřas",
              "summary": "Cíl je nepřátelská jednotka, kterou šaman vidí a která není zapojená v boji. Dostane 3 střelecké útoky, proti kterým neplatí zbroj, a může být zatlačena jako při běžné střelbě."
            },
            "spell-waaagh": {
              "name": "Waaagh!",
              "summary": "Cíl je přátelská gobliní (včetně Squig Herds, Wolf Riders, Wolf Chariots a Pump Wagons; ne trollové, obři ani jiní nezelenokožci) jednotka zapojená v boji, viditelná i neviditelná. Na následující fázi boje dostane každý stojan včetně připojených postav +1 útok."
            }
          }
        },
        "high-elves": {
          "name": "Vznešení elfové",
          "units": {
            "unit-spearmen": {
              "name": "Kopiníci"
            },
            "unit-archers": {
              "name": "Lukostřelci"
            },
            "unit-silver-helms": {
              "name": "Stříbrné přilby"
            },
            "unit-reavers": {
              "name": "Nájezdníci"
            },
            "unit-chariots": {
              "name": "Válečné vozy"
            },
            "unit-giant-eagles": {
              "name": "Obří orli"
            },
            "unit-dragon-rider": {
              "name": "Dračí jezdec"
            },
            "unit-elven-bolt-thrower": {
              "name": "Elfský vrhač šipek"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-mage": {
              "name": "Mág"
            },
            "mount-giant-eagle": {
              "name": "Obří orel"
            },
            "mount-dragon": {
              "name": "Drak"
            },
            "mount-chariot": {
              "name": "Válečný vůz"
            }
          },
          "rules": {
            "r1": {
              "title": "Lukostřelci",
              "summary": "Lukostřelci vznešených elfů mají +1 ke kostkám střelby, takže zasahují na 3+ v otevřeném terénu, 4+ proti bráněným a 5+ proti opevněným cílům."
            },
            "r2": {
              "title": "Obří orli",
              "summary": "Obří orli létají."
            },
            "r3": {
              "title": "Draci",
              "summary": "Draci létají. Dračí jezdci a každá jednotka, ke které se připojí postava na drakovi, působí hrůzu. Se 4–5 zásahy na konci fáze střelby nebo boje a mimo boj je dračí jezdec těžce raněn: zásahy se odstraní a zásahy a útoky se sníží na polovinu (na 3 zásahy a 3/2 útoky). Ohnivý dech: 20 cm, 3 útoky zasahující na 4+, pro dračí jezdce a pro draky, na nichž jede postava připojená k jednotce, která není v boji. Generálové, čarodějové a hrdinové smějí jet na drakovi (pohyb 60 až 100 cm, +3 útoky)."
            },
            "r4": {
              "title": "Elfský vrhač šipek",
              "summary": "Používá pravidla pro vrhač šipek z Pravidel (str. 75)."
            },
            "r5": {
              "title": "Čaroděj",
              "summary": "Mágové vznešených elfů smějí přehodit neúspěšné kouzlo při jakémkoli výsledku kromě 1."
            },
            "r6": {
              "title": "Obří orel jako nosič",
              "summary": "Generálové, čarodějové a hrdinové smějí jet na obřím orlu. Létá (pohyb jezdce 60 až 100 cm) a přidává +2 útoky."
            },
            "r7": {
              "title": "Válečný vůz jako nosič",
              "summary": "Generálové, čarodějové a hrdinové smějí jet na válečném voze a přičíst si +1 k útokům."
            }
          },
          "spells": {
            "spell-storm-of-stone": {
              "name": "Kamenná bouře",
              "summary": "Každá nepřátelská jednotka do 30 cm dostane 3 útoky. Nezapojené jednotky nejsou zatlačeny; zapojené přenesou zásahy do prvního kola boje."
            },
            "spell-light-of-battle": {
              "name": "Světlo bitvy",
              "summary": "Každá přátelská jednotka do 30 cm i každá k ní připojená postava dostane v následující fázi boje +1 útok navíc; může ho dostat kterýkoli stojan a v každém kole jiný."
            },
            "spell-heavens-fire": {
              "name": "Nebeský oheň",
              "summary": "Cíl je přátelská nezapojená pěší nebo jízdní (ne dělostřelecká) jednotka se střelnými zbraněmi v dosahu; ji ani její cíl není třeba vidět. Tento tah smí střílet dvakrát (ještě jednou, pokud už střílela); druhá střelba má -1 k zásahu."
            },
            "spell-hail-of-destruction": {
              "name": "Krupobití zkázy",
              "summary": "Cíl je nepřátelská jednotka, kterou mág vidí a která není zapojená v boji. Dostane 3 střelecké útoky zasahující na 4+, proti kterým neplatí zbroj, a může být zatlačena jako při běžné střelbě."
            }
          }
        },
        "kislev": {
          "name": "Kislev",
          "units": {
            "unit-winged-lancers": {
              "name": "Okřídlení kopiníci"
            },
            "unit-horse-archers": {
              "name": "Jízdní lučištníci"
            },
            "unit-cossacks": {
              "name": "Kozáci"
            },
            "unit-bowmen": {
              "name": "Lučištníci"
            },
            "unit-red-guard": {
              "name": "Rudá garda"
            },
            "unit-axemen": {
              "name": "Sekerníci"
            },
            "unit-bears": {
              "name": "Medvědi"
            },
            "unit-war-wagon": {
              "name": "Válečný vůz (hradba)"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-shaman": {
              "name": "Šaman"
            },
            "mount-bear": {
              "name": "Medvěd"
            },
            "mount-yozhin": {
              "name": "Ježin"
            }
          },
          "rules": {
            "r1": {
              "title": "Okřídlení kopiníci",
              "summary": "Okřídlení kopiníci mají +1 útok v prvním kole každého boje, když bojují dopředu, a jsou imunní vůči hrůze."
            },
            "r2": {
              "title": "Jízdní lučištníci, kozáci",
              "summary": "Kislevští jezdci střílejí jen na 15 cm, ale mají výhled 360 stupňů pro uhýbání a střelbu (i na útočící při zteči). Ke zteči stále potřebují přímou viditelnost z přední hrany."
            },
            "r3": {
              "title": "Lučištníci",
              "summary": "Jedna jednotka lučištníků na každých celých 1000 bodů smí nahradit jednotku sekerníků a stále se počítat do jejich min/max."
            },
            "r4": {
              "title": "Rudá garda",
              "summary": "Kromě seker mají i pušky: zbroj nepřítele se při jejich střelbě počítá o stupeň horší (z 3+ je 4+, 6+ nemá hod na zbroj)."
            },
            "r5": {
              "title": "Medvědi",
              "summary": "Medvědi jsou podle pravidel pěchota, ale při zteči na nepřítele v otevřeném terénu mají +1 útok jako monstra a vozy. Podporovat a být podporováni mohou jen jednotkami medvědů, musí pronásledovat a postoupit, když je to možné, a mimo hustý terén se nikdy nepočítají jako bránění. Platí jen pro jednotky medvědů, ne pro postavy na medvědech ani šamany v podobě medvědího monstra."
            },
            "r6": {
              "title": "Válečný vůz (hradba)",
              "summary": "Stojan vozu a stojan koňského spřežení, vždy v koloně (spřežení vpředu) nebo ve vozové hradbě (spřežení vedle vozu). Nemůže provést zteč a pohybuje se 20 cm; pohyb nad 5 cm znamená skončit v koloně, a pokud se jeden stojan pohne o 5 cm nebo méně, smí skončit ve vozové hradbě (i jako uhnutí). Ve vozové hradbě nepronásleduje ani neustupuje, ústupem nikdy není zničen a počítá se jako bráněný. Ztráta spřežení nechá vůz ve vozové hradbě; ztráta vozu nechá spřežení bez zbroje a útoků. Kislevská pěchota dotýkající se krátké hrany vozu ve vozové hradbě se v prvním kole boje počítá jako bráněná. Útoky se dělí mezi stojany: 4 útoky v boji zblízka a 4 střelecké útoky s výhledem 360 stupňů; zbroj nepřítele se počítá o stupeň horší; střelba ho nemůže zatlačit ani rozprášit, ale na zmatení hází jako bráněný. Vůz v koloně nemůže pronásledovat."
            },
            "r7": {
              "title": "Medvěd jako nosič",
              "summary": "Generálové, hrdinové a šamani smějí jet na medvědovi, který jezdci přidá +1 útok."
            },
            "r8": {
              "title": "Ježin",
              "summary": "Bažinný tvor, který nenávidí Chaos. Jedinému šamanovi v armádě smí pomáhat ježin, který se volně pohybuje vodou, mokřinami a bažinami, přidává +1 útok a jednotka, ke které se připojí, působí hrůzu."
            },
            "r9": {
              "title": "Carevna",
              "summary": "Generál smí být carevnou, která jede na saních tažených koňmi (nejde o válečný vůz). Sesílá kouzla jako čaroděj, smí nést magický předmět čaroděje a jednou za bitvu přidá +1 k hodu na seslání kouzla, oznámí se předem."
            }
          },
          "items": {
            "item-tzarina": {
              "name": "Carevna"
            }
          },
          "spells": {
            "spell-monster-bear": {
              "name": "Obří medvěd!",
              "summary": "Čaroděj ho sesílá na sebe, když je připojen k jednotce v boji. Na následující fázi boje působí jednotka hrůzu a čaroděj přidá dalších +2 útoky (carevna tedy celkem +4)."
            },
            "spell-icy-blast": {
              "name": "Ledový výboj",
              "summary": "Cíl je nepřátelská jednotka, kterou čaroděj vidí a která není zapojená v boji. Dostane 3 střelecké útoky, proti kterým neplatí zbroj, a může být zatlačena jako při běžné střelbě."
            },
            "spell-chill": {
              "name": "Mráz",
              "summary": "Cíl je nepřátelská jednotka zapojená v boji v dosahu, viditelná i neviditelná. V následující fázi boje má každý stojan včetně připojených postav -1 útok."
            },
            "spell-freeze": {
              "name": "Zmrazení",
              "summary": "Cíl je nezapojená nepřátelská jednotka v dosahu, viditelná i neviditelná. Hoď K6: je-li výsledek vyšší než hodnota zásahů jednotky, jeden stojan je zničen; jinak se nic nestane. Jednotka není zatlačena."
            }
          }
        },
        "lizardmen": {
          "name": "Ještěrani",
          "units": {
            "unit-skinks": {
              "name": "Skinkové"
            },
            "unit-saurus": {
              "name": "Saurové"
            },
            "unit-temple-guard": {
              "name": "Chrámová stráž"
            },
            "unit-salamander": {
              "name": "Salamandr"
            },
            "unit-kroxigor": {
              "name": "Kroxigor"
            },
            "unit-cold-one-riders": {
              "name": "Jezdci na studenokrevných"
            },
            "unit-terradons": {
              "name": "Terradoni"
            },
            "unit-stegadon": {
              "name": "Stegadon"
            },
            "char-slann-mage-palanquin": {
              "name": "Nosítka mága Slanna"
            },
            "char-saurus-hero": {
              "name": "Saurský hrdina"
            },
            "char-skink-hero": {
              "name": "Skinkský hrdina"
            },
            "char-skink-shaman": {
              "name": "Skinkský šaman"
            },
            "mount-stegadon": {
              "name": "Stegadon"
            },
            "mount-carnosaur": {
              "name": "Karnosaurus"
            }
          },
          "rules": {
            "born-in-jungle": {
              "title": "Zrození v džungli",
              "summary": "Jednotky ještěranů nemají postih k velení za hustý terén."
            },
            "r1": {
              "title": "Skinkové",
              "summary": "Skinkové střílejí jen na 15 cm, ale mají výhled 360 stupňů pro uhýbání a střelbu (i na útočící při zteči). Ke zteči stále potřebují přímou viditelnost z přední hrany."
            },
            "r2": {
              "title": "Plazi",
              "summary": "Plazím jednotkám smí velet jen postava do 20 cm; u brigády musí být každá plazí jednotka do 20 cm od velící postavy."
            },
            "r3": {
              "title": "Salamandr",
              "summary": "Nerozmisťuje se samostatně: kterákoli pěší jednotka skinků si smí přidat jeden stojan salamandra (jednotka má pak 4 stojany). Má zbroj jednotky, bojuje jako její součást, může padnout jako ztráta a nikdy nezpůsobuje postihy k velení ani nepravidelnou formaci. Celá jednotka pak střílí se salamandřím jedem (hody nepřítele na zbroj mají −1). Stojan salamandra má 2 střelecké útoky, dostřel 15 cm a výhled 360 stupňů a smí střílet na útočící při zteči."
            },
            "r4": {
              "title": "Terradon",
              "summary": "Terradoni létají. Jejich jezdci střílejí jen na 15 cm, ale s výhledem 360 stupňů (ke zteči je stále potřeba přímá viditelnost z přední hrany)."
            },
            "r5": {
              "title": "Stegadon",
              "summary": "Používá podstavec 40 × 60 mm (krátkou hranou dopředu) a působí hrůzu. Do brigády ho lze spojit jen s jednotkami skinků bez salamandra (nikdy s jinými stegadony). Jeho posádka střílí na 15 cm s výhledem 360 stupňů. S 6–9 zásahy na konci fáze střelby nebo boje a mimo boj je těžce raněn: zásahy se odstraní a zásahy a útoky se sníží na polovinu (5 zásahů, 5/2 útoků)."
            },
            "r6": {
              "title": "Mág Slann",
              "summary": "Generál, ale nemůže vydávat rozkazy. Kterákoli skinkská postava do 20 cm smí využít božského vedení a odečíst 1 od svého hodu na velení (takový hod nemůže být přehmatem; dvě šestky jsou jen neúspěch). Pokud selže, ostatní postavy, které v tom tahu ještě nevelely, ho použít nemohou a mají +1 k prvnímu rozkazu. Slann sesílá kouzla jako čaroděj, neúspěch přehazuje, pokud nepadla 1, smí použít skinkského šamana jako ohnisko kouzla a smí nést magický předmět generála nebo čaroděje."
            },
            "r7": {
              "title": "Stegadon jako nosič",
              "summary": "Na stegadonu smí jet jen mág Slann. Přidává +3 útoky a každá jednotka, ke které se připojí, působí hrůzu."
            },
            "r8": {
              "title": "Karnosaurus",
              "summary": "Na karnosaurovi smí jet jen saurský hrdina; každá jednotka, ke které se připojí, působí hrůzu."
            }
          },
          "spells": {
            "spell-gaze-of-sotek": {
              "name": "Sotekův pohled",
              "summary": "Cíl je nepřátelská jednotka, kterou čaroděj vidí a která není zapojená v boji. Dostane 3 střelecké útoky, proti kterým neplatí zbroj, a může být zatlačena jako při běžné střelbě."
            },
            "spell-mazdamundis-revenge": {
              "name": "Mazdamundiho pomsta",
              "summary": "Cíl je nepřátelská jednotka v dosahu, viditelná i neviditelná. Do konce příštího tahu soupeře nesmí provést zteč a v boji nepronásleduje ani nepostupuje, i kdyby to jinak musela."
            },
            "spell-wings-of-the-jungle": {
              "name": "Křídla džungle",
              "summary": "Cíl je nezapojená přátelská jednotka, ke které je čaroděj připojen. Pohne se, jako by dostala rozkaz ve fázi velení, a čaroděj se pohne s ní; ostatní připojené postavy zůstanou stát. Jen jedna jednotka, bez podpůrné zteče."
            },
            "spell-shield-of-the-old-ones": {
              "name": "Štít Prastarých",
              "summary": "Cíl je přátelská jednotka zapojená v boji v dosahu, viditelná i neviditelná. Na následující fázi boje má zbroj o stupeň lepší, nejvýš 4+ (žádná na 6+, 6+ na 5+, 5+ na 4+); má-li už 4+, kouzlo nic nedělá."
            }
          }
        },
        "nippon": {
          "name": "Nippon",
          "units": {
            "unit-ashigaru": {
              "name": "Ašigaru"
            },
            "unit-ashigaru-bowmen": {
              "name": "Ašigaru lučištníci"
            },
            "unit-ashigaru-teppo": {
              "name": "Ašigaru s teppó"
            },
            "unit-samurai": {
              "name": "Samurajové"
            },
            "unit-mikata-ronin-monks": {
              "name": "Mikata (róninové a mniši)"
            },
            "unit-ninja": {
              "name": "Nindžové"
            },
            "unit-oni": {
              "name": "Oni"
            },
            "unit-samurai-cavalry": {
              "name": "Samurajská jízda"
            },
            "unit-komainu": {
              "name": "Komainu"
            },
            "unit-tengu": {
              "name": "Tengu"
            },
            "char-shogun": {
              "name": "Šógun"
            },
            "char-daimyo": {
              "name": "Daimjó"
            },
            "char-shugenja": {
              "name": "Šugendža"
            },
            "mount-tatsu": {
              "name": "Tacu"
            }
          },
          "rules": {
            "honour-and-duty": {
              "title": "Čest a povinnost",
              "summary": "Armáda Nipponu ustupuje o jednu jednotku později než obvykle: k počtu ztracených jednotek potřebných k ústupu se přičítá 1 (16 jednotek normálně ustupuje při 8 ztrátách, Nippon při 9)."
            },
            "r1": {
              "title": "Ašigaru s teppó",
              "summary": "Pušky na černý prach: zasažené jednotky mají −1 k hodu na zbroj."
            },
            "r2": {
              "title": "Bušidó",
              "summary": "Samurajové nemohou využít iniciativu k uhnutí a na zatlačení házejí o jednu kostku méně."
            },
            "r3": {
              "title": "Mikata",
              "summary": "Vždy využijí iniciativu ke zteči, když je to možné (nelze jim místo toho velet), a nikdy neuhýbají. Střelba je nemůže zatlačit, po vítězství musí pronásledovat nebo postoupit a ignorují postih za hrůzu."
            },
            "r4": {
              "title": "Nindžové",
              "summary": "Střílejí jen na 15 cm, ale s výhledem 360 stupňů pro uhýbání a střelbu (ke zteči je stále potřeba přímá viditelnost z přední hrany). Nemusí se rozmístit: urči bod a vydej rozkaz k proniknutí od kterékoli postavy (dosah pokrývá celý stůl; modifikátory za vzdálenost a nepřítele platí, postihy za hustý terén ne). Bod musí být v hustém terénu na stole nebo u okraje stolu jiného než nepřítelova; jednotku tam postav tak, aby se nedotýkala nepřátel. Rozkaz se počítá jako její první a neúspěšné pokusy lze opakovat. Nindžové ignorují postihy za hustý terén a pro pravidla průzkumu se počítají jako stokoví běžci."
            },
            "r5": {
              "title": "Chrámoví démoni",
              "summary": "Imunní vůči hrůze a nesmějí nést magické předměty. Na začátku fáze velení Nipponu testuje každá taková jednotka, která ztratila stojan, hodem K6 (−1, pokud zbývá jen jeden stojan ze tří): 0–1 odstraní stojan (a připojená postava s posledním stojanem je zničena), 2–3 jednotku zmate, 4–5 nic, pokud není zmatená, jinak se vzpamatuje, a 6 vrátí ztracený stojan do formace, pokud je místo."
            },
            "r6": {
              "title": "Komainu",
              "summary": "+1 útok při zteči na nepřítele v otevřeném terénu, jako vozy a monstra. Platí pro ně nestálost a imunita vůči hrůze jako pro ostatní chrámové démony."
            },
            "r7": {
              "title": "Tengu",
              "summary": "Tengu létají a na rozdíl od jiných monster mají podstavec dlouhou hranou dopředu jako pěchota. Platí pro ně nestálost a imunita vůči hrůze jako pro ostatní chrámové démony."
            },
            "r8": {
              "title": "Šógun",
              "summary": "Pokud daimjó nebo šugendža hodí u rozkazu dvě šestky, hází se v tabulce přehmatů s −1. Výsledek „Snad jsi se zbláznil“ dá postih −1 k velení jednotce samurajů nebo samurajské jízdy v rozkazu nebo brigádě (při více možnostech vybírá hráč)."
            },
            "r9": {
              "title": "Šugendža",
              "summary": "Proti magii: když nepřátelský čaroděj do 50 cm sesílá jakékoli kouzlo, hoď K6; na 4+ je rozptýleno. Libovolný počet kouzel za tah, ale každé kouzlo jen jednou, i když je v dosahu víc šugendžů. Přidává +1 k hodům na démonskou nestálost spřátelených jednotek chrámových démonů do 20 cm a smí si vzít svitek rozptýlení."
            },
            "r10": {
              "title": "Tacu",
              "summary": "Generálové a hrdinové smějí jet na tacu, nipponském drakovi. Létá, působí hrůzu a přidává +2 útoky."
            },
            "r11": {
              "title": "Svatyně",
              "summary": "Jen jedna svatyně v armádě, nesená na stojanu šugendži. Jednou za bitvu přidá +1 k hodu proti magii. Ve své fázi střelby smí vzývat bohy: na K6 4+ ignorují všechny jednotky Nipponu do 20 cm hrůzu až do začátku dalšího tahu hráče Nipponu."
            }
          },
          "items": {
            "item-shrine": {
              "name": "Svatyně"
            }
          }
        },
        "norse": {
          "name": "Seveřané",
          "units": {
            "unit-bondsmen": {
              "name": "Nevolníci"
            },
            "unit-huscarls": {
              "name": "Huskarlové"
            },
            "unit-huntsmen": {
              "name": "Lovci"
            },
            "unit-berserkers": {
              "name": "Berserkři"
            },
            "unit-ulfwerener": {
              "name": "Ulfwerenaři"
            },
            "unit-hird-horsemen": {
              "name": "Jízda hirdu"
            },
            "unit-storm-giant": {
              "name": "Bouřný obr"
            },
            "unit-war-mammoth": {
              "name": "Válečný mamut"
            },
            "unit-valkyries": {
              "name": "Valkýry"
            },
            "char-jarl": {
              "name": "Jarl"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-shaman": {
              "name": "Šaman"
            },
            "mount-were-kin": {
              "name": "Vlkodlačí rod"
            },
            "mount-horn-of-resounding": {
              "name": "Roh ozvěny"
            }
          },
          "rules": {
            "r1": {
              "title": "Berserkři",
              "summary": "Vždy využijí iniciativu ke zteči, když je to možné (nelze jim místo toho velet), a nikdy neuhýbají. Střelba je nemůže zatlačit, po vítězství musí pronásledovat nebo postoupit a ignorují postih za hrůzu."
            },
            "r2": {
              "title": "Ulfwerenaři",
              "summary": "Mají podstavec krátkou hranou dopředu jako jízda. +1 útok při zteči na nepřítele v otevřeném terénu (jako monstra a vozy) a smějí pronásledovat jízdu a vozy. Nikdy nemohou podporovat ani být podporováni. Připojit se k nim smějí jen postavy s vylepšením vlkodlačí rod a nesmějí nést magické předměty."
            },
            "r3": {
              "title": "Bouřný obr",
              "summary": "Obři vždy dostávají vlastní rozkaz a do brigády je lze spojit jen s jinými obry. Neúspěšný rozkaz znamená hod v tabulce Obr šílí (přehmaty se ignorují). S 5–7 zásahy na konci fáze střelby nebo boje a mimo boj je obr těžce raněn: zásahy se odstraní a jeho zásahy a útoky se sníží na polovinu (na 4). Obři působí hrůzu."
            },
            "r4": {
              "title": "Válečný mamut",
              "summary": "Používá podstavec 40 × 60 mm (krátkou hranou dopředu) a působí hrůzu. Při obléhání smí chobotem zasahovat vojáky na hradbách jako obr, klevami bušit do zdi nebo brány jako beranidlo, nebo nechat jednu severskou pěší jednotku zaútočit na hradbu přes svůj hřbet (obránci se pak počítají jako bránění místo opevnění) a mamut pak nedělá nic jiného. S 6–9 zásahy na konci fáze střelby nebo boje a mimo boj je těžce raněn: zásahy se odstraní a zásahy a útoky se sníží na polovinu (na 5 zásahů a 4 útoky)."
            },
            "r5": {
              "title": "Valkýry",
              "summary": "Valkýry létají. Vždy využijí iniciativu ke zteči, když je to možné (nelze jim místo toho velet), nikdy neuhýbají a ignorují postih za hrůzu."
            },
            "r6": {
              "title": "Vlkodlačí rod",
              "summary": "Toto vylepšení smí získat kterákoli severská postava; ve skutečnosti nejde o nosič. Postava má +1 útok a jednotka, ke které se připojí, působí hrůzu. Neplatí žádná omezení terénu."
            },
            "r7": {
              "title": "Roh ozvěny",
              "summary": "Jediný šaman si smí vzít toto vylepšení vozu za +1 útok. Jednou za bitvu přidá na jeden tah +1 ke všem jeho testům velení."
            }
          },
          "spells": {
            "spell-aspect-of-wulfen": {
              "name": "Podoba Wulfena",
              "summary": "Cíl je přátelská jednotka v dosahu, viditelná i neviditelná. Během fáze boje působí hrůzu."
            },
            "spell-thunder-of-fowor": {
              "name": "Fo'Worův hrom",
              "summary": "Od šamana veď 30cm čáru libovolným směrem; prochází jednotkami, ale končí u terénu, který by zastavil střelbu. Každá jednotka pod čarou, přátelská i nepřátelská, dostane 3 střelecké útoky. Nezapojené jednotky lze zatlačit; zapojené ne, ale jejich zásahy se přenesou do prvního kola boje."
            },
            "spell-eye-of-the-raven": {
              "name": "Havraní oko",
              "summary": "Kdykoli do konce své příští fáze velení smíš přehodit jednu K6. Výsledek nelze měnit ani znovu přehodit, nelze tak přehodit kostku, která už přehozena byla, ani hod na velení, který skončil přehmatem (lze ale přehodit hod v tabulce přehmatů). V jednom tahu smí působit jen jedno Havraní oko."
            },
            "spell-spite-of-lowkey": {
              "name": "Low'Keyova zloba",
              "summary": "Do konce nepřátelské fáze velení každá nepřátelská postava do 30 cm od šamana, kromě generála, která při rozkazu hodí jakýkoli dublet, udělá přehmat a rozkaz selže."
            }
          }
        },
        "ogre-kingdoms": {
          "name": "Království zlobrů",
          "units": {
            "unit-bull-ogres": {
              "name": "Býčí zlobři"
            },
            "unit-leadbelchers": {
              "name": "Olovochrliči"
            },
            "unit-ironguts": {
              "name": "Železná břicha"
            },
            "unit-yhetees": {
              "name": "Jetiové"
            },
            "unit-gnoblars": {
              "name": "Gnoblaři"
            },
            "unit-gorgers": {
              "name": "Žrouti"
            },
            "unit-rhinox-riders": {
              "name": "Jezdci na rhinoxech"
            },
            "unit-sabretusks": {
              "name": "Šavlozubí"
            },
            "unit-slave-giant": {
              "name": "Otrocký obr"
            },
            "unit-scrap-launcher": {
              "name": "Vrhač šrotu"
            },
            "char-tyrant": {
              "name": "Tyran"
            },
            "char-bruiser": {
              "name": "Rváč"
            },
            "char-butcher": {
              "name": "Řezník"
            },
            "mount-bull-rhinox": {
              "name": "Býčí rhinox"
            }
          },
          "rules": {
            "r1": {
              "title": "Býčí zlobři",
              "summary": "Pokud by býčí zlobři mohli na začátku fáze velení využít iniciativu ke zteči na nepřátelskou jednotku lidí, musí tak automaticky učinit. „Lidmi“ se rozumějí všichni lidé včetně válečníků a nájezdníků Chaosu, ale ne trpaslíci, elfové a podobně."
            },
            "r2": {
              "title": "Olovochrliči",
              "summary": "Jejich děla dostřelí jen na 15 cm; jednotka má 2 střelecké útoky a její zásahy dávají −1 k hodu na zbroj."
            },
            "r3": {
              "title": "Jetiové",
              "summary": "Při zteči na nepřítele v otevřeném terénu mají navíc +1 útok, jako vozy a monstra. Podporovat a být podporováni mohou jen jinými jednotkami jetiů a musí pronásledovat ustupující nepřátele a postoupit do boje, když mohou."
            },
            "r4": {
              "title": "Gnoblaři",
              "summary": "Smějí střílet, jako by měli luky, ale jen na 15 cm. Stojan gnoblarů smí být podporován jen jinými stojany gnoblarů (ale sám smí podporovat jinou pěchotu). Gnoblaři nesmějí nést magické předměty a postavy se k nim nemohou připojit."
            },
            "r5": {
              "title": "Žrouti",
              "summary": "Rozkazy žroutům (nebo brigádě s nimi) mají −1 k velení, ale modifikátory za vzdálenost se ignorují, a smějí pronásledovat jakéhokoli ustupujícího nepřítele. Nemusí se rozmístit: urči bod a vydej rozkaz k proniknutí od kterékoli postavy (dosah pokrývá celý stůl; platí běžný −1 a blízkost nepřítele). Bod musí být v hustém terénu na stole nebo u okraje stolu jiného než nepřítelova; jednotku tam postav tak, aby se nedotýkala nepřátel. Rozkaz se počítá jako její první a neúspěšné pokusy lze opakovat. Žádný postih k velení za hustý terén."
            },
            "r6": {
              "title": "Jezdci na rhinoxech",
              "summary": "Imunní vůči hrůze a +1 útok při zteči na nepřítele v otevřeném terénu, jako vozy a monstra."
            },
            "r7": {
              "title": "Otrocký obr",
              "summary": "Obři vždy dostávají vlastní rozkaz a do brigády je lze spojit jen s jinými obry. Neúspěšný rozkaz znamená hod v tabulce Obr šílí (přehmaty se ignorují). S 5–7 zásahy na konci fáze střelby nebo boje a mimo boj je obr těžce raněn: zásahy se odstraní a jeho zásahy a útoky se sníží na polovinu (na 4). Obři působí hrůzu."
            },
            "r8": {
              "title": "Vrhač šrotu",
              "summary": "Vrhač kamenů podle Pravidel (str. 75)."
            },
            "r9": {
              "title": "Býčí rhinox",
              "summary": "Smějí na něm jet tyran, rváči a řezníci. Jednotka, ke které se připojí postava na této bestii, působí hrůzu."
            }
          },
          "spells": {
            "spell-tooth-cracker": {
              "name": "Lamač zubů",
              "summary": "Cíl je nezapojená přátelská jednotka v dosahu, viditelná i neviditelná. Do tvého příštího tahu ji nepřátelská střelba nemůže zatlačit a do konce tvé příští fáze velení nemůže být zmatená."
            },
            "spell-bone-cruncher": {
              "name": "Drtič kostí",
              "summary": "Cíl je nepřátelská jednotka, kterou řezník vidí a která není zapojená v boji. Dostane 3 střelecké útoky, proti kterým neplatí zbroj, a může být zatlačena jako při běžné střelbě."
            },
            "spell-bull-gorger": {
              "name": "Býčí žrout",
              "summary": "Jen když je řezník připojen k jednotce v boji. Na následující fázi boje dostane každý stojan té jednotky včetně připojených postav +1 útok."
            },
            "spell-troll-guts": {
              "name": "Trollí střeva",
              "summary": "Cíl je jedna přátelská jednotka zapojená v boji v dosahu. Do konce následující fáze boje má hodnotu zásahů +1; pak se vrátí na původní a zbývající zásahy se uplatní, což může odstranit stojany."
            }
          }
        },
        "orcs": {
          "name": "Skřeti",
          "units": {
            "unit-orc-warriors": {
              "name": "Skřetí válečníci"
            },
            "unit-goblins": {
              "name": "Goblini"
            },
            "unit-black-orcs": {
              "name": "Černí skřeti"
            },
            "unit-trolls": {
              "name": "Trollové"
            },
            "unit-ogres": {
              "name": "Zlobři"
            },
            "unit-boar-riders": {
              "name": "Jezdci na kancích"
            },
            "unit-wolf-riders": {
              "name": "Vlčí jezdci"
            },
            "unit-wolf-chariots": {
              "name": "Vlčí vozy"
            },
            "unit-giant": {
              "name": "Obr"
            },
            "unit-rock-lobber": {
              "name": "Vrhač balvanů"
            },
            "char-orc-general": {
              "name": "Skřetí generál"
            },
            "char-orc-hero": {
              "name": "Skřetí hrdina"
            },
            "char-orc-shaman": {
              "name": "Skřetí šaman"
            },
            "char-goblin-hero": {
              "name": "Goblinský hrdina"
            },
            "char-goblin-shaman": {
              "name": "Goblinský šaman"
            },
            "mount-wyvern": {
              "name": "Wyverna"
            },
            "mount-chariot": {
              "name": "Válečný vůz"
            }
          },
          "rules": {
            "r1": {
              "title": "Goblini",
              "summary": "Goblinské jednotky smějí střílet, jako by měly luky, ale jen na 15 cm."
            },
            "r2": {
              "title": "Trollové",
              "summary": "Postihy k velení za vzdálenost k jednotce trollů (nebo jejich brigádě) jsou dvojnásobné: žádný na 20 cm, −2 na 40 cm, −4 na 60 cm. Po odstranění celých stojanů v kole boje se trollům zregeneruje jeden zbývající zásah (jen pokud nějaké zásahy zbývají); zregenerované zásahy se stále počítají do výsledku boje."
            },
            "r3": {
              "title": "Zlobři",
              "summary": "Pokud by zlobři mohli na začátku fáze velení využít iniciativu ke zteči na nepřátelskou jednotku lidí, musí tak automaticky učinit. „Lidmi“ se rozumějí všichni lidé včetně válečníků a nájezdníků Chaosu, ale ne trpaslíci, elfové a podobně."
            },
            "r4": {
              "title": "Vlčí jezdci",
              "summary": "Dostřel je jen 15 cm. Mají výhled 360 stupňů pro uhýbání a střelbu (i na útočící při zteči), ale ke zteči stále potřebují přímou viditelnost z přední hrany."
            },
            "r5": {
              "title": "Obři",
              "summary": "Obři vždy dostávají vlastní rozkaz a do brigády je lze spojit jen s jinými obry. Neúspěšný rozkaz znamená hod v tabulce Obr šílí (přehmaty se ignorují). S 5–7 zásahy na konci fáze střelby nebo boje a mimo boj je obr těžce raněn: zásahy se odstraní a jeho zásahy a útoky se sníží na polovinu (na 4). Obři působí hrůzu."
            },
            "r6": {
              "title": "Vrhač balvanů",
              "summary": "Vrhač kamenů podle Pravidel (str. 75)."
            },
            "r7": {
              "title": "Skřetí generál",
              "summary": "Jednou za hru, kdykoli ve fázi velení, ignoruje až do konce té fáze postih k velení za nepřítele do 20 cm od jednotky."
            },
            "r8": {
              "title": "Wyverny",
              "summary": "Smějí na ní jet generálové, čarodějové a hrdinové. Létá (pohyb jezdce 60 až 100 cm), přidává +2 útoky a jednotka, ke které se připojí, působí hrůzu."
            },
            "r9": {
              "title": "Válečné vozy",
              "summary": "Generál, čaroděj nebo hrdina smí jet na válečném voze a přičíst si +1 k útokům."
            }
          },
          "spells": {
            "spell-foot-of-gork": {
              "name": "Gorkova noha",
              "summary": "Cíl je nezapojená nepřátelská jednotka v dosahu, viditelná i neviditelná. Dostane 6 útoků a nemůže jimi být zatlačena."
            },
            "spell-gotcha": {
              "name": "Mám tě!",
              "summary": "Od šamana veď 30cm čáru libovolným směrem; prochází jednotkami, ale končí u terénu, který by zastavil střelbu. Každá jednotka pod čarou, přátelská i nepřátelská, dostane 3 střelecké útoky. Nezapojené jednotky lze zatlačit; zapojené ne, ale jejich zásahy se přenesou do prvního kola boje."
            },
            "spell-gerroff": {
              "name": "Vypadni!!!",
              "summary": "Cíl je nezapojená nepřátelská jednotka v dosahu, viditelná i neviditelná. Je zatlačena o K6 x 5 cm nejkratší cestou ke svému okraji stolu jako při zatlačení střelbou, ale nemůže se tím dát na útěk. Opuštění stolu se řeší podle běžných pravidel."
            },
            "spell-waaagh": {
              "name": "Waaagh!",
              "summary": "Cíl je přátelská skřetí nebo gobliní (jen zelenokožci, ne trollové, zlobři ani obři) jednotka zapojená v boji, viditelná i neviditelná. Na následující fázi boje dostane každý stojan včetně připojených postav +1 útok."
            }
          }
        },
        "skaven": {
          "name": "Skaveni",
          "units": {
            "unit-clanrats": {
              "name": "Klanové krysy"
            },
            "unit-stormvermin": {
              "name": "Bouřní havěť"
            },
            "unit-jezzails": {
              "name": "Džezaily"
            },
            "unit-plague-monks": {
              "name": "Mniši moru"
            },
            "unit-rat-swarms": {
              "name": "Krysí roje"
            },
            "unit-gutter-runners": {
              "name": "Stokoví běžci"
            },
            "unit-rat-ogres": {
              "name": "Krysí zlobři"
            },
            "unit-warp-lightning-cannon": {
              "name": "Dělo warpového blesku"
            },
            "unit-doom-wheel": {
              "name": "Kolo zkázy"
            },
            "char-grey-seer": {
              "name": "Šedý věštec"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-warlock": {
              "name": "Warlock"
            },
            "unit-screaming-bell": {
              "name": "Ječící zvon"
            },
            "mount-rat-ogre-bodyguard": {
              "name": "Tělesná stráž z krysích zlobrů"
            }
          },
          "rules": {
            "strength-in-numbers": {
              "title": "Síla v počtu",
              "summary": "Brigády skavenů mohou mít jakoukoli velikost; běžné maximum čtyř jednotek neplatí."
            },
            "vermintide": {
              "title": "Krysí příliv",
              "summary": "Jednotka skavenů, která vyhraje kolo boje, smí pronásledovat jakéhokoli ustupujícího nepřítele bez ohledu na typ (i dělostřelectvo, a dokonce letce, jízdu a vozy), terén a opevnění však pronásledování stále omezují."
            },
            "under-the-lash": {
              "title": "Pod bičem",
              "summary": "Všechny skavenské postavy, včetně generálů, mají dosah velení jen 20 cm."
            },
            "r1": {
              "title": "Džezaily",
              "summary": "Zbroj nepřítele se při střelbě džezailů počítá o stupeň horší (z 3+ je 4+, z 5+ je 6+ a 6+ nemá hod na zbroj)."
            },
            "r2": {
              "title": "Mniši moru",
              "summary": "Vždy využijí iniciativu ke zteči, když je to možné (nelze jim místo toho velet), a nikdy neuhýbají. Střelba je nemůže zatlačit, po vítězství musí pronásledovat nebo postoupit a ignorují postih za hrůzu."
            },
            "r3": {
              "title": "Krysí roje",
              "summary": "Střelba je nemůže zatlačit. Stojan krysího roje smí být podporován jen jinými stojany krysích rojů (ale sám smí podporovat jinou pěchotu) a nesmí nést magické předměty."
            },
            "r4": {
              "title": "Stokoví běžci",
              "summary": "Střílejí, jako by měli luky, ale jen na 15 cm, s výhledem 360 stupňů (ke zteči je stále potřeba přímá viditelnost z přední hrany). Nemusí se rozmístit: urči bod a vydej rozkaz k proniknutí od kterékoli postavy (dosah pokrývá celý stůl; modifikátory za vzdálenost a nepřítele platí, postihy za hustý terén ne). Bod musí být v hustém terénu na stole nebo u okraje stolu jiného než nepřítelova; jednotku tam postav tak, aby se nedotýkala nepřátel. Rozkaz se počítá jako její první a postavy při velení jim ignorují pravidlo Pod bičem. Neúspěšné pokusy lze opakovat. Žádný postih k velení za hustý terén."
            },
            "r5": {
              "title": "Dělo warpového blesku",
              "summary": "Řídí se pravidly elfského vrhače šipek (Pravidla str. 75), ale pohybuje se 20 cm (poloviční krok 10 cm). Dvě jedničky při hodu na zásah jednotku zmatou, i když stojí a střílí."
            },
            "r6": {
              "title": "Kolo zkázy",
              "summary": "Při zteči na cíle v otevřeném terénu získá K6 útoků navíc k běžnému bonusu za zteč (jen při zteči, ne při pronásledování, postupu ani když na něj někdo provede zteč). Pohybuje se 20 cm a působí hrůzu."
            },
            "r7": {
              "title": "Šedý věštec",
              "summary": "Generál armády. Používá skavenskou magii jako warlock a smí nést magický předmět určený pro generála nebo čaroděje."
            },
            "r8": {
              "title": "Ječící zvon",
              "summary": "Používá podstavec 40 × 60 mm (krátkou hranou dopředu) a nemůže se pohybovat sám: pohybuje se 20 cm jen ve fázi velení jako součást brigády s pěchotou. Střelba ho nemůže zatlačit a je zničen, pokud musí ustoupit. Pronásledovat, postoupit nebo se stáhnout smí, jen když se dotýká skavenské pěchoty. Skavenské jednotky, které se ho dotýkají, ignorují hrůzu; skavenští hrdinové a warlockové do 30 cm mají +1 k velení, nepřátelské postavy do 30 cm −1. Nejvýše jeden v armádě."
            },
            "r9": {
              "title": "Tělesná stráž z krysích zlobrů",
              "summary": "Šedý věštec, hrdinové a warlockové smějí mít tělesnou stráž z krysích zlobrů, která postavě přidá +1 k útokům."
            }
          },
          "spells": {
            "spell-wither": {
              "name": "Uvadnutí",
              "summary": "Cíl je nepřátelská jednotka zapojená v boji v dosahu, viditelná i neviditelná. V následující fázi boje má každý stojan včetně připojených postav -1 útok."
            },
            "spell-warp-lightning": {
              "name": "Warp blesk",
              "summary": "Cíl je nepřátelská jednotka, kterou čaroděj vidí a která není zapojená v boji. Dostane 3 střelecké útoky, proti kterým neplatí zbroj, a může být zatlačena jako při běžné střelbě."
            },
            "spell-death-frenzy": {
              "name": "Smrtící běsnění",
              "summary": "Cíl je přátelská jednotka zapojená v boji v dosahu, viditelná i neviditelná. Házej K6 po jedné, nejvýš jednu za stojan, a kdykoli přestaň; součet se přičte jako útoky navíc v každém kole následující fáze boje. Padne-li na další kostce hodnota, která už padla, celý součet místo toho jednou zasáhne tvou vlastní jednotku v prvním kole."
            },
            "spell-plague": {
              "name": "Mor",
              "summary": "Cíl je nezapojená nepřátelská jednotka v dosahu, viditelná i neviditelná. Dostane 6 útoků a nemůže jimi být zatlačena."
            }
          }
        },
        "tomb-kings": {
          "name": "Hrobkoví králové",
          "units": {
            "unit-skeletons": {
              "name": "Kostlivci"
            },
            "unit-skeleton-bowmen": {
              "name": "Kostliví lučištníci"
            },
            "unit-skeleton-cavalry": {
              "name": "Kostlivá jízda"
            },
            "unit-skeletal-chariots": {
              "name": "Kostlivé vozy"
            },
            "unit-carrion": {
              "name": "Mrchožrouti"
            },
            "unit-bone-giant": {
              "name": "Kostěný obr"
            },
            "unit-sphinx": {
              "name": "Sfinga"
            },
            "unit-skull-chukka": {
              "name": "Lebkomet"
            },
            "unit-bone-thrower": {
              "name": "Vrhač kostí"
            },
            "char-tomb-king": {
              "name": "Hrobkový král"
            },
            "char-liche-priest": {
              "name": "Liší kněz"
            },
            "mount-zombie-dragon": {
              "name": "Zombie drak"
            },
            "mount-liche-chariot": {
              "name": "Liší vůz"
            }
          },
          "rules": {
            "undead": {
              "title": "Nemrtví",
              "summary": "Nemrtví nikdy nejednají z iniciativy a ve fázi velení se pohybují jen na rozkaz (mrchožrouti se také smějí vrátit k postavě). Ignorují postih −1 k velení za nepřítele do 20 cm i postih −1 v boji proti děsivým jednotkám a nikdy nemohou být zmateni."
            },
            "r1": {
              "title": "Mrchožrouti",
              "summary": "Mrchožrouti létají a na začátku fáze velení se vždy smějí vrátit k postavě."
            },
            "r2": {
              "title": "Kostěný obr",
              "summary": "Kostění obři působí hrůzu. Rozkazy hrobkového krále kostěnému obrovi (nebo brigádě, která ho obsahuje) mají −1 k velení; liší kněz je vydává bez postihu."
            },
            "r3": {
              "title": "Sfinga",
              "summary": "Působí hrůzu. Pokud má na konci fáze střelby nebo boje 4–5 zásahů a není v boji, je těžce raněna: zásahy se odstraní a její maximální zásahy a útoky se do konce bitvy sníží na polovinu (na 3 a 2)."
            },
            "r4": {
              "title": "Lebkomet",
              "summary": "Vrhač kamenů (Pravidla str. 75). Jednotka zatlačená jeho zásahy se zmate na 4, 5 nebo 6 místo jen na 6; tyto kostky se házejí zvlášť od ostatních zásahů."
            },
            "r5": {
              "title": "Vrhač kostí",
              "summary": "Vrhač šipek podle Pravidel (str. 75)."
            },
            "r6": {
              "title": "Hrobkový král",
              "summary": "Jednou za bitvu smí na jednu fázi boje zvýšit útoky v boji každého stojanu jedné jednotky do 20 cm o +1."
            },
            "r7": {
              "title": "Zombie drak",
              "summary": "Smí na něm jet hrobkový král nebo liší kněz. Létá (pohyb jezdce 60 až 100 cm), přidává +3 útoky a jednotka, ke které se připojí, působí hrůzu. Má také žíravý dech na 20 cm se 3 útoky, použitelný jen tehdy, když je jezdec připojen k jednotce a není v boji."
            },
            "r8": {
              "title": "Liší vůz",
              "summary": "Smí na něm jet hrobkový král nebo liší kněz; jezdec si přičte +1 k útokům."
            }
          },
          "spells": {
            "spell-raise-dead": {
              "name": "Povstání mrtvých",
              "summary": "Cíl je střetnutí do 30 cm, viditelné i neviditelné (každé nejvýš jednou za tah). Vznikne nová jednotka Skeletonů o 3 stojanech, jejichž stojany se dotýkají nepřátel z toho střetnutí nebo podporují přátele v něm, aniž by se střetnutí rozdělilo; nejdou-li umístit všechny, kouzlo selže. Povstalé jednotky se nepočítají jako útočící zteči a nezapočítávají se do bodu zlomu ani vítězných bodů."
            },
            "spell-touch-of-death": {
              "name": "Dotek smrti",
              "summary": "Jen když je čaroděj připojen k jednotce v boji: jedna nepřátelská jednotka, která se jí dotýká, dostane 3 útoky. Zásahy se počítají jako zasazené v prvním kole boje."
            },
            "spell-doom-and-despair": {
              "name": "Zkáza a zoufalství",
              "summary": "Cíl je nepřátelská jednotka v dosahu, viditelná i neviditelná. Do konce příštího tahu soupeře nesmí provést zteč a v boji nepronásleduje ani nepostupuje, i kdyby to jinak musela. Působí i na nemrtvé."
            },
            "spell-death-bolt": {
              "name": "Smrtící blesk",
              "summary": "Cíl je nepřátelská jednotka, kterou čaroděj vidí a která není zapojená v boji. Dostane 3 střelecké útoky, proti kterým neplatí zbroj, a může být zatlačena jako při běžné střelbě."
            }
          }
        },
        "vampire-counts": {
          "name": "Upíří hrabata",
          "units": {
            "unit-skeletons": {
              "name": "Kostlivci"
            },
            "unit-zombies": {
              "name": "Zombie"
            },
            "unit-ghouls": {
              "name": "Ghúlové"
            },
            "unit-grave-guard": {
              "name": "Hrobová stráž"
            },
            "unit-ethereal-host": {
              "name": "Éterický zástup"
            },
            "unit-black-knights": {
              "name": "Černí rytíři"
            },
            "unit-dire-wolves": {
              "name": "Zlovlci"
            },
            "unit-fell-bats": {
              "name": "Zlonetopýři"
            },
            "char-vampire-lord": {
              "name": "Upíří pán"
            },
            "char-vampire": {
              "name": "Upír"
            },
            "char-necromancer": {
              "name": "Nekromant"
            },
            "mount-winged-nightmare": {
              "name": "Okřídlená můra"
            },
            "mount-black-coach": {
              "name": "Černý kočár"
            }
          },
          "rules": {
            "undead": {
              "title": "Nemrtví",
              "summary": "Všechny jednotky kromě ghúlů jsou nemrtví: nikdy nejednají z iniciativy (takže nemohou provést podpůrnou zteč pro ghúly útočící z iniciativy) a ve fázi velení se pohybují jen na rozkaz (zlonetopýři se smějí vrátit k postavě). Ignorují postih −1 k velení za nepřítele do 20 cm i postih −1 v boji proti děsivým jednotkám a nikdy nemohou být zmateni. Ghúlové se počítají jako obyčejní smrtelníci."
            },
            "r1": {
              "title": "Éterický zástup",
              "summary": "Vždy zasahují na 4+, ať je nepřítel v otevřeném terénu, bráněný nebo opevněný (pro vše ostatní, např. bonusy za zteč, se nepřítel stále tak počítá). Střelba je nemůže zatlačit, působí hrůzu a nesmějí nést magické předměty."
            },
            "r2": {
              "title": "Zlovlci",
              "summary": "Při zteči na nepřítele v otevřeném terénu mají navíc +1 útok, stejně jako vozy a monstra. Zlovlci nesmějí nést magické předměty."
            },
            "r3": {
              "title": "Zlonetopýři",
              "summary": "Zlonetopýři létají a smějí se vrátit k postavě bez rozkazu, iniciativu ale použít nemohou. Mají podstavec dlouhou hranou dopředu jako pěchota."
            },
            "r4": {
              "title": "Upíří páni",
              "summary": "Generál je zároveň čarodějem: sesílá kouzla jako čaroděj a smí nést magický předmět pro generála nebo čaroděje. Jeho dosah velení stále pokrývá celé bojiště."
            },
            "r5": {
              "title": "Okřídlená můra",
              "summary": "Smí na ní jet kterákoli postava. Létá (pohyb jezdce 100 cm), přidává +2 útoky a jednotka, ke které se připojí, působí hrůzu."
            },
            "r6": {
              "title": "Černý kočár",
              "summary": "Smí v něm jet upíří pán nebo upír a přičíst si +1 k útokům. Jednotka, ke které se připojí, působí hrůzu."
            }
          },
          "spells": {
            "spell-raise-dead": {
              "name": "Povstání mrtvých",
              "summary": "Cíl je střetnutí do 30 cm, viditelné i neviditelné (každé nejvýš jednou za tah). Vznikne nová jednotka Skeletonů o 3 stojanech, jejichž stojany se dotýkají nepřátel z toho střetnutí nebo podporují přátele v něm, aniž by se střetnutí rozdělilo; nejdou-li umístit všechny, kouzlo selže. Povstalé jednotky se nepočítají jako útočící zteči a nezapočítávají se do bodu zlomu ani vítězných bodů."
            },
            "spell-vanhels-danse-macabre": {
              "name": "Vanhelův tanec smrti",
              "summary": "Cíl je jedna přátelská jednotka kromě Ghúlů v dosahu, viditelná i neviditelná. Pohne se, jako by dostala rozkaz ve fázi velení. Jen jedna jednotka (nikdy brigáda), bez podpůrné zteče; připojené postavy zůstanou stát."
            },
            "spell-death-bolt": {
              "name": "Smrtící blesk",
              "summary": "Cíl je nepřátelská jednotka, kterou nekromant vidí a která není zapojená v boji. Dostane 3 střelecké útoky, proti kterým neplatí zbroj, a může být zatlačena jako při běžné střelbě."
            },
            "spell-curse-of-years": {
              "name": "Kletba let",
              "summary": "Jen když je čaroděj připojen k jednotce v boji: jedna nepřátelská jednotka, která se jí dotýká, dostane 6 útoků. Zásahy se počítají jako zasazené v prvním kole boje."
            }
          }
        },
        "witch-hunters": {
          "name": "Lovci čarodějnic",
          "units": {
            "unit-zealots": {
              "name": "Zéloti"
            },
            "unit-halberdiers": {
              "name": "Halapartníci"
            },
            "unit-crossbowmen": {
              "name": "Kušiníci"
            },
            "unit-handgunners": {
              "name": "Arkebuzíři"
            },
            "unit-flagellants": {
              "name": "Flagelanti"
            },
            "unit-warhounds": {
              "name": "Váleční psi",
              "notes": "Zbroj je stejná jako u jednotky, ke které se stojan přidá (v knize uvedeno jako „žádná nebo X+“)."
            },
            "unit-knights": {
              "name": "Rytíři"
            },
            "unit-pistoliers": {
              "name": "Pistolníci"
            },
            "unit-cannon": {
              "name": "Dělo"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-hero": {
              "name": "Hrdina"
            },
            "char-warrior-priest": {
              "name": "Bojový kněz"
            },
            "mount-war-altar": {
              "name": "Válečný oltář"
            }
          },
          "rules": {
            "chaos-and-undead": {
              "title": "Chaos a nemrtví",
              "summary": "Některé schopnosti lovců čarodějnic působí na „Chaos“ (armády Chaosu, démonů, bestií, chaotických trpaslíků a skavenů) a na „nemrtvé“ (armády hrobkových králů a upířích hrabat, včetně ghúlů)."
            },
            "r1": {
              "title": "Zéloti",
              "summary": "+1 útok v prvním kole boje proti nemrtvým nebo Chaosu (bez ohledu na to, kdo provedl zteč). Na takové nepřátele vždy využijí iniciativu ke zteči, když je to možné, a po vítězství nad nimi musí pronásledovat nebo postoupit."
            },
            "r2": {
              "title": "Arkebuzíři",
              "summary": "Zbroj nepřítele se při zásahu z pušky počítá o stupeň horší (z 3+ je 4+, z 5+ je 6+ a 6+ nemá hod na zbroj)."
            },
            "r3": {
              "title": "Flagelanti",
              "summary": "Vždy využijí iniciativu ke zteči, když je to možné (nelze jim místo toho velet), a nikdy neuhýbají. Střelba je nemůže zatlačit, po vítězství musí pronásledovat nebo postoupit a ignorují postih za hrůzu."
            },
            "r4": {
              "title": "Váleční psi",
              "summary": "Nerozmisťuje se samostatně: kterákoli pěší jednotka si smí přidat jeden stojan válečných psů (jednotka má pak 4 stojany). Má zbroj jednotky, bojuje jako její součást, může padnout jako ztráta, nikdy nezpůsobuje postihy k velení ani nepravidelnou formaci a jednotka díky němu smí pronásledovat jízdu a vozy."
            },
            "r5": {
              "title": "Pistolníci",
              "summary": "Dostřel je jen 15 cm, s výhledem 360 stupňů pro uhýbání a střelbu (i na útočící při zteči). Ke zteči je stále potřeba přímá viditelnost z přední hrany."
            },
            "r6": {
              "title": "Děla",
              "summary": "Pravidla pro děla jsou v Pravidlech (str. 74)."
            },
            "r7": {
              "title": "Válečný oltář",
              "summary": "Bojový kněz smí jet na válečném oltáři, který mu sníží pohyb na 30 cm. Jen jeden v armádě a jen pokud má armáda aspoň jednu jednotku flagelantů. Přidává +2 útoky a jednou za bitvu +1 k hodu na seslání kouzla, oznámí se před hodem."
            }
          },
          "spells": {
            "spell-sanctuary": {
              "name": "Svatyně",
              "summary": "Působí na jednotku, u které je bojový kněz. Počítá se jako krytá i v otevřeném terénu, a pokud už krytá je, jako opevněná; platí i pro jízdu. Trvá, dokud se jednotka nepohne, kněz ji neopustí nebo nesešle jiné kouzlo."
            },
            "spell-doctrine-of-sigmar": {
              "name": "Sigmarovo učení",
              "summary": "Cíl je jedna nezapojená přátelská jednotka v dosahu, viditelná i neviditelná. Pohne se, jako by dostala rozkaz ve fázi velení. Jen jedna jednotka (nikdy brigáda), bez podpůrné zteče; připojené postavy zůstanou stát."
            },
            "spell-holy-fervour": {
              "name": "Svatý zápal",
              "summary": "Působí na přátelskou jednotku, u které je kněz. Každý stojan včetně postav dostane v následující fázi boje +1 útok."
            },
            "spell-divine-curse": {
              "name": "Boží kletba",
              "summary": "Cíl je nepřátelská jednotka v dosahu, viditelná i neviditelná, do konce příštího tahu soupeře. Ve všech situacích se pohybuje polovičním tempem (i při zteči) a všechny nepřátele považuje za děsivé (-1 útok), i když je jinak vůči hrůze imunní; jednotka, která hrůzu působí, ji ztrácí. Nemrtví a démoni ignorují část o hrůze, zbytek platí."
            }
          }
        },
        "wood-elves": {
          "name": "Lesní elfové",
          "units": {
            "unit-glade-guard": {
              "name": "Mýtinová stráž"
            },
            "unit-eternal-guard": {
              "name": "Věčná stráž"
            },
            "unit-wardancers": {
              "name": "Váleční tanečníci",
              "notes": "Zbroj je stejná jako u jednotky, ke které se stojan přidá (v knize uvedeno jako „žádná nebo X+“)."
            },
            "unit-waywatchers": {
              "name": "Strážci stezek"
            },
            "unit-dryads": {
              "name": "Dryády"
            },
            "unit-treekin": {
              "name": "Stromoví příbuzní"
            },
            "unit-glade-riders": {
              "name": "Mýtinoví jezdci"
            },
            "unit-wild-riders": {
              "name": "Divocí jezdci"
            },
            "unit-warhawk-riders": {
              "name": "Jezdci na válečných jestřábech"
            },
            "unit-treeman": {
              "name": "Stroman"
            },
            "char-general": {
              "name": "Generál"
            },
            "char-noble": {
              "name": "Šlechtic"
            },
            "char-treeman-ancient": {
              "name": "Prastarý stroman"
            },
            "char-branchwraith": {
              "name": "Větvový přízrak"
            },
            "char-spellweaver": {
              "name": "Tkadlena kouzel"
            },
            "mount-giant-stag": {
              "name": "Obří jelen"
            },
            "mount-unicorn": {
              "name": "Jednorožec"
            },
            "mount-warhawk": {
              "name": "Válečný jestřáb"
            },
            "mount-forest-dragon": {
              "name": "Lesní drak"
            }
          },
          "rules": {
            "woodland-folk": {
              "title": "Lesní lid",
              "summary": "Pěchota lesních elfů nemá v lese postih −1 k velení."
            },
            "r1": {
              "title": "Mýtinová stráž",
              "summary": "Mají +1 ke kostkám střelby, takže zasahují na 3+ v otevřeném terénu, 4+ proti bráněným a 5+ proti opevněným cílům."
            },
            "r2": {
              "title": "Váleční tanečníci",
              "summary": "Nerozmisťuje se samostatně: kterákoli jednotka mýtinové nebo věčné stráže si smí přidat jeden stojan válečných tanečníků (jednotka má pak 4 stojany). Má zbroj jednotky, bojuje jako její součást, může padnout jako ztráta a nikdy nezpůsobuje postihy k velení ani nepravidelnou formaci."
            },
            "r3": {
              "title": "Strážci stezek",
              "summary": "Mají +1 ke kostkám střelby a jejich zásahy počítají zbroj nepřítele o stupeň horší. Nemusí se rozmístit: urči bod a vydej rozkaz k proniknutí od kterékoli postavy (dosah pokrývá celý stůl; modifikátory za vzdálenost a nepřítele platí, postihy za hustý terén ne). Bod musí být v hustém terénu na stole nebo u okraje stolu jiného než nepřítelova; jednotku tam postav tak, aby se nedotýkala nepřátel. Rozkaz se počítá jako její první a neúspěšné pokusy lze opakovat. Žádný postih k velení za hustý terén."
            },
            "r4": {
              "title": "Lesní duchové",
              "summary": "Lesní duchové jsou imunní vůči hrůze a mají −1 k velení, když jim velí generál nebo šlechtic."
            },
            "r5": {
              "title": "Divocí jezdci",
              "summary": "+1 útok v prvním kole každého boje, když bojují dopředu."
            },
            "r6": {
              "title": "Jezdci na válečných jestřábech",
              "summary": "Létají. Dostřel je jen 15 cm, s výhledem 360 stupňů pro uhýbání a střelbu (i na útočící při zteči); ke zteči je stále potřeba přímá viditelnost z přední hrany."
            },
            "r7": {
              "title": "Stroman",
              "summary": "Smí vstoupit do lesa bez postihu k velení, ale nezíská tam status bráněného. Působí hrůzu."
            },
            "r8": {
              "title": "Prastarý stroman",
              "summary": "−1 k velení, když velí čemukoli jinému než lesním duchům. Smí se připojit jen k jednotkám lesních duchů, sesílá kouzlo Zpěv stromů a jednotka, ke které se připojí, působí hrůzu. Jen jeden v armádě; žádné magické předměty."
            },
            "r9": {
              "title": "Větvový přízrak",
              "summary": "−1 k velení, když velí čemukoli jinému než lesním duchům. Smí se připojit jen k jednotkám lesních duchů a sesílá kouzlo Zpěv stromů. Žádné magické předměty."
            },
            "r10": {
              "title": "Obří jelen",
              "summary": "Generál, šlechtici a tkadleny kouzel smějí jet na obřím jelenovi, který přidává +1 útok."
            },
            "r11": {
              "title": "Jednorožec",
              "summary": "Jet na něm smí jen tkadlena kouzel: +1 útok a jednou za bitvu +1 k hodu na seslání kouzla, oznámí se předem. Jen jeden jednorožec v armádě."
            },
            "r12": {
              "title": "Válečný jestřáb",
              "summary": "Generál, šlechtici a tkadleny kouzel smějí jet na válečném jestřábovi. Létá (pohyb jezdce 60 až 100 cm) a přidává +1 útok."
            },
            "r13": {
              "title": "Lesní drak",
              "summary": "Smějí na něm jet generál, šlechtici a tkadleny kouzel. Létá (pohyb jezdce 100 cm), přidává +3 útoky a jednotka, ke které se připojí, působí hrůzu. Když je připojen k jednotce, má žíravý dech na 20 cm se 3 útoky."
            }
          },
          "spells": {
            "spell-tree-singing": {
              "name": "Zpěv stromů",
              "summary": "Cíl je jedna nezapojená přátelská pěší jednotka v dosahu, viditelná i neviditelná. Počítá se jako krytá i v otevřeném terénu, do začátku tvého příštího tahu nebo dokud se nepohne."
            },
            "spell-twilight-host": {
              "name": "Šerý zástup",
              "summary": "Cíl je přátelská jednotka v dosahu, viditelná i neviditelná. Během fáze boje působí hrůzu."
            },
            "spell-call-of-the-hunt": {
              "name": "Volání lovu",
              "summary": "Cíl je jedna nezapojená přátelská jednotka v dosahu, viditelná i neviditelná. Musí provést zteč na nejbližší viditelnou nepřátelskou jednotku podle běžných pravidel. Jen jedna jednotka, bez podpůrné zteče; do konce fáze střelby na ni nelze střílet stůj a střílej a připojené postavy zůstanou stát."
            },
            "spell-fury-of-the-forest": {
              "name": "Hněv lesa",
              "summary": "Vyber les v dosahu. Každá nepřátelská jednotka do 10 cm od něj dostane 3 střelecké útoky, bez hodu na zbroj, pokud má aspoň jeden stojan celý uvnitř toho lesa. Jednotky nejsou zatlačeny; zapojené přenesou zásahy do prvního kola boje."
            }
          }
        }
      },
      "regiments": {
        "units": {
          "unit-pirazzos-lost-legion": {
            "name": "Pirazzova ztracená legie",
            "countsAsText": "Zabere místo omezené pěší jednotky armády s nejvyšší cenou; pokud žádná není, najmutí nic neomezuje. V armádě hrobkových králů navíc zabere místo jednoho libovolného typu monstra (podle volby hráče)."
          },
          "unit-alcatani-fellowship": {
            "name": "Alcatanské bratrstvo",
            "countsAsText": "Zabere místo omezené pěší jednotky armády s nejvyšší cenou; pokud žádná není, najmutí nic neomezuje. V armádě hrobkových králů navíc zabere místo jednoho libovolného typu monstra (podle volby hráče)."
          },
          "unit-riccos-republican-guard": {
            "name": "Riccova republikánská garda",
            "countsAsText": "Zabere místo omezené pěší jednotky armády s nejvyšší cenou; pokud žádná není, najmutí nic neomezuje. V armádě hrobkových králů navíc zabere místo jednoho libovolného typu monstra (podle volby hráče)."
          },
          "unit-leopolds-leopard-company": {
            "name": "Leopoldova levhartí rota",
            "countsAsText": "Zabere místo omezené pěší jednotky armády s nejvyšší cenou; pokud žádná není, najmutí nic neomezuje. V armádě hrobkových králů navíc zabere místo jednoho libovolného typu monstra (podle volby hráče)."
          },
          "unit-marksmen-of-miragliano": {
            "name": "Střelci z Miragliana",
            "countsAsText": "Zabere místo omezené střelecké pěší jednotky armády s nejvyšší cenou; pokud žádná není, najmutí nic neomezuje."
          },
          "unit-braganzas-besiegers": {
            "name": "Braganzovi obléhači",
            "countsAsText": "Zabere místo omezené pěší jednotky armády s nejvyšší cenou; pokud žádná není, najmutí nic neomezuje. V armádě hrobkových králů navíc zabere místo jednoho libovolného typu monstra (podle volby hráče)."
          },
          "unit-lumpin-croops-cocks": {
            "name": "Kohouti Lumpina Croopa",
            "countsAsText": "Zabere místo omezené střelecké pěší jednotky armády s nejvyšší cenou; pokud žádná není, najmutí nic neomezuje."
          },
          "unit-vesperos-vendetta": {
            "name": "Vesperova vendeta",
            "countsAsText": "Najmutí neomezuje žádné jiné jednotky."
          },
          "unit-the-cursed-company": {
            "name": "Prokletá rota",
            "countsAsText": "Zabere místo omezené pěší jednotky armády s nejvyšší cenou; pokud žádná není, najmutí nic neomezuje."
          },
          "unit-mengils-manflyers": {
            "name": "Mengilovi lidoletci",
            "countsAsText": "Zabere místo omezené pěší jednotky armády s nejvyšší cenou; pokud žádná není, najmutí nic neomezuje. V armádě hrobkových králů navíc zabere místo jednoho libovolného typu monstra (podle volby hráče)."
          },
          "unit-anakondas-amazons": {
            "name": "Anakondiny amazonky",
            "countsAsText": "Najmutí neomezuje žádné jiné jednotky."
          },
          "unit-bearmen-of-urslo": {
            "name": "Medvědí muži z Urslo",
            "countsAsText": "Zabere místo omezené pěší jednotky armády s nejvyšší cenou; pokud žádná není, najmutí nic neomezuje. V armádě hrobkových králů navíc zabere místo jednoho libovolného typu monstra (podle volby hráče)."
          },
          "unit-rugluds-armoured-orcs": {
            "name": "Rugludovi obrnění skřeti",
            "countsAsText": "Zabere místo omezené pěší jednotky armády s nejvyšší cenou; pokud žádná není, najmutí nic neomezuje. V armádě hrobkových králů navíc zabere místo jednoho libovolného typu monstra (podle volby hráče)."
          },
          "unit-long-drongs-slayer-pirates": {
            "name": "Zabijáčtí piráti Dlouhého Dronga",
            "countsAsText": "Zabere místo omezené pěší jednotky armády s nejvyšší cenou; pokud žádná není, najmutí nic neomezuje. V armádě hrobkových králů navíc zabere místo jednoho libovolného typu monstra (podle volby hráče)."
          },
          "unit-golgfags-mercenary-ogres": {
            "name": "Golgfagovi žoldnéřští zlobři",
            "countsAsText": "Zabere místo omezené pěší jednotky armády s nejvyšší cenou; pokud žádná není, najmutí nic neomezuje. V armádě hrobkových králů navíc zabere místo jednoho libovolného typu monstra (podle volby hráče)."
          },
          "unit-volands-venators": {
            "name": "Volandovi venátoři",
            "countsAsText": "Zabere místo omezené jízdní jednotky nebo vozu armády s nejvyšší cenou. V armádě trpaslíků se počítá jako jednotka hraničářů, v armádě skavenů jako jednotka stokových běžců."
          },
          "unit-al-muktars-desert-dogs": {
            "name": "Pouštní psi Al Muktara",
            "countsAsText": "Zabere místo omezené jízdní jednotky nebo vozu armády s nejvyšší cenou. V armádě trpaslíků se počítá jako jednotka hraničářů, v armádě skavenů jako jednotka stokových běžců."
          },
          "unit-oglah-khans-wolfboyz": {
            "name": "Vlčí kluci Oglaha Khana",
            "countsAsText": "Zabere místo omezené jízdní jednotky nebo vozu armády s nejvyšší cenou. V armádě skavenů se počítá jako jednotka stokových běžců."
          },
          "unit-tichi-huichis-raiders": {
            "name": "Nájezdníci Tichi-Huichiho",
            "countsAsText": "Zabere místo omezené jízdní jednotky nebo vozu armády s nejvyšší cenou. V armádě trpaslíků se počítá jako jednotka hraničářů."
          },
          "unit-birdmen-of-catrazza": {
            "name": "Ptačí muži z Catrazzy",
            "countsAsText": "Zabere místo jedné omezené létající jednotky o třech stojanech v armádě (podle volby hráče); pokud žádná není, najmutí nic neomezuje."
          },
          "unit-bronzinos-galloper-guns": {
            "name": "Bronzinova jízdní děla",
            "countsAsText": "Zabere místo dělostřelecké jednotky armády s nejvyšší cenou."
          },
          "char-asarnil-the-dragonlord": {
            "name": "Asarnil, Dračí pán",
            "countsAsText": "Zabere místo jednoho hrdiny jakéhokoli typu a omezeného monstrózního nosiče armády s nejvyšší cenou, který působí hrůzu."
          },
          "char-gotrek-and-felix": {
            "name": "Gotrek a Felix",
            "countsAsText": "Zabere místo jednoho hrdiny jakéhokoli typu."
          },
          "char-the-witch-hunters": {
            "name": "Lovci čarodějnic",
            "countsAsText": "Zabere místo jednoho hrdiny jakéhokoli typu."
          }
        },
        "rules": {
          "for-hire": {
            "title": "K najmutí",
            "summary": "Armáda smí najmout nejvýše jeden proslulý regiment na každých celých 1000 bodů, vybraný podle tabulky spojenců. Každá najatá jednotka zabere místo typu jednotky uvedeného u jejího najímání."
          },
          "led-by-the-hero": {
            "title": "Vedeni hrdinou",
            "summary": "Regimenty (včetně dělostřelectva a hrdinů) stojí o 10 bodů více než odpovídající běžné jednotky; body navíc už jsou v uvedené ceně. Jeden stojan má navíc celkem +1 útok (ne na stojan), který v profilu není. Najaté jednotky a hrdinové nesmějí nést magické předměty."
          },
          "independent-and-exclusive": {
            "title": "Nezávislí a výjimeční",
            "summary": "Regimenty ignorují rasová pravidla armády, ke které se přidají, dobrá i špatná. Velí se jim a spojují se do brigád bez postihů, ale když jsou v brigádě s běžnými jednotkami, hází se za ně přehmat zvlášť. Spřátelení čarodějové na ně nemohou cílit a nezískávají nic ze spřátelených kouzel ani efektů, včetně plošných. Každý regiment smí být v armádě jen jednou; pokud oba hráči najmou tentýž, o tom, kdo má ten pravý, rozhodne pro zábavu hod kostkou."
          },
          "pikemen": {
            "title": "Pikenýři",
            "summary": "Mají podstavec krátkou hranou dopředu jako jízda, nesmějí vstoupit do hustého terénu (ani zčásti) a jsou bránění, jen když bojují dopředu na vyvýšeném terénu nebo za nízkou překážkou. Nepřátelé nedostávají bonus za zteč do jejich čela a pikenýři sami také ne. Podporovat a být podporováni mohou jen jinými pikenýři; jinak se počítají jako pěchota."
          },
          "dense-terrain": {
            "title": "Hustý terén",
            "summary": "Žádný postih k velení za hustý terén."
          },
          "throwing-weapons": {
            "title": "Vrhací zbraně",
            "summary": "Dostřel je jen 15 cm, s výhledem 360 stupňů pro uhýbání a střelbu (i na útočící při zteči). Ke zteči jednotka stále potřebuje přímou viditelnost z přední hrany."
          },
          "undead": {
            "title": "Nemrtví",
            "summary": "Nikdy nejedná z iniciativy a ve fázi velení se pohybuje jen na rozkaz. Ignoruje postih −1 k velení za nepřítele do 20 cm i postih −1 v boji proti děsivým jednotkám a nikdy nemůže být zmatena."
          },
          "repeating-crossbows": {
            "title": "Opakovací kuše",
            "summary": "Střílí jednou do 30 cm a dvakrát do 15 cm (jednotka o třech stojanech má 6 útoků do 15 cm, 3 dál). Na útočící při zteči střílí 1 útokem na stojan bez ohledu na vzdálenost."
          },
          "pistols": {
            "title": "Pistole",
            "summary": "Dostřel je jen 15 cm, s výhledem 360 stupňů pro uhýbání a střelbu (i na útočící při zteči). Ke zteči jednotka stále potřebuje přímou viditelnost z přední hrany."
          },
          "ogres": {
            "title": "Zlobři",
            "summary": "Pokud by jednotka zlobrů mohla na začátku fáze velení využít iniciativu ke zteči na nepřátelskou jednotku lidí, musí tak automaticky učinit (ne proti trpaslíkům, elfům a podobně)."
          },
          "light-cavalry": {
            "title": "Lehká jízda",
            "summary": "Dostřel je jen 15 cm, s výhledem 360 stupňů pro uhýbání a střelbu (i na útočící při zteči). Ke zteči jednotka stále potřebuje přímou viditelnost z přední hrany."
          },
          "birdmen": {
            "title": "Ptačí muži",
            "summary": "Ptačí muži létají a stále střílejí z kuší, ale může je pronásledovat jakýkoli typ nepřítele. Mají podstavec dlouhou hranou dopředu jako jiná pěchota."
          },
          "galloper-guns": {
            "title": "Jízdní děla",
            "summary": "Lehké dělostřelectvo, které se pohybuje 20 cm a střílí podle pravidel pro děla (odraz, bez hodu na zbroj, menší krytí) s dostřelem jen 40 cm. Na útočící při zteči smějí jako obvykle střílet kartáčem."
          },
          "dragons": {
            "title": "Draci",
            "summary": "Asarnil jede na drakovi: létá (pohyb jezdce 100 cm) a jeho +3 útoky už jsou v profilu. Chrlí oheň (20 cm, 3 útoky), pokud je připojen k jednotce, která není v boji, a Asarnil působí hrůzu."
          }
        }
      }
    }
  }
};
