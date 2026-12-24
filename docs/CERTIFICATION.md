# Certification and the preview frontier

## What "certified" means

A behaviour is **certified** when it has been compared with the original DOS program, under the same conditions, and found to match. The DOS program acts only as a validator: it produces evidence, and the evidence never flows back into the engine as data.

Certification covers more than "it looks right". It includes state transitions such as party stats, inventory ownership, monster state, doors and flags, together with randomness consumption and timing.

## Levels, the frontier and this release

| | 1.2.0 |
|---|---|
| Fully certified levels | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 |
| Certification frontier | Eye of the Beholder II (next): the first game is certified to its ending |
| Frontier policy for this build | levels 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 (fully certified only) |
| Highest playable level | 12 |

The **certification frontier** is where automated certification currently stands, at the first interaction that has not yet been validated against the original.

The public build lets you play every fully certified level. Depending on the release policy, it also lets you play the frontier level itself, which is marked as *still being certified* when you enter it. The build refuses to go further:

- **Stairs, pits, portals** and any other transition driven by the game's own trigger programs are refused before anything changes. The party stays where it is, and the message *"The way on is sealed in this preview."* appears.
- **Imports and restores** into a level beyond the limit fail cleanly, with no partial state.

This limit is a courtesy boundary that keeps the public preview honest. It is not copy protection.

## 1.2.0 and the certified campaign

The first game was certified to its ending for the first time on 0.227.0. 1.2.0 was certified anew, in three steps:

1. **Played by itself on a frozen build.** Horizon, the automatic player, made a new party and played the whole game without help, to the original's ending
   and with every level's special quest done: 41,636 steps. The build was not changed afterwards; this release is that build under its final name.
2. **Played again with every checksum equal.** The recording holds a checksum of the whole world after every step. Played from the first step, every one of them came out the same.
3. **Compared with the original action by action.** Every action was done in DeepCrawlerForge and in the running original side by side, from the same state and with the same time given to both. Afterwards the
   party, the monsters, the things on the floor and in the air, walls, doors, flags, timers and the random number were laid beside each other. Of 37,281 actions 37,229 leave both worlds the same, down to the random number.
   Each of the other 52 has a known reason; none is left unexplained. Not compared: 28 actions: the choice of who has to leave the party (7), the first ticks of the game (7), the last pictures and texts of the game (5), blows with a thing that a spell made, whose kind stands in no save (5), a talk behind a difference (4); besides, what 564 spells did is told by the action after them.

The world of DeepCrawlerForge moves in steps of 250 ms. So the rest of a hand, a poison and a paralysis count as the same to within three ticks of the original's clock (a tick is 1/18 second), the order
in which spells of one level stand in a list before the first hour of a rest is left aside, and the time the original's program needs for its own work (reading, drawing, waiting for the sound card) is taken out of
the comparison.

The known reasons are small ones, and the release notes list those that a player could notice under "Known differences from the original": after a rest a member's armour class may still count a protection that has run out.
Most of the others cannot be seen: hunger or a far sound one tick earlier or later, a hand that has rested one tick longer, a die more in a rare moment.

## Other verification in this release

| Check | Result |
|---|---|
| Engine regression suite | 3952 tests: 3076 pass, 0 fail, 876 skipped |
| Mounted start-up self-test | 5/5 PASS |
| Intro / DOS presentation parity | intro, menus and character creation match DOS; the camp and its rest as the original plays them; combat rules, saving throws, turn undead, the presentation holds and hit flashes, the level maintenance schedule, the encounters, companions, a member's death and raising, magic projectiles and monster spells, traps, stone portals, potions, scrolls read in hand, the dialogues and the special quests of Levels 6 to 12, and the original ending match the original; every rule found by checking against the original is part of every game; the certified run of 1.2.0, compared with the original action by action, played the first game from a new party to its ending; spells and items are checked one by one against DOS (15 fixture scenarios on this release) |
| Public-build smoke test (headless browser) | see `BUILD-INFO.json` → `verification.publicSmoke` |
| Clean audit (no game data in the repo) | see `BUILD-INFO.json` → `verification.cleanAudit` |

## Why progress is gated rather than simply released

Uncertified areas can contain behaviour that differs from the original in ways that affect a whole campaign, such as a door that can be forced when it shouldn't be, or an event that fires at the wrong moment. Every later public release widens the frontier. Save games from the certified range carry forward.
