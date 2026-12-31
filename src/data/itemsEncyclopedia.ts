import type { ItemEncyclopediaEntry } from '../types/guide';

/**
 * Comprehensive Final Fantasy V Pixel Remaster Equipment, Consumables & Key Items Catalog.
 * - All 107 PR Weapons (incl. all 12 Kuza Sealed Weapons, 15 battle-usable spell/proc weapons & rods)
 * - All 58 PR Armor pieces + 21 PR Accessories (incl. 4-piece Genji set, Ribbon, Mirage Vest, Rings)
 * - 26 PR Consumables / Mix Ingredients / Chemist Drinks / Ninja Scrolls / Boss Summon Items
 * - 18 PR Key Items (incl. Magic Lamp, Guardian Branch, 4 Tablets, Superboss Trophies)
 * - 100% bidirectional droppedByNos matching BESTIARY (#001-#302) & 100% TOWN_SHOPS parity.
 */
export const ITEMS_ENCYCLOPEDIA: readonly ItemEncyclopediaEntry[] = [
  {
    "id": "item-wep-broadsword",
    "name": "Broadsword",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 15 · ACC 100%",
    "cost": "280 gil",
    "effect": "A basic broadsword.",
    "sources": "Wind Shrine 3F",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-long-sword",
    "name": "Long Sword",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 22 · ACC 100%",
    "cost": "480 gil",
    "effect": "A basic longsword.",
    "sources": "Carwen and Walse shops",
    "droppedByNos": [
      "026",
      "234"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-mythril-sword",
    "name": "Mythril Sword",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 31 · ACC 100%",
    "cost": "880 gil",
    "effect": "A sword forged from mythril.",
    "sources": "Karnak shop",
    "droppedByNos": [
      "026",
      "234"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-coral-sword",
    "name": "Coral Sword",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 37 · ACC 100% · Lightning",
    "cost": "2,800 gil",
    "effect": "A sword infused with the power of lightning.",
    "sources": "Jachol shop / steal from Cray Claw (Catapult)",
    "droppedByNos": [
      "243"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-ancient-sword",
    "name": "Ancient Sword",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 43 · ACC 100%",
    "cost": "4,200 gil",
    "effect": "A sword that sometimes causes enemies to age.",
    "sources": "Ronka Ruins Level 4",
    "droppedByNos": [
      "186"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-sleep-blade",
    "name": "Sleep Blade",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 49 · ACC 100%",
    "cost": "5,600 gil",
    "effect": "A sword that sometimes puts enemies to sleep.",
    "sources": "Castle of Bal · Regole and Quelb shops",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-rune-blade",
    "name": "Rune Blade",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 50 · ACC 99%",
    "cost": "19,000 gil",
    "effect": "A sword that uses MP to perform critical hits.",
    "sources": "Istory Falls B2",
    "droppedByNos": [
      "203"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-great-sword",
    "name": "Great Sword",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 57 · ACC 100%",
    "cost": "8,400 gil",
    "effect": "A sword with a broad blade.",
    "sources": "Castle of Bal",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-flametongue",
    "name": "Flametongue",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 63 · ACC 100% · Fire",
    "cost": "10,000 gil",
    "effect": "A sword infused with the power of fire.",
    "sources": "Phantom Village shop",
    "droppedByNos": [
      "213"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-icebrand",
    "name": "Icebrand",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 65 · ACC 100% · Ice",
    "cost": "11,000 gil",
    "effect": "A sword infused with the power of ice.",
    "sources": "World 2 Dark Castle 7F",
    "droppedByNos": [
      "216"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-blood-sword",
    "name": "Blood Sword",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 84 · ACC 25%",
    "cost": "16,000 gil",
    "effect": "A sword that siphons away the target's HP.",
    "sources": "Barrier Tower 2F · Final Dimensional Void Ruins",
    "droppedByNos": [
      "221"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-defender",
    "name": "Defender",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 99 · ACC 100% · Casts Protect",
    "cost": "11,000 gil",
    "effect": "A blade that sometimes parries enemy attacks; casts Protect when used in battle.",
    "sources": "Fork Tower - White Tower 7F",
    "droppedByNos": [
      "186",
      "202"
    ],
    "recovery": "revisitable",
    "battleCastSpell": "Protect (single ally · NOT consumed)"
  },
  {
    "id": "item-wep-excalipoor",
    "name": "Excalipoor",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 100 · ACC 128%",
    "cost": "Not sold",
    "effect": "The legendary holy sword...or is it?",
    "sources": "World 2 Dark Castle 11F — guaranteed drop from transformed Gilgamesh (#272) after opening 11F Empty Chest",
    "droppedByNos": [
      "272"
    ],
    "recovery": "permanent-missable"
  },
  {
    "id": "item-wep-enhancer",
    "name": "Enhancer",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 102 · ACC 100%",
    "cost": "20,000 gil",
    "effect": "A saber that increases the wielder's magical power.",
    "sources": "Final Dimensional Void · Istory Falls B3",
    "droppedByNos": [
      "216"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-excalibur",
    "name": "Excalibur",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 110 · ACC 100% · Holy",
    "cost": "20,000 gil",
    "effect": "The legendary holy sword.",
    "sources": "Kuza Castle Sealed Room - one of the 12 Sealed Weapons",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-ragnarok",
    "name": "Ragnarok",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 140 · ACC 100%",
    "cost": "30,000 gil",
    "effect": "A sword engraved with the runes of the gods.",
    "sources": "Final Dimensional Void - defeat Dimensional Dragon Superboss (#300) / steal from Final Void Avatar's back part",
    "droppedByNos": [
      "302"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-brave-blade",
    "name": "Brave Blade",
    "category": "weapon",
    "subCategory": "Sword",
    "stats": "ATK 150 · ACC 100%",
    "cost": "30,000 gil",
    "effect": "Starts at 150 ATK, grants +5 Strength, and works with Spellblade. It loses 1 ATK each time you flee. From Pixel Remaster version 1.0.7, it regains 1 ATK per 5–6 wins, up to 150.",
    "sources": "Moore Village (World 3 — west shack hidden clearing, LEFT chest; mutually exclusive with Chicken Knife)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-kunai",
    "name": "Kunai",
    "category": "weapon",
    "subCategory": "Katana",
    "stats": "ATK 29 · ACC 100%",
    "cost": "600 gil",
    "effect": "A small blade favored by ninjas.",
    "sources": "Karnak and Lix shops",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-ashura",
    "name": "Ashura",
    "category": "weapon",
    "subCategory": "Katana",
    "stats": "ATK 42 · ACC 100%",
    "cost": "5,800 gil",
    "effect": "A katana named after the avatar of war.",
    "sources": "Castle Tycoon Storehouse",
    "droppedByNos": [
      "160"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-wind-slash",
    "name": "Wind Slash",
    "category": "weapon",
    "subCategory": "Katana",
    "stats": "ATK 44 · ACC 100%",
    "cost": "100 gil",
    "effect": "A fiercely sharp katana that strengthens wind magic.",
    "sources": "Drakenvale Cave",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-kodachi",
    "name": "Kodachi",
    "category": "weapon",
    "subCategory": "Katana",
    "stats": "ATK 46 · ACC 100%",
    "cost": "5,100 gil",
    "effect": "A lightweight katana favored by ninjas.",
    "sources": "Quelb shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-osafune",
    "name": "Osafune",
    "category": "weapon",
    "subCategory": "Katana",
    "stats": "ATK 51 · ACC 100%",
    "cost": "8,800 gil",
    "effect": "A katana forged by a master swordsmith.",
    "sources": "Surgate Castle shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-kotetsu",
    "name": "Kotetsu",
    "category": "weapon",
    "subCategory": "Katana",
    "stats": "ATK 58 · ACC 100%",
    "cost": "11,800 gil",
    "effect": "A short katana forged for ease of use.",
    "sources": "World 2 Dark Castle 7F",
    "droppedByNos": [
      "160"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-kikuichimonji",
    "name": "Kikuichimonji",
    "category": "weapon",
    "subCategory": "Katana",
    "stats": "ATK 87 · ACC 100%",
    "cost": "14,800 gil",
    "effect": "A katana with a chrysanthemum engraved on its sheath.",
    "sources": "Phantom Village and Kingdom of the Dwarves shops",
    "droppedByNos": [
      "214"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-murasame",
    "name": "Murasame",
    "category": "weapon",
    "subCategory": "Katana",
    "stats": "ATK 97 · ACC 100%",
    "cost": "20,000 gil",
    "effect": "A katana with a high chance of dealing critical hits.",
    "sources": "Steal from Rukh / drop from Twintania",
    "droppedByNos": [
      "201",
      "294"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-sasukes-katana",
    "name": "Sasuke's Katana",
    "category": "weapon",
    "subCategory": "Katana",
    "stats": "ATK 99 · ACC 100%",
    "cost": "20,000 gil",
    "effect": "AGI +1, Spellblade, independent 25% physical parry chance.",
    "sources": "Kuza Castle Sealed Room - one of the 12 Sealed Weapons",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-masamune",
    "name": "Masamune",
    "category": "weapon",
    "subCategory": "Katana",
    "stats": "ATK 107 · ACC 100% · Casts Haste",
    "cost": "20,000 gil",
    "effect": "Always grants full ATB first strike; use in battle for free Haste (not consumed). S-Tier Kuza Sealed Weapon.",
    "sources": "Kuza Castle Sealed Room - one of the 12 Sealed Weapons",
    "droppedByNos": [],
    "recovery": "revisitable",
    "battleCastSpell": "Haste (single ally · NOT consumed; always acts first!)"
  },
  {
    "id": "item-wep-murakumo",
    "name": "Murakumo",
    "category": "weapon",
    "subCategory": "Katana",
    "stats": "ATK 117 · ACC 100%",
    "cost": "30,000 gil",
    "effect": "A legendary katana.",
    "sources": "Steal from Yojimbo or Final Void Avatar's front part",
    "droppedByNos": [
      "219",
      "302"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-chicken-knife",
    "name": "Chicken Knife",
    "category": "weapon",
    "subCategory": "Knife",
    "stats": "ATK 0 · ACC 100%",
    "cost": "Not sold",
    "effect": "Gains 1 ATK per 2 escapes (up to 127 ATK at 254 escapes). Grants +5 Agility, works with Spellblade, and uses both Strength and Agility for damage. In Pixel Remaster, Rapid Fire, Mug, Aim, and Counter bypass its 25% chance to flee.",
    "sources": "Moore Village (World 3 — west shack hidden clearing, RIGHT chest; mutually exclusive with Brave Blade)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-knife",
    "name": "Knife",
    "category": "weapon",
    "subCategory": "Knife",
    "stats": "ATK 7 · ACC 100%",
    "cost": "150 gil",
    "effect": "A short knife.",
    "sources": "Bartz / Lenna / Galuf starting weapon",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-dagger",
    "name": "Dagger",
    "category": "weapon",
    "subCategory": "Knife",
    "stats": "ATK 14 · ACC 100%",
    "cost": "300 gil",
    "effect": "A knife with a long blade.",
    "sources": "Carwen and Walse shops",
    "droppedByNos": [
      "012"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-mythril-knife",
    "name": "Mythril Knife",
    "category": "weapon",
    "subCategory": "Knife",
    "stats": "ATK 23 · ACC 100%",
    "cost": "450 gil",
    "effect": "A knife forged from mythril.",
    "sources": "Karnak shop",
    "droppedByNos": [
      "028"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-mage-masher",
    "name": "Mage Masher",
    "category": "weapon",
    "subCategory": "Knife",
    "stats": "ATK 31 · ACC 100%",
    "cost": "900 gil",
    "effect": "A knife that sometimes silences enemies.",
    "sources": "Jachol shop / steal from Sorcerer",
    "droppedByNos": [
      "042"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-main-gauche",
    "name": "Main Gauche",
    "category": "weapon",
    "subCategory": "Knife",
    "stats": "ATK 36 · ACC 100%",
    "cost": "2,600 gil",
    "effect": "A knife that sometimes blocks enemy attacks.",
    "sources": "Karnak Castle B1",
    "droppedByNos": [
      "225"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-orichalcum-dirk",
    "name": "Orichalcum Dirk",
    "category": "weapon",
    "subCategory": "Knife",
    "stats": "ATK 41 · ACC 100%",
    "cost": "3,400 gil",
    "effect": "A knife forged from orichalcum.",
    "sources": "Castle of Bal · Regole and Quelb shops",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-dancing-dagger",
    "name": "Dancing Dagger",
    "category": "weapon",
    "subCategory": "Knife",
    "stats": "ATK 51 · ACC 100%",
    "cost": "5,800 gil",
    "effect": "A dagger infused with the soul of a dancer.",
    "sources": "Moogle Village",
    "droppedByNos": [
      "159"
    ],
    "recovery": "revisitable",
    "battleCastSpell": "Dance (50% proc on standard Attack)"
  },
  {
    "id": "item-wep-air-knife",
    "name": "Air Knife",
    "category": "weapon",
    "subCategory": "Knife",
    "stats": "ATK 56 · ACC 100% · Wind",
    "cost": "6,800 gil",
    "effect": "A knife infused with the power of wind that strengthens wind magic.",
    "sources": "Istory Falls",
    "droppedByNos": [
      "209"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-thief-knife",
    "name": "Thief Knife",
    "category": "weapon",
    "subCategory": "Knife",
    "stats": "ATK 66 · ACC 100%",
    "cost": "6,800 gil",
    "effect": "A knife that sometimes allows the wielder to steal while attacking.",
    "sources": "Phantom Village Pub",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-assassins-dagger",
    "name": "Assassin's Dagger",
    "category": "weapon",
    "subCategory": "Knife",
    "stats": "ATK 81 · ACC 100%",
    "cost": "20,000 gil",
    "effect": "A dagger that sometimes finishes an enemy in one blow.",
    "sources": "Kuza Castle Sealed Room - one of the 12 Sealed Weapons",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-man-eater",
    "name": "Man-Eater",
    "category": "weapon",
    "subCategory": "Knife",
    "stats": "ATK 89 · ACC 100%",
    "cost": "Not sold",
    "effect": "A knife that is effective against humans.",
    "sources": "Final Dimensional Void",
    "droppedByNos": [
      "182"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-spear",
    "name": "Spear",
    "category": "weapon",
    "subCategory": "Spear",
    "stats": "ATK 25 · ACC 100%",
    "cost": "100 gil",
    "effect": "A basic spear.",
    "sources": "World 2 Dark Castle illusion basement (1st visit) — rare steal from Shell Bear (#072); missable!",
    "droppedByNos": [
      "072"
    ],
    "recovery": "permanent-missable"
  },
  {
    "id": "item-wep-mythril-spear",
    "name": "Mythril Spear",
    "category": "weapon",
    "subCategory": "Spear",
    "stats": "ATK 30 · ACC 100%",
    "cost": "790 gil",
    "effect": "A spear forged from mythril.",
    "sources": "Karnak shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-trident",
    "name": "Trident",
    "category": "weapon",
    "subCategory": "Spear",
    "stats": "ATK 38 · ACC 100% · Lightning",
    "cost": "2,700 gil",
    "effect": "A three-pronged lance infused with the power of lightning.",
    "sources": "Jachol shop",
    "droppedByNos": [
      "058",
      "196",
      "215",
      "256"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-wind-spear",
    "name": "Wind Spear",
    "category": "weapon",
    "subCategory": "Spear",
    "stats": "ATK 44 · ACC 100% · Wind",
    "cost": "5,400 gil",
    "effect": "A spear infused with the power of wind.",
    "sources": "Castle of Bal · Regole and Quelb shops",
    "droppedByNos": [
      "253"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-heavy-lance",
    "name": "Heavy Lance",
    "category": "weapon",
    "subCategory": "Spear",
    "stats": "ATK 54 · ACC 100%",
    "cost": "8,100 gil",
    "effect": "A lance with a broad tip.",
    "sources": "Surgate Castle shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-javelin",
    "name": "Javelin",
    "category": "weapon",
    "subCategory": "Spear",
    "stats": "ATK 55 · ACC 100%",
    "cost": "100 gil",
    "effect": "A short spear made for ease of use.",
    "sources": "Steal from Sand Bear (Desert of Shifting Sands)",
    "droppedByNos": [
      "061"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-twin-lance",
    "name": "Twin Lance",
    "category": "weapon",
    "subCategory": "Spear",
    "stats": "ATK 61 · ACC 100%",
    "cost": "10,800 gil",
    "effect": "A special lance that cuts enemies twice.",
    "sources": "World 2 Dark Castle 10F",
    "droppedByNos": [
      "099",
      "221"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-partisan",
    "name": "Partisan",
    "category": "weapon",
    "subCategory": "Spear",
    "stats": "ATK 62 · ACC 100%",
    "cost": "10,200 gil",
    "effect": "A beautiful yet deadly spear.",
    "sources": "World 2 Dark Castle",
    "droppedByNos": [
      "112"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-holy-lance",
    "name": "Holy Lance",
    "category": "weapon",
    "subCategory": "Spear",
    "stats": "ATK 109 · ACC 100% · Holy",
    "cost": "20,000 gil",
    "effect": "A spear infused with holy power.",
    "sources": "Kuza Castle Sealed Room - one of the 12 Sealed Weapons",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-dragon-lance",
    "name": "Dragon Lance",
    "category": "weapon",
    "subCategory": "Spear",
    "stats": "ATK 119 · ACC 100%",
    "cost": "30,000 gil",
    "effect": "A spear that is effective against dragons.",
    "sources": "Steal from Crystal Dragon · Jura Aevis or Final Void Avatar's top part",
    "droppedByNos": [
      "222",
      "291",
      "302"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-battle-axe",
    "name": "Battle Axe",
    "category": "weapon",
    "subCategory": "Axe",
    "stats": "ATK 23 · ACC 80%",
    "cost": "650 gil",
    "effect": "An axe made for combat.",
    "sources": "Walse shop",
    "droppedByNos": [
      "051"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-mythril-hammer",
    "name": "Mythril Hammer",
    "category": "weapon",
    "subCategory": "Hammer",
    "stats": "ATK 28 · ACC 80%",
    "cost": "1,050 gil",
    "effect": "A hammer forged from mythril.",
    "sources": "Karnak shop",
    "droppedByNos": [
      "100"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-ogre-killer",
    "name": "Ogre Killer",
    "category": "weapon",
    "subCategory": "Axe",
    "stats": "ATK 33 · ACC 80%",
    "cost": "3,200 gil",
    "effect": "An axe that is effective against giants.",
    "sources": "Jachol shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-war-hammer",
    "name": "War Hammer",
    "category": "weapon",
    "subCategory": "Hammer",
    "stats": "ATK 38 · ACC 80%",
    "cost": "6,400 gil",
    "effect": "A hammer made for combat.",
    "sources": "Castle of Bal · Regole and Quelb shops",
    "droppedByNos": [
      "051",
      "108"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-death-sickle",
    "name": "Death Sickle",
    "category": "weapon",
    "subCategory": "Axe",
    "stats": "ATK 43 · ACC 85%",
    "cost": "5,900 gil",
    "effect": "An axe that sometimes finishes enemies in one blow.",
    "sources": "Steal from Mykale / drop from Berserker and Harvester",
    "droppedByNos": [
      "052",
      "156",
      "167"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-poison-axe",
    "name": "Poison Axe",
    "category": "weapon",
    "subCategory": "Axe",
    "stats": "ATK 48 · ACC 80%",
    "cost": "9,600 gil",
    "effect": "An axe that sometimes poisons enemies.",
    "sources": "Surgate Castle shop",
    "droppedByNos": [
      "108"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-gaia-hammer",
    "name": "Gaia Hammer",
    "category": "weapon",
    "subCategory": "Hammer",
    "stats": "ATK 58 · ACC 80%",
    "cost": "12,800 gil",
    "effect": "A hammer that strengthens earth magic and sometimes causes an earthquake.",
    "sources": "Pyramid of Moore 7F",
    "droppedByNos": [
      "252"
    ],
    "recovery": "revisitable",
    "battleCastSpell": "Earthquake (random proc on Attack; +50% Earth)"
  },
  {
    "id": "item-wep-rune-axe",
    "name": "Rune Axe",
    "category": "weapon",
    "subCategory": "Axe",
    "stats": "ATK 71 · ACC 90%",
    "cost": "20,000 gil",
    "effect": "An axe that uses MP to perform critical hits.",
    "sources": "Kuza Castle Sealed Room - one of the 12 Sealed Weapons",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-thors-hammer",
    "name": "Thor's Hammer",
    "category": "weapon",
    "subCategory": "Axe",
    "stats": "ATK 81 · ACC 80%",
    "cost": "30,000 gil",
    "effect": "A hammer that deals damage when thrown.",
    "sources": "Final Dimensional Void",
    "droppedByNos": [
      "217"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-titans-axe",
    "name": "Titan's Axe",
    "category": "weapon",
    "subCategory": "Axe",
    "stats": "ATK 91 · ACC 90%",
    "cost": "40,000 gil",
    "effect": "A huge axe once used by giants.",
    "sources": "Istory Falls B5",
    "droppedByNos": [
      "294"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-healing-staff",
    "name": "Healing Staff",
    "category": "weapon",
    "subCategory": "Staff",
    "stats": "ATK 0 · ACC 128%",
    "cost": "900 gil",
    "effect": "A staff infused with the power of healing.",
    "sources": "Castle Tycoon Chancellor gift (World 1 only); steal from Sleepy (#135) or drop from Alte Roite (#290)",
    "droppedByNos": [
      "135",
      "163",
      "290"
    ],
    "recovery": "revisitable",
    "battleCastSpell": "Cura (on Attack — heals allies / harms undead)"
  },
  {
    "id": "item-wep-power-staff",
    "name": "Power Staff",
    "category": "weapon",
    "subCategory": "Staff",
    "stats": "ATK 0 · ACC 128%",
    "cost": "1,800 gil",
    "effect": "A staff that drives the target berserk.",
    "sources": "Black Warlock drop (World 2 Dark Castle)",
    "droppedByNos": [
      "128"
    ],
    "recovery": "permanent-missable"
  },
  {
    "id": "item-wep-wonder-wand",
    "name": "Wonder Wand",
    "category": "weapon",
    "subCategory": "Rod",
    "stats": "ATK 0 · ACC 100% · Casts Return",
    "cost": "10,000 gil",
    "effect": "Normal Attack walks a fixed persistent 35-spell White/Black cycle (Cure -> ... -> Flare -> Death -> Osmose); use as item casts Return.",
    "sources": "Fork Tower - Black Tower 7F",
    "droppedByNos": [
      "301"
    ],
    "recovery": "permanent-missable",
    "battleCastSpell": "Return (used as item · NOT consumed; Attack cycles 35 White/Black spells!)"
  },
  {
    "id": "item-wep-rod",
    "name": "Rod",
    "category": "weapon",
    "subCategory": "Rod",
    "stats": "ATK 8 · ACC 70%",
    "cost": "200 gil",
    "effect": "A magical rod.",
    "sources": "Tule and Carwen shops",
    "droppedByNos": [
      "011",
      "027"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-staff",
    "name": "Staff",
    "category": "weapon",
    "subCategory": "Staff",
    "stats": "ATK 9 · ACC 95%",
    "cost": "200 gil",
    "effect": "A basic staff.",
    "sources": "Wind Shrine 4F",
    "droppedByNos": [
      "114"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-thunder-rod",
    "name": "Thunder Rod",
    "category": "weapon",
    "subCategory": "Rod",
    "stats": "ATK 16 · ACC 80% · Lightning. Casts Thundaga",
    "cost": "750 gil",
    "effect": "A rod that strengthens lightning magic; can cast Thundaga before breaking.",
    "sources": "Karnak shop",
    "droppedByNos": [
      "134"
    ],
    "recovery": "revisitable",
    "battleCastSpell": "Thundaga (all enemies · breaks rod)"
  },
  {
    "id": "item-wep-frost-rod",
    "name": "Frost Rod",
    "category": "weapon",
    "subCategory": "Rod",
    "stats": "ATK 16 · ACC 80% · Ice. Casts Blizzaga",
    "cost": "750 gil",
    "effect": "A rod that strengthens ice magic; can cast Blizzaga before breaking.",
    "sources": "Carwen",
    "droppedByNos": [
      "235"
    ],
    "recovery": "revisitable",
    "battleCastSpell": "Blizzaga (all enemies · breaks rod)"
  },
  {
    "id": "item-wep-flame-rod",
    "name": "Flame Rod",
    "category": "weapon",
    "subCategory": "Rod",
    "stats": "ATK 16 · ACC 80% · Fire. Casts Firaga",
    "cost": "750 gil",
    "effect": "A rod that strengthens fire magic; can cast Firaga before breaking.",
    "sources": "Karnak",
    "droppedByNos": [
      "027"
    ],
    "recovery": "revisitable",
    "battleCastSpell": "Firaga (all enemies · breaks rod)"
  },
  {
    "id": "item-wep-lilith-rod",
    "name": "Lilith Rod",
    "category": "weapon",
    "subCategory": "Rod",
    "stats": "ATK 30 · ACC 80%",
    "cost": "3,000 gil",
    "effect": "A rod that can cast Flirt on those it hits; can siphon away the target's MP.",
    "sources": "Final Dimensional Void",
    "droppedByNos": [
      "210"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-poison-rod",
    "name": "Poison Rod",
    "category": "weapon",
    "subCategory": "Rod",
    "stats": "ATK 32 · ACC 80% · Poison. Casts Bio",
    "cost": "1,500 gil",
    "effect": "A rod that strengthens poison magic; can cast Bio before breaking.",
    "sources": "Quelb shop",
    "droppedByNos": [
      "128"
    ],
    "recovery": "revisitable",
    "battleCastSpell": "Bio (single target · breaks rod)"
  },
  {
    "id": "item-wep-magus-rod",
    "name": "Magus Rod",
    "category": "weapon",
    "subCategory": "Rod",
    "stats": "ATK 40 · ACC 80% · Fire/Ice/Lightning",
    "cost": "20,000 gil",
    "effect": "Boosts Fire, Ice, Lightning, Poison, Earth, and Wind magic (+50%). Legacy SNES name: Wizard’s Rod.",
    "sources": "Unseal it at Kuza Castle. It was called Wizard's Rod in earlier versions.",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-staff-of-light",
    "name": "Staff of Light",
    "category": "weapon",
    "subCategory": "Staff",
    "stats": "ATK 45 · ACC 128% · Holy. Casts Holy",
    "cost": "2,700 gil",
    "effect": "A staff imbued with holy magic; can cast Holy before breaking.",
    "sources": "Steal from Void Castle Throne Boss (#293) / drop from Metamorph",
    "droppedByNos": [
      "114",
      "293"
    ],
    "recovery": "revisitable",
    "battleCastSpell": "Holy (single target · breaks staff)"
  },
  {
    "id": "item-wep-sages-staff",
    "name": "Sage's Staff",
    "category": "weapon",
    "subCategory": "Staff",
    "stats": "ATK 53 · ACC 128% · Casts Raise",
    "cost": "20,000 gil",
    "effect": "A staff that strengthens holy magic; casts Raise when used in battle.",
    "sources": "Kuza Castle Sealed Room - one of the 12 Sealed Weapons",
    "droppedByNos": [],
    "recovery": "revisitable",
    "battleCastSpell": "Raise (single target · NOT consumed; +50% Holy)"
  },
  {
    "id": "item-wep-judgment-staff",
    "name": "Judgment Staff",
    "category": "weapon",
    "subCategory": "Staff",
    "stats": "ATK 60 · ACC 128% · Holy. Casts Dispel",
    "cost": "30,000 gil",
    "effect": "A staff imbued with holy magic; casts Dispel when used in battle.",
    "sources": "Steal from Black Warlock · Istory Lythos or Final Void Sovereign",
    "droppedByNos": [
      "128",
      "174",
      "273"
    ],
    "recovery": "revisitable",
    "battleCastSpell": "Dispel (single target · NOT consumed)"
  },
  {
    "id": "item-wep-magic-bow",
    "name": "Magic Bow",
    "category": "weapon",
    "subCategory": "Bow",
    "stats": "ATK 0 · ACC 100%",
    "cost": "10,000 gil",
    "effect": "A bow that sometimes silences enemies; can be equipped one-handed.",
    "sources": "Phantom Village and Kingdom of the Dwarves shops",
    "droppedByNos": [
      "295"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-silver-bow",
    "name": "Silver Bow",
    "category": "weapon",
    "subCategory": "Bow",
    "stats": "ATK 38 · ACC 70% · 2H",
    "cost": "1,500 gil",
    "effect": "A common bow.",
    "sources": "Jachol shop",
    "droppedByNos": [
      "052"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-thunder-bow",
    "name": "Thunder Bow",
    "category": "weapon",
    "subCategory": "Bow",
    "stats": "ATK 39 · ACC 70% · 2H · Lightning",
    "cost": "2,500 gil",
    "effect": "A bow infused with the power of lightning.",
    "sources": "Crescent shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-frost-bow",
    "name": "Frost Bow",
    "category": "weapon",
    "subCategory": "Bow",
    "stats": "ATK 39 · ACC 70% · 2H · Ice",
    "cost": "2,500 gil",
    "effect": "A bow infused with the power of ice.",
    "sources": "Crescent shop",
    "droppedByNos": [
      "243"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-flame-bow",
    "name": "Flame Bow",
    "category": "weapon",
    "subCategory": "Bow",
    "stats": "ATK 39 · ACC 70% · 2H · Fire",
    "cost": "2,500 gil",
    "effect": "A bow infused with the power of fire.",
    "sources": "Crescent shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-dark-bow",
    "name": "Dark Bow",
    "category": "weapon",
    "subCategory": "Bow",
    "stats": "ATK 43 · ACC 70% · 2H",
    "cost": "3,800 gil",
    "effect": "A bow that sometimes blinds enemies.",
    "sources": "Castle of Bal · Regole and Quelb shops",
    "droppedByNos": [
      "065"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-killer-bow",
    "name": "Killer Bow",
    "category": "weapon",
    "subCategory": "Bow",
    "stats": "ATK 49 · ACC 70% · 2H",
    "cost": "5,000 gil",
    "effect": "A bow that sometimes finishes enemies in a single shot.",
    "sources": "Quelb shop / steal from Ghidra",
    "droppedByNos": [
      "069"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-elven-bow",
    "name": "Elven Bow",
    "category": "weapon",
    "subCategory": "Bow",
    "stats": "ATK 56 · ACC 90% · 2H",
    "cost": "7,500 gil",
    "effect": "A wooden bow made by elves.",
    "sources": "Moore shop",
    "droppedByNos": [
      "167"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-hayate-bow",
    "name": "Hayate Bow",
    "category": "weapon",
    "subCategory": "Bow",
    "stats": "ATK 69 · ACC 80% · 2H",
    "cost": "8,500 gil",
    "effect": "A bow that sometimes shoots multiple arrows at once.",
    "sources": "World 2 Dark Castle 6F",
    "droppedByNos": [
      "103"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-aevis-killer",
    "name": "Aevis Killer",
    "category": "weapon",
    "subCategory": "Bow",
    "stats": "ATK 91 · ACC 100% · 2H",
    "cost": "20,000 gil",
    "effect": "A bow that is effective against aevises.",
    "sources": "Phoenix Tower 25F",
    "droppedByNos": [
      "161"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-yoichis-bow",
    "name": "Yoichi's Bow",
    "category": "weapon",
    "subCategory": "Bow",
    "stats": "ATK 101 · ACC 90% · 2H",
    "cost": "20,000 gil",
    "effect": "A bow that once belonged to a famous marksman.",
    "sources": "Kuza Castle Sealed Room - one of the 12 Sealed Weapons",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-artemiss-bow",
    "name": "Artemis's Bow",
    "category": "weapon",
    "subCategory": "Bow",
    "stats": "ATK 111 · ACC 100% · 2H",
    "cost": "30,000 gil",
    "effect": "A bow that is effective against magic beasts.",
    "sources": "Istory Falls B4",
    "droppedByNos": [
      "215"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-whip",
    "name": "Whip",
    "category": "weapon",
    "subCategory": "Whip",
    "stats": "ATK 26 · ACC 90%",
    "cost": "1,100 gil",
    "effect": "A basic whip.",
    "sources": "Karnak shop",
    "droppedByNos": [
      "232"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-blitz-whip",
    "name": "Blitz Whip",
    "category": "weapon",
    "subCategory": "Whip",
    "stats": "ATK 42 · ACC 90%",
    "cost": "2,200 gil",
    "effect": "A whip infused with the power of lightning.",
    "sources": "Jachol Cave chest (if Lone Wolf was NOT freed in Castle Walse); rare steal from Flaremancer (#164, Fork Tower)",
    "droppedByNos": [
      "164"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-chain-whip",
    "name": "Chain Whip",
    "category": "weapon",
    "subCategory": "Whip",
    "stats": "ATK 52 · ACC 90%",
    "cost": "3,300 gil",
    "effect": "A whip made from iron links.",
    "sources": "Castle of Bal · Quelb and Regole shops",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-beast-killer",
    "name": "Beast Killer",
    "category": "weapon",
    "subCategory": "Whip",
    "stats": "ATK 72 · ACC 100%",
    "cost": "15,000 gil",
    "effect": "A whip that is effective against magic beasts.",
    "sources": "Island Shrine 3F",
    "droppedByNos": [
      "131",
      "168"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-fire-lash",
    "name": "Fire Lash",
    "category": "weapon",
    "subCategory": "Whip",
    "stats": "ATK 82 · ACC 90%",
    "cost": "20,000 gil",
    "effect": "A whip that can call forth fire.",
    "sources": "Kuza Castle Sealed Room - one of the 12 Sealed Weapons",
    "droppedByNos": [],
    "recovery": "revisitable",
    "battleCastSpell": "Firaga (33% proc on Attack)"
  },
  {
    "id": "item-wep-dragons-whisker",
    "name": "Dragon's Whisker",
    "category": "weapon",
    "subCategory": "Whip",
    "stats": "ATK 92 · ACC 100%",
    "cost": "4,400 gil",
    "effect": "A whip that is effective against dragons.",
    "sources": "Stingray drop (World 3 sea) / steal from Dimensional Dragon Superboss (#300)",
    "droppedByNos": [
      "203",
      "300"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-diamond-bell",
    "name": "Diamond Bell",
    "category": "weapon",
    "subCategory": "Bell",
    "stats": "ATK 24 · ACC 128%",
    "cost": "500 gil",
    "effect": "A bell with a ring that monsters hate.",
    "sources": "Castle Tycoon Storehouse",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-gaia-bell",
    "name": "Gaia Bell",
    "category": "weapon",
    "subCategory": "Bell",
    "stats": "ATK 35 · ACC 99%",
    "cost": "9,000 gil",
    "effect": "Boosts Earth magic (+50%) and 25% Quake proc. Legacy SNES name: Earth Bell.",
    "sources": "Unseal it at Kuza Castle. It was called Earth Bell in earlier versions.",
    "droppedByNos": [],
    "recovery": "revisitable",
    "battleCastSpell": "Earthquake (25% proc on Attack; +50% Earth)"
  },
  {
    "id": "item-wep-rune-chime",
    "name": "Rune Chime",
    "category": "weapon",
    "subCategory": "Bell",
    "stats": "ATK 45 · ACC 99%",
    "cost": "20,000 gil",
    "effect": "A bell that strengthens the power of various types of elemental magic and uses MP to perform critical hits.",
    "sources": "Drop from Baldanders",
    "droppedByNos": [
      "205"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-tinklebell",
    "name": "Tinklebell",
    "category": "weapon",
    "subCategory": "Bell",
    "stats": "ATK 55 · ACC 128%",
    "cost": "1,500 gil",
    "effect": "A mysterious bell named for a fairy.",
    "sources": "Twintania drop",
    "droppedByNos": [
      "294"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-silver-harp",
    "name": "Silver Harp",
    "category": "weapon",
    "subCategory": "Harp",
    "stats": "ATK 15 · ACC 100% · 2H",
    "cost": "800 gil",
    "effect": "A basic harp.",
    "sources": "Crescent shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-dream-harp",
    "name": "Dream Harp",
    "category": "weapon",
    "subCategory": "Harp",
    "stats": "ATK 25 · ACC 100% · 2H",
    "cost": "1,600 gil",
    "effect": "A harp that weaves a sleep-inducing melody.",
    "sources": "Castle of Bal · Regole and Quelb shops",
    "droppedByNos": [
      "109"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-lamias-harp",
    "name": "Lamia's Harp",
    "category": "weapon",
    "subCategory": "Harp",
    "stats": "ATK 35 · ACC 100% · 2H",
    "cost": "3,200 gil",
    "effect": "A harp that weaves a confusion-inducing melody.",
    "sources": "Castle of Bal shop scene / Lemure drop (Phoenix Tower)",
    "droppedByNos": [
      "187"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-apollos-harp",
    "name": "Apollo's Harp",
    "category": "weapon",
    "subCategory": "Harp",
    "stats": "ATK 45 · ACC 128% · 2H",
    "cost": "20,000 gil",
    "effect": "8x magic-based damage vs Dragon and Undead enemies; ignores back-row penalty.",
    "sources": "Kuza Castle Sealed Room - one of the 12 Sealed Weapons",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-flail",
    "name": "Flail",
    "category": "weapon",
    "subCategory": "Flail",
    "stats": "ATK 16 · ACC 70%",
    "cost": "780 gil",
    "effect": "A weapon that even mages can wield.",
    "sources": "Karnak shop",
    "droppedByNos": [
      "264"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-morning-star",
    "name": "Morning Star",
    "category": "weapon",
    "subCategory": "Flail",
    "stats": "ATK 50 · ACC 90%",
    "cost": "7,800 gil",
    "effect": "A staff with a metal ball attached to it by a chain.",
    "sources": "Forest of Moore",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-ash",
    "name": "Ash",
    "category": "weapon",
    "subCategory": "Shuriken",
    "stats": "ATK 25 · ACC 100%",
    "cost": "Not sold",
    "effect": "Burnt remains of unknown origin.",
    "sources": "Forest of Moore crystal drop / steal from Apanda",
    "droppedByNos": [
      "265",
      "266",
      "267",
      "268",
      "287"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-moonring-blade",
    "name": "Moonring Blade",
    "category": "weapon",
    "subCategory": "Throwing",
    "stats": "ATK 35 · ACC 95%",
    "cost": "1,100 gil",
    "effect": "A throwing weapon with a sharp, ringed blade.",
    "sources": "Fire-Powered Ship · Ronka Ruins Level 4",
    "droppedByNos": [
      "227"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-shuriken",
    "name": "Shuriken",
    "category": "weapon",
    "subCategory": "Shuriken",
    "stats": "ATK 50 · ACC 100%",
    "cost": "2,500 gil",
    "effect": "A weapon designed for ninjas. Used with the Throw command.",
    "sources": "Castle Tycoon Storehouse · Catapult Living Quarters · Jachol Cave B2 · Karnak Castle B3 · Ronka Ruins Level 4",
    "droppedByNos": [
      "214"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-rising-sun",
    "name": "Rising Sun",
    "category": "weapon",
    "subCategory": "Throwing",
    "stats": "ATK 71 · ACC 90%",
    "cost": "11,000 gil",
    "effect": "A throwing weapon with a sharp, jagged blade.",
    "sources": "Island Shrine",
    "droppedByNos": [
      "227"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-wep-fuma-shuriken",
    "name": "Fuma Shuriken",
    "category": "weapon",
    "subCategory": "Shuriken",
    "stats": "ATK 117 · ACC 100%",
    "cost": "25,000 gil",
    "effect": "A weapon designed for ninjas. Used with the Throw command.",
    "sources": "World 2 Dark Castle · Final Dimensional Void · Istory Falls B5",
    "droppedByNos": [
      "214",
      "279",
      "302"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-leather-armor",
    "name": "Leather Armor",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 1 · MDEF 1",
    "cost": "80 gil",
    "effect": "Universal light starter armor.",
    "sources": "Tule shop",
    "droppedByNos": [
      "275",
      "285"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-cotton-robe",
    "name": "Cotton Robe",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 2 · MDEF 4",
    "cost": "300 gil",
    "effect": "Basic caster robe.",
    "sources": "Carwen & Walse shops",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-copper-cuirass",
    "name": "Copper Cuirass",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 3 · MDEF 2",
    "cost": "350 gil",
    "effect": "Early light armor.",
    "sources": "Carwen shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-bronze-armor",
    "name": "Bronze Armor",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 4 · MDEF 2",
    "cost": "400 gil",
    "effect": "Early heavy armor.",
    "sources": "Carwen shop · Siren (#231) drop",
    "droppedByNos": [
      "231"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-silk-robe",
    "name": "Silk Robe",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 4 · MDEF 6",
    "cost": "500 gil",
    "effect": "Early upgraded mage robe.",
    "sources": "Tower of Walse 5F · Karnak shop",
    "droppedByNos": [
      "156"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-kenpo-gi",
    "name": "Kenpo Gi",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 5 · MDEF 2 · STR +1",
    "cost": "450 gil",
    "effect": "Light martial-arts armor (+1 STR). Walse Town World 1 shop exclusive.",
    "sources": "Walse Town shop (World 1 only!)",
    "droppedByNos": [],
    "recovery": "permanent-missable"
  },
  {
    "id": "item-arm-iron-armor",
    "name": "Iron Armor",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 6 · MDEF 2",
    "cost": "500 gil",
    "effect": "Mid-World 1 heavy armor.",
    "sources": "Walse Town shop · Iron Giant (#220) steal",
    "droppedByNos": [
      "220"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-sages-surplice",
    "name": "Sage's Surplice",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 6 · MDEF 8 · Blocks Silence",
    "cost": "1,000 gil",
    "effect": "Protects casters against Silence.",
    "sources": "Jachol & Crescent shops",
    "droppedByNos": [
      "062",
      "100"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-silver-plate",
    "name": "Silver Plate",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 7 · MDEF 2",
    "cost": "600 gil",
    "effect": "Mid-World 1 light armor.",
    "sources": "Karnak shop · Sergeant (#041) drop",
    "droppedByNos": [
      "041"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-gaia-gear",
    "name": "Gaia Gear",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 8 · MDEF 10 · +50% Earth",
    "cost": "2,000 gil",
    "effect": "Boosts Earth magic/Titan by +50%!",
    "sources": "World 2 shops · Sorcerer (#042) rare steal",
    "droppedByNos": [
      "042",
      "111",
      "254"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-ninja-suit",
    "name": "Ninja Suit",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 9 · MDEF 2 · AGI +1",
    "cost": "3,000 gil",
    "effect": "Light agility armor (+1 AGI).",
    "sources": "Library of the Ancients chest · Jachol/Lix/World 2 shops",
    "droppedByNos": [
      "048"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-mythril-armor",
    "name": "Mythril Armor",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 9 · MDEF 2",
    "cost": "700 gil",
    "effect": "Standard World 1 heavy plate.",
    "sources": "Karnak shop · Mythril Dragon (#036) steal",
    "droppedByNos": [
      "036"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-angel-robe",
    "name": "Angel Robe",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 10 · MDEF 11 · VIT +5 · Nulls/Blocks Poison",
    "cost": "3,000 gil",
    "effect": "Special Chemist/Freelancer/Mime robe granting Poison immunity & +5 VIT.",
    "sources": "Castle of Bal 1F chest · Phantom Village Hidden Armor Shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-power-sash",
    "name": "Power Sash",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 11 · STR +3",
    "cost": "4,500 gil",
    "effect": "Offensive light armor (+3 STR).",
    "sources": "Quelb & Surgate Castle shops",
    "droppedByNos": [
      "219"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-luminous-robe",
    "name": "Luminous Robe",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 11 · MDEF 12 · MAG +2",
    "cost": "4,000 gil",
    "effect": "Upgraded mage robe (+2 MAG).",
    "sources": "Moore shop · Final Floor Guardian (#296) drop",
    "droppedByNos": [
      "156",
      "296"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-golden-armor",
    "name": "Golden Armor",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 12 · MDEF 2",
    "cost": "4,000 gil",
    "effect": "Late-World 1 / World 2 heavy armor.",
    "sources": "Ronka Ruins 2F chest · World 2 shops",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-diamond-plate",
    "name": "Diamond Plate",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 13 · MDEF 2 · Resists Lightning",
    "cost": "6,000 gil",
    "effect": "Lightning-resistant light armor.",
    "sources": "Moore shop · Calofisteri (#288) drop",
    "droppedByNos": [
      "288"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-mirage-vest",
    "name": "Mirage Vest",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 14 · MDEF 4 · Auto-Image (1st hit)",
    "cost": "Not sold",
    "effect": "Auto-grants 1 physical evasion Image at battle start.",
    "sources": "Phantom Village Chocobo World Tour (before Void Castle Throne Boss #293) · Oiseaurare (#158) rare steal · Tonberry (#183) drop",
    "droppedByNos": [
      "158",
      "183"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-black-robe",
    "name": "Black Robe",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 14 · MDEF 14 · MAG +5",
    "cost": "8,000 gil",
    "effect": "Best pure offensive mage robe (+5 MAG).",
    "sources": "Pyramid of Moore 4F chest · Phantom Village & Dwarves shops",
    "droppedByNos": [
      "218"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-white-robe",
    "name": "White Robe",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 14 · MDEF 14 · VIT +3 · MAG +3",
    "cost": "8,000 gil",
    "effect": "Premier balanced caster robe (+3 VIT, +3 MAG).",
    "sources": "Pyramid of Moore 3F chest · Phantom Village & Dwarves shops",
    "droppedByNos": [
      "225"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-diamond-armor",
    "name": "Diamond Armor",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 15 · MDEF 2 · Resists Lightning",
    "cost": "8,000 gil",
    "effect": "Lightning-resistant heavy armor.",
    "sources": "Moore shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-black-garb",
    "name": "Black Garb",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 17 · MDEF 2 · STR +1 · AGI +1",
    "cost": "9,000 gil",
    "effect": "Top standard light body armor (+1 STR, +1 AGI).",
    "sources": "Pyramid of Moore 5F chest · Phantom Village & Dwarves shops",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-rainbow-dress",
    "name": "Rainbow Dress",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 18 · MDEF 3 · Blocks Confuse · 50% Sword Dance",
    "cost": "Not sold",
    "effect": "Dancer/Freelancer dress raising Sword Dance chance from 25% to 50%.",
    "sources": "Void Castle chest · Parthenope (#188) steal",
    "droppedByNos": [
      "188"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-crystal-armor",
    "name": "Crystal Armor",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 20 · MDEF 2",
    "cost": "12,000 gil",
    "effect": "Highest purchasable heavy armor.",
    "sources": "Pyramid of Moore 6F chest · Phantom Village & Dwarves shops",
    "droppedByNos": [
      "153",
      "222"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-genji-armor",
    "name": "Genji Armor",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 22 · MDEF 2 · Blocks Toad & Confuse",
    "cost": "Not sold",
    "effect": "GENJI PIECE #4: Best non-cursed heavy armor. PERMANENTLY MISSABLE!",
    "sources": "Steal from Gilgamesh (#298) during Final Floor Guardian (#296) battle on Final Floor Area 4 (requires 11F Empty Chest chain!)",
    "droppedByNos": [
      "298"
    ],
    "recovery": "permanent-missable"
  },
  {
    "id": "item-arm-bone-mail",
    "name": "Bone Mail",
    "category": "armor",
    "subCategory": "Body Armor",
    "stats": "DEF 30 · MDEF 5 · VIT -5 · Undead / Absorbs Poison",
    "cost": "Not sold",
    "effect": "Highest DEF body armor (30) & blocks KO/Confuse/Berserk/Old, but wearer is Undead (Cure harms, Death heals, weak to Fire/Holy).",
    "sources": "Drakenvale hidden bone pile (Worlds 2 and 3) · Necromancer (#223) rare steal",
    "droppedByNos": [
      "223"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-leather-shield",
    "name": "Leather Shield",
    "category": "armor",
    "subCategory": "Shield",
    "stats": "DEF 0 · EVA 10%",
    "cost": "90 gil",
    "effect": "Starter shield.",
    "sources": "Tule shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-bronze-shield",
    "name": "Bronze Shield",
    "category": "armor",
    "subCategory": "Shield",
    "stats": "DEF 1 · EVA 15%",
    "cost": "290 gil",
    "effect": "Early shield.",
    "sources": "Carwen shop; defeat Siren (#231) in her undead form",
    "droppedByNos": ["231"],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-iron-shield",
    "name": "Iron Shield",
    "category": "armor",
    "subCategory": "Shield",
    "stats": "DEF 2 · EVA 20%",
    "cost": "390 gil",
    "effect": "Walse Town World 1 shop exclusive.",
    "sources": "Walse Town shop (World 1 only!)",
    "droppedByNos": [],
    "recovery": "permanent-missable"
  },
  {
    "id": "item-arm-mythril-shield",
    "name": "Mythril Shield",
    "category": "armor",
    "subCategory": "Shield",
    "stats": "DEF 3 · EVA 25%",
    "cost": "590 gil",
    "effect": "Mid-World 1 shield.",
    "sources": "Karnak shop · Shield Dragon (#086) steal",
    "droppedByNos": [
      "048",
      "063",
      "086"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-golden-shield",
    "name": "Golden Shield",
    "category": "armor",
    "subCategory": "Shield",
    "stats": "DEF 4 · EVA 30%",
    "cost": "3,000 gil",
    "effect": "Late-World 1 / World 2 shield.",
    "sources": "Ronka Ruins 3F chest · World 2 shops · Gilgamesh (#262) drop",
    "droppedByNos": [
      "086",
      "257",
      "262"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-aegis-shield",
    "name": "Aegis Shield",
    "category": "armor",
    "subCategory": "Shield",
    "stats": "DEF 5 · EVA 33% · MAG +1 · Blocks Petrify · 33% Magic Evade",
    "cost": "4,500 gil",
    "effect": "Blocks Petrify and evades 1/3 of magical attacks!",
    "sources": "Great Forest of Moore burning-forest chest (walk north between flames before Moogle hole!) · Istory Falls B5 chest · Void Castle Throne Boss (#293) steal",
    "droppedByNos": [
      "224",
      "293"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-diamond-shield",
    "name": "Diamond Shield",
    "category": "armor",
    "subCategory": "Shield",
    "stats": "DEF 6 · EVA 35% · Resists Lightning",
    "cost": "6,000 gil",
    "effect": "Lightning-resistant shield.",
    "sources": "World 2 Dark Castle 2F chest · Moore shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-flame-shield",
    "name": "Flame Shield",
    "category": "armor",
    "subCategory": "Shield",
    "stats": "DEF 7 · MDEF 5 · EVA 40% · Absorbs Fire",
    "cost": "Not sold",
    "effect": "Absorbs Fire attacks (vital vs Machine Superboss Atomic Ray/Mustard Bomb!).",
    "sources": "Great Forest of Moore post-fire chest · Pyramid of Moore 3F chest · Odin (#278) drop",
    "droppedByNos": [
      "165",
      "204",
      "278",
      "294"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-ice-shield",
    "name": "Ice Shield",
    "category": "armor",
    "subCategory": "Shield",
    "stats": "DEF 7 · MDEF 5 · EVA 40% · Absorbs Ice",
    "cost": "Not sold",
    "effect": "Absorbs Ice attacks (vital vs Dragon Superboss Ice Storm!).",
    "sources": "World 2 Dark Castle 4F chest · Pyramid of Moore B1 chest · Belphegor (#227) drop",
    "droppedByNos": [
      "160",
      "227"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-crystal-shield",
    "name": "Crystal Shield",
    "category": "armor",
    "subCategory": "Shield",
    "stats": "DEF 8 · EVA 45%",
    "cost": "9,000 gil",
    "effect": "Best purchasable shield.",
    "sources": "Phantom Village & Dwarves shops · Crystelle (#226) steal",
    "droppedByNos": [
      "226"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-genji-shield",
    "name": "Genji Shield",
    "category": "armor",
    "subCategory": "Shield",
    "stats": "DEF 9 · MDEF 1 · EVA 50% · Blocks Mini & Paralyze",
    "cost": "Not sold",
    "effect": "The third piece of the Genji set. It has the highest evasion of any shield in Pixel Remaster (50%). You have only one chance to steal it.",
    "sources": "Steal on Turn 1 from solo Gilgamesh (#295) on Void Final Floor Area 1 (requires 11F Empty Chest chain!)",
    "droppedByNos": [
      "295"
    ],
    "recovery": "permanent-missable"
  },
  {
    "id": "item-arm-gold-hairpin",
    "name": "Gold Hairpin",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 0 · MDEF 2 · Halves ALL MP Costs!",
    "cost": "Not sold",
    "effect": "Cuts MP cost of every spell in half — premier endgame caster headgear.",
    "sources": "Barrier Tower chest · Pyramid of Moore 8F chest · Sunken Tower Mimic (#285) rare steal",
    "droppedByNos": [
      "285"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-leather-cap",
    "name": "Leather Cap",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 1 · MDEF 1",
    "cost": "50 gil",
    "effect": "Basic starter cap.",
    "sources": "Pirates' Hideout & Wind Shrine chests · Tule shop",
    "droppedByNos": [
      "001",
      "135"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-bronze-helm",
    "name": "Bronze Helm",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 2 · MDEF 2",
    "cost": "250 gil",
    "effect": "Early heavy helm.",
    "sources": "Carwen shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-plumed-hat",
    "name": "Plumed Hat",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 2 · MDEF 2",
    "cost": "350 gil",
    "effect": "Universal early hat.",
    "sources": "Karnak & Crescent shops",
    "droppedByNos": [
      "183",
      "288"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-green-beret",
    "name": "Green Beret",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 3 · MDEF 2 · STR +1 · AGI +1",
    "cost": "2,500 gil",
    "effect": "Popular melee light headgear (+1 STR, +1 AGI).",
    "sources": "Fire-Powered Ship chest · Jachol/Lix/World 2 shops",
    "droppedByNos": [
      "045",
      "225",
      "263"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-lamias-tiara",
    "name": "Lamia's Tiara",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 3 · MDEF 7 · MAG +3 · Blocks Confuse · 50% Sword Dance",
    "cost": "2,500 gil",
    "effect": "Boosts Sword Dance to 50% & grants +3 MAG.",
    "sources": "Phantom Village Hidden Armor Shop · Lamia (#066) rare steal · Brand Lamia (#142) drop",
    "droppedByNos": [
      "066",
      "143"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-iron-helm",
    "name": "Iron Helm",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 4 · MDEF 2",
    "cost": "350 gil",
    "effect": "Early heavy helm.",
    "sources": "Walse shop · Iron Giant (#220) steal",
    "droppedByNos": [
      "220"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-wizards-hat",
    "name": "Wizard's Hat",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 4 · MDEF 2 · MAG +1",
    "cost": "1,500 gil",
    "effect": "Caster hat (+1 MAG).",
    "sources": "World 2 shops · Gilgamesh (#256) drop",
    "droppedByNos": [
      "118",
      "256"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-hypno-crown",
    "name": "Hypno Crown",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 5 · MDEF 4 · MAG +1 · Boosts Control",
    "cost": "Not sold",
    "effect": "Significantly boosts Beastmaster Control success rate (essential for Stingray Mighty Guard!).",
    "sources": "Drakenvale chest",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-headband",
    "name": "Headband",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 6 · STR +3",
    "cost": "3,500 gil",
    "effect": "Offensive melee headgear (+3 STR).",
    "sources": "Quelb & Surgate Castle shops",
    "droppedByNos": [
      "181"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-mythril-helm",
    "name": "Mythril Helm",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 6 · MDEF 2",
    "cost": "550 gil",
    "effect": "Mid-World 1 heavy helm.",
    "sources": "Karnak shop",
    "droppedByNos": [
      "216"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-sages-miter",
    "name": "Sage's Miter",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 6 · MDEF 2 · MAG +2",
    "cost": "3,000 gil",
    "effect": "Upgraded caster hat (+2 MAG).",
    "sources": "Moore shop · Flaremancer (#164) drop",
    "droppedByNos": [
      "164",
      "206"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-golden-helm",
    "name": "Golden Helm",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 8 · MDEF 2",
    "cost": "3,500 gil",
    "effect": "World 2 heavy helm.",
    "sources": "World 2 shops",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-tiger-mask",
    "name": "Tiger Mask",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 9 · MDEF 2",
    "cost": "5,000 gil",
    "effect": "Late-World 2 light headgear.",
    "sources": "Moore shop · Sunken Tower Mimic (#285) drop",
    "droppedByNos": [
      "285"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-diamond-helm",
    "name": "Diamond Helm",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 10 · MDEF 2 · Resists Lightning",
    "cost": "7,000 gil",
    "effect": "Lightning-resistant heavy helm.",
    "sources": "Moore shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-circlet",
    "name": "Circlet",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 10 · MDEF 2 · MAG +3",
    "cost": "4,500 gil",
    "effect": "High-DEF caster headgear (+3 MAG).",
    "sources": "Island Shrine 7F chest · Phantom Village & Dwarves shops",
    "droppedByNos": [
      "224"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-black-cowl",
    "name": "Black Cowl",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 12 · MDEF 2 · AGI +2",
    "cost": "6,500 gil",
    "effect": "Premier light melee headgear (+2 AGI).",
    "sources": "Phantom Village & Dwarves shops · Azulmagia (#289) drop",
    "droppedByNos": [
      "289"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-ribbon",
    "name": "Ribbon",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 12 · MDEF 2 · All Stats +5 · Blocks 8+ Ailments",
    "cost": "Not sold",
    "effect": "Freelancer/Dancer headgear blocking KO, Petrify, Toad, Poison, Darkness, Silence, Berserk, and Old + All Stats +5!",
    "sources": "Karnak Castle B3 MIB (missable!), Regole World 3 Armor Shop hidden passage (free 4th Ribbon!), Pyramid of Moore 8F, Void Forest chest · Lemure (#187) rare steal",
    "droppedByNos": [
      "187"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-crystal-helm",
    "name": "Crystal Helm",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 13 · MDEF 2",
    "cost": "10,500 gil",
    "effect": "Best purchasable heavy helm.",
    "sources": "Island Shrine 2F chest · Phantom Village & Dwarves shops",
    "droppedByNos": [
      "226"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-arm-genji-helm",
    "name": "Genji Helm",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 15 · MDEF 2 · Blocks Mini & Confuse",
    "cost": "Not sold",
    "effect": "GENJI PIECE #2: Best non-cursed heavy helm. PERMANENTLY MISSABLE!",
    "sources": "Steal from TRANSFORMED Gilgamesh (#272) on World 2 Dark Castle 11F after opening 11F Empty Chest!",
    "droppedByNos": [
      "272"
    ],
    "recovery": "permanent-missable"
  },
  {
    "id": "item-arm-thornlet",
    "name": "Thornlet",
    "category": "armor",
    "subCategory": "Helm",
    "stats": "DEF 20 · MDEF 5 · MAG -5 · Blocks Sleep · Auto-Sap",
    "cost": "Not sold",
    "effect": "Cursed high-DEF crown that applies Sap.",
    "sources": "Pyramid of Moore 4F chest · Brand Lamia (#142) rare steal",
    "droppedByNos": [
      "143"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-reflect-ring",
    "name": "Reflect Ring",
    "category": "accessory",
    "subCategory": "Ring",
    "stats": "DEF 0 · Auto-Reflect",
    "cost": "Not sold",
    "effect": "Grants permanent Reflect status in battle.",
    "sources": "Istory Falls B3 chest · Carbuncle (#271) / Leviathan (#284) / Lemure (#187)",
    "droppedByNos": [
      "108",
      "126",
      "187",
      "188",
      "218",
      "271",
      "284",
      "288",
      "297"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-kornago-gourd",
    "name": "Kornago Gourd",
    "category": "accessory",
    "subCategory": "Tool",
    "stats": "DEF 0 · Catch threshold 1/8 -> 1/2 HP",
    "cost": "10,000 gil (quest)",
    "effect": "Raises Beastmaster Catch threshold from 1/8 HP to 1/2 HP.",
    "sources": "Quelb Kornago quest (Worlds 2 and 3) · Omniscient (#280) rare steal (Fork Tower — 2nd copy!)",
    "droppedByNos": [
      "280"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-hermes-sandals",
    "name": "Hermes' Sandals",
    "category": "accessory",
    "subCategory": "Footwear",
    "stats": "DEF 0 · MDEF 3 · Auto-Haste · Blocks Sleep/Paralyze/Slow/Stop",
    "cost": "50,000 gil",
    "effect": "Best all-around accessory in FF V — permanent Haste plus 4 key status immunities!",
    "sources": "Void Castle chest · Phantom Village Hidden Armor Shop · Cherie (#189) drop",
    "droppedByNos": [
      "189"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-elven-mantle",
    "name": "Elven Mantle",
    "category": "accessory",
    "subCategory": "Cloak",
    "stats": "DEF 0 · MDEF 3 · AGI +1 · MAG +1 · 33% Physical Evade",
    "cost": "Not sold",
    "effect": "33% physical evasion cloak.",
    "sources": "Castle Walse B1, Karnak Castle B1, Moogle Village chests · Void Castle Throne Boss (#293) drop",
    "droppedByNos": [
      "189",
      "293"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-leather-shoes",
    "name": "Leather Shoes",
    "category": "accessory",
    "subCategory": "Footwear",
    "stats": "DEF 1 · MDEF 1",
    "cost": "Not sold",
    "effect": "Starter universal accessory.",
    "sources": "Tule crate & 2F MIB chest",
    "droppedByNos": [
      "008",
      "279"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-silver-specs",
    "name": "Silver Specs",
    "category": "accessory",
    "subCategory": "Eyewear",
    "stats": "DEF 1 · MDEF 1 · Blocks Darkness",
    "cost": "Not sold",
    "effect": "Prevents Darkness (Blind).",
    "sources": "Walse Town hidden item (World 1) · Iron Claw (#238) drop",
    "droppedByNos": [
      "024",
      "046",
      "199",
      "238"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-silver-armlet",
    "name": "Silver Armlet",
    "category": "accessory",
    "subCategory": "Armlet",
    "stats": "DEF 2 · MDEF 3",
    "cost": "500 gil",
    "effect": "Early universal armlet.",
    "sources": "Tower of Walse 9F chest · Karnak shop",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-mythril-gloves",
    "name": "Mythril Gloves",
    "category": "accessory",
    "subCategory": "Gloves",
    "stats": "DEF 3",
    "cost": "600 gil",
    "effect": "Early heavy gauntlets.",
    "sources": "Fire-Powered Ship chest · Karnak shop",
    "droppedByNos": [
      "036"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-power-armlet",
    "name": "Power Armlet",
    "category": "accessory",
    "subCategory": "Armlet",
    "stats": "DEF 3 · STR +3",
    "cost": "2,500 gil",
    "effect": "Offensive melee armlet (+3 STR).",
    "sources": "Ronka Ruins 4F chest · Quelb shop",
    "droppedByNos": [
      "159",
      "258"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-thiefs-gloves",
    "name": "Thief's Gloves",
    "category": "accessory",
    "subCategory": "Gloves",
    "stats": "DEF 4 · AGI +1 · Doubles Steal rate (40% -> 80%)",
    "cost": "Not sold",
    "effect": "Essential for every Genji & rare steal — doubles Steal success rate to 80%!",
    "sources": "Fire-Powered Ship Engine Room chest · Sekhmet (#153 — cast Return before killing!) & Final Floor Guardian (#296) rare steal",
    "droppedByNos": [
      "153",
      "296"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-diamond-armlet",
    "name": "Diamond Armlet",
    "category": "accessory",
    "subCategory": "Armlet",
    "stats": "DEF 4 · MDEF 5",
    "cost": "4,000 gil",
    "effect": "Mid-late universal armlet.",
    "sources": "Moore shop",
    "droppedByNos": [
      "121",
      "157"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-flame-ring",
    "name": "Flame Ring",
    "category": "accessory",
    "subCategory": "Ring",
    "stats": "DEF 5 · MDEF 5 · Absorbs Fire · Nulls Ice · Weak Water",
    "cost": "50,000 gil",
    "effect": "Absorbs Fire & nullifies Ice (key defense vs Machine Superboss!).",
    "sources": "Great Sea Trench B4 chest · Istory & Phantom Village Hidden Armor shops · Red Dragon (#133) rare steal",
    "droppedByNos": [
      "133"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-coral-ring",
    "name": "Coral Ring",
    "category": "accessory",
    "subCategory": "Ring",
    "stats": "DEF 5 · MDEF 5 · Absorbs Water · Nulls Fire · Weak Lightning",
    "cost": "50,000 gil",
    "effect": "Absorbs Water & nullifies Fire — mandatory to survive Dragon Superboss Turn-1 Tidal Wave!",
    "sources": "Void Cave chest · Istory & Phantom Village Hidden Armor shops · Yellow Dragon (#134) drop",
    "droppedByNos": [
      "134",
      "188"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-angel-ring",
    "name": "Angel Ring",
    "category": "accessory",
    "subCategory": "Ring",
    "stats": "DEF 5 · MDEF 10 · Blocks Old & Zombie",
    "cost": "50,000 gil",
    "effect": "Blocks Old and Zombie status ailments.",
    "sources": "Void Cave chest · Istory & Phantom Village Hidden Armor shops",
    "droppedByNos": [
      "176",
      "199",
      "205"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-gauntlets",
    "name": "Gauntlets",
    "category": "accessory",
    "subCategory": "Gloves",
    "stats": "DEF 6 · MDEF 1",
    "cost": "3,000 gil",
    "effect": "Standard World 2 heavy gauntlets.",
    "sources": "Castle of Bal, Quelb & Surgate Castle shops",
    "droppedByNos": [
      "150",
      "272"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-kaiser-knuckles",
    "name": "Kaiser Knuckles",
    "category": "accessory",
    "subCategory": "Gloves",
    "stats": "DEF 8 · STR +5 · +50 Barehanded ATK",
    "cost": "Not sold",
    "effect": "Adds +50 unarmed attack power to Monk / Barehanded Freelancers!",
    "sources": "Great Sea Trench B8 chest · Steel Fist (#181) drop",
    "droppedByNos": [
      "181"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-titans-gloves",
    "name": "Titan's Gloves",
    "category": "accessory",
    "subCategory": "Gloves",
    "stats": "DEF 9 · MDEF 1 · STR +5 · VIT +5 · AGI -5 · MAG -5 · Blocks Mini",
    "cost": "Not sold",
    "effect": "Heavy strength gauntlets (+5 STR, +5 VIT).",
    "sources": "Steal from Azulmagia (#289) in Void Castle",
    "droppedByNos": [
      "289"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-protect-ring",
    "name": "Protect Ring",
    "category": "accessory",
    "subCategory": "Ring",
    "stats": "DEF 10 · MDEF 10 · VIT +5 · Auto-Regen",
    "cost": "Not sold",
    "effect": "High DEF/MDEF ring with automatic Regen & +5 VIT.",
    "sources": "Pyramid 8F, Island Shrine 2F, Istory Falls B2 chests · Odin (#278) rare steal",
    "droppedByNos": [
      "278"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-red-slippers",
    "name": "Red Slippers",
    "category": "accessory",
    "subCategory": "Footwear",
    "stats": "DEF 11 · MDEF 2 · Blocks Confuse · 50% Sword Dance",
    "cost": "Not sold",
    "effect": "Dancer/Freelancer shoes raising Sword Dance chance to 50%.",
    "sources": "Void Castle chest · Cherie (#189) steal",
    "droppedByNos": [
      "189"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-acc-genji-gloves",
    "name": "Genji Gloves",
    "category": "accessory",
    "subCategory": "Gloves",
    "stats": "DEF 12 · MDEF 1 · Blocks Toad & Paralyze",
    "cost": "Not sold",
    "effect": "GENJI PIECE #1: Highest non-cursed accessory DEF (12). PERMANENTLY MISSABLE!",
    "sources": "Steal from Gilgamesh (#262) aboard Xezat's Fleet (World 2)!",
    "droppedByNos": [
      "262"
    ],
    "recovery": "permanent-missable"
  },
  {
    "id": "item-acc-cursed-ring",
    "name": "Cursed Ring",
    "category": "accessory",
    "subCategory": "Ring",
    "stats": "DEF 25 · MDEF 5 · Auto-Doom",
    "cost": "Not sold",
    "effect": "Massive 25 DEF cursed ring that inflicts Doom on the wearer.",
    "sources": "Pyramid of Moore 1F chest · Fury (#217) rare steal",
    "droppedByNos": [
      "218"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-potion",
    "name": "Potion",
    "category": "consumable",
    "subCategory": "Healing",
    "stats": "Restores 50 HP",
    "cost": "40 gil (20 gil Lix)",
    "effect": "Basic HP recovery and Chemist Mix ingredient (Dragon Power, Resurrection).",
    "sources": "All item shops · numerous enemy drops/steals",
    "droppedByNos": [
      "001",
      "002",
      "003",
      "004",
      "005",
      "006",
      "007",
      "008",
      "009",
      "011",
      "013",
      "014",
      "017",
      "018",
      "019",
      "021",
      "022",
      "025",
      "026",
      "028",
      "029",
      "031",
      "033",
      "036",
      "037",
      "039",
      "041",
      "043",
      "045",
      "046",
      "047",
      "049",
      "050",
      "059",
      "065",
      "070",
      "071",
      "074",
      "076",
      "081",
      "082",
      "089",
      "092",
      "094",
      "095",
      "096",
      "105",
      "110",
      "113",
      "116",
      "121",
      "123",
      "125",
      "127",
      "129",
      "131",
      "141",
      "142",
      "144",
      "147",
      "148",
      "154",
      "155",
      "162",
      "163",
      "169",
      "170",
      "171",
      "172",
      "175",
      "176",
      "177",
      "178",
      "179",
      "180",
      "184",
      "185",
      "191",
      "192",
      "193",
      "198",
      "200",
      "207",
      "229",
      "230",
      "236",
      "245",
      "246",
      "251",
      "252",
      "258",
      "270",
      "276",
      "280",
      "290"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-hi-potion",
    "name": "Hi-Potion",
    "category": "consumable",
    "subCategory": "Healing",
    "stats": "Restores 500 HP",
    "cost": "360 gil",
    "effect": "Strong HP recovery (1,000 HP with Pharmacology) and Mix ingredient.",
    "sources": "World 2 & 3 item shops · enemy drops/steals",
    "droppedByNos": [
      "024",
      "038",
      "048",
      "054",
      "063",
      "067",
      "068",
      "070",
      "072",
      "074",
      "078",
      "082",
      "083",
      "090",
      "091",
      "095",
      "099",
      "101",
      "105",
      "107",
      "110",
      "111",
      "114",
      "115",
      "117",
      "120",
      "123",
      "125",
      "127",
      "129",
      "133",
      "135",
      "139",
      "142",
      "148",
      "149",
      "152",
      "153",
      "154",
      "155",
      "158",
      "163",
      "169",
      "170",
      "171",
      "172",
      "173",
      "178",
      "180",
      "184",
      "185",
      "190",
      "196",
      "197",
      "200",
      "201",
      "202",
      "204",
      "209",
      "224",
      "235",
      "236",
      "241",
      "248",
      "249",
      "252",
      "258",
      "270",
      "272",
      "274",
      "276",
      "297"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-ether",
    "name": "Ether",
    "category": "consumable",
    "subCategory": "Healing",
    "stats": "Restores 40 MP",
    "cost": "1,500 gil (750 gil Lix)",
    "effect": "MP recovery and key Mix ingredient (X-Potion, Balm of Gilead, Dragon Shielding).",
    "sources": "Lix (50% off!), World 2 & 3 shops · enemy drops/steals",
    "droppedByNos": [
      "014",
      "040",
      "042",
      "047",
      "056",
      "068",
      "073",
      "080",
      "102",
      "119",
      "126",
      "134",
      "150",
      "157",
      "161",
      "162",
      "207",
      "208",
      "226",
      "245",
      "246",
      "247",
      "248",
      "249",
      "254",
      "264"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-elixir",
    "name": "Elixir",
    "category": "consumable",
    "subCategory": "Healing",
    "stats": "Full HP & MP",
    "cost": "50,000 gil (Phantom Village)",
    "effect": "Fully restores HP and MP. Give one Elixir to a Magic Pot in Phoenix Tower for 100 ABP in Pixel Remaster, or use it to mix Goliath Tonic.",
    "sources": "Phantom Village item shop · Karnak/Pyramid/Void chests · enemy drops/steals",
    "droppedByNos": [
      "010",
      "013",
      "014",
      "030",
      "032",
      "044",
      "057",
      "062",
      "065",
      "075",
      "085",
      "115",
      "127",
      "133",
      "147",
      "164",
      "182",
      "183",
      "186",
      "190",
      "207",
      "208",
      "213",
      "222",
      "247",
      "255",
      "257",
      "260",
      "265",
      "266",
      "267",
      "268",
      "273",
      "281",
      "282",
      "283",
      "284",
      "289",
      "292",
      "296"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-phoenix-down",
    "name": "Phoenix Down",
    "category": "consumable",
    "subCategory": "Revive",
    "stats": "Revives KO ally",
    "cost": "1,000 gil",
    "effect": "Revives KO ally; mixes Resurrection (full HP/MP) with Potion.",
    "sources": "Carwen & later item shops · chests · enemy drops/steals",
    "droppedByNos": [
      "030",
      "046",
      "058",
      "069",
      "080",
      "105",
      "125",
      "130",
      "146",
      "176",
      "206",
      "211",
      "221",
      "229",
      "235",
      "239",
      "253",
      "261",
      "269",
      "276",
      "294",
      "301"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-tent",
    "name": "Tent",
    "category": "consumable",
    "subCategory": "Field",
    "stats": "Save-point rest",
    "cost": "250 gil (125 gil Lix)",
    "effect": "Restores party HP/MP on world map or save points.",
    "sources": "World 1 item shops · chests",
    "droppedByNos": [
      "018",
      "057",
      "070",
      "093",
      "100",
      "177",
      "230"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-cottage",
    "name": "Cottage",
    "category": "consumable",
    "subCategory": "Field",
    "stats": "Full save-point rest",
    "cost": "600 gil",
    "effect": "Fully restores party HP/MP on world map or save points.",
    "sources": "World 2 item shops · chests",
    "droppedByNos": [
      "132",
      "219",
      "274",
      "292"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-antidote",
    "name": "Antidote",
    "category": "consumable",
    "subCategory": "Status",
    "stats": "Cures Poison",
    "cost": "30 gil (15 gil Lix)",
    "effect": "Cures Poison; mixes Samson’s Might (+Holy Water) and Turtle Soup (+Turtle Shell)!",
    "sources": "Carwen & later item shops",
    "droppedByNos": [
      "051",
      "060",
      "061",
      "077",
      "084",
      "094",
      "103",
      "122",
      "138",
      "141",
      "149",
      "174",
      "197",
      "209"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-eye-drops",
    "name": "Eye Drops",
    "category": "consumable",
    "subCategory": "Status",
    "stats": "Cures Darkness",
    "cost": "20 gil (10 gil Lix)",
    "effect": "Cures Darkness; mixes Elemental Power (+Holy Water) and Hasty-ade (+Turtle Shell).",
    "sources": "Carwen & later item shops",
    "droppedByNos": [
      "037",
      "084",
      "096",
      "119",
      "124",
      "138",
      "208",
      "210",
      "251"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-maidens-kiss",
    "name": "Maiden's Kiss",
    "category": "consumable",
    "subCategory": "Status",
    "stats": "Cures Toad",
    "cost": "60 gil (30 gil Lix)",
    "effect": "Cures Toad; mixes Blessed Kiss (+Holy Water)!",
    "sources": "Carwen & later item shops",
    "droppedByNos": [
      "020",
      "066",
      "097",
      "143",
      "182",
      "199",
      "275"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-mallet",
    "name": "Mallet",
    "category": "consumable",
    "subCategory": "Status",
    "stats": "Cures Mini",
    "cost": "50 gil (25 gil Lix)",
    "effect": "Cures Mini status.",
    "sources": "Carwen & later item shops",
    "droppedByNos": [
      "159",
      "240"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-gold-needle",
    "name": "Gold Needle",
    "category": "consumable",
    "subCategory": "Status",
    "stats": "Cures Petrify",
    "cost": "150 gil (75 gil Lix)",
    "effect": "Cures Petrification.",
    "sources": "Carwen & later item shops",
    "droppedByNos": [
      "016",
      "023",
      "035",
      "054",
      "064",
      "092",
      "099",
      "102",
      "137",
      "195",
      "211",
      "217",
      "259",
      "281",
      "282",
      "283",
      "292"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-holy-water",
    "name": "Holy Water",
    "category": "consumable",
    "subCategory": "Status",
    "stats": "Cures Zombie",
    "cost": "150 gil",
    "effect": "Cures Zombie; premier Mix ingredient (Blessed Kiss, Samson’s Might, Elemental Power).",
    "sources": "World 2 & 3 item shops",
    "droppedByNos": [
      "082",
      "088",
      "101",
      "117",
      "139",
      "148",
      "151",
      "152",
      "158",
      "185",
      "206",
      "223",
      "290"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-goliath-tonic",
    "name": "Goliath Tonic",
    "category": "consumable",
    "subCategory": "Chemist Drink",
    "stats": "Doubles Max HP (!Drink)",
    "cost": "110 gil",
    "effect": "Chemist !Drink item that doubles current/max HP (cap 9,999).",
    "sources": "World 2 & 3 item shops · chests · enemy drops",
    "droppedByNos": [
      "044",
      "112",
      "140",
      "166",
      "169",
      "201",
      "220",
      "250",
      "271",
      "283"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-power-drink",
    "name": "Power Drink",
    "category": "consumable",
    "subCategory": "Chemist Drink",
    "stats": "Raises ATK (!Drink)",
    "cost": "110 gil",
    "effect": "Chemist !Drink item that raises physical attack power.",
    "sources": "World 2 & 3 item shops · enemy drops",
    "droppedByNos": [
      "063",
      "093",
      "136",
      "144",
      "165",
      "170",
      "212",
      "233",
      "282"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-speed-shake",
    "name": "Speed Shake",
    "category": "consumable",
    "subCategory": "Chemist Drink",
    "stats": "Grants Haste (!Drink)",
    "cost": "110 gil",
    "effect": "Chemist !Drink item applying Haste.",
    "sources": "World 2 & 3 item shops · enemy drops",
    "droppedByNos": [
      "030",
      "039",
      "053",
      "106",
      "136",
      "150",
      "167",
      "171",
      "180",
      "210",
      "245"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-iron-draft",
    "name": "Iron Draft",
    "category": "consumable",
    "subCategory": "Chemist Drink",
    "stats": "Grants Protect (!Drink)",
    "cost": "110 gil",
    "effect": "Chemist !Drink item applying Protect.",
    "sources": "World 2 & 3 item shops · enemy drops",
    "droppedByNos": [
      "098",
      "136",
      "145",
      "172",
      "179",
      "240",
      "244",
      "246",
      "281"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-hero-cocktail",
    "name": "Hero Cocktail",
    "category": "consumable",
    "subCategory": "Chemist Drink",
    "stats": "Raises Level (!Drink)",
    "cost": "110 gil",
    "effect": "Chemist !Drink item (+10 Level) — note: this is a !Drink, NOT a !Mix recipe!",
    "sources": "World 2 & 3 item shops · Iron Claw (#238) / Gilgamesh (#256) steal",
    "droppedByNos": [
      "097",
      "131",
      "140",
      "181",
      "217",
      "238",
      "256"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-flame-scroll",
    "name": "Flame Scroll",
    "category": "consumable",
    "subCategory": "Ninja Scroll",
    "stats": "AoE Fire (!Throw)",
    "cost": "200 gil",
    "effect": "Ninja !Throw AoE Fire attack (ignores Reflect).",
    "sources": "Lix, Quelb & Phantom Village Hidden Weapon shops",
    "droppedByNos": [
      "015",
      "228",
      "237",
      "239"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-water-scroll",
    "name": "Water Scroll",
    "category": "consumable",
    "subCategory": "Ninja Scroll",
    "stats": "AoE Water (!Throw)",
    "cost": "200 gil",
    "effect": "Ninja !Throw AoE Water attack (devastates Sandworm & Liquid Flame!).",
    "sources": "Lix, Quelb & Phantom Village Hidden Weapon shops",
    "droppedByNos": [
      "079",
      "228"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-lightning-scroll",
    "name": "Lightning Scroll",
    "category": "consumable",
    "subCategory": "Ninja Scroll",
    "stats": "AoE Lightning (!Throw)",
    "cost": "200 gil",
    "effect": "Ninja !Throw AoE Lightning attack.",
    "sources": "Lix, Quelb & Phantom Village Hidden Weapon shops · Karnak Castle 1F",
    "droppedByNos": [
      "194",
      "228"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-turtle-shell",
    "name": "Turtle Shell",
    "category": "consumable",
    "subCategory": "Mix Catalyst",
    "stats": "Mix Ingredient",
    "cost": "Not sold",
    "effect": "Chemist Mix catalyst: Turtle Soup (+Antidote), Protect Potion (x2), Hasty-ade (+Eye Drops).",
    "sources": "100% drop from Grass Tortoise (#034) & Land Turtle (#116); common steals/drops",
    "droppedByNos": [
      "034",
      "116",
      "202",
      "205",
      "213",
      "244",
      "271",
      "291"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-dragon-fang",
    "name": "Dragon Fang",
    "category": "consumable",
    "subCategory": "Mix Catalyst",
    "stats": "Mix Ingredient",
    "cost": "Not sold",
    "effect": "Premier Chemist Mix catalyst: Dragon Power (+20 Lv!), Goliath Tonic (+Elixir), Dragon Defense.",
    "sources": "Mini Dragon (#055), Zombie Dragon (#104), Archeosaur (#145), Dragons",
    "droppedByNos": [
      "055",
      "068",
      "104",
      "122",
      "132",
      "146",
      "174",
      "212",
      "215",
      "253",
      "286",
      "291",
      "300"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-dark-matter",
    "name": "Dark Matter",
    "category": "consumable",
    "subCategory": "Mix Catalyst",
    "stats": "Mix Ingredient",
    "cost": "Not sold",
    "effect": "Endgame Chemist Mix catalyst: Shadowflare (x2), Antilixir (+Elixir), Dark Breath (+Dragon Fang).",
    "sources": "100% drop from Prototype (#056), Kuza Castle Soul (#087), Sol Cannon (#247), Atomos (#264); Pyramid chests",
    "droppedByNos": [
      "056",
      "087",
      "104",
      "141",
      "203",
      "211",
      "240",
      "247",
      "264",
      "277"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-ramuh",
    "name": "Ramuh",
    "category": "consumable",
    "subCategory": "Summon Scroll",
    "stats": "Teaches Ramuh Summon",
    "cost": "Not sold",
    "effect": "USE from inventory to permanently learn Level 2 Summon Ramuh.",
    "sources": "Always drops (100%) from Ramuh (#241). Find him east of Istory in World 1, or later in Void Castle.",
    "droppedByNos": [
      "241"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-con-catoblepas",
    "name": "Catoblepas",
    "category": "consumable",
    "subCategory": "Summon Scroll",
    "stats": "Teaches Catoblepas Summon",
    "cost": "Not sold",
    "effect": "USE from inventory to learn Level 3 Summon Catoblepas. PERMANENTLY MISSABLE in World 2!",
    "sources": "100% drop from Catoblepas (#269) in World 2 NW Forest (via Submarine)",
    "droppedByNos": [
      "269"
    ],
    "recovery": "permanent-missable"
  },
  {
    "id": "item-key-world-map",
    "name": "World Map",
    "category": "key-item",
    "subCategory": "Navigation",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Shows visited locations and per-area treasure chest / hidden item completion counts.",
    "sources": "Ship Graveyard cabin (World 1)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-canal-key",
    "name": "Canal Key",
    "category": "key-item",
    "subCategory": "Story Key",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Unlocks the Torna Canal watergate from Tule.",
    "sources": "Zok in Tule (after Wind Shrine)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-adamantite",
    "name": "Adamantite",
    "category": "key-item",
    "subCategory": "Story Key",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Ancient alloy allowing Cid & Mid to raise the Airship high enough to reach Ronka Ruins.",
    "sources": "Tycoon Meteorite — defeat Adamantoise (#244)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-dragon-grass",
    "name": "Dragon Grass",
    "category": "key-item",
    "subCategory": "Story Key",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Cures Lenna’s poisoned Wind Drake at Castle of Bal.",
    "sources": "Drakenvale summit — defeat Dragon Pod (#260)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-moogle-suit",
    "name": "Moogle Suit",
    "category": "key-item",
    "subCategory": "Story Key",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Disguise worn to claim the Elven Mantle chest inside Moogle Village.",
    "sources": "Moogle Village (World 2)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-first-tablet-earth",
    "name": "First Tablet (Earth)",
    "category": "key-item",
    "subCategory": "Sealed Tablet",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Unseals 3 of the 12 Kuza Castle Sealed Weapons; awakens Bahamut (CLOSES Library of the Ancients!).",
    "sources": "Pyramid of Moore summit (World 3)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-second-tablet-wind",
    "name": "Second Tablet (Wind)",
    "category": "key-item",
    "subCategory": "Sealed Tablet",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Unseals 3 more Kuza Sealed Weapons; unlocks Fork Tower (Flare & Holy).",
    "sources": "Island Shrine summit — defeat Wendigo (#277)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-third-tablet-fire",
    "name": "Third Tablet (Fire)",
    "category": "key-item",
    "subCategory": "Sealed Tablet",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Unseals 3 more Kuza Sealed Weapons and grants Meteor Time Magic.",
    "sources": "Great Sea Trench — defeat Triton, Nereid & Phobos",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-fourth-tablet-water",
    "name": "Fourth Tablet (Water)",
    "category": "key-item",
    "subCategory": "Sealed Tablet",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Unseals the final 3 Kuza Sealed Weapons; awakens Leviathan.",
    "sources": "Istory Falls — defeat Leviathan (#284)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-guardian-branch",
    "name": "Guardian Branch",
    "category": "key-item",
    "subCategory": "Story Key",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Ancient branch that parts the sealed trees of the Great Forest of Moore.",
    "sources": "Ghido in Ghido's Cave (World 2)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-sealed-tome",
    "name": "Sealed Tome",
    "category": "key-item",
    "subCategory": "Story Key",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Ancient volume held at the Library of the Ancients detailing the Four Tablets and Twelve Legendary Weapons.",
    "sources": "Library of the Ancients (World 3)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-whisperweed",
    "name": "Whisperweed",
    "category": "key-item",
    "subCategory": "Story Key",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Resonant herb allowing distant telepathic communication with Xezat's Fleet and Castle of Bal.",
    "sources": "Castle of Bal / Xezat's Fleet (World 2)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-memento",
    "name": "Memento",
    "category": "key-item",
    "subCategory": "Story Key",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Keepsake of Bartz's family found in his childhood home in Lix.",
    "sources": "Lix Village (World 1)",
    "droppedByNos": [],
    "recovery": "world-cutoff"
  },
  {
    "id": "item-key-pendant",
    "name": "Pendant",
    "category": "key-item",
    "subCategory": "Story Key",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Royal Tycoon pendant revealing Lenna and Faris's shared heritage.",
    "sources": "Starting story keepsake (World 1)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-galufs-bangle",
    "name": "Galuf's Bangle",
    "category": "key-item",
    "subCategory": "Story Key",
    "stats": "Key Item",
    "cost": "Key Item",
    "effect": "Treasured keepsake bangle associated with the Kingdom of Bal.",
    "sources": "Castle of Bal (World 2)",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-magic-lamp",
    "name": "Magic Lamp",
    "category": "key-item",
    "subCategory": "Battle Key Item",
    "stats": "0-MP Reusable Summon Lamp",
    "cost": "Key Item",
    "effect": "Use in battle to cast Summons in descending power order (Bahamut -> Leviathan -> Odin -> Syldra -> Carbuncle -> ...) for 0 MP! Recharge anytime at the top of Istory Falls or the Dwarves' spring in Great Sea Trench.",
    "sources": "World 3: Ride Boko upriver to the top of Istory Falls and examine the center of the waterfall!",
    "droppedByNos": [],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-omega-badge",
    "name": "Superboss Machine Badge",
    "spoilerName": "Omega Badge",
    "category": "key-item",
    "subCategory": "Superboss Trophy",
    "stats": "Key Item (100% Drop)",
    "cost": "Key Item",
    "effect": "Commemorative emblem proving victory over the Dimensional Machine Superboss (#299).",
    "sources": "100% drop from #299 in Final Dimensional Void — Cave",
    "droppedByNos": [
      "299"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-dragon-seal",
    "name": "Dragon Seal",
    "category": "key-item",
    "subCategory": "Superboss Trophy",
    "stats": "Key Item (100% Drop)",
    "cost": "Key Item",
    "effect": "Commemorative emblem proving victory over the Dimensional Dragon Superboss (#300).",
    "sources": "100% drop from #300 in Final Dimensional Void — Final Floor Area 3",
    "droppedByNos": [
      "300"
    ],
    "recovery": "revisitable"
  }
];

export const ITEMS_BY_ID: Readonly<Record<string, ItemEncyclopediaEntry>> = Object.fromEntries(
  ITEMS_ENCYCLOPEDIA.map((item) => [item.id, item]),
);
