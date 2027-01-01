# Horizon, the automatic player

Horizon is the campaign runner of Enhanced. Hand it the game and it plays on; take over at any moment. It is off by default:
switch on Campaign runner under Tools & automation.

Every move it makes is an ordinary action of the game, by the same rules and with the same dice as yours, and it goes into the
timeline, so you can rewind it. It follows no recorded path. It reads the rules, the levels and their scripts from your game
files, so it knows more of a level than a new player does, and it tries many steps in a copy of the game first.

## Starting it
- Click the eye at the top of the view to start or stop it; the AI button below the view does the same. Right-click the eye
  for the speed (1x to 10x), or use the speed button beside AI.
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
Measured on 2.1.0 with 48 new games, 24 of each game. Every one had a party and a seed of its own and was played with the original's rules
and without help, and all of them are counted.

| | First game | Second game |
|---|---|---|
| Reached the end | 23 of 24, each with every special quest done | 22 of 24 |
| Lost the party | 1 (Level 8) | 1 (Level 14) |
| Did not get on any more | none | 1 (ended by hand, see below) |
| Stopped by a fault of the program | none | none |
| Steps in a finished game | 32,162 to 47,008 | 37,153 to 50,708 |
| Half of the decisions took at most | 97 ms | 59 ms |
| 95 in 100 took at most | 359 ms | 387 ms |
| The slowest level, on average | 225 ms a step | 170 ms a step |
| Measured on | desktop computers | desktop computers |

A decision is one step of the plan, without the first ones on a new level, when it reads the level. On a slower computer, or in
a window that is covered or minimised, everything takes longer in proportion.

After the games had been played, five things were mended that no move of theirs had asked for: Load Game called your own games ones from
another version; the line under the game did not say in plain words why Horizon had stopped; the second thread of the page reported an error
when it started; *Hit points above 127* did not hold when a level was gained; and the walker on the button for turn-based play was not grey
whenever the clock stood. All 48 games were then played again on the released page from their first step, and every checksum came out the
same.

These games had the original's rules. With the bug fixes and the added content of Enhanced switched on, no batch of its own was measured
for this version. One game of that kind, in the second game, is known to have stopped: on Level 1 it had shut itself in between two webs.

## Where it still fails
- **It can lose the party.** In the first game the worst place is the foot of a stair on Level 8, between two groups of monsters that cast.
  In the builds before this one most losses were on Level 11, to monsters that paralyse several members at once. In the second game it was the
  great fights of the deep levels.
- **It can stop, or go on without getting anywhere.** It finds no useful step even after it has gone to every square of the level it had not
  seen, or goes in a circle and notices it; the line under the game says so. One game of the second kind had left a key behind on Level 13;
  it went to and fro between ten levels for 60,000 steps without noticing it, and was ended by hand. Take over for a few steps and start it
  again; it then plans anew.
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
