import type { BestiaryEntry } from '../types/guide';

/**
 * Complete 302-Entry Final Fantasy V Pixel Remaster Bestiary (#001 Goblin -> #302 Final Void Avatar).
 * 228 standard enemies (#001-#228) + 74 bosses/special encounters (#229-#302).
 * Cross-verified against GCGX PR datamine, Vorxu PR Bestiary, Jinsoku PR tables, and GameFAQs (mynockx).
 * Note: In Pixel Remaster, Bestiary completion is stored in a shared file across save slots.
 */
export const BESTIARY: readonly BestiaryEntry[] = [
  {
    "no": "001",
    "id": "bestiary-001",
    "name": "Goblin",
    "level": 6,
    "hp": "16",
    "exp": 10,
    "gil": 20,
    "abp": 0,
    "locations": "Tycoon Meteorite, World 1 & World 3 Overworld, Fork Tower (White Tower), Sunken Tower of Walse",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Petrify, Toad, Mini, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Leather Cap",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Goblin Punch.",
    "world": 1,
    "blueMagic": "Goblin Punch"
  },
  {
    "no": "002",
    "id": "bestiary-002",
    "name": "Steel Bat",
    "level": 2,
    "hp": "20",
    "exp": 9,
    "gil": 20,
    "abp": 1,
    "locations": "Pirates' Hideout Cave (1F-3F)",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Vampire.",
    "world": 1,
    "blueMagic": "Vampire"
  },
  {
    "no": "003",
    "id": "bestiary-003",
    "name": "Devil Crab",
    "level": 3,
    "hp": "16",
    "exp": 7,
    "gil": 20,
    "abp": 1,
    "locations": "Pirates' Hideout Cave (1F)",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "004",
    "id": "bestiary-004",
    "name": "Stroper",
    "level": 3,
    "hp": "20",
    "exp": 8,
    "gil": 20,
    "abp": 1,
    "locations": "Pirates' Hideout Cave (2F-3F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "005",
    "id": "bestiary-005",
    "name": "Killer Bee",
    "level": 1,
    "hp": "20",
    "exp": 15,
    "gil": 20,
    "abp": 1,
    "locations": "Outside Wind Shrine, World 1 & World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "006",
    "id": "bestiary-006",
    "name": "Nutkin",
    "level": 1,
    "hp": "20",
    "exp": 10,
    "gil": 20,
    "abp": 2,
    "locations": "World 1 & World 3 Overworld, Jachol Cave (B1, B2)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Regen. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "007",
    "id": "bestiary-007",
    "name": "Stray Cat",
    "level": 2,
    "hp": "20",
    "exp": 15,
    "gil": 20,
    "abp": 1,
    "locations": "Outside Wind Shrine, World 1 & World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "008",
    "id": "bestiary-008",
    "name": "Black Goblin",
    "level": 7,
    "hp": "20",
    "exp": 20,
    "gil": 21,
    "abp": 1,
    "locations": "Wind Shrine (2F-4F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Leather Shoes",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Goblin Punch.",
    "world": 1,
    "blueMagic": "Goblin Punch"
  },
  {
    "no": "009",
    "id": "bestiary-009",
    "name": "White Serpent",
    "level": 4,
    "hp": "25",
    "exp": 20,
    "gil": 24,
    "abp": 1,
    "locations": "Wind Shrine (2F-4F)",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "010",
    "id": "bestiary-010",
    "name": "Moldwynd",
    "level": 1,
    "hp": "20",
    "exp": 20,
    "gil": 27,
    "abp": 1,
    "locations": "Wind Shrine (2F-4F), Sunken Tower of Walse",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Wind; Nullifies: Earth",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Aero.",
    "world": 1,
    "blueMagic": "Aero"
  },
  {
    "no": "011",
    "id": "bestiary-011",
    "name": "Mani Wizard",
    "level": 5,
    "hp": "20",
    "exp": 20,
    "gil": 30,
    "abp": 2,
    "locations": "Wind Shrine (3F, 4F), Fork Tower — Black Tower (2F-8F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Rod",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "012",
    "id": "bestiary-012",
    "name": "Skeleton",
    "level": 10,
    "hp": "70",
    "exp": 38,
    "gil": 57,
    "abp": 1,
    "locations": "Ship Graveyard (Sunken Shipwreck)",
    "weaknesses": "Fire, Holy",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "Berserk, Slow, Stop",
    "drops": [
      {
        "item": "Dagger",
        "kind": "drop"
      }
    ],
    "notes": "Ship Graveyard — locks permanently upon World 1 -> World 2 Meteor Warp.",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Ship Graveyard — locks permanently upon World 1 -> World 2 Meteor Warp."
  },
  {
    "no": "013",
    "id": "bestiary-013",
    "name": "Calcruthl",
    "level": 10,
    "hp": "75",
    "exp": 38,
    "gil": 60,
    "abp": 2,
    "locations": "Ship Graveyard (Sunken Shipwreck)",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water; Nullifies: Fire",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Transfusion (Control).",
    "world": 1,
    "blueMagic": "Transfusion (Control)",
    "isMissable": true,
    "missableCutoff": "Ship Graveyard — locks permanently upon World 1 -> World 2 Meteor Warp."
  },
  {
    "no": "014",
    "id": "bestiary-014",
    "name": "Undead Husk",
    "level": 11,
    "hp": "130",
    "exp": 46,
    "gil": 63,
    "abp": 3,
    "locations": "Ship Graveyard (Sunken Shipwreck)",
    "weaknesses": "Lightning, Wind",
    "elementalResistances": "Absorbs: Earth",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Ship Graveyard — locks permanently upon World 1 -> World 2 Meteor Warp.",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Ship Graveyard — locks permanently upon World 1 -> World 2 Meteor Warp."
  },
  {
    "no": "015",
    "id": "bestiary-015",
    "name": "Mindflusher",
    "level": 11,
    "hp": "90",
    "exp": 46,
    "gil": 66,
    "abp": 1,
    "locations": "Ship Graveyard (Sunken Shipwreck)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO",
    "drops": [
      {
        "item": "Flame Scroll",
        "kind": "drop"
      }
    ],
    "notes": "Ship Graveyard — locks permanently upon World 1 -> World 2 Meteor Warp.",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Ship Graveyard — locks permanently upon World 1 -> World 2 Meteor Warp."
  },
  {
    "no": "016",
    "id": "bestiary-016",
    "name": "Gatling",
    "level": 7,
    "hp": "80",
    "exp": 30,
    "gil": 42,
    "abp": 1,
    "locations": "Outside Carwen, World 1 & World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Gold Needle",
        "kind": "steal"
      },
      {
        "item": "Gold Needle",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "017",
    "id": "bestiary-017",
    "name": "Big Horn",
    "level": 8,
    "hp": "90",
    "exp": 40,
    "gil": 50,
    "abp": 1,
    "locations": "Outside Torna Canal, World 1 & World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "018",
    "id": "bestiary-018",
    "name": "Tatou",
    "level": 8,
    "hp": "100",
    "exp": 50,
    "gil": 70,
    "abp": 1,
    "locations": "Outside Carwen, World 1 & World 3 Overworld",
    "weaknesses": "Ice, Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Tent",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "019",
    "id": "bestiary-019",
    "name": "Bandersnatch",
    "level": 9,
    "hp": "120",
    "exp": 60,
    "gil": 100,
    "abp": 3,
    "locations": "Outside Torna Canal, World 1 & World 3 Overworld, Fork Tower — White Tower (3F-7F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "020",
    "id": "bestiary-020",
    "name": "Garula",
    "level": 9,
    "hp": "500",
    "exp": 0,
    "gil": 0,
    "abp": 5,
    "locations": "West of Carwen, World 1 & World 3 Overworld",
    "weaknesses": "Fire, Ice, Lightning, Earth, Water, Poison, Holy, Wind",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Maiden's Kiss",
        "kind": "steal"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "021",
    "id": "bestiary-021",
    "name": "Rock Slug",
    "level": 11,
    "hp": "120",
    "exp": 46,
    "gil": 69,
    "abp": 1,
    "locations": "North Mountain — Entrance, North Mountain (Mountaintop)",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "022",
    "id": "bestiary-022",
    "name": "Gaelicat",
    "level": 12,
    "hp": "100",
    "exp": 55,
    "gil": 72,
    "abp": 2,
    "locations": "North Mountain — Entrance",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "023",
    "id": "bestiary-023",
    "name": "Cockatrice",
    "level": 12,
    "hp": "100",
    "exp": 55,
    "gil": 75,
    "abp": 1,
    "locations": "North Mountain — Before Rest Area, North Mountain (Mountaintop)",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Holy",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Gold Needle",
        "kind": "steal"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "024",
    "id": "bestiary-024",
    "name": "Headstone",
    "level": 12,
    "hp": "50",
    "exp": 55,
    "gil": 78,
    "abp": 2,
    "locations": "North Mountain — Before Rest Area, North Mountain (Mountaintop)",
    "weaknesses": "Lightning",
    "elementalResistances": "Nullifies: Fire, Ice, Earth, Water, Poison, Wind",
    "statusVulnerabilities": "KO, Darkness, Slow, Stop",
    "drops": [
      {
        "item": "Silver Specs",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      }
    ],
    "notes": "Blue Magic source: Flash.",
    "world": 1,
    "blueMagic": "Flash"
  },
  {
    "no": "025",
    "id": "bestiary-025",
    "name": "Elf Toad",
    "level": 13,
    "hp": "160",
    "exp": 65,
    "gil": 81,
    "abp": 1,
    "locations": "Castle Walse, Tower of Walse (2F, 7F), Water Tower (2F-4F), Sunken Tower of Walse",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Pond's Chorus.",
    "world": 1,
    "blueMagic": "Pond's Chorus"
  },
  {
    "no": "026",
    "id": "bestiary-026",
    "name": "Ice Soldier",
    "level": 13,
    "hp": "160",
    "exp": 65,
    "gil": 84,
    "abp": 1,
    "locations": "Tower of Walse (1F-3F, 5F, 6F, 8F, 9F), Castle Walse Water Tower (1F-4F)",
    "weaknesses": "Fire",
    "elementalResistances": "Absorbs: Ice",
    "statusVulnerabilities": "KO, Petrify, Mini, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Mythril Sword",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Long Sword",
        "kind": "drop"
      }
    ],
    "notes": "Spawns in both Castle Walse (Water Tower) and Tower of Walse (including 1F; reported floor rates: Tower of Walse 2F 65%, 3F/5F/6F/9F 35%, 8F 23%; Castle Walse Water Tower 1F–4F 65% each). Get this entry in the castle’s Water Tower to avoid the main tower’s earlier cutoff after Garula.",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Castle Walse / Tower of Walse — locks upon World 1 -> World 2 Meteor Warp."
  },
  {
    "no": "027",
    "id": "bestiary-027",
    "name": "Ricard Mage",
    "level": 10,
    "hp": "100",
    "exp": 75,
    "gil": 87,
    "abp": 3,
    "locations": "Tower of Walse (2F-9F), Fork Tower — Black Tower (3F-7F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Mini, Silence, Darkness, Poison, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Rod",
        "kind": "steal"
      },
      {
        "item": "Flame Rod",
        "kind": "drop"
      }
    ],
    "notes": "Tower of Walse (last chance: World 3 Fork Tower before defeating both bosses).",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Tower of Walse (last chance: World 3 Fork Tower before defeating both bosses)."
  },
  {
    "no": "028",
    "id": "bestiary-028",
    "name": "Wyvern",
    "level": 14,
    "hp": "200",
    "exp": 160,
    "gil": 90,
    "abp": 2,
    "locations": "Tower of Walse (3F-8F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Mythril Knife",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Tower of Walse — locks permanently once the tower sinks after Garula.",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Tower of Walse — locks permanently once the tower sinks after Garula."
  },
  {
    "no": "029",
    "id": "bestiary-029",
    "name": "Pas de Seul",
    "level": 14,
    "hp": "280",
    "exp": 100,
    "gil": 93,
    "abp": 1,
    "locations": "Tower of Walse (3F-9F)",
    "weaknesses": "Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      }
    ],
    "notes": "Tower of Walse — locks permanently once the tower sinks after Garula.",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Tower of Walse — locks permanently once the tower sinks after Garula."
  },
  {
    "no": "030",
    "id": "bestiary-030",
    "name": "Jackanapes",
    "level": 20,
    "hp": "666",
    "exp": 0,
    "gil": 1,
    "abp": 0,
    "locations": "Castle Walse (B1), World 2 Dark Castle, Sunken Tower of Walse",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Fire, Ice, Lightning, Earth, Water, Poison, Holy, Wind",
    "statusVulnerabilities": "Slow",
    "drops": [
      {
        "item": "Speed Shake",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Moon Flute (counter).",
    "world": 1,
    "blueMagic": "Moon Flute (counter)",
    "isRare": true,
    "rareRate": "Rare ambush in Castle Walse B1 & Sunken Tower of Walse"
  },
  {
    "no": "031",
    "id": "bestiary-031",
    "name": "Aegir",
    "level": 14,
    "hp": "180",
    "exp": 120,
    "gil": 99,
    "abp": 1,
    "locations": "Outside Karnak, World 1 & World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "032",
    "id": "bestiary-032",
    "name": "Zu",
    "level": 15,
    "hp": "850",
    "exp": 360,
    "gil": 150,
    "abp": 1,
    "locations": "Outside Karnak, World 1 & World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "033",
    "id": "bestiary-033",
    "name": "Wild Nakk",
    "level": 15,
    "hp": "95",
    "exp": 70,
    "gil": 125,
    "abp": 1,
    "locations": "Karnak Forest, World 1 & World 3 Overworld, Sunken Tower of Walse",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      }
    ],
    "notes": "Blue Magic source: ???.",
    "world": 1,
    "blueMagic": "???"
  },
  {
    "no": "034",
    "id": "bestiary-034",
    "name": "Grass Tortoise",
    "level": 15,
    "hp": "250",
    "exp": 230,
    "gil": 100,
    "abp": 1,
    "locations": "Outside Karnak, World 1 & World 3 Overworld",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Turtle Shell",
        "kind": "steal"
      },
      {
        "item": "Turtle Shell",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "035",
    "id": "bestiary-035",
    "name": "Silent Bee",
    "level": 16,
    "hp": "220",
    "exp": 120,
    "gil": 111,
    "abp": 1,
    "locations": "Outside Library of the Ancients, World 1 & World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Gold Needle",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "036",
    "id": "bestiary-036",
    "name": "Mythril Dragon",
    "level": 16,
    "hp": "600",
    "exp": 270,
    "gil": 114,
    "abp": 2,
    "locations": "Outside Library of the Ancients, World 1 & World 3 Overworld, Final Dimensional Void",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Mythril Armor",
        "kind": "steal"
      },
      {
        "item": "Mythril Gloves",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Transfusion.",
    "world": 1,
    "blueMagic": "Transfusion"
  },
  {
    "no": "037",
    "id": "bestiary-037",
    "name": "Crew Dust",
    "level": 17,
    "hp": "240",
    "exp": 130,
    "gil": 120,
    "abp": 2,
    "locations": "Fire-Powered Ship (Engine Room), Sunken Tower of Walse",
    "weaknesses": "Ice, Water, Wind",
    "elementalResistances": "Nullifies: Fire, Lightning, Earth, Poison, Holy",
    "statusVulnerabilities": "Darkness",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Eye Drops",
        "kind": "steal"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Flash.",
    "world": 1,
    "blueMagic": "Flash"
  },
  {
    "no": "038",
    "id": "bestiary-038",
    "name": "Poltergeist",
    "level": 17,
    "hp": "240",
    "exp": 135,
    "gil": 123,
    "abp": 2,
    "locations": "Fire-Powered Ship (Engine Room)",
    "weaknesses": "Water, Wind",
    "elementalResistances": "Absorbs: Ice; Nullifies: Fire, Lightning, Earth, Poison, Holy",
    "statusVulnerabilities": "None",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "039",
    "id": "bestiary-039",
    "name": "Defeater",
    "level": 18,
    "hp": "260",
    "exp": 150,
    "gil": 129,
    "abp": 1,
    "locations": "Fire-Powered Ship (Engine Room)",
    "weaknesses": "Ice",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Speed Shake",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Aero (Control).",
    "world": 1,
    "blueMagic": "Aero (Control)"
  },
  {
    "no": "040",
    "id": "bestiary-040",
    "name": "Motor Trap",
    "level": 17,
    "hp": "240",
    "exp": 150,
    "gil": 126,
    "abp": 1,
    "locations": "Fire-Powered Ship",
    "weaknesses": "Lightning",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Silence, Berserk, Slow, Stop",
    "drops": [
      {
        "item": "Ether",
        "kind": "steal"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Missile (Control) · Self-Destruct (counter).",
    "world": 1,
    "blueMagic": "Missile (Control) · Self-Destruct (counter)"
  },
  {
    "no": "041",
    "id": "bestiary-041",
    "name": "Sergeant",
    "level": 0,
    "hp": "400",
    "exp": 160,
    "gil": 132,
    "abp": 3,
    "locations": "Karnak Castle (Queen's Chamber, B1-B3, 1F, 2F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Silver Plate",
        "kind": "drop"
      }
    ],
    "notes": "At Lv. 0, all level-based Blue Magic works on this enemy. In the exit fight, defeat the three Cur Nakks first to bring out Iron Claw (#238).",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Karnak Castle 10-minute escape — locks permanently once castle explodes."
  },
  {
    "no": "042",
    "id": "bestiary-042",
    "name": "Sorcerer",
    "level": 18,
    "hp": "350",
    "exp": 180,
    "gil": 138,
    "abp": 3,
    "locations": "Karnak Castle",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Mage Masher",
        "kind": "steal"
      },
      {
        "item": "Gaia Gear",
        "kind": "steal"
      },
      {
        "item": "Ether",
        "kind": "drop"
      }
    ],
    "notes": "Karnak Castle 10-minute escape — locks permanently once castle explodes.",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Karnak Castle 10-minute escape — locks permanently once castle explodes."
  },
  {
    "no": "043",
    "id": "bestiary-043",
    "name": "Cur Nakk",
    "level": 19,
    "hp": "140",
    "exp": 140,
    "gil": 141,
    "abp": 2,
    "locations": "Karnak Castle (Queen's Chamber, B1-B3, 1F, 2F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      }
    ],
    "notes": "Karnak Castle 10-minute escape — locks permanently once castle explodes.",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Karnak Castle 10-minute escape — locks permanently once castle explodes."
  },
  {
    "no": "044",
    "id": "bestiary-044",
    "name": "Gigas",
    "level": 19,
    "hp": "760",
    "exp": 350,
    "gil": 144,
    "abp": 3,
    "locations": "Karnak Castle",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Wind",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Goliath Tonic",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Aera · Aero (counter).",
    "world": 1,
    "blueMagic": "Aera · Aero (counter)",
    "isMissable": true,
    "missableCutoff": "Karnak Castle 10-minute escape — locks permanently once castle explodes."
  },
  {
    "no": "045",
    "id": "bestiary-045",
    "name": "Page 32",
    "level": 19,
    "hp": "480",
    "exp": 180,
    "gil": 147,
    "abp": 1,
    "locations": "Library of the Ancients (Passage, B1-B4)",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "Darkness, Slow",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Green Beret",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Aera.",
    "world": 1,
    "blueMagic": "Aera",
    "isMissable": true,
    "missableCutoff": "Library of the Ancients — locks permanently in World 3 after Pyramid of Moore Tablet #1."
  },
  {
    "no": "046",
    "id": "bestiary-046",
    "name": "Page 64",
    "level": 20,
    "hp": "500",
    "exp": 200,
    "gil": 150,
    "abp": 1,
    "locations": "Library of the Ancients (Passage, B1-B4)",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "Darkness, Slow",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Silver Specs",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Level 5 Death.",
    "world": 1,
    "blueMagic": "Level 5 Death",
    "isMissable": true,
    "missableCutoff": "Library of the Ancients — locks permanently in World 3 after Pyramid of Moore Tablet #1."
  },
  {
    "no": "047",
    "id": "bestiary-047",
    "name": "Page 128",
    "level": 20,
    "hp": "700",
    "exp": 190,
    "gil": 153,
    "abp": 1,
    "locations": "Library of the Ancients (Passage, B2-B4)",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "Darkness, Slow",
    "drops": [
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Library of the Ancients — locks permanently in World 3 after Pyramid of Moore Tablet #1.",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Library of the Ancients — locks permanently in World 3 after Pyramid of Moore Tablet #1."
  },
  {
    "no": "048",
    "id": "bestiary-048",
    "name": "Page 256",
    "level": 21,
    "hp": "900",
    "exp": 210,
    "gil": 156,
    "abp": 2,
    "locations": "Library of the Ancients (B4)",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "Darkness, Slow",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Ninja Suit",
        "kind": "steal"
      },
      {
        "item": "Mythril Shield",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Moon Flute · Off-Guard (Control).",
    "world": 1,
    "blueMagic": "Moon Flute · Off-Guard (Control)",
    "isMissable": true,
    "missableCutoff": "Library of the Ancients — locks permanently in World 3 after Pyramid of Moore Tablet #1."
  },
  {
    "no": "049",
    "id": "bestiary-049",
    "name": "Bomb",
    "level": 21,
    "hp": "440",
    "exp": 230,
    "gil": 162,
    "abp": 2,
    "locations": "Jachol Area, World 1 Overworld, Sunken Tower of Walse",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Self-Destruct.",
    "world": 1,
    "blueMagic": "Self-Destruct"
  },
  {
    "no": "050",
    "id": "bestiary-050",
    "name": "Doublizard",
    "level": 21,
    "hp": "700",
    "exp": 260,
    "gil": 165,
    "abp": 1,
    "locations": "Crescent Overworld, World 1 Overworld",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "051",
    "id": "bestiary-051",
    "name": "Bio Soldier",
    "level": 18,
    "hp": "540",
    "exp": 320,
    "gil": 168,
    "abp": 2,
    "locations": "Crescent Overworld, World 1 & World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "KO, Petrify, Mini, Silence, Darkness, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Battle Axe",
        "kind": "steal"
      },
      {
        "item": "War Hammer",
        "kind": "steal"
      },
      {
        "item": "Antidote",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "052",
    "id": "bestiary-052",
    "name": "Harvester",
    "level": 22,
    "hp": "580",
    "exp": 300,
    "gil": 171,
    "abp": 1,
    "locations": "Crescent Overworld, World 1 Overworld",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Silver Bow",
        "kind": "steal"
      },
      {
        "item": "Death Sickle",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "053",
    "id": "bestiary-053",
    "name": "Black Flame",
    "level": 22,
    "hp": "220",
    "exp": 290,
    "gil": 174,
    "abp": 3,
    "locations": "Crescent Overworld, World 1 Overworld, Sunken Tower of Walse",
    "weaknesses": "Water",
    "elementalResistances": "Absorbs: Earth, Poison, Holy, Wind",
    "statusVulnerabilities": "KO, Silence, Darkness, Poison, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Speed Shake",
        "kind": "steal"
      },
      {
        "item": "Speed Shake",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Dark Spark.",
    "world": 1,
    "blueMagic": "Dark Spark"
  },
  {
    "no": "054",
    "id": "bestiary-054",
    "name": "Stone Golem",
    "level": 22,
    "hp": "1,000",
    "exp": 550,
    "gil": 177,
    "abp": 2,
    "locations": "Forest outside Istory, World 1 Overworld",
    "weaknesses": "Lightning",
    "elementalResistances": "Nullifies: Earth, Poison",
    "statusVulnerabilities": "Silence, Darkness, Sleep, Paralyze, Confuse, Berserk, Slow, Stop",
    "drops": [
      {
        "item": "Gold Needle",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Protect. World 1 overworld (near Istory) — absent from World 3 encounter tables.",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "World 1 overworld (near Istory) — absent from World 3 encounter tables."
  },
  {
    "no": "055",
    "id": "bestiary-055",
    "name": "Mini Dragon",
    "level": 22,
    "hp": "1,000",
    "exp": 900,
    "gil": 180,
    "abp": 3,
    "locations": "Forest outside Istory, World 1 Overworld",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Toad, Slow",
    "drops": [
      {
        "item": "Dragon Fang",
        "kind": "steal"
      }
    ],
    "notes": "World 1 overworld (Istory forest) — absent from World 3 encounter tables.",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "World 1 overworld (Istory forest) — absent from World 3 encounter tables."
  },
  {
    "no": "056",
    "id": "bestiary-056",
    "name": "Prototype",
    "level": 23,
    "hp": "5,000",
    "exp": 2000,
    "gil": 0,
    "abp": 4,
    "locations": "Island southwest of Crescent, World 1 Overworld, Island Shrine, Sunken Tower of Walse",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Petrify, Silence, Darkness, Berserk, Slow",
    "drops": [
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Dark Matter",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Missile · Flame Thrower.",
    "world": 1,
    "blueMagic": "Missile · Flame Thrower",
    "isRare": true,
    "rareRate": "Rare high-DEF machine on SW island near Crescent / Island Shrine / Sunken Walse"
  },
  {
    "no": "057",
    "id": "bestiary-057",
    "name": "Skull Eater",
    "level": 32,
    "hp": "1",
    "exp": 300,
    "gil": 100,
    "abp": 5,
    "locations": "Jachol Cave (B1, B2)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Tent",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1,
    "isRare": true,
    "rareRate": "Rare high-evasion Jachol Cave encounter (5 ABP; kill with 1000 Needles or Gaia)"
  },
  {
    "no": "058",
    "id": "bestiary-058",
    "name": "Dhorme Chimera",
    "level": 23,
    "hp": "1,000",
    "exp": 1000,
    "gil": 186,
    "abp": 3,
    "locations": "Karnak Desert, Final Dimensional Void, Sunken Tower of Walse",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Water",
    "statusVulnerabilities": "Slow",
    "drops": [
      {
        "item": "Trident",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Aqua Breath.",
    "world": 1,
    "blueMagic": "Aqua Breath"
  },
  {
    "no": "059",
    "id": "bestiary-059",
    "name": "Sandboil",
    "level": 23,
    "hp": "420",
    "exp": 260,
    "gil": 189,
    "abp": 2,
    "locations": "Desert of Shifting Sands, World 3 Overworld",
    "weaknesses": "Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "060",
    "id": "bestiary-060",
    "name": "Desert Killer",
    "level": 23,
    "hp": "620",
    "exp": 300,
    "gil": 192,
    "abp": 1,
    "locations": "Desert of Shifting Sands, World 3 Overworld",
    "weaknesses": "Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Antidote",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "061",
    "id": "bestiary-061",
    "name": "Sand Bear",
    "level": 24,
    "hp": "1,000",
    "exp": 360,
    "gil": 195,
    "abp": 1,
    "locations": "Desert of Shifting Sands, World 3 Overworld",
    "weaknesses": "Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Javelin",
        "kind": "steal"
      },
      {
        "item": "Antidote",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "062",
    "id": "bestiary-062",
    "name": "Ra Mage",
    "level": 19,
    "hp": "760",
    "exp": 370,
    "gil": 198,
    "abp": 1,
    "locations": "Ronka Ruins (2F-5F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Mini, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Sage's Surplice",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Ronka Ruins — locks permanently after defeating Archeoaevis (#250).",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Ronka Ruins — locks permanently after defeating Archeoaevis (#250)."
  },
  {
    "no": "063",
    "id": "bestiary-063",
    "name": "Ronkan Knight",
    "level": 24,
    "hp": "860",
    "exp": 380,
    "gil": 201,
    "abp": 2,
    "locations": "Ronka Ruins (2F-5F), Final Dimensional Void — Ruins",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Mini, Silence, Darkness, Sleep, Paralyze, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Power Drink",
        "kind": "steal"
      },
      {
        "item": "Mythril Shield",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "064",
    "id": "bestiary-064",
    "name": "Stone Mask",
    "level": 24,
    "hp": "450",
    "exp": 320,
    "gil": 204,
    "abp": 1,
    "locations": "Ronka Ruins (2F-5F), Final Dimensional Void — Ruins",
    "weaknesses": "Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Confuse, Berserk, Slow, Stop",
    "drops": [
      {
        "item": "Gold Needle",
        "kind": "steal"
      }
    ],
    "notes": "Blue Magic source: Flash (Control).",
    "world": 1,
    "blueMagic": "Flash (Control)"
  },
  {
    "no": "065",
    "id": "bestiary-065",
    "name": "Enchanted Fan",
    "level": 24,
    "hp": "1,000",
    "exp": 470,
    "gil": 207,
    "abp": 1,
    "locations": "Ronka Ruins (2F-5F), Final Dimensional Void — Ruins, Sunken Tower of Walse",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Wind",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Dark Bow",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Aera · White Wind.",
    "world": 1,
    "blueMagic": "Aera · White Wind"
  },
  {
    "no": "066",
    "id": "bestiary-066",
    "name": "Lamia",
    "level": 24,
    "hp": "900",
    "exp": 490,
    "gil": 210,
    "abp": 1,
    "locations": "Ronka Ruins (3F-5F), Final Dimensional Void — Ruins",
    "weaknesses": "Ice",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "KO, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Maiden's Kiss",
        "kind": "steal"
      },
      {
        "item": "Lamia's Tiara",
        "kind": "steal"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1
  },
  {
    "no": "067",
    "id": "bestiary-067",
    "name": "Archeotoad",
    "level": 25,
    "hp": "800",
    "exp": 390,
    "gil": 213,
    "abp": 2,
    "locations": "Ronka Ruins (4F, 5F), Final Dimensional Void — Ruins",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      }
    ],
    "notes": "Blue Magic source: Pond's Chorus.",
    "world": 1,
    "blueMagic": "Pond's Chorus"
  },
  {
    "no": "068",
    "id": "bestiary-068",
    "name": "Hydra",
    "level": 25,
    "hp": "2,000",
    "exp": 1800,
    "gil": 216,
    "abp": 2,
    "locations": "Ronka Ruins (4F, 5F)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Lightning",
    "statusVulnerabilities": "KO, Silence, Darkness, Poison, Sleep, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Dragon Fang",
        "kind": "drop"
      }
    ],
    "notes": "Ronka Ruins — locks permanently after defeating Archeoaevis (#250).",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Ronka Ruins — locks permanently after defeating Archeoaevis (#250)."
  },
  {
    "no": "069",
    "id": "bestiary-069",
    "name": "Ghidra",
    "level": 26,
    "hp": "3,000",
    "exp": 3108,
    "gil": 219,
    "abp": 4,
    "locations": "Ronka Ruins (4F, 5F), Final Dimensional Void — Ruins",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Ice, Lightning, Earth, Water, Poison, Wind",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Paralyze, Berserk, Slow, Old",
    "drops": [
      {
        "item": "Killer Bow",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Reflect. Blue Magic source: Level 4 Graviga (on death).",
    "world": 1,
    "blueMagic": "Level 4 Graviga (on death)"
  },
  {
    "no": "070",
    "id": "bestiary-070",
    "name": "Pao",
    "level": 27,
    "hp": "500",
    "exp": 0,
    "gil": 0,
    "abp": 1,
    "locations": "Deserted Island, World 2 Overworld",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Tent",
        "kind": "drop"
      }
    ],
    "notes": "World 2 Deserted Island — locks permanently upon leaving island / World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 Deserted Island — locks permanently upon leaving island / World 2 -> World 3."
  },
  {
    "no": "071",
    "id": "bestiary-071",
    "name": "Tarantula",
    "level": 27,
    "hp": "200",
    "exp": 88,
    "gil": 231,
    "abp": 1,
    "locations": "World 2 Dark Castle (B2, B3)",
    "weaknesses": "Ice",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "World 2 Dark Castle illusion basement (1st visit) — locks once illusion lifts.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 Dark Castle illusion basement (1st visit) — locks once illusion lifts."
  },
  {
    "no": "072",
    "id": "bestiary-072",
    "name": "Shell Bear",
    "level": 27,
    "hp": "380",
    "exp": 89,
    "gil": 334,
    "abp": 1,
    "locations": "World 2 Dark Castle (B2, B3)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Spear",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Rare steal: missable Spear (illusion basement only!).",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 Dark Castle illusion basement (1st visit) — also rare steal missable Spear!"
  },
  {
    "no": "073",
    "id": "bestiary-073",
    "name": "Devilfish",
    "level": 26,
    "hp": "600",
    "exp": 330,
    "gil": 222,
    "abp": 1,
    "locations": "Outside World 2 Dark Castle, World 2 Overworld",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Ether",
        "kind": "steal"
      }
    ],
    "notes": "Blue Magic source: Transfusion (Control).",
    "world": 2,
    "blueMagic": "Transfusion (Control)",
    "isMissable": true,
    "missableCutoff": "World 2 overworld (outside Dark Castle) — locks at World 2 -> World 3."
  },
  {
    "no": "074",
    "id": "bestiary-074",
    "name": "Treant",
    "level": 26,
    "hp": "700",
    "exp": 330,
    "gil": 225,
    "abp": 1,
    "locations": "Outside World 2 Dark Castle, World 2 Overworld, Sunken Tower of Walse",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Death Claw.",
    "world": 2,
    "blueMagic": "Death Claw"
  },
  {
    "no": "075",
    "id": "bestiary-075",
    "name": "Strapparer",
    "level": 26,
    "hp": "600",
    "exp": 330,
    "gil": 228,
    "abp": 1,
    "locations": "Outside World 2 Dark Castle, World 2 Overworld",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Fire",
    "statusVulnerabilities": "Slow, Stop",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      }
    ],
    "notes": "Blue Magic source: Dark Spark · Death Claw (Control).",
    "world": 2,
    "blueMagic": "Dark Spark · Death Claw (Control)",
    "isMissable": true,
    "missableCutoff": "World 2 overworld (outside Dark Castle) — locks at World 2 -> World 3."
  },
  {
    "no": "076",
    "id": "bestiary-076",
    "name": "Merrow",
    "level": 25,
    "hp": "400",
    "exp": 300,
    "gil": 200,
    "abp": 1,
    "locations": "Big Bridge",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Big Bridge (World 2) — one-time story bridge; locks after Gilgamesh #2.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "Big Bridge (World 2) — one-time story bridge; locks after Gilgamesh #2."
  },
  {
    "no": "077",
    "id": "bestiary-077",
    "name": "Flying Killer",
    "level": 26,
    "hp": "300",
    "exp": 300,
    "gil": 200,
    "abp": 1,
    "locations": "Big Bridge",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Antidote",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Big Bridge (World 2) — one-time story bridge; locks after Gilgamesh #2.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "Big Bridge (World 2) — one-time story bridge; locks after Gilgamesh #2."
  },
  {
    "no": "078",
    "id": "bestiary-078",
    "name": "Little Chariot",
    "level": 8,
    "hp": "480",
    "exp": 300,
    "gil": 200,
    "abp": 1,
    "locations": "Big Bridge",
    "weaknesses": "Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Berserk, Slow, Stop",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Big Bridge (World 2) — one-time story bridge; locks after Gilgamesh #2.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "Big Bridge (World 2) — one-time story bridge; locks after Gilgamesh #2."
  },
  {
    "no": "079",
    "id": "bestiary-079",
    "name": "Neo Garula",
    "level": 27,
    "hp": "980",
    "exp": 300,
    "gil": 500,
    "abp": 1,
    "locations": "Big Bridge",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Lightning",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Water Scroll",
        "kind": "drop"
      }
    ],
    "notes": "Big Bridge (World 2) — one-time story bridge; locks after Gilgamesh #2.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "Big Bridge (World 2) — one-time story bridge; locks after Gilgamesh #2."
  },
  {
    "no": "080",
    "id": "bestiary-080",
    "name": "Tunneller",
    "level": 27,
    "hp": "1,000",
    "exp": 353,
    "gil": 237,
    "abp": 1,
    "locations": "Outside Regole (World 2)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Darkness, Poison, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Phoenix Down",
        "kind": "steal"
      },
      {
        "item": "Ether",
        "kind": "drop"
      }
    ],
    "notes": "World 2 overworld (Regole/Gloceana) — locks at World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 overworld (Regole/Gloceana) — locks at World 2 -> World 3."
  },
  {
    "no": "081",
    "id": "bestiary-081",
    "name": "Birostris",
    "level": 27,
    "hp": "1,000",
    "exp": 353,
    "gil": 240,
    "abp": 1,
    "locations": "Outside Regole (World 2), World 2 Overworld, Sunken Tower of Walse",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Water",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Transfusion.",
    "world": 2,
    "blueMagic": "Transfusion"
  },
  {
    "no": "082",
    "id": "bestiary-082",
    "name": "Fairy Orc",
    "level": 28,
    "hp": "1,000",
    "exp": 385,
    "gil": 243,
    "abp": 2,
    "locations": "Outside Regole (World 2), World 2 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Holy; Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Holy Water",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. World 2 overworld (Regole/Gloceana) — locks at World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 overworld (Regole/Gloceana) — locks at World 2 -> World 3."
  },
  {
    "no": "083",
    "id": "bestiary-083",
    "name": "Devourer",
    "level": 28,
    "hp": "1,000",
    "exp": 385,
    "gil": 246,
    "abp": 2,
    "locations": "Outside Regole (World 2), World 2 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Lightning",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      }
    ],
    "notes": "World 2 overworld (Regole/Gloceana) — locks at World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 overworld (Regole/Gloceana) — locks at World 2 -> World 3."
  },
  {
    "no": "084",
    "id": "bestiary-084",
    "name": "Mandrake",
    "level": 28,
    "hp": "1,000",
    "exp": 385,
    "gil": 249,
    "abp": 1,
    "locations": "Outside Regole (World 2), World 2 Overworld",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Eye Drops",
        "kind": "steal"
      },
      {
        "item": "Antidote",
        "kind": "steal"
      }
    ],
    "notes": "World 2 overworld (Regole/Gloceana) — locks at World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 overworld (Regole/Gloceana) — locks at World 2 -> World 3."
  },
  {
    "no": "085",
    "id": "bestiary-085",
    "name": "Kuza Beast",
    "level": 28,
    "hp": "5,000",
    "exp": 1000,
    "gil": 1000,
    "abp": 5,
    "locations": "Outside Kuza Castle, World 2 Overworld",
    "weaknesses": "Wind",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Confuse, Berserk, Slow, Stop",
    "drops": [
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: ???.",
    "world": 2,
    "blueMagic": "???",
    "isMissable": true,
    "missableCutoff": "World 2 overworld (outside Kuza Castle) — locks at World 2 -> World 3."
  },
  {
    "no": "086",
    "id": "bestiary-086",
    "name": "Shield Dragon",
    "level": 29,
    "hp": "19,999",
    "exp": 10000,
    "gil": 1000,
    "abp": 5,
    "locations": "Kuza Castle (Great Hall, Passage)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Poison, Berserk, Slow, Old",
    "drops": [
      {
        "item": "Mythril Shield",
        "kind": "steal"
      },
      {
        "item": "Golden Shield",
        "kind": "steal"
      },
      {
        "item": "Golden Shield",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Shell, Protect, Reflect. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2
  },
  {
    "no": "087",
    "id": "bestiary-087",
    "name": "Kuza Castle Soul",
    "level": 1,
    "hp": "20,000",
    "exp": 0,
    "gil": 0,
    "abp": 7,
    "locations": "Kuza Castle",
    "weaknesses": "Holy",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Slow",
    "drops": [
      {
        "item": "Dark Matter",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2,
    "spoilerName": "Exdeath's Soul"
  },
  {
    "no": "088",
    "id": "bestiary-088",
    "name": "Blood Slime",
    "level": 29,
    "hp": "600",
    "exp": 365,
    "gil": 264,
    "abp": 2,
    "locations": "Underground Waterway (1F, 3F), Sunken Tower of Walse",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Holy Water",
        "kind": "steal"
      },
      {
        "item": "Holy Water",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Poison. Blue Magic source: Vampire.",
    "world": 2,
    "blueMagic": "Vampire"
  },
  {
    "no": "089",
    "id": "bestiary-089",
    "name": "Acrophies",
    "level": 30,
    "hp": "900",
    "exp": 410,
    "gil": 267,
    "abp": 1,
    "locations": "Underground Waterway (1F-3F)",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      }
    ],
    "notes": "Underground Waterway (World 2) — locks permanently after exiting / World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "Underground Waterway (World 2) — locks permanently after exiting / World 2 -> World 3."
  },
  {
    "no": "090",
    "id": "bestiary-090",
    "name": "Moogle Eater",
    "level": 23,
    "hp": "1,000",
    "exp": 665,
    "gil": 270,
    "abp": 1,
    "locations": "Underground Waterway (1F-3F)",
    "weaknesses": "Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      }
    ],
    "notes": "Underground Waterway (World 2) — locks permanently after exiting / World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "Underground Waterway (World 2) — locks permanently after exiting / World 2 -> World 3."
  },
  {
    "no": "091",
    "id": "bestiary-091",
    "name": "Lesser Lopros",
    "level": 32,
    "hp": "2,300",
    "exp": 888,
    "gil": 273,
    "abp": 2,
    "locations": "Underground Waterway (1F-3F)",
    "weaknesses": "Fire",
    "elementalResistances": "Nullifies: Poison",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Underground Waterway (World 2) — locks permanently after exiting / World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "Underground Waterway (World 2) — locks permanently after exiting / World 2 -> World 3."
  },
  {
    "no": "092",
    "id": "bestiary-092",
    "name": "Cactus",
    "level": 29,
    "hp": "1,000",
    "exp": 419,
    "gil": 255,
    "abp": 1,
    "locations": "Outside Moogle Village Desert, World 2 Overworld",
    "weaknesses": "Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Gold Needle",
        "kind": "steal"
      }
    ],
    "notes": "Blue Magic source: 1000 Needles (Control).",
    "world": 2,
    "blueMagic": "1000 Needles (Control)",
    "isMissable": true,
    "missableCutoff": "World 2 desert (outside Moogle Village) — locks at World 2 -> World 3."
  },
  {
    "no": "093",
    "id": "bestiary-093",
    "name": "Sandcrawler",
    "level": 29,
    "hp": "15,000",
    "exp": 1000,
    "gil": 1000,
    "abp": 2,
    "locations": "Outside Moogle Village Desert, World 2 Overworld",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Tent",
        "kind": "steal"
      },
      {
        "item": "Power Drink",
        "kind": "drop"
      }
    ],
    "notes": "World 2 desert (outside Moogle Village) — locks at World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 desert (outside Moogle Village) — locks at World 2 -> World 3."
  },
  {
    "no": "094",
    "id": "bestiary-094",
    "name": "Aquathorn",
    "level": 31,
    "hp": "800",
    "exp": 490,
    "gil": 279,
    "abp": 1,
    "locations": "South of Quelb, World 2 Overworld",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Antidote",
        "kind": "drop"
      }
    ],
    "notes": "World 2 overworld (south of Quelb) — locks at World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 overworld (south of Quelb) — locks at World 2 -> World 3."
  },
  {
    "no": "095",
    "id": "bestiary-095",
    "name": "Weresnake",
    "level": 31,
    "hp": "900",
    "exp": 490,
    "gil": 282,
    "abp": 1,
    "locations": "South of Quelb, World 2 & World 3 Overworld",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Poison. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2
  },
  {
    "no": "096",
    "id": "bestiary-096",
    "name": "Kornago",
    "level": 31,
    "hp": "1,000",
    "exp": 512,
    "gil": 285,
    "abp": 1,
    "locations": "South of Quelb, World 2 & World 3 Overworld",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Eye Drops",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Pond's Chorus.",
    "world": 2,
    "blueMagic": "Pond's Chorus"
  },
  {
    "no": "097",
    "id": "bestiary-097",
    "name": "Cursed Being",
    "level": 31,
    "hp": "1,380",
    "exp": 900,
    "gil": 288,
    "abp": 1,
    "locations": "South of Quelb, World 2 & World 3 Overworld",
    "weaknesses": "Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Mini, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Maiden's Kiss",
        "kind": "steal"
      },
      {
        "item": "Hero Cocktail",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2
  },
  {
    "no": "098",
    "id": "bestiary-098",
    "name": "Undergrounder",
    "level": 24,
    "hp": "1,450",
    "exp": 520,
    "gil": 291,
    "abp": 3,
    "locations": "Gil Cave (B2)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Iron Draft",
        "kind": "drop"
      }
    ],
    "notes": "Gil Cave (World 2) — locks permanently at World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "Gil Cave (World 2) — locks permanently at World 2 -> World 3."
  },
  {
    "no": "099",
    "id": "bestiary-099",
    "name": "Objet d'Art",
    "level": 45,
    "hp": "3,300",
    "exp": 100,
    "gil": 507,
    "abp": 4,
    "locations": "Castle of Bal (B2), Pyramid of Moore",
    "weaknesses": "Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Berserk, Slow",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Twin Lance",
        "kind": "steal"
      },
      {
        "item": "Gold Needle",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Death Claw (Control).",
    "world": 2,
    "blueMagic": "Death Claw (Control)"
  },
  {
    "no": "100",
    "id": "bestiary-100",
    "name": "Drippy",
    "level": 32,
    "hp": "900",
    "exp": 540,
    "gil": 294,
    "abp": 1,
    "locations": "Drakenvale (Cave, Mountain Path), Final Dimensional Void — Cave, Sunken Tower of Walse",
    "weaknesses": "Poison",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Mini, Silence, Darkness, Poison, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Mythril Hammer",
        "kind": "steal"
      },
      {
        "item": "Sage's Surplice",
        "kind": "steal"
      },
      {
        "item": "Tent",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Magic Hammer.",
    "world": 2,
    "blueMagic": "Magic Hammer"
  },
  {
    "no": "101",
    "id": "bestiary-101",
    "name": "Lycaon",
    "level": 32,
    "hp": "500",
    "exp": 300,
    "gil": 200,
    "abp": 2,
    "locations": "Drakenvale (Cave, Mountain Path), Final Dimensional Void",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Holy Water",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2
  },
  {
    "no": "102",
    "id": "bestiary-102",
    "name": "Bone Dragon",
    "level": 32,
    "hp": "2,590",
    "exp": 890,
    "gil": 300,
    "abp": 2,
    "locations": "Drakenvale (Cave, Mountain Path), Final Dimensional Void",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Gold Needle",
        "kind": "steal"
      },
      {
        "item": "Ether",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2
  },
  {
    "no": "103",
    "id": "bestiary-103",
    "name": "Poison Eagle",
    "level": 32,
    "hp": "100",
    "exp": 500,
    "gil": 303,
    "abp": 1,
    "locations": "Drakenvale (Cave, Mountain Path), Final Dimensional Void — Cave",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Poison; Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hayate Bow",
        "kind": "steal"
      },
      {
        "item": "Antidote",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2
  },
  {
    "no": "104",
    "id": "bestiary-104",
    "name": "Zombie Dragon",
    "level": 24,
    "hp": "4,590",
    "exp": 1650,
    "gil": 500,
    "abp": 2,
    "locations": "Drakenvale (Cave), Final Dimensional Void — Cave",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Dark Matter",
        "kind": "steal"
      },
      {
        "item": "Dragon Fang",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2
  },
  {
    "no": "105",
    "id": "bestiary-105",
    "name": "Gobbledygook",
    "level": 24,
    "hp": "1,200",
    "exp": 890,
    "gil": 1000,
    "abp": 2,
    "locations": "Xezat's Fleet",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Goblin Punch.",
    "world": 2,
    "blueMagic": "Goblin Punch",
    "isMissable": true,
    "missableCutoff": "Xezat's Fleet (World 2) — one-time ship defense sequence."
  },
  {
    "no": "106",
    "id": "bestiary-106",
    "name": "Neon",
    "level": 33,
    "hp": "700",
    "exp": 600,
    "gil": 312,
    "abp": 2,
    "locations": "Barrier Tower (Roof, 2F-10F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Speed Shake",
        "kind": "steal"
      },
      {
        "item": "Speed Shake",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Flash (counter).",
    "world": 2,
    "blueMagic": "Flash (counter)",
    "isMissable": true,
    "missableCutoff": "Barrier Tower (World 2) — locks permanently after defeating Atomos."
  },
  {
    "no": "107",
    "id": "bestiary-107",
    "name": "Magnetite",
    "level": 33,
    "hp": "1,200",
    "exp": 610,
    "gil": 315,
    "abp": 2,
    "locations": "Barrier Tower (Roof, 2F-10F)",
    "weaknesses": "Lightning",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Barrier Tower (World 2) — locks permanently after defeating Atomos.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "Barrier Tower (World 2) — locks permanently after defeating Atomos."
  },
  {
    "no": "108",
    "id": "bestiary-108",
    "name": "Reflect Knight",
    "level": 33,
    "hp": "1,600",
    "exp": 700,
    "gil": 318,
    "abp": 1,
    "locations": "Barrier Tower (Roof, 2F-10F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Mini, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "War Hammer",
        "kind": "steal"
      },
      {
        "item": "Poison Axe",
        "kind": "steal"
      },
      {
        "item": "Reflect Ring",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Reflect. Barrier Tower (World 2) — locks permanently after defeating Atomos.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "Barrier Tower (World 2) — locks permanently after defeating Atomos."
  },
  {
    "no": "109",
    "id": "bestiary-109",
    "name": "Traveler",
    "level": 33,
    "hp": "1,400",
    "exp": 580,
    "gil": 321,
    "abp": 2,
    "locations": "Barrier Tower (2F-10F), Sunken Tower of Walse",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Mini, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Dream Harp",
        "kind": "steal"
      },
      {
        "item": "Dream Harp",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Time Slip.",
    "world": 2,
    "blueMagic": "Time Slip"
  },
  {
    "no": "110",
    "id": "bestiary-110",
    "name": "Level Tricker",
    "level": 34,
    "hp": "1,300",
    "exp": 710,
    "gil": 324,
    "abp": 2,
    "locations": "Barrier Tower (3F-10F)",
    "weaknesses": "Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Level 4 Graviga · Level 2 Old (Control) · Level 5 Death (Control).",
    "world": 2,
    "blueMagic": "Level 4 Graviga · Level 2 Old (Control) · Level 5 Death (Control)",
    "isMissable": true,
    "missableCutoff": "Barrier Tower (World 2) — locks permanently after defeating Atomos."
  },
  {
    "no": "111",
    "id": "bestiary-111",
    "name": "Gravitator",
    "level": 34,
    "hp": "1,800",
    "exp": 720,
    "gil": 327,
    "abp": 2,
    "locations": "Barrier Tower (Roof, 3F-10F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Mini, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Gaia Gear",
        "kind": "drop"
      }
    ],
    "notes": "Barrier Tower (World 2) — locks permanently after defeating Atomos.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "Barrier Tower (World 2) — locks permanently after defeating Atomos."
  },
  {
    "no": "112",
    "id": "bestiary-112",
    "name": "Ziggurat Gigas",
    "level": 34,
    "hp": "2,420",
    "exp": 1200,
    "gil": 330,
    "abp": 2,
    "locations": "Barrier Tower (Roof, 7F-10F)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Wind; Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Partisan",
        "kind": "steal"
      },
      {
        "item": "Goliath Tonic",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Off-Guard.",
    "world": 2,
    "blueMagic": "Off-Guard",
    "isMissable": true,
    "missableCutoff": "Barrier Tower (World 2) — locks permanently after defeating Atomos (rare Zephyrus summon only later)."
  },
  {
    "no": "113",
    "id": "bestiary-113",
    "name": "Dark Aspic",
    "level": 40,
    "hp": "900",
    "exp": 800,
    "gil": 417,
    "abp": 3,
    "locations": "Ghido's Cave (B2-B4)",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Vampire (counter).",
    "world": 2,
    "blueMagic": "Vampire (counter)",
    "isMissable": true,
    "missableCutoff": "Ghido's Cave upper floors (World 2) — locks at World 2 -> World 3."
  },
  {
    "no": "114",
    "id": "bestiary-114",
    "name": "Metamorph",
    "level": 43,
    "hp": "7,000",
    "exp": 20,
    "gil": 777,
    "abp": 3,
    "locations": "Ghido's Cave (B2, B3)",
    "weaknesses": "Water, Wind",
    "elementalResistances": "None",
    "statusVulnerabilities": "Mini, Darkness, Sleep, Paralyze, Confuse, Berserk, Slow, Stop",
    "drops": [
      {
        "item": "Staff",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Staff of Light",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Pond's Chorus.",
    "world": 2,
    "blueMagic": "Pond's Chorus"
  },
  {
    "no": "115",
    "id": "bestiary-115",
    "name": "Cure Beast",
    "level": 34,
    "hp": "1,000",
    "exp": 620,
    "gil": 333,
    "abp": 1,
    "locations": "Overworld Outside Cave (World 2), World 2 Overworld",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "World 2 NW overworld — locks at World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 NW overworld — locks at World 2 -> World 3."
  },
  {
    "no": "116",
    "id": "bestiary-116",
    "name": "Land Turtle",
    "level": 34,
    "hp": "1,300",
    "exp": 790,
    "gil": 336,
    "abp": 2,
    "locations": "Overworld Outside Cave (World 2), World 2 Overworld",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Turtle Shell",
        "kind": "drop"
      }
    ],
    "notes": "World 2 NW overworld — locks at World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 NW overworld — locks at World 2 -> World 3."
  },
  {
    "no": "117",
    "id": "bestiary-117",
    "name": "Dechirer",
    "level": 35,
    "hp": "1,300",
    "exp": 660,
    "gil": 339,
    "abp": 3,
    "locations": "Overworld Outside Cave (World 2), World 2 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Lightning",
    "statusVulnerabilities": "KO, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Holy Water",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Vampire (Control).",
    "world": 2,
    "blueMagic": "Vampire (Control)",
    "isMissable": true,
    "missableCutoff": "World 2 NW overworld — locks at World 2 -> World 3."
  },
  {
    "no": "118",
    "id": "bestiary-118",
    "name": "Mini Magician",
    "level": 11,
    "hp": "1,100",
    "exp": 600,
    "gil": 345,
    "abp": 3,
    "locations": "Forest of Moore, Forest of Moore Passage, Final Dimensional Void, Sunken Tower of Walse",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Wizard's Hat",
        "kind": "steal"
      },
      {
        "item": "Wizard's Hat",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Lilliputian Lyric.",
    "world": 2,
    "blueMagic": "Lilliputian Lyric"
  },
  {
    "no": "119",
    "id": "bestiary-119",
    "name": "Galajelly",
    "level": 34,
    "hp": "75",
    "exp": 750,
    "gil": 348,
    "abp": 2,
    "locations": "Forest of Moore, Final Dimensional Void",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Fire, Ice, Lightning, Earth, Water, Poison, Holy",
    "statusVulnerabilities": "Darkness, Confuse, Slow",
    "drops": [
      {
        "item": "Eye Drops",
        "kind": "steal"
      },
      {
        "item": "Ether",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Aera (Control).",
    "world": 2,
    "blueMagic": "Aera (Control)"
  },
  {
    "no": "120",
    "id": "bestiary-120",
    "name": "Mammon",
    "level": 35,
    "hp": "1,700",
    "exp": 700,
    "gil": 351,
    "abp": 2,
    "locations": "Forest of Moore, Final Dimensional Void",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "Petrify, Toad, Mini, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2
  },
  {
    "no": "121",
    "id": "bestiary-121",
    "name": "Imp",
    "level": 36,
    "hp": "2,000",
    "exp": 840,
    "gil": 354,
    "abp": 3,
    "locations": "Forest of Moore, World 2 Dark Castle",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Holy",
    "statusVulnerabilities": "Toad, Mini, Silence, Darkness, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Diamond Armlet",
        "kind": "drop"
      }
    ],
    "notes": "Great Forest of Moore / World 2 Dark Castle — locks at World 2 -> World 3.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "Great Forest of Moore / World 2 Dark Castle — locks at World 2 -> World 3."
  },
  {
    "no": "122",
    "id": "bestiary-122",
    "name": "Wyrm",
    "level": 36,
    "hp": "2,700",
    "exp": 2200,
    "gil": 357,
    "abp": 2,
    "locations": "Forest of Moore — Passage, Forest of Moore Passage",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Antidote",
        "kind": "steal"
      },
      {
        "item": "Dragon Fang",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Great Forest of Moore — MUST defeat BEFORE triggering the fire at the 2nd save spot!",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "Great Forest of Moore — MUST defeat BEFORE triggering the fire at the 2nd save spot!"
  },
  {
    "no": "123",
    "id": "bestiary-123",
    "name": "Twin Lizard",
    "level": 33,
    "hp": "1,500",
    "exp": 720,
    "gil": 360,
    "abp": 3,
    "locations": "World 2 Dark Castle (2F-10F)",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "World 2 Dark Castle 2F-10F — locks permanently upon beating 13F boss.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 Dark Castle 2F-10F — locks permanently upon beating 13F boss."
  },
  {
    "no": "124",
    "id": "bestiary-124",
    "name": "Blind Wolf",
    "level": 33,
    "hp": "900",
    "exp": 500,
    "gil": 363,
    "abp": 4,
    "locations": "World 2 Dark Castle (B2, B3, 2F-12F), Void Castle (1F)",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Eye Drops",
        "kind": "steal"
      },
      {
        "item": "Eye Drops",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Darkness. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2
  },
  {
    "no": "125",
    "id": "bestiary-125",
    "name": "Hellraiser",
    "level": 34,
    "hp": "1,050",
    "exp": 750,
    "gil": 366,
    "abp": 3,
    "locations": "World 2 Dark Castle (B1, 2F-11F), Void Castle (1F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: White Wind (Control).",
    "world": 2,
    "blueMagic": "White Wind (Control)"
  },
  {
    "no": "126",
    "id": "bestiary-126",
    "name": "Reflect Mage",
    "level": 36,
    "hp": "1,300",
    "exp": 900,
    "gil": 369,
    "abp": 4,
    "locations": "World 2 Dark Castle (B1, B2, 2F-12F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Reflect Ring",
        "kind": "steal"
      },
      {
        "item": "Ether",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Reflect. World 2 Dark Castle 2F-12F — locks permanently upon beating 13F boss.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 Dark Castle 2F-12F — locks permanently upon beating 13F boss."
  },
  {
    "no": "127",
    "id": "bestiary-127",
    "name": "Magic Dragon",
    "level": 36,
    "hp": "2,900",
    "exp": 1200,
    "gil": 372,
    "abp": 3,
    "locations": "World 2 Dark Castle (4F, 10F), Void Castle (1F), Sunken Tower of Walse",
    "weaknesses": "Poison, Wind",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Aeroga · Off-Guard · Level 2 Old.",
    "world": 2,
    "blueMagic": "Aeroga · Off-Guard · Level 2 Old"
  },
  {
    "no": "128",
    "id": "bestiary-128",
    "name": "Black Warlock",
    "level": 36,
    "hp": "1,999",
    "exp": 950,
    "gil": 375,
    "abp": 4,
    "locations": "World 2 Dark Castle (B1, B2, 4F-12F)",
    "weaknesses": "Holy",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Mini, Silence, Darkness, Sleep, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Poison Rod",
        "kind": "steal"
      },
      {
        "item": "Judgment Staff",
        "kind": "steal"
      },
      {
        "item": "Power Staff",
        "kind": "drop"
      }
    ],
    "notes": "World 2 Dark Castle 4F-12F — locks permanently upon beating 13F boss (also rare drop Power Staff!).",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 Dark Castle 4F-12F — locks permanently upon beating 13F boss (also rare drop Power Staff!)."
  },
  {
    "no": "129",
    "id": "bestiary-129",
    "name": "Adamantite Golem",
    "level": 37,
    "hp": "3,650",
    "exp": 1100,
    "gil": 378,
    "abp": 4,
    "locations": "World 2 Dark Castle (B1, B2, 5F-12F)",
    "weaknesses": "Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Silence, Darkness, Confuse, Berserk, Slow, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "World 2 Dark Castle 5F+ — locks permanently upon beating 13F boss.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 Dark Castle 5F+ — locks permanently upon beating 13F boss."
  },
  {
    "no": "130",
    "id": "bestiary-130",
    "name": "Bandercoeurl",
    "level": 37,
    "hp": "2,600",
    "exp": 1150,
    "gil": 381,
    "abp": 5,
    "locations": "World 2 Dark Castle (B2, B3, 6F-12F)",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Phoenix Down",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "drop"
      }
    ],
    "notes": "World 2 Dark Castle 5F-12F — locks permanently upon beating 13F boss.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 Dark Castle 5F-12F — locks permanently upon beating 13F boss."
  },
  {
    "no": "131",
    "id": "bestiary-131",
    "name": "Iron Fist",
    "level": 38,
    "hp": "3,300",
    "exp": 1300,
    "gil": 384,
    "abp": 4,
    "locations": "World 2 Dark Castle (B3, 7F, 9F)",
    "weaknesses": "Fire, Ice, Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Mini, Silence, Darkness, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Beast Killer",
        "kind": "steal"
      },
      {
        "item": "Hero Cocktail",
        "kind": "drop"
      }
    ],
    "notes": "World 2 Dark Castle 7F-9F — locks permanently upon beating 13F boss.",
    "world": 2,
    "isMissable": true,
    "missableCutoff": "World 2 Dark Castle 7F-9F — locks permanently upon beating 13F boss."
  },
  {
    "no": "132",
    "id": "bestiary-132",
    "name": "Blue Dragon",
    "level": 38,
    "hp": "6,900",
    "exp": 2500,
    "gil": 500,
    "abp": 15,
    "locations": "World 2 Dark Castle (B3, 7F-9F), Final Dimensional Void",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Ice; Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Dragon Fang",
        "kind": "steal"
      },
      {
        "item": "Cottage",
        "kind": "steal"
      },
      {
        "item": "Dragon Fang",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2
  },
  {
    "no": "133",
    "id": "bestiary-133",
    "name": "Red Dragon",
    "level": 30,
    "hp": "7,500",
    "exp": 3000,
    "gil": 500,
    "abp": 6,
    "locations": "Barrier Tower (Monster-in-a-Box), World 2 Dark Castle (B3, 7F, 8F), Void Castle (Passage)",
    "weaknesses": "Ice, Earth, Water",
    "elementalResistances": "Absorbs: Fire",
    "statusVulnerabilities": "KO, Silence, Darkness, Poison, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Flame Ring",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Level 3 Flare (Control).",
    "world": 2,
    "blueMagic": "Level 3 Flare (Control)"
  },
  {
    "no": "134",
    "id": "bestiary-134",
    "name": "Yellow Dragon",
    "level": 38,
    "hp": "8,500",
    "exp": 2600,
    "gil": 500,
    "abp": 9,
    "locations": "World 2 Dark Castle (8F, 9F), Void Castle (1F)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Lightning",
    "statusVulnerabilities": "KO, Silence, Darkness, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Thunder Rod",
        "kind": "steal"
      },
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Coral Ring",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2
  },
  {
    "no": "135",
    "id": "bestiary-135",
    "name": "Sleepy",
    "level": 36,
    "hp": "1,600",
    "exp": 700,
    "gil": 396,
    "abp": 5,
    "locations": "Outside Library of the Ancients (World 3), World 2 & World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Healing Staff",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Leather Cap",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "136",
    "id": "bestiary-136",
    "name": "Triffid",
    "level": 37,
    "hp": "2,200",
    "exp": 825,
    "gil": 399,
    "abp": 3,
    "locations": "Outside Library of the Ancients (World 3), World 2 & World 3 Overworld",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Power Drink",
        "kind": "steal"
      },
      {
        "item": "Iron Draft",
        "kind": "steal"
      },
      {
        "item": "Speed Shake",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "137",
    "id": "bestiary-137",
    "name": "Hedgehog",
    "level": 37,
    "hp": "1,000",
    "exp": 850,
    "gil": 402,
    "abp": 3,
    "locations": "Outside Library of the Ancients (World 3), World 2 & World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Gold Needle",
        "kind": "steal"
      },
      {
        "item": "Gold Needle",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: 1000 Needles (Control).",
    "world": 3,
    "blueMagic": "1000 Needles (Control)"
  },
  {
    "no": "138",
    "id": "bestiary-138",
    "name": "Python",
    "level": 39,
    "hp": "1,800",
    "exp": 680,
    "gil": 405,
    "abp": 3,
    "locations": "Outside Library of the Ancients (World 3), World 3 Overworld",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Antidote",
        "kind": "steal"
      },
      {
        "item": "Eye Drops",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Vampire (counter).",
    "world": 3,
    "blueMagic": "Vampire (counter)"
  },
  {
    "no": "139",
    "id": "bestiary-139",
    "name": "Shadow",
    "level": 40,
    "hp": "1,000",
    "exp": 880,
    "gil": 408,
    "abp": 3,
    "locations": "Outside Library of the Ancients (World 3), World 2 & World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Holy Water",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Vampire (Control) · Dark Spark (Control) · Off-Guard (Control).",
    "world": 3,
    "blueMagic": "Vampire (Control) · Dark Spark (Control) · Off-Guard (Control)"
  },
  {
    "no": "140",
    "id": "bestiary-140",
    "name": "Elm Gigas",
    "level": 39,
    "hp": "4,170",
    "exp": 810,
    "gil": 411,
    "abp": 3,
    "locations": "Outside Library of the Ancients (World 3), World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Wind; Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hero Cocktail",
        "kind": "steal"
      },
      {
        "item": "Goliath Tonic",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float, Sleep. Blue Magic source: Aeroga.",
    "world": 3,
    "blueMagic": "Aeroga"
  },
  {
    "no": "141",
    "id": "bestiary-141",
    "name": "Desertpede",
    "level": 40,
    "hp": "2,150",
    "exp": 900,
    "gil": 426,
    "abp": 4,
    "locations": "Outside Pyramid of Moore (World 3), World 3 Overworld",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Antidote",
        "kind": "steal"
      },
      {
        "item": "Dark Matter",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "142",
    "id": "bestiary-142",
    "name": "Bulette",
    "level": 41,
    "hp": "1,000",
    "exp": 1050,
    "gil": 429,
    "abp": 4,
    "locations": "Outside Pyramid of Moore (World 3), World 3 Overworld",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "143",
    "id": "bestiary-143",
    "name": "Lamia Queen",
    "level": 40,
    "hp": "2,100",
    "exp": 700,
    "gil": 435,
    "abp": 4,
    "locations": "Pyramid of Moore (1F-8F), Sunken Tower of Walse",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Maiden's Kiss",
        "kind": "steal"
      },
      {
        "item": "Thornlet",
        "kind": "steal"
      },
      {
        "item": "Lamia's Tiara",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: 1000 Needles.",
    "world": 3,
    "blueMagic": "1000 Needles"
  },
  {
    "no": "144",
    "id": "bestiary-144",
    "name": "Rajiformes",
    "level": 41,
    "hp": "2,200",
    "exp": 800,
    "gil": 438,
    "abp": 4,
    "locations": "Pyramid of Moore (3F, 6F)",
    "weaknesses": "Lightning",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Confuse, Berserk, Slow, Old",
    "drops": [
      {
        "item": "Power Drink",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "145",
    "id": "bestiary-145",
    "name": "Ushabti",
    "level": 38,
    "hp": "1,200",
    "exp": 480,
    "gil": 441,
    "abp": 4,
    "locations": "Pyramid of Moore (1F-8F)",
    "weaknesses": "Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Sleep, Paralyze, Confuse, Berserk, Slow, Stop",
    "drops": [
      {
        "item": "Iron Draft",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Off-Guard · Dark Spark.",
    "world": 3,
    "blueMagic": "Off-Guard · Dark Spark"
  },
  {
    "no": "146",
    "id": "bestiary-146",
    "name": "Archeosaur",
    "level": 35,
    "hp": "9,960",
    "exp": 1800,
    "gil": 444,
    "abp": 4,
    "locations": "Pyramid of Moore — Monster-in-a-Box (3F)",
    "weaknesses": "Fire, Earth",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "KO, Darkness, Slow, Old",
    "drops": [
      {
        "item": "Phoenix Down",
        "kind": "steal"
      },
      {
        "item": "Dragon Fang",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Level 3 Flare (Control).",
    "world": 3,
    "blueMagic": "Level 3 Flare (Control)"
  },
  {
    "no": "147",
    "id": "bestiary-147",
    "name": "Zephyrus",
    "level": 53,
    "hp": "3,780",
    "exp": 2000,
    "gil": 500,
    "abp": 4,
    "locations": "Pyramid of Moore (3F, 6F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "148",
    "id": "bestiary-148",
    "name": "Mummy",
    "level": 27,
    "hp": "2,900",
    "exp": 0,
    "gil": 500,
    "abp": 2,
    "locations": "Pyramid of Moore — Monster-in-a-Box (4F)",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Mini, Silence, Darkness, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Holy Water",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "149",
    "id": "bestiary-149",
    "name": "Aspis",
    "level": 35,
    "hp": "1,280",
    "exp": 800,
    "gil": 0,
    "abp": 1,
    "locations": "Pyramid of Moore — Trap Tiles",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Antidote",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Antidote",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "150",
    "id": "bestiary-150",
    "name": "Mecha Head",
    "level": 37,
    "hp": "7,210",
    "exp": 0,
    "gil": 0,
    "abp": 4,
    "locations": "Pyramid of Moore — 4F, Island Shrine",
    "weaknesses": "Lightning, Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "Darkness, Confuse, Berserk, Slow, Stop",
    "drops": [
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Gauntlets",
        "kind": "steal"
      },
      {
        "item": "Speed Shake",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Missile · Flame Thrower · ???.",
    "world": 3,
    "blueMagic": "Missile · Flame Thrower · ???"
  },
  {
    "no": "151",
    "id": "bestiary-151",
    "name": "The Damned",
    "level": 44,
    "hp": "1,980",
    "exp": 1200,
    "gil": 471,
    "abp": 3,
    "locations": "Pyramid of Moore — Monster-in-a-Box (B1), Island Shrine (2F-7F)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "KO, Toad, Mini, Silence, Darkness, Sleep, Paralyze, Confuse, Berserk, Slow, Stop",
    "drops": [
      {
        "item": "Holy Water",
        "kind": "steal"
      },
      {
        "item": "Holy Water",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Doom (Control) · Off-Guard (Control).",
    "world": 3,
    "blueMagic": "Doom (Control) · Off-Guard (Control)"
  },
  {
    "no": "152",
    "id": "bestiary-152",
    "name": "Grand Mummy",
    "level": 0,
    "hp": "6,000",
    "exp": 0,
    "gil": 0,
    "abp": 5,
    "locations": "Pyramid of Moore — Forced Encounter",
    "weaknesses": "Fire",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "KO, Silence, Darkness, Berserk, Slow",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Holy Water",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "At Lv. 0, all level-based Blue Magic works on this enemy.",
    "world": 3
  },
  {
    "no": "153",
    "id": "bestiary-153",
    "name": "Sekhmet",
    "level": 41,
    "hp": "6,000",
    "exp": 3,
    "gil": 10,
    "abp": 7,
    "locations": "Pyramid of Moore (5F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Thief's Gloves",
        "kind": "steal"
      },
      {
        "item": "Crystal Armor",
        "kind": "drop"
      }
    ],
    "notes": "UNIQUE ONE-KILL SPAWN: Defeating Sekhmet permanently despawns it for the rest of the run — cast Return BEFORE killing it if farming rare Thief's Gloves steals!",
    "world": 3,
    "isRare": true,
    "rareRate": "Unique wandering boss in Pyramid of Moore 5F (despawns permanently after 1 kill; rare steal Thief's Gloves)"
  },
  {
    "no": "154",
    "id": "bestiary-154",
    "name": "Slug",
    "level": 42,
    "hp": "1,820",
    "exp": 1100,
    "gil": 453,
    "abp": 3,
    "locations": "Outside Phantom Village, World 3 Overworld",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "155",
    "id": "bestiary-155",
    "name": "Gloom Widow",
    "level": 42,
    "hp": "1,820",
    "exp": 1100,
    "gil": 456,
    "abp": 3,
    "locations": "Outside Phantom Village, World 3 Overworld",
    "weaknesses": "Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "156",
    "id": "bestiary-156",
    "name": "Mykale",
    "level": 42,
    "hp": "2,000",
    "exp": 1200,
    "gil": 459,
    "abp": 3,
    "locations": "Outside Phantom Village, World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Silk Robe",
        "kind": "steal"
      },
      {
        "item": "Death Sickle",
        "kind": "steal"
      },
      {
        "item": "Luminous Robe",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Aero · Moon Flute · 1000 Needles (Control) · Lilliputian Lyric (Control).",
    "world": 3,
    "blueMagic": "Aero · Moon Flute · 1000 Needles (Control) · Lilliputian Lyric (Control)"
  },
  {
    "no": "157",
    "id": "bestiary-157",
    "name": "Executor",
    "level": 42,
    "hp": "2,000",
    "exp": 1300,
    "gil": 462,
    "abp": 5,
    "locations": "Island Shrine (1F-7F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Diamond Armlet",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Level 5 Death · Level 4 Graviga · Level 2 Old · Level 3 Flare.",
    "world": 3,
    "blueMagic": "Level 5 Death · Level 4 Graviga · Level 2 Old · Level 3 Flare"
  },
  {
    "no": "158",
    "id": "bestiary-158",
    "name": "Oiseaurare",
    "level": 43,
    "hp": "1,900",
    "exp": 1250,
    "gil": 465,
    "abp": 8,
    "locations": "World 2 Dark Castle, Island Shrine (1F-7F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Mirage Vest",
        "kind": "steal"
      },
      {
        "item": "Holy Water",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "159",
    "id": "bestiary-159",
    "name": "Shadow Dancer",
    "level": 43,
    "hp": "4,480",
    "exp": 1550,
    "gil": 468,
    "abp": 3,
    "locations": "Island Shrine (2F-7F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Power Armlet",
        "kind": "steal"
      },
      {
        "item": "Dancing Dagger",
        "kind": "steal"
      },
      {
        "item": "Mallet",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "160",
    "id": "bestiary-160",
    "name": "Numb Blade",
    "level": 43,
    "hp": "2,400",
    "exp": 1400,
    "gil": 474,
    "abp": 5,
    "locations": "Island Shrine (5F, 7F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Poison, Paralyze, Berserk, Slow, Old",
    "drops": [
      {
        "item": "Ashura",
        "kind": "steal"
      },
      {
        "item": "Ice Shield",
        "kind": "steal"
      },
      {
        "item": "Kotetsu",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: ??? (Control).",
    "world": 3,
    "blueMagic": "??? (Control)"
  },
  {
    "no": "161",
    "id": "bestiary-161",
    "name": "Tot Aevis",
    "level": 47,
    "hp": "33,090",
    "exp": 0,
    "gil": 0,
    "abp": 7,
    "locations": "Island Shrine (1F-7F)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Wind; Nullifies: Earth",
    "statusVulnerabilities": "Silence, Darkness, Confuse, Slow",
    "drops": [
      {
        "item": "Aevis Killer",
        "kind": "steal"
      },
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Aevis Killer",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "162",
    "id": "bestiary-162",
    "name": "Tiny Mage",
    "level": 43,
    "hp": "1,540",
    "exp": 780,
    "gil": 477,
    "abp": 4,
    "locations": "Fork Tower — Black Tower (2F-8F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Fork Tower (Left / Magic Tower) — tower vanishes permanently after defeating both bosses.",
    "world": 3,
    "isMissable": true,
    "missableCutoff": "Fork Tower (Left / Magic Tower) — tower vanishes permanently after defeating both bosses."
  },
  {
    "no": "163",
    "id": "bestiary-163",
    "name": "Chrono Controller",
    "level": 43,
    "hp": "2,600",
    "exp": 900,
    "gil": 480,
    "abp": 4,
    "locations": "Fork Tower — Black Tower (2F-8F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Toad, Silence, Darkness, Poison, Sleep, Confuse, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Healing Staff",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Fork Tower (Left / Magic Tower) — tower vanishes permanently after defeating both bosses.",
    "world": 3,
    "isMissable": true,
    "missableCutoff": "Fork Tower (Left / Magic Tower) — tower vanishes permanently after defeating both bosses."
  },
  {
    "no": "164",
    "id": "bestiary-164",
    "name": "Flaremancer",
    "level": 44,
    "hp": "3,000",
    "exp": 1100,
    "gil": 486,
    "abp": 4,
    "locations": "Fork Tower — Black Tower (2F-7F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Petrify, Mini, Silence, Darkness, Poison, Confuse, Berserk, Slow, Old",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Blitz Whip",
        "kind": "steal"
      },
      {
        "item": "Sage's Miter",
        "kind": "drop"
      }
    ],
    "notes": "Fork Tower (Left / Magic Tower) — tower vanishes permanently after defeating both bosses.",
    "world": 3,
    "isMissable": true,
    "missableCutoff": "Fork Tower (Left / Magic Tower) — tower vanishes permanently after defeating both bosses."
  },
  {
    "no": "165",
    "id": "bestiary-165",
    "name": "Dueling Knight",
    "level": 44,
    "hp": "2,140",
    "exp": 1100,
    "gil": 489,
    "abp": 4,
    "locations": "Fork Tower — White Tower (2F-8F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Toad, Mini, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Power Drink",
        "kind": "steal"
      },
      {
        "item": "Flame Shield",
        "kind": "steal"
      },
      {
        "item": "Power Drink",
        "kind": "drop"
      }
    ],
    "notes": "Fork Tower (Right / Power Tower) — tower vanishes permanently after defeating both bosses.",
    "world": 3,
    "isMissable": true,
    "missableCutoff": "Fork Tower (Right / Power Tower) — tower vanishes permanently after defeating both bosses."
  },
  {
    "no": "166",
    "id": "bestiary-166",
    "name": "Iron Muscles",
    "level": 44,
    "hp": "2,140",
    "exp": 1200,
    "gil": 492,
    "abp": 4,
    "locations": "Fork Tower — White Tower (2F-8F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Toad, Mini, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Goliath Tonic",
        "kind": "steal"
      },
      {
        "item": "Goliath Tonic",
        "kind": "drop"
      }
    ],
    "notes": "Fork Tower (Right / Power Tower) — tower vanishes permanently after defeating both bosses.",
    "world": 3,
    "isMissable": true,
    "missableCutoff": "Fork Tower (Right / Power Tower) — tower vanishes permanently after defeating both bosses."
  },
  {
    "no": "167",
    "id": "bestiary-167",
    "name": "Berserker",
    "level": 44,
    "hp": "2,140",
    "exp": 1000,
    "gil": 495,
    "abp": 4,
    "locations": "Fork Tower — White Tower (2F-7F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Toad, Mini, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Speed Shake",
        "kind": "steal"
      },
      {
        "item": "Elven Bow",
        "kind": "steal"
      },
      {
        "item": "Death Sickle",
        "kind": "drop"
      }
    ],
    "notes": "Fork Tower (Right / Power Tower) — tower vanishes permanently after defeating both bosses.",
    "world": 3,
    "isMissable": true,
    "missableCutoff": "Fork Tower (Right / Power Tower) — tower vanishes permanently after defeating both bosses."
  },
  {
    "no": "168",
    "id": "bestiary-168",
    "name": "Unknown",
    "level": 41,
    "hp": "2,500",
    "exp": 1200,
    "gil": 525,
    "abp": 4,
    "locations": "Great Sea Trench (B2-B8)",
    "weaknesses": "Holy",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Berserk, Slow",
    "drops": [
      {
        "item": "Beast Killer",
        "kind": "steal"
      }
    ],
    "notes": "Auto: Protect. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "169",
    "id": "bestiary-169",
    "name": "Unknown",
    "level": 47,
    "hp": "3,500",
    "exp": 1080,
    "gil": 519,
    "abp": 4,
    "locations": "Great Sea Trench (B2-B8)",
    "weaknesses": "Water, Holy",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "Petrify, Toad, Mini, Darkness, Berserk, Slow",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Goliath Tonic",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Protect. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "170",
    "id": "bestiary-170",
    "name": "Unknown",
    "level": 46,
    "hp": "2,500",
    "exp": 1350,
    "gil": 522,
    "abp": 4,
    "locations": "Great Sea Trench (B2-B5)",
    "weaknesses": "Holy",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "KO, Toad, Mini, Silence, Darkness, Sleep, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Power Drink",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Protect. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "171",
    "id": "bestiary-171",
    "name": "Unknown",
    "level": 41,
    "hp": "2,500",
    "exp": 1200,
    "gil": 525,
    "abp": 4,
    "locations": "Great Sea Trench (B4-B8)",
    "weaknesses": "Holy",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Berserk, Slow",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Speed Shake",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Protect. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "172",
    "id": "bestiary-172",
    "name": "Unknown",
    "level": 47,
    "hp": "6,500",
    "exp": 2000,
    "gil": 528,
    "abp": 6,
    "locations": "Great Sea Trench (B5, B6)",
    "weaknesses": "Holy",
    "elementalResistances": "Absorbs: Poison; Nullifies: Earth",
    "statusVulnerabilities": "Silence, Darkness, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Iron Draft",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Protect. Blue Magic source: Doom.",
    "world": 3,
    "blueMagic": "Doom"
  },
  {
    "no": "173",
    "id": "bestiary-173",
    "name": "Frost Bull",
    "level": 45,
    "hp": "2,300",
    "exp": 1200,
    "gil": 510,
    "abp": 3,
    "locations": "Forest NW of Regole (World 3), World 3 Overworld",
    "weaknesses": "Fire",
    "elementalResistances": "Absorbs: Ice",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "174",
    "id": "bestiary-174",
    "name": "Istory Lythos",
    "level": 45,
    "hp": "2,300",
    "exp": 2000,
    "gil": 513,
    "abp": 9,
    "locations": "Forest NW of Regole (World 3), World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Antidote",
        "kind": "steal"
      },
      {
        "item": "Judgment Staff",
        "kind": "steal"
      },
      {
        "item": "Dragon Fang",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "175",
    "id": "bestiary-175",
    "name": "Spizzner",
    "level": 39,
    "hp": "2,300",
    "exp": 1250,
    "gil": 516,
    "abp": 4,
    "locations": "Forest NW of Regole (World 3), World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "176",
    "id": "bestiary-176",
    "name": "Druid",
    "level": 44,
    "hp": "2,200",
    "exp": 1500,
    "gil": 501,
    "abp": 5,
    "locations": "World 3 Underwater Cave (near Catoblepas Forest)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Angel Ring",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Dark Spark.",
    "world": 3,
    "blueMagic": "Dark Spark"
  },
  {
    "no": "177",
    "id": "bestiary-177",
    "name": "Ironback",
    "level": 44,
    "hp": "2,200",
    "exp": 1300,
    "gil": 504,
    "abp": 4,
    "locations": "World 3 Underwater Cave (near Catoblepas Forest)",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Tent",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "178",
    "id": "bestiary-178",
    "name": "Mercury Bat",
    "level": 46,
    "hp": "500",
    "exp": 1020,
    "gil": 531,
    "abp": 6,
    "locations": "Istory Falls (B1-B4)",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Vampire.",
    "world": 3,
    "blueMagic": "Vampire"
  },
  {
    "no": "179",
    "id": "bestiary-179",
    "name": "Coral",
    "level": 46,
    "hp": "2,150",
    "exp": 1268,
    "gil": 534,
    "abp": 6,
    "locations": "Istory Falls (B2-B4)",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water, Poison",
    "statusVulnerabilities": "KO, Petrify, Silence, Poison, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Iron Draft",
        "kind": "steal"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "180",
    "id": "bestiary-180",
    "name": "Aquagel",
    "level": 46,
    "hp": "3,300",
    "exp": 1268,
    "gil": 540,
    "abp": 6,
    "locations": "Istory Falls (B1-B5)",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water",
    "statusVulnerabilities": "Silence, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Speed Shake",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Aqua Breath (Control).",
    "world": 3,
    "blueMagic": "Aqua Breath (Control)"
  },
  {
    "no": "181",
    "id": "bestiary-181",
    "name": "Steel Fist",
    "level": 47,
    "hp": "4,000",
    "exp": 1335,
    "gil": 543,
    "abp": 7,
    "locations": "Istory Falls (B3-B5)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Headband",
        "kind": "steal"
      },
      {
        "item": "Hero Cocktail",
        "kind": "steal"
      },
      {
        "item": "Kaiser Knuckles",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "182",
    "id": "bestiary-182",
    "name": "Alchymia",
    "level": 47,
    "hp": "4,500",
    "exp": 1000,
    "gil": 546,
    "abp": 6,
    "locations": "Istory Falls (B1-B5)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Darkness, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Maiden's Kiss",
        "kind": "steal"
      },
      {
        "item": "Man-Eater",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "183",
    "id": "bestiary-183",
    "name": "Tonberry",
    "level": 46,
    "hp": "39,393",
    "exp": 1268,
    "gil": 537,
    "abp": 15,
    "locations": "Istory Falls (B1-B5)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Plumed Hat",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Mirage Vest",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3,
    "isRare": true,
    "rareRate": "Rare Istory Falls B1-B5 encounter (15 ABP; drops Mirage Vest)"
  },
  {
    "no": "184",
    "id": "bestiary-184",
    "name": "Ankheg",
    "level": 48,
    "hp": "2,780",
    "exp": 1250,
    "gil": 570,
    "abp": 4,
    "locations": "Desert Outside North Mountain, World 3 Overworld, Final Dimensional Void",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "185",
    "id": "bestiary-185",
    "name": "Ammonite",
    "level": 48,
    "hp": "2,780",
    "exp": 1170,
    "gil": 573,
    "abp": 4,
    "locations": "Desert Outside North Mountain, World 3 Overworld, Final Dimensional Void",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Holy Water",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "186",
    "id": "bestiary-186",
    "name": "Landcrawler",
    "level": 48,
    "hp": "22,000",
    "exp": 3270,
    "gil": 576,
    "abp": 7,
    "locations": "Desert Outside North Mountain, World 3 Overworld, Final Dimensional Void",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Earth",
    "statusVulnerabilities": "KO, Silence, Darkness, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Ancient Sword",
        "kind": "steal"
      },
      {
        "item": "Defender",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "187",
    "id": "bestiary-187",
    "name": "Lemure",
    "level": 49,
    "hp": "3,800",
    "exp": 1500,
    "gil": 579,
    "abp": 4,
    "locations": "Phoenix Tower (2F-29F)",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Reflect Ring",
        "kind": "steal"
      },
      {
        "item": "Ribbon",
        "kind": "steal"
      },
      {
        "item": "Lamia's Harp",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Pond's Chorus (counter) · 1000 Needles (Control).",
    "world": 3,
    "blueMagic": "Pond's Chorus (counter) · 1000 Needles (Control)"
  },
  {
    "no": "188",
    "id": "bestiary-188",
    "name": "Parthenope",
    "level": 49,
    "hp": "3,900",
    "exp": 1500,
    "gil": 582,
    "abp": 4,
    "locations": "Phoenix Tower (2F-29F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Rainbow Dress",
        "kind": "steal"
      },
      {
        "item": "Coral Ring",
        "kind": "steal"
      },
      {
        "item": "Reflect Ring",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Roulette · Flash (Control).",
    "world": 3,
    "blueMagic": "Roulette · Flash (Control)"
  },
  {
    "no": "189",
    "id": "bestiary-189",
    "name": "Cherie",
    "level": 49,
    "hp": "4,000",
    "exp": 1500,
    "gil": 585,
    "abp": 4,
    "locations": "Phoenix Tower (2F-29F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Red Slippers",
        "kind": "steal"
      },
      {
        "item": "Elven Mantle",
        "kind": "steal"
      },
      {
        "item": "Hermes' Sandals",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Lilliputian Lyric (counter) · Aeroga (Control) · Time Slip (Control).",
    "world": 3,
    "blueMagic": "Lilliputian Lyric (counter) · Aeroga (Control) · Time Slip (Control)"
  },
  {
    "no": "190",
    "id": "bestiary-190",
    "name": "Magic Pot",
    "level": 91,
    "hp": "65,255",
    "exp": 10000,
    "gil": 10000,
    "abp": 100,
    "locations": "Phoenix Tower — Monster-in-a-Box",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Slow",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Shell, Protect. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "191",
    "id": "bestiary-191",
    "name": "Sucker",
    "level": 6,
    "hp": "50",
    "exp": 21,
    "gil": 40,
    "abp": 1,
    "locations": "Torna Canal",
    "weaknesses": "Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Torna Canal — locks permanently after defeating Karlabos (#230).",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Torna Canal — locks permanently after defeating Karlabos (#230)."
  },
  {
    "no": "192",
    "id": "bestiary-192",
    "name": "Octokraken",
    "level": 7,
    "hp": "60",
    "exp": 21,
    "gil": 45,
    "abp": 1,
    "locations": "Torna Canal",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Torna Canal — locks permanently after defeating Karlabos (#230).",
    "world": 1,
    "isMissable": true,
    "missableCutoff": "Torna Canal — locks permanently after defeating Karlabos (#230)."
  },
  {
    "no": "193",
    "id": "bestiary-193",
    "name": "Sahagin",
    "level": 20,
    "hp": "550",
    "exp": 180,
    "gil": 100,
    "abp": 1,
    "locations": "Open Sea, World 1 & World 3 Overworld",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Goblin Punch (Control).",
    "world": 3,
    "blueMagic": "Goblin Punch (Control)"
  },
  {
    "no": "194",
    "id": "bestiary-194",
    "name": "Thunder Anemone",
    "level": 21,
    "hp": "600",
    "exp": 160,
    "gil": 100,
    "abp": 1,
    "locations": "Open Sea, World 1 & World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Lightning",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Lightning Scroll",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "195",
    "id": "bestiary-195",
    "name": "Sea Ibis",
    "level": 19,
    "hp": "25",
    "exp": 200,
    "gil": 100,
    "abp": 2,
    "locations": "Open Sea, World 1 & World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth, Water",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Gold Needle",
        "kind": "steal"
      },
      {
        "item": "Gold Needle",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "196",
    "id": "bestiary-196",
    "name": "Corbett",
    "level": 29,
    "hp": "2,800",
    "exp": 0,
    "gil": 1000,
    "abp": 3,
    "locations": "Sea, South of Ghido's Cave, World 1 & World 3 Overworld",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water; Nullifies: Earth",
    "statusVulnerabilities": "Silence, Darkness, Poison, Berserk, Slow, Stop",
    "drops": [
      {
        "item": "Trident",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "197",
    "id": "bestiary-197",
    "name": "Nix",
    "level": 25,
    "hp": "1,500",
    "exp": 0,
    "gil": 740,
    "abp": 3,
    "locations": "Sea, South of Phantom Village, World 3 Overworld",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Antidote",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Goblin Punch (Control).",
    "world": 3,
    "blueMagic": "Goblin Punch (Control)"
  },
  {
    "no": "198",
    "id": "bestiary-198",
    "name": "Water Scorpion",
    "level": 26,
    "hp": "500",
    "exp": 0,
    "gil": 680,
    "abp": 4,
    "locations": "Sea, South of Ghido's Cave, World 3 Overworld",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "199",
    "id": "bestiary-199",
    "name": "Vilia",
    "level": 27,
    "hp": "19,000",
    "exp": 0,
    "gil": 10000,
    "abp": 25,
    "locations": "Sea, Southwest Corner of World Map, World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Earth, Water, Holy, Wind",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Maiden's Kiss",
        "kind": "steal"
      },
      {
        "item": "Silver Specs",
        "kind": "steal"
      },
      {
        "item": "Angel Ring",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Pond's Chorus (Control) · Lilliputian Lyric (Control).",
    "world": 3,
    "blueMagic": "Pond's Chorus (Control) · Lilliputian Lyric (Control)"
  },
  {
    "no": "200",
    "id": "bestiary-200",
    "name": "Gel Fish",
    "level": 28,
    "hp": "1,000",
    "exp": 0,
    "gil": 540,
    "abp": 8,
    "locations": "Sea, Southwest Corner of World Map, World 3 Overworld",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: ??? (Control).",
    "world": 3,
    "blueMagic": "??? (Control)"
  },
  {
    "no": "201",
    "id": "bestiary-201",
    "name": "Rukh",
    "level": 29,
    "hp": "9,000",
    "exp": 0,
    "gil": 5000,
    "abp": 8,
    "locations": "Sea, West of Crescent, World 3 Overworld",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Murasame",
        "kind": "steal"
      },
      {
        "item": "Goliath Tonic",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "202",
    "id": "bestiary-202",
    "name": "Sea Devil",
    "level": 30,
    "hp": "5,000",
    "exp": 0,
    "gil": 3000,
    "abp": 6,
    "locations": "Sea, West of Crescent, World 3 Overworld",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Defender",
        "kind": "steal"
      },
      {
        "item": "Turtle Shell",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3
  },
  {
    "no": "203",
    "id": "bestiary-203",
    "name": "Stingray",
    "level": 93,
    "hp": "30,000",
    "exp": 0,
    "gil": 0,
    "abp": 20,
    "locations": "World 3 Sea (South of Phoenix Tower & Carwen-adjacent Lake)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Water; Nullifies: Earth",
    "statusVulnerabilities": "Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Dark Matter",
        "kind": "steal"
      },
      {
        "item": "Rune Blade",
        "kind": "steal"
      },
      {
        "item": "Dragon's Whisker",
        "kind": "drop"
      }
    ],
    "notes": "Control with Beastmaster (+ Hypno Crown) for Mighty Guard Blue Magic!",
    "world": 3,
    "blueMagic": "Mighty Guard (Control)",
    "isRare": true,
    "rareRate": "1/16 encounter rate on World 3 sea near Carwen / Phoenix Tower (Control for Mighty Guard!)"
  },
  {
    "no": "204",
    "id": "bestiary-204",
    "name": "Grenade",
    "level": 47,
    "hp": "3,000",
    "exp": 1100,
    "gil": 558,
    "abp": 3,
    "locations": "Final Dimensional Void — Ruins",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Flame Shield",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Self-Destruct (counter).",
    "world": 4,
    "blueMagic": "Self-Destruct (counter)"
  },
  {
    "no": "205",
    "id": "bestiary-205",
    "name": "Baldanders",
    "level": 48,
    "hp": "3,000",
    "exp": 1380,
    "gil": 564,
    "abp": 4,
    "locations": "Final Dimensional Void — Ruins",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Turtle Shell",
        "kind": "steal"
      },
      {
        "item": "Angel Ring",
        "kind": "steal"
      },
      {
        "item": "Rune Chime",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Aeroga.",
    "world": 4,
    "blueMagic": "Aeroga"
  },
  {
    "no": "206",
    "id": "bestiary-206",
    "name": "Death Dealer",
    "level": 63,
    "hp": "3,000",
    "exp": 1400,
    "gil": 567,
    "abp": 6,
    "locations": "Final Dimensional Void — Ruins",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Holy Water",
        "kind": "steal"
      },
      {
        "item": "Sage's Miter",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Roulette.",
    "world": 4,
    "blueMagic": "Roulette"
  },
  {
    "no": "207",
    "id": "bestiary-207",
    "name": "Level Checker",
    "level": 54,
    "hp": "5,000",
    "exp": 1520,
    "gil": 624,
    "abp": 3,
    "locations": "Final Dimensional Void — Ruins, Sunken Tower of Walse",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Level 5 Death · Level 4 Graviga · Level 2 Old · Level 3 Flare.",
    "world": 4,
    "blueMagic": "Level 5 Death · Level 4 Graviga · Level 2 Old · Level 3 Flare"
  },
  {
    "no": "208",
    "id": "bestiary-208",
    "name": "White Flame",
    "level": 49,
    "hp": "1,600",
    "exp": 1430,
    "gil": 588,
    "abp": 4,
    "locations": "Final Dimensional Void — Forest",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Holy; Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Eye Drops",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Ether",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: White Wind.",
    "world": 4,
    "blueMagic": "White Wind"
  },
  {
    "no": "209",
    "id": "bestiary-209",
    "name": "Moss Fungus",
    "level": 48,
    "hp": "5,000",
    "exp": 1520,
    "gil": 591,
    "abp": 4,
    "locations": "Final Dimensional Void — Forest",
    "weaknesses": "Fire, Water",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "KO, Petrify, Toad, Mini, Silence, Darkness, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Air Knife",
        "kind": "steal"
      },
      {
        "item": "Antidote",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4
  },
  {
    "no": "210",
    "id": "bestiary-210",
    "name": "Farfarello",
    "level": 48,
    "hp": "2,580",
    "exp": 1390,
    "gil": 606,
    "abp": 7,
    "locations": "Final Dimensional Void — Forest",
    "weaknesses": "Poison",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Speed Shake",
        "kind": "steal"
      },
      {
        "item": "Lilith Rod",
        "kind": "steal"
      },
      {
        "item": "Eye Drops",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Protect. Blue Magic source: Pond's Chorus · Lilliputian Lyric.",
    "world": 4,
    "blueMagic": "Pond's Chorus · Lilliputian Lyric"
  },
  {
    "no": "211",
    "id": "bestiary-211",
    "name": "Orukat",
    "level": 49,
    "hp": "2,100",
    "exp": 1350,
    "gil": 594,
    "abp": 4,
    "locations": "Final Dimensional Void — Cave",
    "weaknesses": "Earth, Water",
    "elementalResistances": "Absorbs: Holy",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Dark Matter",
        "kind": "steal"
      },
      {
        "item": "Gold Needle",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Flash (Control).",
    "world": 4,
    "blueMagic": "Flash (Control)"
  },
  {
    "no": "212",
    "id": "bestiary-212",
    "name": "Great Dragon",
    "level": 51,
    "hp": "10,000",
    "exp": 1900,
    "gil": 615,
    "abp": 4,
    "locations": "Final Dimensional Void — Cave",
    "weaknesses": "Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Dragon Fang",
        "kind": "steal"
      },
      {
        "item": "Power Drink",
        "kind": "steal"
      },
      {
        "item": "Dragon Fang",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Flame Thrower.",
    "world": 4,
    "blueMagic": "Flame Thrower"
  },
  {
    "no": "213",
    "id": "bestiary-213",
    "name": "Achelon",
    "level": 52,
    "hp": "3,200",
    "exp": 1480,
    "gil": 642,
    "abp": 5,
    "locations": "Final Dimensional Void — Cave",
    "weaknesses": "Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Turtle Shell",
        "kind": "steal"
      },
      {
        "item": "Flametongue",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Vampire (Control).",
    "world": 4,
    "blueMagic": "Vampire (Control)"
  },
  {
    "no": "214",
    "id": "bestiary-214",
    "name": "Ninja",
    "level": 52,
    "hp": "5,000",
    "exp": 1800,
    "gil": 612,
    "abp": 5,
    "locations": "Final Dimensional Void — Tower",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Shuriken",
        "kind": "steal"
      },
      {
        "item": "Kikuichimonji",
        "kind": "steal"
      },
      {
        "item": "Fuma Shuriken",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4
  },
  {
    "no": "215",
    "id": "bestiary-215",
    "name": "Dragon Aevis",
    "level": 49,
    "hp": "7,000",
    "exp": 2020,
    "gil": 618,
    "abp": 5,
    "locations": "Final Dimensional Void — Tower",
    "weaknesses": "Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "Petrify, Silence, Darkness, Poison, Berserk, Slow, Old",
    "drops": [
      {
        "item": "Trident",
        "kind": "steal"
      },
      {
        "item": "Artemis's Bow",
        "kind": "steal"
      },
      {
        "item": "Dragon Fang",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4
  },
  {
    "no": "216",
    "id": "bestiary-216",
    "name": "Sword Dancer",
    "level": 48,
    "hp": "3,000",
    "exp": 2400,
    "gil": 561,
    "abp": 5,
    "locations": "Void Castle (Passage, 1F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Mythril Helm",
        "kind": "steal"
      },
      {
        "item": "Enhancer",
        "kind": "steal"
      },
      {
        "item": "Icebrand",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4
  },
  {
    "no": "217",
    "id": "bestiary-217",
    "name": "Death Claw",
    "level": 51,
    "hp": "4,000",
    "exp": 1700,
    "gil": 600,
    "abp": 5,
    "locations": "Void Castle (Passage, 1F)",
    "weaknesses": "Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hero Cocktail",
        "kind": "steal"
      },
      {
        "item": "Thor's Hammer",
        "kind": "steal"
      },
      {
        "item": "Gold Needle",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Death Claw · Magic Hammer (Control).",
    "world": 4,
    "blueMagic": "Death Claw · Magic Hammer (Control)"
  },
  {
    "no": "218",
    "id": "bestiary-218",
    "name": "Fury",
    "level": 50,
    "hp": "5,000",
    "exp": 2250,
    "gil": 630,
    "abp": 5,
    "locations": "Void Castle (Throne Approach), Void Castle (Passage)",
    "weaknesses": "Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Reflect Ring",
        "kind": "steal"
      },
      {
        "item": "Cursed Ring",
        "kind": "steal"
      },
      {
        "item": "Black Robe",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4
  },
  {
    "no": "219",
    "id": "bestiary-219",
    "name": "Yojimbo",
    "level": 52,
    "hp": "3,960",
    "exp": 2000,
    "gil": 645,
    "abp": 6,
    "locations": "Void Castle (Throne Approach)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Cottage",
        "kind": "steal"
      },
      {
        "item": "Murakumo",
        "kind": "steal"
      },
      {
        "item": "Power Sash",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4
  },
  {
    "no": "220",
    "id": "bestiary-220",
    "name": "Iron Giant",
    "level": 61,
    "hp": "18,000",
    "exp": 10000,
    "gil": 597,
    "abp": 4,
    "locations": "Void Castle (Passage, 1F)",
    "weaknesses": "Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Slow",
    "drops": [
      {
        "item": "Iron Helm",
        "kind": "steal"
      },
      {
        "item": "Iron Armor",
        "kind": "steal"
      },
      {
        "item": "Goliath Tonic",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4
  },
  {
    "no": "221",
    "id": "bestiary-221",
    "name": "King Behemoth",
    "level": 82,
    "hp": "18,000",
    "exp": 0,
    "gil": 1000,
    "abp": 33,
    "locations": "Final Dimensional Void — Final Floor (Area 1/4)",
    "weaknesses": "Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Phoenix Down",
        "kind": "steal"
      },
      {
        "item": "Blood Sword",
        "kind": "steal"
      },
      {
        "item": "Twin Lance",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: ??? (Control).",
    "world": 4,
    "blueMagic": "??? (Control)"
  },
  {
    "no": "222",
    "id": "bestiary-222",
    "name": "Crystal Dragon",
    "level": 62,
    "hp": "17,500",
    "exp": 0,
    "gil": 10000,
    "abp": 32,
    "locations": "Final Dimensional Void — Final Floor (Area 1/3)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Fire, Ice, Lightning, Wind",
    "statusVulnerabilities": "KO, Silence, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Dragon Lance",
        "kind": "steal"
      },
      {
        "item": "Crystal Armor",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float, Regen. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4
  },
  {
    "no": "223",
    "id": "bestiary-223",
    "name": "Necromancer",
    "level": 54,
    "hp": "6,900",
    "exp": 0,
    "gil": 1000,
    "abp": 26,
    "locations": "Final Dimensional Void — Final Floor (Area 2)",
    "weaknesses": "Water",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Holy Water",
        "kind": "steal"
      },
      {
        "item": "Bone Mail",
        "kind": "steal"
      },
      {
        "item": "Holy Water",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4
  },
  {
    "no": "224",
    "id": "bestiary-224",
    "name": "Gorgimera",
    "level": 51,
    "hp": "10,000",
    "exp": 0,
    "gil": 900,
    "abp": 22,
    "locations": "Final Dimensional Void — Final Floor (Area 2/4)",
    "weaknesses": "Water",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Aegis Shield",
        "kind": "steal"
      },
      {
        "item": "Circlet",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4
  },
  {
    "no": "225",
    "id": "bestiary-225",
    "name": "Mindflayer",
    "level": 53,
    "hp": "4,700",
    "exp": 0,
    "gil": 800,
    "abp": 35,
    "locations": "Final Dimensional Void — Final Floor (Area 2/3)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Green Beret",
        "kind": "steal"
      },
      {
        "item": "Main Gauche",
        "kind": "steal"
      },
      {
        "item": "White Robe",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Mind Blast · Flame Thrower (Control).",
    "world": 4,
    "blueMagic": "Mind Blast · Flame Thrower (Control)"
  },
  {
    "no": "226",
    "id": "bestiary-226",
    "name": "Crystelle",
    "level": 52,
    "hp": "3",
    "exp": 0,
    "gil": 2000,
    "abp": 29,
    "locations": "Final Dimensional Void — Final Floor (Area 3/4)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Fire, Ice, Lightning, Earth, Water, Poison, Holy, Wind",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Sleep, Paralyze, Confuse, Berserk, Slow, Stop",
    "drops": [
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Crystal Shield",
        "kind": "steal"
      },
      {
        "item": "Crystal Helm",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4
  },
  {
    "no": "227",
    "id": "bestiary-227",
    "name": "Belphegor",
    "level": 55,
    "hp": "6,000",
    "exp": 0,
    "gil": 950,
    "abp": 21,
    "locations": "Final Dimensional Void — Final Floor (Area 2/4)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Earth",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Moonring Blade",
        "kind": "steal"
      },
      {
        "item": "Rising Sun",
        "kind": "steal"
      },
      {
        "item": "Ice Shield",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4
  },
  {
    "no": "228",
    "id": "bestiary-228",
    "name": "Mover",
    "level": 52,
    "hp": "10,000",
    "exp": 0,
    "gil": 50000,
    "abp": 199,
    "locations": "Final Dimensional Void — Final Floor (Area 4)",
    "weaknesses": "Fire",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "Silence, Darkness, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Flame Scroll",
        "kind": "steal"
      },
      {
        "item": "Water Scroll",
        "kind": "steal"
      },
      {
        "item": "Lightning Scroll",
        "kind": "drop"
      }
    ],
    "notes": "Appears in groups of 3 (199 ABP, 150,000 gil). Defeat all 3 simultaneously with Zeninage before they revive!",
    "world": 4,
    "blueMagic": "Transfusion (Control)",
    "isRare": true,
    "rareRate": "7% encounter rate on Final Floor (199 ABP & 150,000 gil — kill all 3 together with Zeninage!)"
  },
  {
    "no": "229",
    "id": "bestiary-229",
    "name": "Wing Raptor",
    "level": 1,
    "hp": "250",
    "exp": 0,
    "gil": 0,
    "abp": 5,
    "locations": "Wind Shrine (3F)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "230",
    "id": "bestiary-230",
    "name": "Karlabos",
    "level": 5,
    "hp": "650",
    "exp": 0,
    "gil": 0,
    "abp": 5,
    "locations": "Torna Canal",
    "weaknesses": "Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "Slow, Stop",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Tent",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "231",
    "id": "bestiary-231",
    "name": "Siren",
    "level": 2,
    "hp": "900",
    "exp": 0,
    "gil": 0,
    "abp": 5,
    "locations": "Ship Graveyard",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Darkness, Poison, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Bronze Armor",
        "kind": "drop"
      },
      {
        "item": "Bronze Shield",
        "kind": "drop"
      }
    ],
    "notes": "Both forms share 900 HP. Siren starts as a human caster for three turns and turns undead on turn 4. Defeat her while living for Bronze Armor or while undead for Bronze Shield. Fire hits her undead weakness; Poison heals her.",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "232",
    "id": "bestiary-232",
    "name": "Magissa",
    "level": 8,
    "hp": "650",
    "exp": 0,
    "gil": 0,
    "abp": 6,
    "locations": "North Mountain Summit",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Poison, Slow, Stop",
    "drops": [
      {
        "item": "Whip",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Aero.",
    "world": 1,
    "blueMagic": "Aero",
    "isBoss": true
  },
  {
    "no": "233",
    "id": "bestiary-233",
    "name": "Forza",
    "level": 8,
    "hp": "850",
    "exp": 0,
    "gil": 0,
    "abp": 6,
    "locations": "North Mountain Summit (summoned by Magissa)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Power Drink",
        "kind": "drop"
      }
    ],
    "notes": "North Mountain — Magissa (#232) must summon Forza before dying.",
    "world": 1,
    "isBoss": true,
    "isMissable": true,
    "missableCutoff": "North Mountain — Magissa (#232) must summon Forza before dying."
  },
  {
    "no": "234",
    "id": "bestiary-234",
    "name": "Ice Commander",
    "level": 4,
    "hp": "600",
    "exp": 0,
    "gil": 0,
    "abp": 5,
    "locations": "Castle Walse — Water Tower (4F)",
    "weaknesses": "Fire",
    "elementalResistances": "Absorbs: Ice",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Mythril Sword",
        "kind": "steal"
      },
      {
        "item": "Long Sword",
        "kind": "drop"
      }
    ],
    "notes": "Castle Walse Water Tower — optional World 1 boss; locks at World 1 -> World 2.",
    "world": 1,
    "isBoss": true,
    "isMissable": true,
    "missableCutoff": "Castle Walse Water Tower — optional World 1 boss; locks at World 1 -> World 2."
  },
  {
    "no": "235",
    "id": "bestiary-235",
    "name": "Shiva",
    "level": 11,
    "hp": "1,500",
    "exp": 0,
    "gil": 0,
    "abp": 3,
    "locations": "Castle Walse — Water Tower (4F)",
    "weaknesses": "Fire",
    "elementalResistances": "Absorbs: Ice",
    "statusVulnerabilities": "Darkness, Poison, Slow",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "steal"
      },
      {
        "item": "Frost Rod",
        "kind": "drop"
      }
    ],
    "notes": "Castle Walse Water Tower — permanently missable Shiva summon; locks at World 1 -> World 2.",
    "world": 1,
    "isBoss": true,
    "isMissable": true,
    "missableCutoff": "Castle Walse Water Tower — permanently missable Shiva summon; locks at World 1 -> World 2."
  },
  {
    "no": "236",
    "id": "bestiary-236",
    "name": "Garula",
    "level": 3,
    "hp": "1,200",
    "exp": 0,
    "gil": 0,
    "abp": 5,
    "locations": "Tower of Walse (9F Crystal Room)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Poison, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "237",
    "id": "bestiary-237",
    "name": "Liquid Flame",
    "level": 19,
    "hp": "3,000",
    "exp": 0,
    "gil": 0,
    "abp": 6,
    "locations": "Fire-Powered Ship (Engine Room)",
    "weaknesses": "Ice",
    "elementalResistances": "Absorbs: Fire, Wind; Nullifies: Water, Poison",
    "statusVulnerabilities": "KO, Confuse",
    "drops": [
      {
        "item": "Flame Scroll",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "238",
    "id": "bestiary-238",
    "name": "Iron Claw",
    "level": 39,
    "hp": "900",
    "exp": 40,
    "gil": 100,
    "abp": 3,
    "locations": "Karnak Castle (1F Exit — transformed Sergeant)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Hero Cocktail",
        "kind": "steal"
      },
      {
        "item": "Silver Specs",
        "kind": "drop"
      }
    ],
    "notes": "Karnak Castle exit: kill all 3 Cur Nakks FIRST so the Sergeant transforms into Iron Claw. Early Death Claw source.",
    "world": 1,
    "blueMagic": "Death Claw",
    "isBoss": true,
    "isMissable": true,
    "missableCutoff": "Karnak Castle exit — kill all 3 Cur Nakks FIRST so the Sergeant transforms into Iron Claw!"
  },
  {
    "no": "239",
    "id": "bestiary-239",
    "name": "Ifrit",
    "level": 22,
    "hp": "3,000",
    "exp": 0,
    "gil": 0,
    "abp": 5,
    "locations": "Library of the Ancients",
    "weaknesses": "Ice, Water",
    "elementalResistances": "Absorbs: Fire; Nullifies: Poison",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Phoenix Down",
        "kind": "steal"
      },
      {
        "item": "Flame Scroll",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "240",
    "id": "bestiary-240",
    "name": "Byblos",
    "level": 24,
    "hp": "3,600",
    "exp": 0,
    "gil": 0,
    "abp": 7,
    "locations": "Library of the Ancients (B4)",
    "weaknesses": "Fire",
    "elementalResistances": "Absorbs: Ice, Lightning, Earth, Water, Poison, Holy, Wind",
    "statusVulnerabilities": "Darkness, Poison, Paralyze, Berserk, Slow",
    "drops": [
      {
        "item": "Mallet",
        "kind": "steal"
      },
      {
        "item": "Dark Matter",
        "kind": "steal"
      },
      {
        "item": "Iron Draft",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Magic Hammer.",
    "world": 1,
    "blueMagic": "Magic Hammer",
    "isBoss": true
  },
  {
    "no": "241",
    "id": "bestiary-241",
    "name": "Ramuh",
    "level": 21,
    "hp": "4,000",
    "exp": 0,
    "gil": 0,
    "abp": 3,
    "locations": "Forest East of Istory (World 1), Void Castle (later)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Lightning",
    "statusVulnerabilities": "KO, Mini, Darkness, Berserk, Slow, Stop",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Ramuh",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Flash.",
    "world": 1,
    "blueMagic": "Flash",
    "isBoss": true
  },
  {
    "no": "242",
    "id": "bestiary-242",
    "name": "Sandworm",
    "level": 18,
    "hp": "3,000",
    "exp": 0,
    "gil": 0,
    "abp": 5,
    "locations": "Desert of Shifting Sands",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Slow",
    "drops": [],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "243",
    "id": "bestiary-243",
    "name": "Cray Claw",
    "level": 43,
    "hp": "2,000",
    "exp": 0,
    "gil": 0,
    "abp": 5,
    "locations": "Catapult (Below Gohn)",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Coral Sword",
        "kind": "steal"
      },
      {
        "item": "Frost Bow",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "244",
    "id": "bestiary-244",
    "name": "Adamantoise",
    "level": 20,
    "hp": "2,000",
    "exp": 0,
    "gil": 0,
    "abp": 5,
    "locations": "Tycoon Meteorite (Interior)",
    "weaknesses": "Ice",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Silence, Darkness, Poison, Berserk, Slow, Old",
    "drops": [
      {
        "item": "Iron Draft",
        "kind": "steal"
      },
      {
        "item": "Turtle Shell",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Shell, Protect. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "245",
    "id": "bestiary-245",
    "name": "Flame Thrower",
    "level": 22,
    "hp": "2,400",
    "exp": 0,
    "gil": 0,
    "abp": 2,
    "locations": "Ronka Ruins (Exterior Cannon)",
    "weaknesses": "Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "Slow, Stop",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Speed Shake",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Flame Thrower.",
    "world": 1,
    "blueMagic": "Flame Thrower",
    "isBoss": true
  },
  {
    "no": "246",
    "id": "bestiary-246",
    "name": "Rocket Launcher",
    "level": 23,
    "hp": "2,500",
    "exp": 0,
    "gil": 0,
    "abp": 3,
    "locations": "Ronka Ruins (Exterior Cannon)",
    "weaknesses": "Lightning",
    "elementalResistances": "None",
    "statusVulnerabilities": "Slow, Stop",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Iron Draft",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Missile.",
    "world": 1,
    "blueMagic": "Missile",
    "isBoss": true
  },
  {
    "no": "247",
    "id": "bestiary-247",
    "name": "Soul Cannon",
    "level": 36,
    "hp": "22,500",
    "exp": 40,
    "gil": 100,
    "abp": 5,
    "locations": "Ronka Ruins (Exterior — Soul Cannon)",
    "weaknesses": "Lightning",
    "elementalResistances": "Nullifies: Water, Poison, Wind",
    "statusVulnerabilities": "Slow",
    "drops": [
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Dark Matter",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "248",
    "id": "bestiary-248",
    "name": "Launcher",
    "level": 50,
    "hp": "10,800",
    "exp": 0,
    "gil": 0,
    "abp": 0,
    "locations": "Ronka Ruins (Exterior — Soul Cannon)",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Water, Poison, Wind",
    "statusVulnerabilities": "Slow, Stop",
    "drops": [
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "249",
    "id": "bestiary-249",
    "name": "Launcher",
    "level": 50,
    "hp": "10,800",
    "exp": 0,
    "gil": 0,
    "abp": 0,
    "locations": "Ronka Ruins (Exterior — Soul Cannon)",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Water, Poison, Wind",
    "statusVulnerabilities": "Slow, Stop",
    "drops": [
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "250",
    "id": "bestiary-250",
    "name": "Archeoaevis",
    "level": 21,
    "hp": "1,600",
    "exp": 0,
    "gil": 0,
    "abp": 10,
    "locations": "Ronka Ruins (5F)",
    "weaknesses": "Phase 1: Wind. Phases 2–5: none.",
    "elementalResistances": "Phase 1: no absorption. Phase 2: absorbs Ice. Phase 3: absorbs Fire. Phase 4: absorbs Lightning. Phase 5: nullifies all elements.",
    "statusVulnerabilities": "Darkness, Slow",
    "drops": [
      {
        "item": "Goliath Tonic",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float throughout. The listed Lv. 21 and 1,600 HP are for the first form. Phases 2–4 also have 1,600 HP each; the visibly revived Lv. 20 form has 2,500 HP and is instantly defeated by Level 5 Death.",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "251",
    "id": "bestiary-251",
    "name": "Purobolos",
    "level": 22,
    "hp": "1,500",
    "exp": 0,
    "gil": 0,
    "abp": 5,
    "locations": "Walse Meteorite",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Eye Drops",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Self-Destruct.",
    "world": 1,
    "blueMagic": "Self-Destruct",
    "isBoss": true
  },
  {
    "no": "252",
    "id": "bestiary-252",
    "name": "Titan",
    "level": 1,
    "hp": "2,500",
    "exp": 0,
    "gil": 0,
    "abp": 5,
    "locations": "Karnak Meteorite",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Earth",
    "statusVulnerabilities": "Paralyze, Slow, Stop",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Gaia Hammer",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 1,
    "isBoss": true
  },
  {
    "no": "253",
    "id": "bestiary-253",
    "name": "Chimera Brain",
    "level": 19,
    "hp": "3,300",
    "exp": 0,
    "gil": 0,
    "abp": 6,
    "locations": "Ruins Meteorite",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Ice",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Dragon Fang",
        "kind": "steal"
      },
      {
        "item": "Wind Spear",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Aqua Breath.",
    "world": 1,
    "blueMagic": "Aqua Breath",
    "isBoss": true
  },
  {
    "no": "254",
    "id": "bestiary-254",
    "name": "Abductor",
    "level": 22,
    "hp": "1,500",
    "exp": 0,
    "gil": 0,
    "abp": 1,
    "locations": "World 2 Deserted Island",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Gaia Gear",
        "kind": "steal"
      },
      {
        "item": "Ether",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. PERMANENTLY MISSABLE: Solo Bartz MUST WIN the Deserted Island Tent battle — losing advances the story without logging #254 (separate Bestiary slot from Castle of Bal #258!).",
    "world": 2,
    "isBoss": true,
    "isMissable": true,
    "missableCutoff": "World 2 Deserted Island Tent — solo Bartz MUST WIN (losing advances story without logging #254!)."
  },
  {
    "no": "255",
    "id": "bestiary-255",
    "name": "Gilgamesh",
    "level": 26,
    "hp": "11,500",
    "exp": 0,
    "gil": 0,
    "abp": 0,
    "locations": "World 2 Dark Castle (B3F — Solo Galuf)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Mini, Silence, Darkness, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2,
    "isBoss": true
  },
  {
    "no": "256",
    "id": "bestiary-256",
    "name": "Gilgamesh",
    "level": 28,
    "hp": "6,500",
    "exp": 0,
    "gil": 0,
    "abp": 0,
    "locations": "Big Bridge (World 2)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Berserk, Slow, Old",
    "drops": [
      {
        "item": "Hero Cocktail",
        "kind": "steal"
      },
      {
        "item": "Trident",
        "kind": "steal"
      },
      {
        "item": "Wizard's Hat",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Goblin Punch · Aera.",
    "world": 2,
    "blueMagic": "Goblin Punch · Aera",
    "isBoss": true
  },
  {
    "no": "257",
    "id": "bestiary-257",
    "name": "Tyrannosaur",
    "level": 29,
    "hp": "5,000",
    "exp": 0,
    "gil": 0,
    "abp": 9,
    "locations": "Underground Waterway (Exit)",
    "weaknesses": "Fire",
    "elementalResistances": "Nullifies: Ice",
    "statusVulnerabilities": "KO, Darkness, Berserk, Slow, Old",
    "drops": [
      {
        "item": "Golden Shield",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: ??? (counter).",
    "world": 2,
    "blueMagic": "??? (counter)",
    "isBoss": true
  },
  {
    "no": "258",
    "id": "bestiary-258",
    "name": "Abductor",
    "level": 29,
    "hp": "2,500",
    "exp": 0,
    "gil": 0,
    "abp": 2,
    "locations": "Castle of Bal (Front Gate), Pyramid of Moore",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Power Armlet",
        "kind": "steal"
      },
      {
        "item": "Potion",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Vampire.",
    "world": 2,
    "blueMagic": "Vampire",
    "isBoss": true
  },
  {
    "no": "259",
    "id": "bestiary-259",
    "name": "Golem",
    "level": 3,
    "hp": "2,500",
    "exp": 0,
    "gil": 0,
    "abp": 3,
    "locations": "Drakenvale (rescue battle), Final Dimensional Void (later)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Gold Needle",
        "kind": "steal"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2,
    "isBoss": true
  },
  {
    "no": "260",
    "id": "bestiary-260",
    "name": "Dragon Pod",
    "level": 33,
    "hp": "12,000",
    "exp": 0,
    "gil": 0,
    "abp": 10,
    "locations": "Drakenvale Summit",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Darkness, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Elixir",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Regen. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2,
    "isBoss": true
  },
  {
    "no": "261",
    "id": "bestiary-261",
    "name": "Dragon Flower",
    "level": 31,
    "hp": "100",
    "exp": 0,
    "gil": 0,
    "abp": 0,
    "locations": "Drakenvale Summit (with Dragon Pod)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "All standard statuses",
    "drops": [
      {
        "item": "Phoenix Down",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Regen. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2,
    "isBoss": true
  },
  {
    "no": "262",
    "id": "bestiary-262",
    "name": "Gilgamesh",
    "level": 31,
    "hp": "8,888",
    "exp": 0,
    "gil": 0,
    "abp": 0,
    "locations": "Xezat's Fleet (Ship Bow)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Silence, Darkness, Berserk, Slow, Old",
    "drops": [
      {
        "item": "Genji Gloves",
        "kind": "steal"
      },
      {
        "item": "Golden Shield",
        "kind": "drop"
      }
    ],
    "notes": "GENJI STEAL #1: Steal Genji Gloves! Drop HP below 6,000 first so #263 Enkidu spawns.",
    "world": 2,
    "blueMagic": "Missile · Death Claw",
    "isBoss": true
  },
  {
    "no": "263",
    "id": "bestiary-263",
    "name": "Enkidu",
    "level": 29,
    "hp": "4,000",
    "exp": 0,
    "gil": 0,
    "abp": 0,
    "locations": "Xezat's Fleet (summoned by Gilgamesh < 6,000 HP)",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Silence, Darkness, Berserk, Slow, Old",
    "drops": [
      {
        "item": "Green Beret",
        "kind": "steal"
      }
    ],
    "notes": "Auto: Float. Summoned when #262 Gilgamesh drops below 6,000 HP on Xezat’s Fleet.",
    "world": 2,
    "blueMagic": "Aera · Vampire · Missile",
    "isBoss": true,
    "isMissable": true,
    "missableCutoff": "Xezat's Fleet (World 2) — drop Gilgamesh (#262) below 6,000 HP so Enkidu spawns!"
  },
  {
    "no": "264",
    "id": "bestiary-264",
    "name": "Atomos",
    "level": 41,
    "hp": "19,997",
    "exp": 0,
    "gil": 0,
    "abp": 12,
    "locations": "Barrier Tower (Roof)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Sleep",
    "drops": [
      {
        "item": "Ether",
        "kind": "steal"
      },
      {
        "item": "Flail",
        "kind": "steal"
      },
      {
        "item": "Dark Matter",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Haste. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2,
    "isBoss": true
  },
  {
    "no": "265",
    "id": "bestiary-265",
    "name": "???",
    "level": 77,
    "hp": "7,777",
    "exp": 0,
    "gil": 0,
    "abp": 15,
    "locations": "Great Forest of Moore — Guardian Tree",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Fire; Nullifies: Holy, Ice, Lightning, Poison",
    "statusVulnerabilities": "KO, Darkness, Slow",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Ash",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2,
    "isBoss": true
  },
  {
    "no": "266",
    "id": "bestiary-266",
    "name": "???",
    "level": 77,
    "hp": "7,777",
    "exp": 0,
    "gil": 0,
    "abp": 15,
    "locations": "Great Forest of Moore — Guardian Tree",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Earth; Nullifies: Holy, Ice, Lightning, Poison",
    "statusVulnerabilities": "KO, Darkness, Slow",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Ash",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 2,
    "isBoss": true
  },
  {
    "no": "267",
    "id": "bestiary-267",
    "name": "???",
    "level": 77,
    "hp": "7,777",
    "exp": 0,
    "gil": 0,
    "abp": 15,
    "locations": "Great Forest of Moore — Guardian Tree",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Water; Nullifies: Holy, Ice, Lightning, Poison",
    "statusVulnerabilities": "KO, Darkness, Slow",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Ash",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Aqua Breath.",
    "world": 2,
    "blueMagic": "Aqua Breath",
    "isBoss": true
  },
  {
    "no": "268",
    "id": "bestiary-268",
    "name": "???",
    "level": 77,
    "hp": "7,777",
    "exp": 0,
    "gil": 0,
    "abp": 15,
    "locations": "Great Forest of Moore — Guardian Tree",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Wind; Nullifies: Holy, Ice, Lightning, Poison",
    "statusVulnerabilities": "KO, Darkness, Slow",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Ash",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Aeroga.",
    "world": 2,
    "blueMagic": "Aeroga",
    "isBoss": true
  },
  {
    "no": "269",
    "id": "bestiary-269",
    "name": "Catoblepas",
    "level": 38,
    "hp": "5,000",
    "exp": 0,
    "gil": 0,
    "abp": 3,
    "locations": "World 2 NW Forest (via Submarine Underwater Cave)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Poison, Stop",
    "drops": [
      {
        "item": "Phoenix Down",
        "kind": "steal"
      },
      {
        "item": "Catoblepas",
        "kind": "drop"
      }
    ],
    "notes": "World 2 NW Forest (via Submarine) — permanently missable Catoblepas summon; locks at World 2 -> World 3.",
    "world": 2,
    "isBoss": true,
    "isMissable": true,
    "missableCutoff": "World 2 NW Forest (via Submarine) — permanently missable Catoblepas summon; locks at World 2 -> World 3."
  },
  {
    "no": "270",
    "id": "bestiary-270",
    "name": "Gil Turtle",
    "level": 57,
    "hp": "32,768",
    "exp": 0,
    "gil": 5000,
    "abp": 3,
    "locations": "Gil Cave (World 2)",
    "weaknesses": "Ice",
    "elementalResistances": "Absorbs: Fire, Lightning, Earth, Water, Poison, Wind; Nullifies: Holy",
    "statusVulnerabilities": "Slow",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "steal"
      }
    ],
    "notes": "Starts with Shell and Protect. In Pixel Remaster version 1.1.0 and later, HP-draining attacks no longer defeat it instantly. Use a Knight with Cover and Guard, cast Float, and attack with Blizzaga or Spellblade Blizzaga.",
    "world": 2,
    "isBoss": true,
    "isMissable": true,
    "missableCutoff": "Gil Cave (World 2) — optional Gil Turtle boss; locks permanently at World 2 -> World 3."
  },
  {
    "no": "271",
    "id": "bestiary-271",
    "name": "Carbuncle",
    "level": 44,
    "hp": "15,000",
    "exp": 0,
    "gil": 0,
    "abp": 11,
    "locations": "World 2 Dark Castle (10F Teleporter Room)",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "Silence, Darkness, Slow",
    "drops": [
      {
        "item": "Reflect Ring",
        "kind": "steal"
      },
      {
        "item": "Goliath Tonic",
        "kind": "steal"
      },
      {
        "item": "Turtle Shell",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float, Reflect. World 2 Dark Castle 10F — permanently missable Carbuncle summon; locks upon beating 13F boss.",
    "world": 2,
    "isBoss": true,
    "isMissable": true,
    "missableCutoff": "World 2 Dark Castle 10F — permanently missable Carbuncle summon; locks upon beating 13F boss."
  },
  {
    "no": "272",
    "id": "bestiary-272",
    "name": "Gilgamesh",
    "level": 53,
    "hp": "55,000 / 60,000",
    "exp": 0,
    "gil": 0,
    "abp": 0,
    "locations": "World 2 Dark Castle (11F — Open Empty Chest!)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Slow",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Gauntlets",
        "kind": "steal"
      },
      {
        "item": "Genji Helm",
        "kind": "steal"
      },
      {
        "item": "Excalipoor",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Regen. GENJI STEAL #2: Open 11F Empty Chest to trigger! Drop below 42,000 HP -> transforms (60,000 HP) -> steal Genji Helm before banishment (auto-drops Excalipoor).",
    "world": 2,
    "blueMagic": "Lilliputian Lyric · Flash · Pond's Chorus · Time Slip",
    "isBoss": true,
    "isMissable": true,
    "missableCutoff": "World 2 Dark Castle 11F — MUST open 11F Empty Chest to trigger Gilgamesh #4 (Genji Helm) AND unlock #295/#298!"
  },
  {
    "no": "273",
    "id": "bestiary-273",
    "name": "World 2 Dark Sovereign",
    "level": 66,
    "hp": "32,768",
    "exp": 0,
    "gil": 0,
    "abp": 0,
    "locations": "World 2 Dark Castle (13F Throne Room)",
    "weaknesses": "Holy",
    "elementalResistances": "Nullifies: Poison",
    "statusVulnerabilities": "Slow",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Judgment Staff",
        "kind": "steal"
      }
    ],
    "notes": "Auto: Regen. Blue Magic source: Doom · Level 3 Flare.",
    "world": 2,
    "spoilerName": "Exdeath (Castle Exdeath)",
    "blueMagic": "Doom · Level 3 Flare",
    "isBoss": true
  },
  {
    "no": "274",
    "id": "bestiary-274",
    "name": "Antlion",
    "level": 34,
    "hp": "8,100",
    "exp": 0,
    "gil": 3000,
    "abp": 5,
    "locations": "World 3 Pitfall near Boko (Antlion Cave)",
    "weaknesses": "Water",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "Silence, Darkness, Sleep, Berserk, Slow, Old",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Cottage",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3,
    "isBoss": true
  },
  {
    "no": "275",
    "id": "bestiary-275",
    "name": "Melusine",
    "level": 29,
    "hp": "20,000",
    "exp": 0,
    "gil": 0,
    "abp": 20,
    "locations": "Great Forest of Moore (World 3 — Airship)",
    "weaknesses": "Fire",
    "elementalResistances": "Absorbs: Ice, Lightning; Nullifies: Earth, Water, Poison, Holy, Wind",
    "statusVulnerabilities": "Silence, Darkness, Sleep, Paralyze, Confuse, Slow, Stop",
    "drops": [
      {
        "item": "Leather Armor",
        "kind": "steal"
      },
      {
        "item": "Maiden's Kiss",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3,
    "isBoss": true
  },
  {
    "no": "276",
    "id": "bestiary-276",
    "name": "Gargoyle",
    "level": 33,
    "hp": "5,000",
    "exp": 0,
    "gil": 0,
    "abp": 10,
    "locations": "Pyramid of Moore, Island Shrine, Great Sea Trench & Istory Falls Entrances",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Holy",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Phoenix Down",
        "kind": "steal"
      },
      {
        "item": "Hi-Potion",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Transfusion.",
    "world": 3,
    "blueMagic": "Transfusion",
    "isBoss": true
  },
  {
    "no": "277",
    "id": "bestiary-277",
    "name": "Wendigo",
    "level": 7,
    "hp": "20,000",
    "exp": 0,
    "gil": 0,
    "abp": 20,
    "locations": "Island Shrine (Summit)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Water; Nullifies: Earth",
    "statusVulnerabilities": "Darkness, Sleep, Slow",
    "drops": [
      {
        "item": "Dark Matter",
        "kind": "steal"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Mind Blast.",
    "world": 3,
    "blueMagic": "Mind Blast",
    "isBoss": true
  },
  {
    "no": "278",
    "id": "bestiary-278",
    "name": "Odin",
    "level": 2,
    "hp": "17,000",
    "exp": 0,
    "gil": 0,
    "abp": 20,
    "locations": "Castle of Bal Basement (via Jachol Cave in World 3)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Holy",
    "statusVulnerabilities": "Petrify, Silence, Darkness, Sleep, Paralyze, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Protect Ring",
        "kind": "steal"
      },
      {
        "item": "Flame Shield",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3,
    "isBoss": true
  },
  {
    "no": "279",
    "id": "bestiary-279",
    "name": "Minotaur",
    "level": 37,
    "hp": "19,850",
    "exp": 0,
    "gil": 0,
    "abp": 20,
    "locations": "Fork Tower (Right / Power Tower)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Earth, Water, Poison, Holy",
    "statusVulnerabilities": "None",
    "drops": [
      {
        "item": "Leather Shoes",
        "kind": "steal"
      },
      {
        "item": "Fuma Shuriken",
        "kind": "steal"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3,
    "isBoss": true
  },
  {
    "no": "280",
    "id": "bestiary-280",
    "name": "Omniscient",
    "level": 53,
    "hp": "16,999",
    "exp": 0,
    "gil": 0,
    "abp": 20,
    "locations": "Fork Tower (Left / Magic Tower)",
    "weaknesses": "Wind",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Paralyze, Berserk, Slow, Stop, Old",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Kornago Gourd",
        "kind": "steal"
      }
    ],
    "notes": "Auto: Regen, Shell, Protect. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3,
    "isBoss": true
  },
  {
    "no": "281",
    "id": "bestiary-281",
    "name": "Triton",
    "level": 37,
    "hp": "13,333",
    "exp": 0,
    "gil": 0,
    "abp": 20,
    "locations": "Great Sea Trench (Tablet #3 Chamber)",
    "weaknesses": "Ice",
    "elementalResistances": "Absorbs: Fire",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Stop, Old",
    "drops": [
      {
        "item": "Gold Needle",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Iron Draft",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Flame Thrower · Self-Destruct (confused only).",
    "world": 3,
    "blueMagic": "Flame Thrower · Self-Destruct (confused only)",
    "isBoss": true
  },
  {
    "no": "282",
    "id": "bestiary-282",
    "name": "Nereid",
    "level": 20,
    "hp": "13,333",
    "exp": 0,
    "gil": 0,
    "abp": 20,
    "locations": "Great Sea Trench (Tablet #3 Chamber)",
    "weaknesses": "Fire",
    "elementalResistances": "Absorbs: Ice",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Stop, Old",
    "drops": [
      {
        "item": "Gold Needle",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Power Drink",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3,
    "isBoss": true
  },
  {
    "no": "283",
    "id": "bestiary-283",
    "name": "Phobos",
    "level": 39,
    "hp": "13,333",
    "exp": 0,
    "gil": 0,
    "abp": 20,
    "locations": "Great Sea Trench (Tablet #3 Chamber)",
    "weaknesses": "Earth",
    "elementalResistances": "Absorbs: Poison",
    "statusVulnerabilities": "KO, Petrify, Silence, Darkness, Poison, Sleep, Paralyze, Confuse, Stop, Old",
    "drops": [
      {
        "item": "Gold Needle",
        "kind": "steal"
      },
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Goliath Tonic",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 3,
    "isBoss": true
  },
  {
    "no": "284",
    "id": "bestiary-284",
    "name": "Leviathan",
    "level": 37,
    "hp": "40,000",
    "exp": 0,
    "gil": 0,
    "abp": 20,
    "locations": "Istory Falls (Tablet #4 Chamber)",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Water; Nullifies: Fire, Earth",
    "statusVulnerabilities": "Silence, Darkness, Slow",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Reflect Ring",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Aqua Breath.",
    "world": 3,
    "blueMagic": "Aqua Breath",
    "isBoss": true
  },
  {
    "no": "285",
    "id": "bestiary-285",
    "name": "Sunken Tower Mimic",
    "level": 77,
    "hp": "47,714",
    "exp": 0,
    "gil": 0,
    "abp": 50,
    "locations": "Sunken Tower of Walse (World 3 — Submarine)",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Water",
    "statusVulnerabilities": "Silence, Slow",
    "drops": [
      {
        "item": "Leather Armor",
        "kind": "steal"
      },
      {
        "item": "Gold Hairpin",
        "kind": "steal"
      },
      {
        "item": "Tiger Mask",
        "kind": "drop"
      }
    ],
    "notes": "Win by taking ZERO actions until the duel ends (awards Mime job + 50 ABP!).",
    "world": 3,
    "spoilerName": "Famed Mimic Gogo",
    "blueMagic": "Aqua Breath",
    "isBoss": true
  },
  {
    "no": "286",
    "id": "bestiary-286",
    "name": "Bahamut",
    "level": 99,
    "hp": "40,000",
    "exp": 0,
    "gil": 0,
    "abp": 25,
    "locations": "North Mountain Summit (World 3 — after Tablet #1)",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "Silence, Darkness, Slow, Stop",
    "drops": [
      {
        "item": "Dragon Fang",
        "kind": "steal"
      },
      {
        "item": "Dragon Fang",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Blue Magic source: Aqua Breath.",
    "world": 3,
    "blueMagic": "Aqua Breath",
    "isBoss": true
  },
  {
    "no": "287",
    "id": "bestiary-287",
    "name": "Apanda",
    "level": 59,
    "hp": "22,200",
    "exp": 0,
    "gil": 0,
    "abp": 16,
    "locations": "Final Dimensional Void — Library",
    "weaknesses": "Fire",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Berserk, Slow",
    "drops": [
      {
        "item": "Ash",
        "kind": "steal"
      },
      {
        "item": "Ash",
        "kind": "drop"
      }
    ],
    "notes": "Blue Magic source: Magic Hammer.",
    "world": 4,
    "blueMagic": "Magic Hammer",
    "isBoss": true
  },
  {
    "no": "288",
    "id": "bestiary-288",
    "name": "Calofisteri",
    "level": 68,
    "hp": "18,000",
    "exp": 0,
    "gil": 0,
    "abp": 20,
    "locations": "Final Dimensional Void — Forest",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Poison, Slow, Old",
    "drops": [
      {
        "item": "Plumed Hat",
        "kind": "steal"
      },
      {
        "item": "Reflect Ring",
        "kind": "steal"
      },
      {
        "item": "Diamond Plate",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4,
    "isBoss": true
  },
  {
    "no": "289",
    "id": "bestiary-289",
    "name": "Azulmagia",
    "level": 57,
    "hp": "27,900",
    "exp": 0,
    "gil": 0,
    "abp": 22,
    "locations": "Final Dimensional Void — Void Castle (Prison)",
    "weaknesses": "Poison",
    "elementalResistances": "None",
    "statusVulnerabilities": "Darkness",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Titan's Gloves",
        "kind": "steal"
      },
      {
        "item": "Black Cowl",
        "kind": "drop"
      }
    ],
    "notes": "Steal Titan's Gloves before finishing. It can copy Aeroga, 1000 Needles, Level 3 Flare, Aqua Breath, Magic Hammer and Self-Destruct. Teaching it Self-Destruct makes it use that attack on its next turn.",
    "world": 4,
    "blueMagic": "22 native spells: 20 party-targeted, plus self-cast Mighty Guard (reflectable) and White Wind (not reflectable). Some spells only occur after a copied spell.",
    "isBoss": true
  },
  {
    "no": "290",
    "id": "bestiary-290",
    "name": "Alte Roite",
    "level": 58,
    "hp": "6,000",
    "exp": 0,
    "gil": 0,
    "abp": 11,
    "locations": "Final Dimensional Void — Void Castle (Prison)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Poison, Berserk, Slow",
    "drops": [
      {
        "item": "Potion",
        "kind": "steal"
      },
      {
        "item": "Holy Water",
        "kind": "steal"
      },
      {
        "item": "Healing Staff",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4,
    "isBoss": true
  },
  {
    "no": "291",
    "id": "bestiary-291",
    "name": "Jura Aevis",
    "level": 61,
    "hp": "15,000",
    "exp": 0,
    "gil": 0,
    "abp": 11,
    "locations": "Final Dimensional Void — Void Castle (transformed Alte Roite)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Fire, Ice, Lightning, Wind; Nullifies: Earth",
    "statusVulnerabilities": "Silence, Darkness, Poison, Paralyze, Slow, Old",
    "drops": [
      {
        "item": "Turtle Shell",
        "kind": "steal"
      },
      {
        "item": "Dragon Lance",
        "kind": "steal"
      },
      {
        "item": "Dragon Fang",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Float. Void Castle — let Alte Roite (#290) transform into Jura Aevis before killing it!",
    "world": 4,
    "isBoss": true,
    "isMissable": true,
    "missableCutoff": "Void Castle — let Alte Roite (#290) transform into Jura Aevis before killing it!",
    "isRare": true,
    "rareRate": "Conditional transformation of Alte Roite (#290) in Void Castle"
  },
  {
    "no": "292",
    "id": "bestiary-292",
    "name": "Catastrophe",
    "level": 71,
    "hp": "19,997",
    "exp": 0,
    "gil": 0,
    "abp": 21,
    "locations": "Final Dimensional Void — Void Castle (Prison)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Earth",
    "statusVulnerabilities": "Darkness, Paralyze, Slow, Old",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Cottage",
        "kind": "steal"
      },
      {
        "item": "Gold Needle",
        "kind": "drop"
      }
    ],
    "notes": "Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4,
    "isBoss": true
  },
  {
    "no": "293",
    "id": "bestiary-293",
    "name": "Void Castle Throne Boss",
    "level": 97,
    "hp": "33,333",
    "exp": 0,
    "gil": 0,
    "abp": 20,
    "locations": "Final Dimensional Void — Void Castle (Throne)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Mini, Silence, Darkness, Slow, Old",
    "drops": [
      {
        "item": "Staff of Light",
        "kind": "steal"
      },
      {
        "item": "Aegis Shield",
        "kind": "steal"
      },
      {
        "item": "Elven Mantle",
        "kind": "drop"
      }
    ],
    "notes": "Defeating this boss closes the Phantom Village Boko Chocobo World Tour (Mirage Vest reward — finish tour first!).",
    "world": 4,
    "spoilerName": "Halicarnassus",
    "isBoss": true
  },
  {
    "no": "294",
    "id": "bestiary-294",
    "name": "Twintania",
    "level": 39,
    "hp": "50,000",
    "exp": 0,
    "gil": 0,
    "abp": 24,
    "locations": "Final Dimensional Void — Void Castle (Exit)",
    "weaknesses": "Water, Holy",
    "elementalResistances": "None",
    "statusVulnerabilities": "KO, Petrify, Toad, Silence, Darkness, Slow, Stop",
    "drops": [
      {
        "item": "Titan's Axe",
        "kind": "steal"
      },
      {
        "item": "Murasame",
        "kind": "drop"
      },
      {
        "item": "Phoenix Down",
        "kind": "steal"
      },
      {
        "item": "Flame Shield",
        "kind": "steal"
      },
      {
        "item": "Tinklebell",
        "kind": "drop"
      }
    ],
    "notes": "Steal Titan’s Axe during Gigaflare charging phase (when it becomes vulnerable to Death/Break); drops Tinklebell (normal) or Murasame (charging).",
    "world": 4,
    "blueMagic": "Mind Blast",
    "isBoss": true
  },
  {
    "no": "295",
    "id": "bestiary-295",
    "name": "Gilgamesh",
    "level": 59,
    "hp": "37,000",
    "exp": 0,
    "gil": 15,
    "abp": 0,
    "locations": "Final Dimensional Void — Final Floor (Area 1 — Solo)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Slow",
    "drops": [
      {
        "item": "Genji Shield",
        "kind": "steal"
      },
      {
        "item": "Magic Bow",
        "kind": "drop"
      }
    ],
    "notes": "GENJI STEAL #3: Steal Genji Shield on Turn 1! Fight ends automatically once HP drops below 30,000 (7,000 HP buffer).",
    "world": 4,
    "isBoss": true,
    "isMissable": true,
    "missableCutoff": "Void Final Floor Area 1 — requires opening World 2 Dark Castle 11F Empty Chest (Genji Shield steal!)."
  },
  {
    "no": "296",
    "id": "bestiary-296",
    "name": "Final Floor Guardian",
    "level": 66,
    "hp": "44,044",
    "exp": 0,
    "gil": 0,
    "abp": 27,
    "locations": "Final Dimensional Void — Final Floor (Area 4)",
    "weaknesses": "Fire, Ice, Lightning, Earth, Water, Poison, Holy, Wind",
    "elementalResistances": "None",
    "statusVulnerabilities": "Silence, Darkness, Slow",
    "drops": [
      {
        "item": "Elixir",
        "kind": "steal"
      },
      {
        "item": "Thief's Gloves",
        "kind": "steal"
      },
      {
        "item": "Luminous Robe",
        "kind": "drop"
      }
    ],
    "notes": "Destroy all 4 Barriers (#297) first. Bring #296 below 10,000 HP without defeating it so Gilgamesh (#298) arrives. This boss returns when you load starred clear data in Pixel Remaster.",
    "world": 4,
    "spoilerName": "Necrophobe",
    "blueMagic": "Flash",
    "isBoss": true
  },
  {
    "no": "297",
    "id": "bestiary-297",
    "name": "Barrier",
    "level": 44,
    "hp": "8,800",
    "exp": 0,
    "gil": 0,
    "abp": 0,
    "locations": "Final Dimensional Void — Final Floor (Area 4 — with #296)",
    "weaknesses": "None",
    "elementalResistances": "Nullifies: Earth",
    "statusVulnerabilities": "KO, Petrify, Silence, Slow, Stop",
    "drops": [
      {
        "item": "Hi-Potion",
        "kind": "steal"
      },
      {
        "item": "Reflect Ring",
        "kind": "steal"
      }
    ],
    "notes": "Auto: Reflect. Standard Pixel Remaster Bestiary entry (shared across saves).",
    "world": 4,
    "isBoss": true
  },
  {
    "no": "298",
    "id": "bestiary-298",
    "name": "Gilgamesh",
    "level": 93,
    "hp": "55,000",
    "exp": 0,
    "gil": 0,
    "abp": 0,
    "locations": "Final Dimensional Void — Final Floor (Area 4 — #296 < 10,000 HP)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "None",
    "drops": [
      {
        "item": "Genji Armor",
        "kind": "steal"
      }
    ],
    "notes": "GENJI STEAL #4: Steal Genji Armor during dialogue before Self-Destruct! Requires 11F Empty Chest chain.",
    "world": 4,
    "isBoss": true,
    "isMissable": true,
    "missableCutoff": "Void Final Floor Area 4 — requires 11F Empty Chest AND dropping Final Floor Guardian (#296) <10,000 HP without bursting to 0 (Genji Armor steal!)."
  },
  {
    "no": "299",
    "id": "bestiary-299",
    "name": "Dimensional Machine Superboss",
    "level": 119,
    "hp": "55,530",
    "exp": 0,
    "gil": 50000,
    "abp": 100,
    "locations": "Final Dimensional Void — Cave (Roaming Superboss)",
    "weaknesses": "Lightning",
    "elementalResistances": "Absorbs: Fire, Ice, Earth, Water, Poison, Holy, Wind",
    "statusVulnerabilities": "Slow, Stop, Zombie",
    "drops": [
      {
        "item": "Superboss Machine Badge",
        "spoilerItem": "Omega Badge",
        "kind": "drop"
      }
    ],
    "notes": "Auto: Shell, Reflect. Permanent Reflect! Cheese: 3x Sing (Romeo’s Ballad Stop stunlock) + Dual-Wield Spellblade Thundaga + Rapid Fire (Flame Ring/Shield).",
    "world": 4,
    "spoilerName": "Omega",
    "blueMagic": "Flame Thrower",
    "isBoss": true
  },
  {
    "no": "300",
    "id": "bestiary-300",
    "name": "Dimensional Dragon Superboss",
    "level": 97,
    "hp": "55,500",
    "exp": 0,
    "gil": 0,
    "abp": 100,
    "locations": "Final Dimensional Void — Final Floor (Area 3 — Ragnarok Chest)",
    "weaknesses": "None",
    "elementalResistances": "Absorbs: Holy",
    "statusVulnerabilities": "Berserk, Darkness, Silence, Slow",
    "drops": [
      {
        "item": "Dragon Fang",
        "kind": "steal"
      },
      {
        "item": "Dragon's Whisker",
        "kind": "steal"
      },
      {
        "item": "Dragon Seal",
        "kind": "drop"
      }
    ],
    "notes": "Opens with guaranteed Tidal Wave! Equip Coral Rings (absorbs Tidal Wave) + Ice Shields; Berserk + Flash (Blind) + Golem OR 4x Dual-Wield Dragon Lance Jump.",
    "world": 4,
    "spoilerName": "Shinryu",
    "blueMagic": "Roulette · Mighty Guard (counter) · Level 2 Old (counter) · Level 3 Flare (counter)",
    "isBoss": true
  },
  {
    "no": "301",
    "id": "bestiary-301",
    "name": "Final Void Sovereign",
    "level": 77,
    "hp": "49,001",
    "exp": 0,
    "gil": 0,
    "abp": 0,
    "locations": "Final Dimensional Void — Final Floor (Final Battle Phase 1)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Slow",
    "drops": [
      {
        "item": "Phoenix Down",
        "kind": "steal"
      },
      {
        "item": "Wonder Wand",
        "kind": "steal"
      }
    ],
    "notes": "Blue Magic source: Doom.",
    "world": 4,
    "spoilerName": "Exdeath (Final Floor)",
    "blueMagic": "Doom",
    "isBoss": true
  },
  {
    "no": "302",
    "id": "bestiary-302",
    "name": "Final Void Avatar",
    "level": 86,
    "hp": "55,000 / 50,000 / 55,000 / 60,000",
    "exp": 0,
    "gil": 0,
    "abp": 0,
    "locations": "Final Dimensional Void — Final Floor (Final Battle Phase 2)",
    "weaknesses": "None",
    "elementalResistances": "None",
    "statusVulnerabilities": "Petrify, Silence, Darkness, Stop, Old",
    "drops": [
      {
        "item": "Fuma Shuriken",
        "kind": "steal"
      },
      {
        "item": "Murakumo",
        "kind": "steal"
      },
      {
        "item": "Ragnarok",
        "kind": "steal"
      },
      {
        "item": "Dragon Lance",
        "kind": "steal"
      }
    ],
    "notes": "Four targets: upper-left dragon Lv. 83/55,000 HP (reported to use Grand Cross immediately below 10,000 HP, then Attack or Meteor), bottom-middle Lv. 67/55,000 (Almagest; Break Spellblade), right Lv. 81/50,000 (Vacuum Wave; Dark Spark then Level 5 Death if it lands), and far left Lv. 86/60,000 (caster; third Magic Lamp use, Doom, Iainuki or Antilixir). Use area damage to avoid leaving one part alone.",
    "world": 4,
    "blueMagic": "Aeroga (Lv. 86 far-left target)",
    "spoilerName": "Neo Exdeath",
    "isBoss": true
  }
];

export const BESTIARY_BY_NO: Readonly<Record<string, BestiaryEntry>> = Object.fromEntries(
  BESTIARY.map((entry) => [entry.no, entry]),
);

export const MISSABLE_BESTIARY_COUNT: number = BESTIARY.filter((e) => Boolean(e.isMissable)).length;

export const GILGAMESH_GENJI_STEALS: readonly {
  piece: string;
  bestiaryNo: string;
  pickupId: string;
  location: string;
  hpPhase: string;
  trap: string;
}[] = [
  {
    piece: 'Genji Gloves',
    bestiaryNo: '262',
    pickupId: 'pickup-genji-gloves',
    location: "Xezat's Fleet (World 2 — Gilgamesh Fight #3, ship bow)",
    hpPhase: '8,888 HP (drop below 6,000 HP so #263 Enkidu spawns)',
    trap: 'Steal before finishing him — and do NOT kill him before Enkidu (#263) spawns for Bestiary!',
  },
  {
    piece: 'Genji Helm',
    bestiaryNo: '272',
    pickupId: 'pickup-11f-empty-chest-genji-helm',
    location: 'World 2 Dark Castle 11F (Gilgamesh Fight #4)',
    hpPhase: '55,000 HP at first, then 60,000 HP after transforming',
    trap: 'Open the empty chest on 11F to start the fight. Wait for him to transform, then steal before he is banished. Skipping this fight also skips #295 and #298.',
  },
  {
    piece: 'Genji Shield',
    bestiaryNo: '295',
    pickupId: 'pickup-genji-shield',
    location: 'Final Dimensional Void — Final Floor Area 1 (Solo Gilgamesh Fight #5)',
    hpPhase: '37,000 HP (auto-ends below 30,000 HP)',
    trap: 'Steal on Turn 1! Only a 7,000-HP damage buffer before he stops fighting and leaves (requires 11F Empty Chest chain).',
  },
  {
    piece: 'Genji Armor',
    bestiaryNo: '298',
    pickupId: 'pickup-genji-armor',
    location: 'Final Dimensional Void — Final Floor Area 4 (Necrophobe Fight — Gilgamesh #6)',
    hpPhase: '55,000 HP (arrives when #296 Necrophobe drops below 10,000 HP)',
    trap: 'Don’t defeat Necrophobe before Gilgamesh appears. Steal during Gilgamesh’s dialogue before he uses Self-Destruct.',
  },
];
