# Playing

## The two games

DeepCrawlerForge plays the first game and the second one. Which of them starts is decided by the ZIP you give it. A ZIP with both folders is asked about: *"Which game do you want to play?"* Dropping the other game's ZIP while a game runs asks before anything is closed.

Both games begin with the choice of Authentic or Enhanced. The first game's menu then offers a saved game or a new party. The second game's menu has these ways:

| Way | What it does |
|---|---|
| Load | Its list of six saved games. In Enhanced a button on that page, Autosaves, shows the last five games that were saved while you played. |
| New party | Four characters. In Enhanced: Manual (the original's character creation), Smart (a balanced party) or Random. |
| Transfer | Four members of a party that has finished the first game; see [From the first game into the second](#from-the-first-game-into-the-second). |
| Introduction | The opening once more. |

The first game has twelve levels, the second sixteen. Both can be played to their endings.

## Authentic

Authentic presents the original 320×200 game screen with the original rules, timing and input model. Mouse and keyboard work as they did in the DOS game. There are no overlays, no automap and no helpers. Time runs live, as in the original: the world advances in 250 ms steps whether or not you act.

## Enhanced

Enhanced plays the same original screen and rules, and lets you switch on extras. The Enhanced menu on the start screen sorts
them into five groups, and each option can be switched on or off by itself. The box under the list gives a short description of
the highlighted option; ? GUIDE (or Tab, or a click on that box) opens the full guide at that option. The guide is the same text
as [ENHANCED.md](ENHANCED.md): every option with its default, the game that has it and, for the bug fixes, what the original does
and what the fix changes. A game's menu shows only the options that it has.

### Quality of life

| Option | What it does |
|---|---|
| Automap + autorun | A full map and a small corner map, drawn from the squares the party has visited. Click a known square and the party walks there; it stops at a fight, at your input or at anything in the way. Where autorun cannot get there by itself (behind a door it cannot open, or on another level), the map offers the runner's route instead; accepting it turns the campaign runner on. |
| Timeline | Step back and forward through your game and branch off from any earlier point. Every action is recorded, and the same actions always give the same result. |
| Autosave | Saves each game in the browser as you play, each under its own entry, so a new game never replaces another; the last five are kept, for each of the two games by itself. |
| Monster hit points | Shows each visible monster's hit points. |
| Turn-based mode | The world waits for your action instead of running live. Space switches between live and turn-based at any time. |
| Attack All | One button (or Tab) attacks with every ready hand in the front row, then the ranged attacks. |
| Modern keyboard | W/S forward and back, A/D strafe, Q/E turn, F1-F6 select a character, and keys for the inventory, spells and the automap. |
| Smart pickup | Shift+G puts the item on the floor into the first free pack slot of the selected character. |
| Below the screen | How much of each visited level the party has seen, and in the first game which levels' special quests are done. |
| Character creation | Reroll until the abilities you mark improve, rename characters, and edit a finished character. |
| Smaller helpers | Spell and condition timers on the portraits, waiting out moving doors, picking up what was thrown, recasting that renews a blessing, the HP display switched with a click, a touch-screen input mode, the manual's word given for you, a level-up summary, a companion who takes the things the member before left, quick stone portals. In the first game also a hand that is filled again after a throw and a notice when the camp's cleric is ready again. |

### Bug fixes

Fixes for bugs of the original games. Each bug was found in the original program first, and Authentic always keeps the original
behaviour. The choices are part of your game: a saved game or timeline plays back the same whatever your current settings are.
[ENHANCED.md](ENHANCED.md) explains each fix.

- **Both games:** the sustenance ring that does not stop hunger, magic arrows and bows that add nothing to the hit roll, a helmet
  that never counts for armour class, a Constitution bonus given to the wrong characters, the limit of ten things in the air, and more.
- **First game:** hit points above 127, the Potion of Speed that does nothing, the game freezing while a monster's attack animation
  plays, a party that lies unconscious for ever, a dart trap whose darts never leave the walls, spells that fall short of the manual,
  and more.
- **Second game:** a fifth member whom no arrow and no spell can hit, a spell for the hand that fails for good after five casts, a
  monster's blow weighed against the wrong member's armour, a ray that never turns anybody to stone, a party that is lost as soon as
  everybody is paralysed, mages who learn too slowly, lines that can never come up, and a trap that fires inside the wall.

### Restored content

Things the games' files contain but the original never lets you reach, or that do not work in it.

- **First game:** the Burning Hands scroll, the unfinished Read Magic and Knock spells, the empty Stinking Cloud, Cloudkill and
  lightning-protection spells, a companion's class from the item its bones lie with, and the restored ending with its way back to the
  surface. The Cloudkill scroll lies on that way back, so it needs the restored ending on.
- **Second game:** two texts that the game has ready and never shows, the missing end of the stone mouths' quest, a portal on
  the one level where a stone leads and nothing led out again, and the restored spells of the first game, for a party that brings them along.

### Extended content

New rules in the spirit of the original. They change the game's balance, so they are worth leaving off for a first, original
playthrough.

- **Both games:** Balanced Stoneskin, a thief who may spot hidden features, and extra characters who can join the party: two in the first
  game, three in the second.
- **First game:** a stash between the stone portals, the second edition's rule for a monster's disintegrate, and a few changes to the
  dwarves' cleric and the bribed patrol.
- **Second game:** mirror shields that protect whoever holds them, and a second altar that raises the dead.

### Tools & automation

| Option | What it does |
|---|---|
| Campaign runner | Hand the game to the runner: it plays on (for example to the start of a level) and stops at once when you take over. Its moves are ordinary timeline actions, so they can be rewound like your own. [HORIZON.md](HORIZON.md) says what it can do and how well it plays. |
| Runner does special quests | First game: the runner also does each level's special quest, read from the level's own scripts. Second game: it also fetches things it has seen and goes back to a lock when it has found what opens it. |
| Runner farms experience | First game. When the party is clearly weaker than a level's monsters, the runner fights the monsters that keep coming at one spot until the party reaches their level. |
| Runner replaces your characters | First game, off by default. When on, the runner may take a companion who rates better for the role in place of a character you created, as long as the party keeps a healer and two front-line fighters; off, it only ever replaces another companion. |
| Campaign seed | Shows the campaign's seed and lets you start a new game from a chosen seed. |

Live mode in Enhanced is the same turn system as turn-based mode, with a turn taken automatically every 250 ms. Switching between
the two never changes the outcome of the same inputs.

## From the first game into the second

When the first game is finished, its end menu offers the second one. If the page holds only the first game's files, it asks for the
second game's ZIP. The second game's opening then leads straight to the choice of the four members who go on. Cancel there leads to its menu,
where Transfer asks again.

- **The party you have just played** stays in the page until you reload it, and Transfer finds it there.
- **A game from before:** in Enhanced, Transfer takes the first game's save file, and it takes a timeline or a save that DeepCrawlerForge has
  written of a first game. The first game's files are not needed for that. In Authentic the first game's save file has to lie in the second
  game's folder, as in DOS.

Name, race, class, levels, experience and abilities come over, and so do most of the things, as in the original. Hit points are full, and
no spell is prepared. Some kinds of things stay behind, the stones of the portals among them. In Enhanced, restored spells and scrolls of the first
game and the prize of its restored ending come along as well, and a caster without a spell book or a holy symbol gets one. A save file in the
original's form has no room for what is restored: the browser that wrote the file remembers it, for the last twelve files; another browser
does not know of it. A timeline or a save of DeepCrawlerForge holds it itself.

## New Game+

First game: finish an Enhanced game with every level's special quest done, and the end menu offers NEW GAME+. The members you created
start again with their level, experience and known spells, without their equipment. [ENHANCED.md](ENHANCED.md) has the details.

## Screen shape, scaling and fullscreen

The original game drew a 320x200 picture that a 4:3 monitor stretched to fill the screen, so its pixels were a little taller than wide. The game bar has three choices:

| Choice | What it does |
|---|---|
| Original monitor (4:3) / Square pixels | 4:3 (the default) shows the picture as 320x240, as the original monitor did; square pixels keep 320x200 (8:5). |
| Sharp / Pixelated | Sharp (the default) averages each screen pixel over the part of the picture it covers, so every pixel stays crisp and even at any size, and at a whole multiple (twice, three times) every pixel is exact (a WebGL filter in the style of Pixel AA, shown pixel for pixel at any display scaling; without WebGL the browser smooths a three-times enlarged picture). Pixelated copies the nearest picture pixel, which leaves uneven rows at most sizes. |
| Fit screen / Integer scale | How large the picture is in fullscreen. Fit screen (the default) fills the screen in the chosen shape. Integer scale uses the largest whole multiple of the picture that fits, so every pixel has the same size. When none fits below the toolbar, the choice shows Fit (too small) and the picture is fitted. |

In the window the picture is 640 pixels wide, exactly twice the original's width. The choices are remembered in your browser and change only how the picture is shown: clicks land where they did, and nothing about the game changes.

Use the ⛶ button in the game bar for fullscreen. The picture takes the size you chose.

## Sound volume

The 🔊 button in the game bar turns the sound off (🔇) and on again. It is the same switch as the sound row in the camp's Preferences, so the two always agree, and the start of a game takes its setting. The slider beside it sets the volume from 0 to 200 percent. 100 percent (the default) is the level the game has always played; above it a limiter keeps loud sounds from distorting. Both settings are remembered in your browser and are not part of a game or a save.

## On a phone

Both games can be played with a finger. Held upright, everything is in sight but small; held sideways, the picture takes the window's
height. In Enhanced the option Mobile input puts a switch into the corner of the view: with MOBILE a tap on a thing in the hand uses it, and
a long press picks it up. On a phone it has been played on one device so far.

## Saving

Progress is kept in your browser's local storage (see [PRIVACY-AND-STORAGE.md](PRIVACY-AND-STORAGE.md)).

| | First game | Second game |
|---|---|---|
| Saved games of the camp | six with names in Enhanced, one in Authentic | six with names, in each mode its own |
| Autosave (Enhanced, on by default) | the last five games; the main menu's Load Game continues the newest or lists them | the last five games; the button Autosaves on the Load page |
| Nothing saved yet | Load Game reads the game folder's own save file | the list shows the saved games of the game folder |

Where the in-game menus offer it, games can be exported and imported: as a timeline with the whole game, or as a save file in the
original's form. A file in the original's form has no place for what Enhanced adds.
