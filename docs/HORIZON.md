# Horizon, the automatic player

Horizon is the campaign runner of Enhanced. Hand it the game and it plays on; take over at any moment. It is off by default:
switch on Campaign runner under Tools & automation.

Every move it makes is an ordinary action of the game, by the same rules and with the same dice as yours, and it goes into the
timeline, so you can rewind it. It follows no recorded path. It reads the rules, the levels and their scripts from your game
files, so it knows more of a level than a new player does, and it tries many steps in a copy of the game first.

## Starting it
- Click the eye at the top of the view to start or stop it. Right-click the eye for the speed (1x to 10x).
- **Horizon to**, below the screen, sets how far it plays: to the start of a level, or to the ending.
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

## In the second game
The same player with the same manners: ordinary actions, no recorded path and no list of answers. The second game has no special
quest on every level; instead its levels hang together, and the way to the end leads up and down between them. What it needs to
know for that it reads from the programs of the levels:

- **What a level asks for.** A wall that wants a thing, a lock, a plate that has to be held down, somebody who takes one thing and
  gives another: it knows what is wanted and where such a thing lies or is given, keeps it in the packs, and makes the trip to
  another level when everything for it is there.
- **Talks.** It answers the questions, takes a companion in when there is a place, and says yes where a yes brings something the
  way needs.
- **Traps that keep time.** Floors that open and shut in turn, rows of fire along a corridor, walls that let one through at a time:
  it waits for the right moment and goes on to a place where it can stand.
- **Magic.** What a mage copies, learns and prays for in the camp follows the levels ahead, with a place kept for the word that
  frees the party when a spell holds it. A mage who knows the spell identifies the magical things that are worn or held first.
- **Nights.** Before a rest it asks in a copy whether the night will hold. It moves out of a line of fire first, and to another
  level if there is no quiet place on this one.
- **The last fight**, in both its forms.

## How well it plays
Measured on 2.0.0 with 24 new games, each with a party and a seed of its own, played with the original's rules and without
help. All of them are counted. After they had been played, six faults were repaired: three lines of the first game stood in the page itself, in other letters, and come out of the player's files now; an archive of the first game without its launching program was taken for one of the second game; in the second game, a member who carried a thing that a level had made with a picture of its own could not be sent away to make room for somebody else, and nobody could take such a thing up from the floor; in the second game, the mark that the party is given on the ninth level was not drawn in the palm of an empty first hand; in the second game, Horizon could come to a stand or go to and fro: before a passage that looks shut from one square and open from the next, before a stuck door that had not given way at the first try, before a foe in the only way that it had once found too dear, between two things thrown to hold a room open, and with a wand and a weapon that changed places in one hand; and in a fight it did not take a closed door beside the party as a way out; near a trap that shoots the automatic player could go to and fro on its way back to an earlier level. All 24 were then played again on the released page from their first step, and every checksum came out the same.

| | |
|---|---|
| Reached the end with every special quest done | 23 of 24 |
| Reached the end with a quest missing | 0 |
| Lost the party | 1 (Level 6) |
| Stopped by itself | none |
| Steps in a finished game | 28,200 to 57,857 |
| Half of the decisions took at most | 179 ms |
| 95 in 100 took at most | 774 ms |
| The same two, game by game | 96 to 257 ms and 342 to 1,028 ms |
| The slowest level, on average | 499 ms a step |
| Measured on | desktop computers |

A decision is one step of the plan, without the first ones on a new level, when it reads the level. On a slower computer, or in
a window that is covered or minimised, everything takes longer in proportion. In one of the games the 95 in 100 took up to 1,028 ms.

These games had the original's rules. With the bug fixes and the added content of Enhanced switched on, no batch of its own was measured for this version.

**The second game** was measured on this version with 24 new games of its own, each with a party and a seed of its own, played with the original's rules and without
help. All of them are counted. After they had been played, three faults were repaired: three lines of the first game stood in the page itself, in other letters, and come out of the player's files now; an archive of the first game without its launching program was taken for one of the second game; near a trap that shoots the automatic player could go to and fro on its way back to an earlier level. All 24 were then played again on the released page from their first step, and every checksum came out the same.

| | |
|---|---|
| Reached the ending | 24 of 24 |
| Lost the party | none |
| Stopped by itself | none |
| Steps in a finished game | 40,013 to 60,882 |
| Half of the decisions took at most | 83 ms |
| 95 in 100 took at most | 519 ms |
| The slowest level, on average | 250 ms a step |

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
