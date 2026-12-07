# Certification and the preview frontier

## What "certified" means

A behaviour is **certified** when it has been compared with the original DOS program, under the same conditions, and found to match. The DOS program acts only as a validator: it produces evidence, and the evidence never flows back into the engine as data.

Certification covers more than "it looks right". It includes state transitions such as party stats, inventory ownership, monster state, doors and flags, together with randomness consumption and timing.

## Levels, the frontier and this release

| | 1.0.0 |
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

## 1.0.0 and the certified campaign

The first game was certified to its ending on 0.227.0: the certified campaign reached the original ending, and what it met
on the way was compared with the original DOS program. 1.0.0 changes the engine since then (new bug fixes, more of the
original's rules, the restored ending's last parts, the timeline and the automatic player). Those changes are covered by the
engine's tests, by checks of each change against the DOS program and by many replays of the game. The full final
certification run on 1.0 is done after the release, once the automatic player (Horizon) can play the whole game unattended.

## Other verification in this release

| Check | Result |
|---|---|
| Engine regression suite | 1856 tests: 1418 pass, 0 fail, 438 skipped |
| Mounted start-up self-test | 28/28 PASS |
| Intro / DOS presentation parity | intro, menus and character creation match DOS; the camp and its rest as the original plays them; combat rules, saving throws, turn undead, the presentation holds and hit flashes, the level maintenance schedule, the encounters, companions, a member's death and raising, magic projectiles and monster spells, traps, stone portals, potions, scrolls read in hand, the dialogues and the special quests of Levels 6 to 12, and the original ending match the original; every rule found by checking against the original is part of every game; the certified campaign of 0.227.0 played the first game from the start to its ending (the full final run on 1.0 comes after the release); spells and items are checked one by one against DOS (15 fixture scenarios on this release) |
| Public-build smoke test (headless browser) | see `BUILD-INFO.json` → `verification.publicSmoke` |
| Clean audit (no game data in the repo) | see `BUILD-INFO.json` → `verification.cleanAudit` |

## Why progress is gated rather than simply released

Uncertified areas can contain behaviour that differs from the original in ways that affect a whole campaign, such as a door that can be forced when it shouldn't be, or an event that fires at the wrong moment. Every later public release widens the frontier. Save games from the certified range carry forward.
