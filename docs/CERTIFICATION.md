# Certification

## What "certified" means

A behaviour is **certified** when it has been compared with the original DOS program, under the same conditions, and found to match. The DOS program acts only as a validator: it produces evidence, and the evidence never flows back into the engine as data.

Certification covers more than "it looks right". It includes state transitions such as party stats, inventory ownership, monster state, doors and flags, together with randomness consumption and timing.

## The two games in this release

| 2.0.1 | First game | Second game |
|---|---|---|
| Levels, all of them open | 12 | 16 |
| Played by the automatic player on the frozen build, from a new party to the ending | 37,703 steps | 41,896 steps |
| Played again, every checksum equal | 33,853 | 33,945 |
| Actions compared with the running original | 33,337 | 29,511 |
| The same in everything, down to the random number | 33,296 | 29,509 |
| Different, each with a known cause | 41 | 2 |
| Different without a known cause | none | none |

Certification frontier: none left, both games are certified to their endings on this version.

## How a whole game is compared

1. **Played by itself on a frozen build.** Horizon, the automatic player, makes a new party and plays without help, with the original's rules. The build is not changed afterwards; the release is that build under its final name. The two runs below were made on the build of 2.0.0. 2.0.1 has a handful of mends more, none of them in a rule of either game, so the runs stand for it: both recordings were played again on 2.0.1 from the first step, and every checksum of the whole world is the same. `EVIDENCE` in the developers' package names every script that was changed.
2. **Played again with every checksum equal.** The recording holds a checksum of the whole world after every step. It is played again from the first step, and every checksum is asked.
3. **Compared with the original action by action.** Every action is done in DeepCrawlerForge and in the running original side by side, from the same state and with the same time given to both. Afterwards the party, the monsters, the things on the floor and in the air, walls, doors, flags, timers and the random number are laid beside each other. After a difference both go on from the same state again, so that one difference does not hide the next.

The world of DeepCrawlerForge moves in steps of 250 ms. So the rest of a hand, a poison and a paralysis count as the same to within three ticks of the original's clock (a tick is 1/18 second). The time that the original's program needs for its own work (reading, drawing, waiting for the sound card) is taken out of the comparison.

## The first game

The first game was certified to its ending for the first time on 0.227.0, and again on 1.2.0: of 37,281 actions 37,229 left both worlds the same, and each of the other 52 had a known reason. 2.0.0 has more of the original's rules, all of them found beside the running original. With them a game takes another course, so the whole was done again on 2.0.0.

- Steps from the new party to the ending, every level's special quest done: 37,703.
- Actions compared: 33,337. The same: 33,296. Different: 41, each with a known reason: one tick (9); the show of a wand, scroll or potion (5); a monster's cast behind a shown blow (5); a hand at the edge of a show (3); armour class after a rest (3); the row of a cured poison (3); the order of the spells to be learned (2); a thrown thing in the air during a rest (2); a hit behind a shown blow (2); an hour of a rest that a question cuts in two (2); the 500 things of a game (1); the blow that ends a rest (1); a counter behind the question from the manual (1); the number over a hurt member (1); the attack key with a holy symbol in the hand (1).
- Not compared: 23 actions: the first ticks of the game (7), the choice of who has to leave the party (6), the last pictures and texts of the game (5), a talk behind a difference (4), a cast whose choice lies before a kept state (1); besides, what 528 spells did is told by the action after them.

What a player reads and hears was compared for the first time after 1.2.0. In 1,140 inputs on eleven levels 168 moments had other words than the original. With the repairs of 2.0.0 one is left: two spells of one member that end in the same hour of a rest are told in the other order. Sounds are compared in part only; see below.

## The second game

### Compared with the running original

**Whole games.** Before the final run, seven recorded games of the automatic player were compared action by action on Levels 1 to 6: of 70,546 actions 70,524 were the same in everything, down to the random number. Each of the other 22 has its cause; on a later build 15 of them are the same. Recorded games on Levels 1 to 8, compared on that later build, gave 10,739 actions the same and six different: five had one cause and are the same with its repair, one was a slip of the comparison itself. The final run is the one in the table above. What was different in it, each with a known reason: the second rest of a hand behind a rest in the camp (1); a hit in the last tick of an action (1). Not compared: 22 actions: the first moments of the game, before the original's clock has made its first tick (6); two steps at which the original asks for a word of its printed manual (2); and 14 inputs behind two casts for which the comparison opens the list of spells with a press on the hand, as a player does, while the automatic player had opened it without one: from there the world goes a way of its own for a while, and a thing to be taken up (4) or an hour of a rest (10) is not there. Besides, what 1,004 actions did is told by the action after them, and 3,673 actions that are part of one deed are judged with it.

**The way through Levels 7 to 16** was walked by a script with a strengthened party and compared in 97 stretches: 1,074 inputs, six different, all of them at the edge of a tick or at the last blow of the game.

**Random play.** A made-up player pressed whatever can be pressed, with parties of four and six, on every level. 2,640 starts, 200,821 inputs: 199,993 (99.6 %) left the same world. The others were followed up: a part comes from the steps of 250 ms, a large part from the comparison itself, and what was found in the engine went into repairs.

**Piece by piece:**

| What | Compared | The same |
|---|---|---|
| The view: walls, doors in every position, levers, niches, stairs | 24,948 views | all |
| The view from every square one can stand on, in all four directions | 29,792 views | all |
| Things on the floor and in niches; things and magic in the air; monsters in every pose | 5,124; 5,737; 10,748 views | all |
| Screens: start menu, making a party, the members' pages, the camp | 12,626 pictures | 11,851; of the other 775, 293 have other dice, 284 show things without a name (not explained yet), 198 have smaller causes |
| The film of the ending | 648 moments | 632, of which 31 stand between two steps of a fade; 14 of the others show another party's faces |
| The levels' own programs, one by one | 2,888 | 2,878; the other ten are still to be followed up |
| Doors, tick by tick | 238 | all |
| Single blows; whole attacks of monsters | 400; 300 | all |
| What a cast does; every spell in seven scenes | 336; 392 | all |
| Magic in the air at every sort of wall | 345 | all |
| Experience and new levels, all fifteen classes | 120 | all |
| Who may carry what where, all fifteen classes | 3,850 presses | all |
| Hours of rest; hunger | 37; 13 | all |
| A party that comes over from the first game, byte by byte | 62 parties | all |
| Saved games of DeepCrawlerForge loaded by the original | 54 | all |

### Not proven

- **What the final run has not met:** the places that an ordinary game does not come to. It has been compared only in the stretches, the random play and the single scenes above.
- **What Enhanced adds.** The original has no restored content, no extended content and no automap, so there is nothing to compare them with. The project's own tests cover them. With a bug fix switched on, a game takes another course than the original on purpose.
- **Sounds.** In the second game 221 moments with a sound were compared: 178 had the same sounds and 24 the same in another order; 12 of the rest came from the comparison itself, 7 are open. In the first game a sound was found on one side only at 143 of 540 moments; at least a part of these come from the comparison itself.
- **The speed of a live fight.** It is not the original's while you press; see below.
- **Other files, browsers and screens.** One set of files of each game is tested ([TESTED-GAME-FILES.md](TESTED-GAME-FILES.md)), in Chromium. On a phone it has been played on one device so far.

### Known differences

These are left, as far as we know them. The README names those that a player notices.

- A hand can be ready up to three ticks earlier or later, because the world moves in steps of 250 ms.
- Live play goes at about the originals' pace. Fights of eleven seconds were laid beside both running originals, with nothing pressed, with a stroke and with a turn every five ticks (a little more than a quarter of a second): the second game's clock ran at 0.87 to 1.08 times the original's, the first game's at 0.94 to 1.10 times. A step can be up to a quarter of a second ahead of the wall's clock; the wall makes up for it before the world goes on by itself.
- The clock stands still while a page of a talk waits for an answer. In the original it goes on, and spells can run out meanwhile.
- After a spell on the party the original draws the members' boxes one after the other, in six pictures. Here they change at once.
- An hour of a rest takes 250 ms on the screen; the original took 160 to 210 ms where it was measured.
- When a protection ends in a rest, the original can leave an old armour class standing until something worn is changed. Here it is always worked out.
- Nameless remains are not offered for raising. The original offers them with an empty button that breaks the game.
- In the first game, when a blow ends a rest in the same moment as a spell runs out, the original strikes first and then ends the spell. Here the spell ends first. In the certified run that made two hit points in one of 33,337 actions.
- In the second game, after a rest in the camp in which a haste ran out, the hands of the members who stand behind its caster rest longer in the original: two seconds instead of half a second.
- In a few rare moments the original program hangs or breaks off. Here the game goes on.

## Other verification in this release

| Check | Result |
|---|---|
| Engine regression suite | 5704 tests: 4811 pass, 0 fail, 893 skipped |
| Mounted start-up self-test | 5/5 PASS |
| Intro / DOS presentation parity | first game: intro, menus, character creation, camp and rest, combat and magic, traps, portals, dialogues and the original ending match the original; the certified run of 2.0.1, compared with the original action by action, played it from a new party to its ending; spells and items are checked one by one against DOS (15 fixture scenarios on this release); second game: the view from every square, the start menu, the making of a party, the camp, the members' pages and the film of the ending were laid beside the original picture by picture; the certified run of 2.0.1, compared with the original action by action, played it from a new party to its ending (see docs/CERTIFICATION.md) |
| Public-build smoke test, both games (headless browser) | see `BUILD-INFO.json` → `verification.publicSmoke` |
| Clean audit (no game data in the repo) | see `BUILD-INFO.json` → `verification.cleanAudit` |

## The limit in the public page

The public page holds a gate behind the last certified level of the first game (now Level 12). That is the game's last level, so no player meets the gate. It does not ask the second game, whose levels are all open. It is there for a release that opens a level before it is certified: such a way is refused with the message *"The way on is sealed in this preview."*, before anything changes, and so is a saved game from behind it. It is a courtesy boundary, not copy protection.
