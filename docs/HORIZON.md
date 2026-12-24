# Horizon, the automatic player

Horizon is the campaign runner of Enhanced. Hand it the game and it plays on; take over at any moment. It is off by default:
switch on Campaign runner under Tools & automation.

Every move it makes is an ordinary action of the game, by the same rules and with the same dice as yours, and it goes into the
timeline, so you can rewind it. It follows no recorded path. It reads the rules, the levels and their scripts from your game
files, so it knows more of a level than a new player does, and it tries many steps in a copy of the game first.

## Starting it
- Click the eye at the top of the view to start or stop it. Right-click the eye for the speed (1x to 10x).
- **Horizon to**, below the screen, sets how far it plays: to the start of a level, or to the end of the game.
- On the map, click a square on another level or behind a door, and it takes the party there.
- Your own key or click stops it at once.

[ENHANCED.md](ENHANCED.md) describes each of its options and how it rests, eats, fights and travels.

## What it can do now
- Play a new game from the first level to the end, with the companions it meets on the way.
- Do the special quest of every level. It works each one out from the level's own scripts, and comes back for one it had to leave
  open. Once all of them are done it heads for the end and no longer fetches from other levels what the end does not need.
- Carry an errand on another level through in one trip: first the thing it went for, then whatever else is due there.
- Open the way: keys, locks, levers, plates, sockets, moving walls, pits, webs, teleporters and stone portals.
- Look after the party: food, rest, spells, wounds, poison, paralysis and the dead.
- Choose its gear and its weapons for each fight, and pick up what it has thrown.
- Gain experience first where the party is too weak to go on.

## How well it plays
Measured on 1.2.0 with 24 new games, each with a party and a seed of its own, played with the original's rules and without
help. All of them are counted. After they had been played, two faults were repaired: writing a save could change which of its two pictures a monster shows; a save written before the first level was left changed the checksum of the game. All 24 were then played again on the released page from their first step, and every checksum came out the same.

| | |
|---|---|
| Reached the end with every special quest done | 23 of 24 |
| Reached the end with a quest missing | 0 |
| Lost the party | none |
| Stopped by itself | 1 (Level 12) |
| Steps in a finished game | 27,568 to 42,906 |
| Half of the decisions took at most | 145 ms |
| 95 in 100 took at most | 668 ms |
| The same two, game by game | 90 to 237 ms and 326 to 960 ms |
| The slowest level, on average | 430 ms a step |
| Measured on | desktop computers |

A decision is one step of the plan, without the first ones on a new level, when it reads the level. On a slower computer, or in
a window that is covered or minimised, everything takes longer in proportion. In one of the games a decision on Level 12 took up to 1,431 ms on average.

These games had the original's rules. With the bug fixes and the added content of Enhanced switched on, it played 12 more new games: 11 reached the end with every special quest done, the party was lost in none, and it stopped in 1 (Level 7).

## Where it still fails
- It can lose the party. In the builds before this one most losses were on Level 11, to monsters that paralyse several members at once.
- It can stop: it finds no useful step even after it has gone to every square of the level it had not seen, or turns in a circle and notices
  it. The line under the game says so. Take over for a
  few steps and start it again; it then plans anew.
- Some single decisions take seconds, most of them on the deep levels: a long chain of locks, or a fight with many choices.
- It takes detours. A finished game has more steps than a good player needs.

## The original's rules
The numbers above are for a game that plays as Authentic does: every fix, every restored or added thing and every option that
changes play is off. Only options that show something, help with the input or drive Horizon stay on. Before such a game starts
it is compared with an Authentic one, and it does not start if a rule differs.

Horizon itself runs only in Enhanced. To see it play by the original's rules, switch off the groups Bug fixes, Restored content and
Extended content, and under Quality of life Recasting renews blessings, Refill the hand after a throw, Quick stone portals, Auto-enter
copy-protection word and Companion takes the dropped items.

---
DeepCrawlerForge — original work by Archawk. Copyright (C) 2026 Archawk. GPL-3.0-or-later with the project's section 7 terms.
