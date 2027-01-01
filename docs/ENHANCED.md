# Enhanced features

DeepCrawlerForge has two profiles. **Authentic** plays the original game as it is: its screen, rules, timing, controls and
bugs. **Enhanced** plays the same game underneath and lets you switch on extras. This page explains every Enhanced option. For
the bug fixes it also says what the original does wrong and what changes with the fix.

The list is checked against the game's own menu before each release, so every option in the menu is on this page with its
default.

## How the options work

- The Enhanced menu on the start screen sorts the options into five groups: Quality of life, Bug fixes, Restored content,
  Extended content, and Tools & automation. It opens on an overview of the groups. Each group's box shows whether all of its
  options are on ([X]), some are ([-]) or none ([ ]). Click a group's name to see its options, or its box to switch the whole
  group (Enter and Space do the same from the keyboard). NEXT > steps through the options one by one, in the same alphabetical
  order as the tables below. DEFAULTS on the overview puts every option back to the default listed here.
- Under the list, a box shows a short description of the highlighted option. ? GUIDE, the ? key, Tab, or a click on that box
  opens this page at that option.
- **This page in the game.** It opens in a window from the start screen's Enhanced menu (? GUIDE or the ? key), from the ?
  button above the game screen, from the link on the start page, and with the ? key in the camp's Enhancements menu. It has a
  contents list, a filter, and a dot beside each option that is on right now. Esc or the X closes it.
- **Two games.** The tables say for each option which game has it: First, Second or Both. Where an option of both games does
  something else in the second one, its row says so at the end. An option that the game in play does not have is not in its
  menus and does nothing there; its setting is kept and is back when the other game is loaded. The second game has sixteen
  options of its own. Its menus have the same five groups; a group without any option says so, and DEFAULTS there puts back
  only the options it lists. Opened in the game, this page shows what goes for the game that is loaded; before one is loaded
  it shows everything. A saved game of the second game that is older than Lost lines, Lost texts, The fourth portal, The stone
  mouths' quest, Second altar or Attack All shoots bows and slings takes the option up when you load it, if it is on; the switch
  is written into the game's timeline.
- **Authentic uses none of them.** Wherever this page describes the original's behaviour, that is what Authentic plays.
- **Options that change the rules are saved with the game.** A bug fix, a restored spell or an extended rule becomes part of
  the game when you start it or switch the option, and the switch is recorded on the timeline. A saved game or timeline
  therefore plays back the same whatever your current settings are. A game begun before a fix existed plays without it until
  you switch it on in the camp's Enhancements menu. Display and convenience options (the automap, the HP display, the
  keyboard) never touch the game itself.
- **How we know what the original does.** Every bug described here was read in the program's own code, and all but the
  Constitution bonus were also reproduced in the original DOS game running in an emulator. DeepCrawlerForge plays the original
  behaviour unless you switch the fix on. Nothing from the original game is included: every rule is read from the game files you
  provide when the game starts.
  **Second game:** its faults were read in its program's code in the same way, and most of them were also seen in the running
  original.
- **Short names in the camp.** The camp's Enhancements menu has one row per option with its box on the right. Where an
  option's name does not fit the row, the menu uses a shorter title (listed in the Option keys table at the end).

## Quality of life

| Option | Default | Game | What it does |
|---|---|---|---|
| Attack All | On | Both | Adds a button between the last row of portraits and MAP (Tab on the keyboard). Every ready hand in the front row attacks; back-row members holding a melee weapon step forward for their swing and the formation is put back; then the ranged attacks go. Only a hand that you could use with a click takes part. |
| Auto-enter copy-protection word | Off | Both | On the first way down to Level 2 and to Level 7 the original asks for a word from its manual. DeepCrawlerForge shows that word below the screen to click or type. With this option on, it is typed for you. The check itself still runs as in the original. **Second game:** two stairs ask for a word from its manual, on a page of the game. With this option on, the page is answered for you. |
| Automap + autorun | On | Both | A full map and a small corner map, drawn from the squares the party has actually visited. Click a known square to see the way there; confirm and the party walks it, over known safe squares and through ordinary button doors. It stops at a fight, at your input, at anything in the way, or where the map runs out. PageUp and PageDown (or the arrows beside the level number under the map's X) show the other levels the party has reached. The tab on the corner map's edge slides it out of the way and back; your browser remembers which. With the campaign runner on, the map can also offer the runner's route: see below. |
| Autosave | On | Both | Saves each game in the browser as you play, about every 15 seconds, each under its own entry, so a new game never replaces another; the last five games are kept. The main menu's Load Game continues the most recent game with its whole timeline, level starts included, and the Load page lists the kept games by level and turn, newest first, to pick from. Off, nothing is saved automatically. Load Game reads the camp's Save Game when it holds a save for this game folder (when both exist, the autosave wins unless the camp save is of the same game at a later turn), else the game folder's own save file. **Second game:** the Load page has the game's own list; its button Autosaves turns to the last five games that were saved while they were played. |
| Cleric ready notice | On | First | A message when the cleric in the dwarves' camp is ready to help again after you have used his service. |
| Companion takes the dropped items | On | Both | When a companion takes a member's place, it picks up the items that member left, wields the best weapon, puts on any armour that helps and packs the rest. Whatever does not fit stays on the floor. Each move is an ordinary timeline action. |
| Edit characters in creation | On | Both | On the party page of character creation, click a name to rename that character. On a finished character's page, EDIT goes back to the stats page (Reroll, Modify, Faces) and REMAKE goes back through race, class and alignment with the current choices already marked; the name is kept, and so is the portrait if the new race and sex allow it. Nothing changes until KEEP; CANCEL (on the Play button while editing) or Esc puts the character back as it was. The original can only delete a character and start over. |
| Exploration status | On | Both | Shows below the screen how much of each visited level the party has seen. |
| HP display: click to switch | On | Both | Click a character's hit points to switch between bars and numbers. |
| Level-up summary | On | Both | When a member gains a level, a page in the game's own frame lists each class and its new level, the hit points gained and the new spell slots at each rank. More turns to the next member, Close shuts it, and on the last page Memorize opens the spell screen. The game's own message still appears, and nothing in the game changes. |
| Mobile input | Off | Both | Adds an AUTH / MOBILE switch in the corner of the view. MOBILE suits a touch screen: a tap on an item in hand uses it, as a right click does, and a long press picks it up. |
| Modern keyboard | On | Both | W/S forward and back, A/D strafe, Q/E turn (the arrow keys still work), F1-F6 select a character, Shift+W/A/S/D move the hand and inventory focus, G pick up, place or swap, Shift+G smart pickup, Backspace drop, U use, T throw, M manipulate, Tab Attack All, \` automap, Space live or turn-based, Enter cast the highlighted spell, P items or stats. |
| Monster hit points | On | Both | Shows each visible monster's hit points above it, as bars or numbers to match the party's display. |
| Pick up what was thrown | On | Both | Anything the party threw or shot is picked up again when the party walks onto it. A weapon returns to the hand it left, or to the other hand, only if it can be used from that hand; otherwise it goes to the belt or the pack. When an arrow or other missile goes back into a quiver, that character's inventory opens for a moment so you can see where it went. |
| Quick live play | Off | Both | In live play the world goes by the clock on the wall, as in the original: what the party does takes none of its time, so a fight keeps the original's pace whatever you press. With this on, every action moves the world a quarter of a second on top of that, so everything goes faster the more you do, as it did up to 1.2.0. Turn-based play is the same either way. |
| Quick stone portals | Off | Both | A stone portal's opening sequence plays fast. Off, it takes as long as in the original (its delays run on the game's clock). **Second game:** a stone that leads nowhere keeps its whole show. |
| Recasting renews blessings | On | Both | Recasting an active Bless always spends the prepared spell. With this on, the effect lasts for a fresh duration. With this off, the effect ends at its original time, just as in Authentic. A second Aid adds its hit points and lasts for a fresh duration with either setting, as in the original. **Second game:** this goes for every lasting spell of a member or of the party. There the original also lets a second Aid take the first one away; with this on, the first one's time begins anew. |
| Refill the hand after a throw | On | First | After a throw the hand is filled again with a thing of the same kind: from the belt, then the quiver, then the pack. With this off, as in Authentic, the hand takes whatever lies in the last filled place of the belt, and stays empty when the belt is empty. |
| Reroll to targets | On | Both | In character creation, click ability names (or TOTAL below them) to mark targets. Reroll (the program's own button or key) then rolls on, visibly, until every marked value is at least as good as before and one is better, and stops; press it again to keep improving. A click rolls at most 400 times, and every roll is the program's own. With no targets marked, Reroll is the original's single roll. |
| Save slots | On | First | The camp keeps six named saves instead of one. In the camp's Game Options, Save Game (under Save) lists the six slots: pick one, type a name (Backspace erases, Enter or a second click on the row saves, Esc cancels) and the game is saved there; with no name the slot shows its number. Load Game (under Load) lists them with each save's name and level; pick one to load it. The start screen's Load menu lists the slots that hold a save of this game folder below its first three rows. A slot holding a save of another game folder counts as empty. Off, and in Authentic, the camp keeps the original's one save (the first slot). |
| Smart pickup | On | Both | Shift+G puts the item on the floor into the first free pack slot of the character whose inventory is open (or the selected character). If the pack is full nothing happens. |
| Special quest tracker | On | First | Shows below the screen which levels' special quests are done, as read from the levels' own scripts. |
| Spell and condition timers | On | Both | Shows the time left on active spells and conditions on the portraits. An effect with no end of its own (invisibility, for example) shows a full ring; paralysis shows how long it has left. **Second game:** the ring stands at the member who cast the spell, as that game keeps its spells. |
| Timeline | On | Both | Step back and forward through your game, watch it replay, and branch off from any earlier point. Every action is recorded, and the same actions always give the same result. |
| Turn-based mode | On | Both | The live / turn-based switch (Space). In turn-based play the world waits for you; in live play it moves on every 250 ms, as in the original, also while the spell list is open. The camp and its pages stop it. Both run on the same turns, so the same inputs give the same game either way. |
| Wait for moving doors | On | Both | While a door is opening or closing, the game waits it out for you, with the same 250 ms waits you would press yourself. |

### The runner's routes on the map

The map offers the runner's route wherever autorun cannot get there by itself: behind a door autorun cannot open, or on another level. It draws the way and asks HORIZON ROUTE THERE? (or HORIZON ROUTE TO LEVEL n? for a square on another level), with the steps, doors and levels on the way. It only offers a route the runner can walk on every level. With the campaign runner off, the line also says that accepting the route turns it on. Confirm and the runner takes the party there, through stairs and other level changes, fighting when it has to, and stops on the square; if the way turns out to be closed, it stops and tells you. When autorun stops short (a door held by a pressure plate, say), the map opens again with the runner's route to the same square, one click to carry on.

## Bug fixes

All bug fixes are on in a new Enhanced game.

| Option | Game | In the original | With the fix |
|---|---|---|---|
| Allow 10+ flying objects | Both | The original has room for only ten flying objects at once, thrown and fired items and spells together. A throw, a shot, a spell or a trap's dart launched while ten are in the air is lost: a trap's dart never appears; a thrown item stays in the hand, but the hand has to rest as after a throw; an arrow or a stone shot from a launcher is gone. One Level 8 dart trap launches twelve darts, so two never fly. | Every launch flies, however many objects are already in the air. |
| Area spell saves count | First | Against a monster's area spell every member takes half damage, whether the saving throw succeeds or not. | A member who saves takes half; one who fails takes it all. |
| Bows and slings do their own damage | Second | A shot does only the damage of what flies: 1 point for an arrow, 1 or 2 for a stone, plus its bonus. The damage that the manual gives a bow (1 to 6) and a sling (1 to 4), and that the game has in its table, is never used. In the first game it is. | A shot does the damage of the bow or sling that sent it, plus the bonus of the arrow or stone. What is thrown by hand does what it always did. |
| Cancelled target keeps the spell | First | Cancelling the choice of a spell's target loses the prepared spell. | The spell stays prepared. |
| Companion name spelling | First | One companion's character record spells its name differently from the story text. | The companion takes the story's spelling when it joins. |
| Companion scores suit its class | First | One companion's class needs the very ability in which it has its lowest score. | That score is swapped with its highest other score, keeping the character within the original's rules. |
| Companion sex matches the story | First | One companion's record gives it the opposite sex to the one its story names. | The companion takes the sex its story names. |
| Dart trap fix | First | One dart trap on Level 9 fires its darts from the walls one column beside its own line. Solid stone lies between, so the darts never leave the walls and the trap does nothing. | The trap fires from its own dart holes, so its darts fly down its square's line, as the other traps' darts do. Found by reading the level's traps; the same reading of every level finds no other trap to change. The darts' flight is the one the original game gives a working trap's darts. |
| Declined bones keep the cleric's service | First | If you bring bones to the cleric in the dwarves' camp and then decline the raised companion, you lose both the bones and the cleric's service, because both are taken before he asks. | Declining keeps the bones and the service. |
| Disintegrate saves count | Both | A monster's disintegrate rolls a saving throw for the first member it reaches and then ignores it: that member always turns to dust, whatever its class, level or roll. | The saving throw counts. A member who saves is passed over and the spell moves on to the next. The first who fails turns to dust, and if every member it reaches saves, nobody does. |
| Enchanted items glow under Detect Magic | Both | Some items the game names with a plus (a +1 rock, a +4 dart) are not marked as magical in the item file, so Detect Magic does not show them, although their bonus counts. | They glow. **Second game:** this is about three things with a plus. |
| End the game when no one is conscious | First | The game ends only when a character dies, and monsters attack only conscious characters, so a party that is entirely unconscious lies there for ever. | The game ends as soon as nobody is conscious. |
| Fallen members don't count | First | Dead or unconscious members still count for the party's abilities: a dead thief still picks locks, a fallen dwarf, elf or gnome still reads the inscriptions of their folk, and a cleric at 0 hit points still casts cures during a rest (on itself too). | Only members who are up count, and only they heal at rest. |
| Fifth member can be aimed at | Second | An arrow, a thrown thing or a spell that flies at one member never strikes the fifth one; the others take those shots. Some fly to an empty place at the back and strike nobody. | What comes in at the back strikes one of the two members on that side, the fifth one included. |
| First belt slot takes belt items only | Both | The first of the three belt slots takes any item, even body armour; the two below it take belt items only. | The first belt slot takes what the other two take. |
| Glowing hands do not run out | Both | A hand that has hit with Shocking Grasp or Vampiric Touch never gives its place in the game's list of things back. There are six. From the seventh hit on the game writes over the thing that comes behind them: the pattern of a jewelled key that a niche on level 9 makes. The niche then gives a glowing hand that fits no lock, and one of four locked doors stays shut. | The place is free again after the hit, so nothing is written over and the niche gives its key. **Second game:** there are five places, and from the sixth time on the spell itself fails for the rest of the game; with the fix it always works. |
| Helmets count for armour class | Both | A helmet has an armour value, but the original's armour class never looks at the head, so a worn helmet changes nothing. | A helmet worn on the head improves armour class by its own value, as body armour and bracers do. Checked in the original game: with every helmet taken off, the party's armour class stays the same. **Second game:** a game that is saved in the original's own form keeps the original's number. |
| Hit points above 127 | First | Hit points are kept in a byte that holds at most 127. A character healed or levelled above that wraps round to a negative value and dies. | Hit points above 127 are kept. |
| Item icons in all their colours | Both | An item picture with more colours than the game's shape table holds loses the extra ones; they are drawn see-through (four pixels of one axe icon). | Every colour of the picture is drawn. Checked against the original game's party pages. |
| Items on the cursor count for encounters | First | When an encounter asks whether the party has an item (a potion, an egg, bones), only the packs are searched. | An item held on the cursor counts too. |
| Keep the last living member | First | The last living member can be removed from the party, and play goes on with nobody alive. | The last living member cannot be removed. |
| Large monsters cast from the front | Both | A monster that fills its whole square casts its spell from the square's north-west quarter, so one facing south or east casts a step later than one facing north or west. | It casts from the front of its square, whichever way it faces. **Second game:** this goes for every monster that stands alone on its square. |
| Lost lines | Second | Six lines of the game can never come up, because what they wait for can never be true: three warnings when a door falls shut behind the party, a word about a false wall, and what is said when lock picks fail at two coin slots. At one place two scoldings are the wrong way round. | The six lines come up where they belong, and the two scoldings have changed places. They are words only. |
| Mages learn at the right pace | Second | Mages who rest learn their spells above level 1 too slowly: 40 minutes instead of 30 for one of level 3, up to 80 instead of 50 for one of level 5. | Every spell takes ten minutes for each of its levels, for mages as for clerics. |
| Magic weapons add their bonus to hit | Both | The hit roll uses a weapon's magic bonus only for three item types (two kinds of sword among them, and no missile). A magic axe, dagger, mace or halberd, or a magic arrow or dart, hits no better than a plain one, although the bonus still adds to the damage. The bonus of the bow or sling firing a missile is never used. | Every magic weapon adds its bonus to the hit roll, in melee and when thrown or fired, and so does the launcher, as the second edition's rules have it. Damage is unchanged. **Second game:** there the original leaves out only the bonus of the bow or sling. |
| Multiclass hit points keep the remainder | Both | Multiclass characters divide each level's hit-point roll among their classes, and the original drops the fraction every time, so they end up with fewer hit points than they should. | The fraction is kept and added at the next level-up. |
| Multiclass saves use the best class | Both | A character with two or three classes makes every saving throw as its first class, at that class's level: a fighter/cleric saves as a fighter even where a cleric's save would be better. | It saves with the best of its classes, each at its own level, with the same single roll. |
| New items on a full item table | Both | When every item record is in use (in a long game with many traps and kills), no new item can be made: monster loot and items made by traps and scripts are lost. | They are made. A save exported for the original game keeps the party's items first and leaves out extra floor items. |
| No freezes during animations | First | While some animations play (a visible monster's melee attack, among others), the game's main loop stops but its clock runs on: nothing moves and no input is read, and then every timer that fell due fires at once. | The animation plays while the world and the party go on. |
| Paralysed party is not defeated | Second | As soon as the last member who could act is paralysed the game is lost, even when everybody has full hit points. | The party is defeated only when nobody is conscious any more. While its members are paralysed, time and monsters go on. |
| Party spells last for every caster | Both | When a second member casts the same party spell while the first cast is still running, the spell ends for everyone when the first cast runs out, though the second still has time left (checked in the original game with two casters, one after the other). | The spell lasts until the later cast runs out. |
| Positional sounds on time | First | A sound with a place in the dungeon (a monster's step, a distant door) is held back and played together with the next such sound or at the end of the game loop's pass. | Each sound plays straight away. |
| Potion of Speed works | First | The potion only tells the drinker that it feels fast. | The drinker is hasted, as by the Haste spell. |
| Racial bonus: Constitution saves | Both | The bonus that a high Constitution gives to saving throws goes to the wrong characters: only male elves get it, against spells and area paralysis. Nobody gets it against poison. | Dwarves, gnomes and halflings of either sex get it against spells and area paralysis, dwarves and halflings also against poison. Elves no longer get it. Paralysis by touch is unchanged. **Second game:** the original gives the right peoples the bonus against conditions; against the harm of magic it still goes to the wrong ones. |
| Racial bonus: elves with bows and swords | Both | The manual gives elves +1 to hit with bows and swords, but the original never adds it. | Elves get +1 to hit with bows and swords. |
| Racial bonus: gnomes against kobolds | First | The manual gives gnomes +1 to hit against kobolds, but the original never adds it. | Gnomes get +1 to hit against kobolds, whatever they strike, shoot or throw with. |
| Racial bonus: halflings with slings | Both | The manual gives halflings +1 to hit with slings, but the original never adds it. | Halflings get +1 to hit with slings. A stone thrown by hand gets nothing. |
| Resting healers wait only for themselves | First | During a rest, a cleric whose cures are still coming back ends the healing turn, so the clerics after it in the party do not heal either. A starving cleric's cures never come back, so it blocks the others for the whole rest. | Each cleric waits only for its own cures; the ones after it heal as usual. Checked against the original's rest. |
| Resting uses food | First | The food a rest should use up is never taken: the check meant to spare a member who wears the sustenance ring is wired so that the whole drain is skipped. | A rest uses food at the rate and in the amounts the game's own data sets, for every member the original's check does not spare (a member wearing the sustenance ring in a ring slot keeps its food). Games started with a version before 0.220 keep the rest they were recorded with. |
| Runaway companion helps later | Second | One companion can slip away in the night with some of the party's things and is meant to help those same people much later. That night the game takes back the wrong marks: the help comes only to a party that turned the companion away or never met them. Two marks of somebody else are gone instead, so a prisoner who was left to die sits in the cell again, alive. | The night takes back the companion's own mark and no other, so the party that was left gets the help. A party that turned the companion away gets it as before. |
| Spells as in the manual | First | Magic Missile and Acid Arrow make one roll and multiply it, one missile or attack short of the manual from 3rd level. Flame Arrow multiplies its 5d6 by the caster's full level, Ice Storm multiplies one d6 by the level, Fireball and Lightning Bolt roll one d6 times the level with no cap, and a large result wraps round in a single byte, even to a negative number that heals the monster. Flame Blade deals 5-8. Magical Vestment's armour class gets one worse for every three levels above 5th. | Spells follow the manual: Magic Missile fires one missile per two levels (2-5 each); Acid Arrow attacks once more for every three levels (2-8 each); Flame Arrow deals 3-30, doubled from 10th level; Ice Storm 3-30, reaching any visible target from 10th level; Fireball and Lightning Bolt 1d6 per level up to 10th; no damage wraps round or heals the monster; Flame Blade deals 7-10; and Magical Vestment gives AC 4 from 6th level, AC 3 from 9th and AC 2 from 12th. |
| Stone ray works | Second | One of the rays that a monster can shoot is meant to turn members to stone, but every saving throw against it counts as made, so it never does anything. | A member who fails the saving throw turns to stone, at most one for each ray. |
| Struck member's own armour counts | Second | The armour of the member who is struck does not count: a monster's first blow is weighed against the first member's armour, its second against the second member's, and so on. | Each blow is weighed against the armour and the protection of the member it strikes. |
| Sustenance ring | Both | A worn sustenance ring does not stop the party getting hungry. | A member wearing it in a ring slot does not get hungry while the party walks (and, with Resting uses food on, while it rests). The wearer is found by the original's own rest check. Games started with a version before 0.220 keep the earlier behaviour. |
| Thieves search every slot | First | A level script that steals a small item starts at a random slot, and its highest starting point lies past the last slot, so the last ring slot is never reached. | Every slot can be searched. |
| To-hit improves by class as in the rules | First | A cleric's chance to hit improves every level and a fighter's only two points in three levels: the four rates are given to the wrong classes | Fighters, paladins and rangers improve one point a level, clerics two points in three levels, thieves one in two, mages one in three |
| Walled-in trap fires | Second | One trap fires inside solid stone. Its shot never comes out of the wall, so the trap does nothing. | The shot starts at the trap's own hole and flies out, as those of the other traps do. |
| Wand spells at the wand's level | Both | A wand's spell (a magic missile, a fireball, a lightning bolt) uses the wand's power level only while it is cast; when it hits, it uses the wielder's own level. | The spell keeps the wand's level. |

## Restored content

Things the game's files contain but the original never lets you reach, or that do not work in it.

| Option | Default | Game | What it does |
|---|---|---|---|
| Burning Hands | On | First | A Burning Hands scroll, placed at a hidden spot in the dungeon. |
| Cloudkill | On | First | The Cloudkill spell, empty in the original, works as the AD&D rules describe: a poison cloud fills the two squares in front of the party and drifts one square further away each round until a wall stops it, for one round per caster level. Monsters of 4 Hit Dice or less die, those of 5 or 6 must save or die, stronger ones take poison damage each round; magic resistance protects, and anyone in the cloud is affected, the party included. It is drawn as a drifting green cloud. Its scroll lies on the restored ending's way back to the surface, so it can be found only with Restored ending on (a game started with an earlier version keeps the scroll at its earlier hidden spot). |
| Companion class from the bones | On | First | A companion whose bones lie next to an item that character creation gives to one class only joins as that class, if it meets the class's requirements (one fighter's bones lie with a paladin's holy symbol). |
| Hub cheer | On | First | In the dwarves' camp, on the page where the party hands over the item the dwarves asked for, the figure in the encounter picture raises his arms (a pose the picture sheet holds but the original never draws), and the dwarves in view cheer, raising and lowering their arms in time with the game clock until the party leaves the square. Display only: the game itself is not touched. |
| Knock | On | First | The unfinished Knock spell works (it opens the locked door or lock in front of the party without using up a key; at a lock it shows the game's own message for a picked lock), and its scroll lies in the same hidden room as the other restored scrolls. |
| Lightning protection | On | First | The cleric spell against lightning, empty in the original, works as the game's manual describes: the cleric chooses a member. On the cleric it absorbs lightning damage up to ten times the cleric's level; on anyone else it halves lightning damage. It lasts as long as Protection from Evil. |
| Lost texts | On | Second | Two texts that the game has ready and never shows: a rhyme that scolds a party for taking the wrong one of two doors, and one more sentence from somebody who has been refused help. The two places are our choice. |
| Read Magic | On | First | The unfinished Read Magic spell works (it reads the party's wands), and its scroll is placed at a hidden spot. |
| Restored ending | On | First | The ending the game's files hold but never play. The end monster, killed on its trap or in a fight, gives its experience and leaves a gem the original mentions but never places, and the area the original seals behind the party opens again. Through the stone portals the party takes the gem back to the dwarves' camp, where it opens the one portal no other item opens, into a closed part of Level 2. A ladder there leads up to the dead end in front of the rubble at the dungeon's entrance. Facing the rubble, the party sees the intro's opening play backwards (the rocks rise back into the roof and the way out opens) to the intro's music. Then come the original's closing pages, its bonus page if every level's special quest is done, and the end-of-game menu: save the game (as a DeepCrawlerForge save, a timeline or the original's save file), start a New Game+ (see below; only when every level's special quest is done), or go back to the main menu. The original ending ends with the same menu. |
| Restored spells come along | On | Second | A party from an Enhanced first game keeps the restored spells it knows and the restored scrolls it carries: Knock, Read Magic, Stinking Cloud and Cloudkill for a mage, Lightning protection for a cleric. They are learned and cast like the spells of this game. They come with a party whose game has just ended, and out of a timeline or a save that DeepCrawlerForge has written. A save file in the original's form has no room for them: they come with it only in the browser that wrote the file. The original drops them. |
| Stinking Cloud | On | First | The Stinking Cloud spell, empty in the original, works (a lingering cloud on the square in front of the party that holds monsters in place, drawn as a drifting yellow cloud), and its scroll is placed at a hidden spot. |
| The fourth portal | On | Second | One of the stones for the portals leads to a level that has no portal and no other way back, so no player can ever use it. Now there is a portal behind the party when it arrives. It works like the others, and the level is found as it was left. |
| The stone mouths' quest | On | Second | Who sends the party to the stone mouths has a last word when all of them have sung, stops throwing fire, and hands over a key for the door that waits; a handle beside the way takes it. A weapon that the makers had drawn lies on the level before and is taken by one of the mouths, and the drink that another one wants has its own name. How the pieces belong together, and the words about the key and its handle, are ours. |

## Extended content

New rules written in the spirit of the original. They change the game's balance, so leave them off for the game as it was.

| Option | Default | Game | What it does |
|---|---|---|---|
| 2e rules for Disintegrate | On | First | A member killed by a monster's disintegrate turns to dust, as in the second edition's rules. Raise Dead fails on them, by spell or scroll, with the game's own message for a raise that has no effect. The cleric in the dwarves' camp can still raise them, and that clears the dust. With Spell and condition timers on, the portrait shows a full ring. In the original a disintegrated member is an ordinary dead member that Raise Dead raises. |
| Attack All shoots bows and slings | On | Second | Attack All also shoots with every bow and sling in a ready hand, from any place in the party: one arrow or stone each, out of the hands, the quiver or the packs, as a press on that hand does, and only at a foe whom the shot can hurt. The original has no Attack All, only the press on the hand. Without the option Attack All strikes and throws, and leaves bows and slings out; in the first game it always shoots. |
| Balanced Stoneskin | On | Both | Stoneskin lasts ten minutes per caster level, cannot be cast again on a member who still has charges, ends when the party rests, and can be dispelled. In the original its charges last until monsters knock them off; with no material cost and charges that survive a rest, that is close to permanent protection. **Second game:** it has no such spell. A mage who brings it from a first game with this option on can go on casting it, with the same limits. |
| Bribed patrol carries the eggs | On | First | The patrol keeps the eggs it takes as a bribe, and they drop where its leader dies (the original simply deletes them). |
| Cleric rests at story events | On | First | The cleric in the dwarves' camp is ready to help again when the prince returns and when the king is healed. The original renews him only when you walk away and come back. |
| Cleric's heal cures the whole party | On | First | The healing from the cleric in the dwarves' camp cures poison and paralysis for every member. The original cures only the members it reaches before its healing runs out. |
| Mirror shields protect the holder | On | Second | The game promises that mirror shields protect against being turned to stone, but in the hand they are only good shields. Whoever holds one and fails the saving throw against being turned to stone gets a second one. |
| More companions | On | Both | Two characters you meet in the dungeon, whom the original only lets you fight or let go, can join the party instead: one a mage, the other a fighter/thief with lock picks. Each is made with character creation's own rules at about your party's experience (the fighter/thief with the highest constitution her race allows), with one of the game's own portraits, the one closest to the figure in the encounter picture, and gear copied from the game's own items. A full party is asked whom to drop, as with the game's own companions. Exported saves keep them, portrait included. **Second game:** Three people the party meets, whom the original lets go, can come along: one who turns to stone before the party's eyes and can be freed by the spell Stone to Flesh, from a mage who has it ready or from a scroll in a pack, at once or later; one who was left to die; and one who looks for somebody who can join later on. When those two meet in the party they find each other, and if the second is turned away both leave, unless fewer than four members would be left. They are made with character creation's own rules at about your party's experience, with portraits of the game's own. |
| Second altar | On | Second | Two altars of the game look the same, down to the plaque beside them; one raises the dead three times, the other never. Now the second one raises three times as well, on its own count. A door that speaks stands before the way to it and opens for the same mark as the one that the game has elsewhere. |
| Stash beyond the stone portals | On | First | When a stone portal opens you can step into a small room between its two ends and leave items there. They always follow you to the level you are on. The same stone opens either portal of the room. |
| Thief's eye | On | Both | A conscious thief in the party (any member whose class can pick locks, by the original's own rule) may spot what the original never shows: teleporters, spinners and step triggers on squares that look like plain floor; traps (squares that hurt the party, shoot at it or call up a monster, also on a visible plate); illusionary walls; and small buttons in a wall. A feature can be spotted once it is in view. The chance is the thief's chance of picking a lock, one try per feature at each of the thief's levels, so a thief who missed something looks again after the next level. A find is announced once in the message window ("... notices a hidden teleporter.") and stays marked on the map, even on a square the party has not walked: a diamond on the square for a floor feature (violet a teleporter, teal a spinner, red a trap, yellow a pressure plate), a dashed line along an illusionary wall, a small square at a button or trapped switch. Each try's result is fixed by the game's seed, so loading a save does not give a fresh try. **Second game:** the members already comment on some of these places. There that comment stays the only one; where the game says nothing, the thief says a sentence of the same kind, once for each place. |

## Tools & automation

| Option | Default | Game | What it does |
|---|---|---|---|
| Campaign runner | Off | Both | Hands the game to the runner, Horizon. It plays on (to the start of the next level, for example) and stops the moment you take over. Its moves are ordinary timeline actions, so you can rewind them like your own. The eye at the top of the view shows its state (with the option off there is no eye); how it plays is described below. |
| Campaign seed | Off | Both | Shows the current campaign's seed (with a copy button) on the start page and in the view, and lets you type the seed for your next new game, so a campaign can be started again from the same seed. |
| Runner does special quests | On | Both | The runner also does each level's special quest when it can. It reads the quest from the level's own scripts, tries the steps out in probes that are undone afterwards, and then plays them as ordinary actions. It goes back to a level it left with the quest still open. When a step needs an item left on a pressure plate as a weight, it leaves the item the party can best spare (a spare of a common kind first), and never the remains of a companion a cleric could raise, a scroll none of the party's clerics can pray for yet, or the only copy of a scroll a mage may still need. **Second game:** there are no special quests of this kind. With this on, the runner fetches things it has seen and goes back to a lock when it has found what opens it. |
| Runner farms experience | On | First | When the party is clearly weaker than a level's monsters, the runner waits at a spot where they keep coming and fights them for experience until the party reaches those monsters' level. Off: the runner never farms. |
| Runner replaces your characters | Off | First | The runner may take a better companion in place of a character you created, as long as the party keeps a healer and two front-line fighters. Off: it only ever replaces another companion. |

### How the campaign runner plays

**Second game:** the runner plays there as well, in the same way. What is said below about special quests is about the first game.

- **Getting ready.** While you play, the runner prepares in the background (in its own copy of the game, paced by the game's
  clock), so when you hand it the game, or it enters a level it has prepared, its first move comes within seconds rather than
  about a minute. Sparkles circle the eye while it prepares, and the eye flashes when it is ready. Click the eye while it
  sparkles and the runner starts by itself at the flash; click again to cancel. Once it is playing it keeps thinking in the
  background through fights, traps, item drops and map walks, so the view keeps moving.
- **Resting.** With Resting uses food on, a rest costs food, so the runner rests only when it buys something: for a member at
  or under half hit points, or for spells once at least half of the party's prepared spells are spent and the food carried
  would still leave half a full stomach per member afterwards. It stops once the spells are back and nobody is at or under
  half, and leaves the rest of the healing to spells. When food is short it rests for wounds alone only if a cleric with food
  has a cure ready or coming back, or a member with food is down to a quarter of its hit points. Without the fix rests cost no
  food and it rests as freely as before. When monsters nearby will not let it rest, it walks to stairs that lead up, or takes
  a stone portal it holds the keys for in both directions, rests on the other level and comes straight back.
- **Food.** It counts the party's food as a whole: what the members have eaten, the food in the packs, what a rest will cost
  and the food spells. When someone is hungry and a food spell is ready, it casts that (which feeds everyone) before anyone eats
  a ration, and a rest that is bringing back a food spell counts as food on the way. If nobody has a food spell prepared, it
  plans one for a caster who knows it, but only when that caster would rest anyway, because changing a caster's spells clears
  its prepared ones, as the game's own camp does. A starving party keeps resting while the rest still heals someone or brings
  spells back, answering the starving question with yes, and stops a rest in which nothing improved for eight hours. Short of
  food, it feeds the clerics first (a starving cleric memorizes nothing and holds up the other healers), then the casters
  waiting for spells, then the rest, and it feeds the party before walking on. Rations a level's special quest needs are kept,
  and eaten only by a starving cleric or a starving member down to a quarter of its hit points, when no food spell is on the
  way. A hungry party fetches the food lying on its level, even beyond a trap square that has already gone off.
- **Weapons.** While monsters are within reach of a launcher, a member holding one keeps it in hand, instead of swapping
  between launcher and melee weapon each time a monster steps in and out of the line of fire. It throws a weapon only from a
  hand that the game lets it be used in, and picks up what it has thrown. With Refill the hand after a throw off, it keeps
  things to throw on the belt of whoever throws from behind the front, and fills it again from the pack between the throws
  when that costs no time. A spell-caster whose spells are spent uses a wand
  or throws weapons; when a spell is ready again, the spell book or the holy symbol goes back into the hand.
- **Between blows.** While its weapons recover, it steps out of the reach of the monsters beside it and turns to where they
  will come, when a trial in a copy of the game ends better that way than by standing still.
- **Travel.** On the way to another level it uses the stone portals when they save levels: those whose keys the party carries,
  and one whose key lies within reach on the current level (it fetches that key first, from the floor or a wall niche). It
  picks up a portal key it passes even before a portal needs it, and takes what lies in a wall niche or on its own square before
  walking away, unless a monster is close or the packs are full.
- **Webs.** A web across a corridor is a way for the runner, not a wall: when its walk leads through one, it cuts the web with
  a melee attack and walks on (waiting a few moments if nobody can strike yet). A web that grows back is cut again.
- **Companions.** It walks to a companion the current level offers and takes it on if the party has room, or in place of
  another companion if the newcomer is worth more to the party. Worth is measured the same way for every class: hit points,
  level, abilities, spell slots, fighting and armour. On top of that the party's only healer, its first two front-line
  fighters and its first other spell-caster count extra, and a third such spell-caster or a fourth fighter counts less. It
  never gives up the party's only healer or its second front-line fighter, and it never replaces a character you created
  unless "Runner replaces your characters" is on.
- **Levelling.** When the party is clearly too weak (monsters that keep coming back on a level it has reached have two hit
  dice more than the party's middle level), it gains levels where those monsters return before going on. It gives up a walk
  that stops getting closer.
- **Caution.** It does not walk past a monster it cannot beat in melee to fetch an item, and it does not wait or walk in the
  straight line of a monster that attacks from a distance. It fights a spellcasting monster from the square next to it, or
  keeps out of its line: it does not stand two or three squares in front of it, where the monster's spells reach the party
  but the party's weapons cannot reach the monster. Before it steps onto a square that fires at the party, it
  prepares: it steps out of the path of anything already flying at it, rests first if someone is hurt and nothing hostile is
  near, and casts the protective spells it has. It then tries the crossing out in a copy of the game that is thrown away; if
  someone would fall or be left nearly dead, it does not cross for anything optional (an item, levelling, exploring), only
  for what the game needs. It does not lie down to rest in the path of something flying toward it.
- **Monsters that paralyse.** It keeps out of their line, uses the turns before they act, and leaves early when several of them
  can reach the party. When members are held, it steps out of reach and waits until they can move again. Cornered, it goes for
  the weakest of them.
- **Poison.** Without a cure it prepares a slowing spell for each poisoned member and casts the next one when the last wears
  off. In a game begun on 1.2.0 or later a rest costs a poisoned member ten hit points an hour, slowed or not. So before it
  lies down with one it reckons who would live through the rest, and tries it in a copy of the game. It gives a member up only
  when no cure and no heal are left and the others need the rest.
- **Raising the dead.** When a member dies, it reads a Raise Dead scroll the party carries on them; without one, it first fetches
  the nearest such scroll it can reach.
- **Puzzles with several parts.** A door that two pressure plates open together gets an item on each plate; if the door stays
  open once opened and the party has no spare item of the right kind, it lays its own weapons and picks them up again when the
  door is open. Wall sockets that open a way only when all of them are filled are filled together once the party carries an
  item for each, and none is emptied before the way opens; when emptying them is the level's special quest, it empties them
  afterwards. Before taking stairs to another level, it checks that the square it lands on leads to where it is going. On
  these walks it keeps to the same care as elsewhere: it goes around a trap or a square something is flying over, or prepares
  before crossing when there is no way around.
- **Keys and unfinished quests.** Before it uses a key it counts the locks that key fits and the keys it can still reach, so that
  it does not lock itself out. It keeps what an unfinished special quest needs, and goes back to a level whose quest is still
  open when it has what was missing.
- **Walls that move and floors that change.** Where the level's own switches and squares change the walls as the party
  walks (a ring of squares whose walls shift one place each time the party steps round it, pressure plates that turn pits
  into floor and back, a lever whose wall stands far away), the runner works out from the level's own scripts which steps and
  switches open the way, and in which order, before it moves. On the way it walks around any square that would change
  something it does not want, tries each step that does change something in a copy of the game first, and goes no further if
  the copy disagrees with what it worked out. It never plans a step into a pit or onto a trap; when a monster stands in the
  way, it fights first and then carries on.
- **Levelling in place.** While it waits for monsters to come back, it steps aside and back on the same square (sideways where
  the square has a wall behind it). It stops after a long stretch in which nobody gains experience.
- **Speed.** The runner plays at the timeline's speed: one step every quarter of a second at 1x, faster at 2x to 10x. A step
  that takes no game time (a cast's flash, an item moved between hands) follows the step before it at once. The pips under
  the eye show the speed (one for 1x, five for 10x). Right-click the eye (or hold a finger on it) for the next speed, or turn
  the mouse wheel over it; the timeline's speed button sets the same speed. Click the eye, or AI in the timeline's row, to
  start or stop the runner.

## New party

The Enhanced start screen's New Party menu offers three ways to make the party. These are not options: you choose one each
time.

- **Manual party:** the original's character creation, with the Enhanced controls (reroll to targets, renaming, editing a
  finished character).
- **Smart party:** two fighters or paladins in front, a cleric and a mage behind, each with a single class and a race and
  alignment the original allows for that class alongside the members before it. Each member is the best of up to 1,000 of
  the original's rerolls for its class, judged first by the class's most important ability, then by hit points, then by the
  other abilities the class requires. Classes, races, alignments and requirements are all read from the game.
- **Random party:** four characters of random race, class and alignment, as the original allows, rolled once.

The menu's last line is the seed: select it and type up to four hex digits for the next party (the same seed gives the same
party); empty, the game's own start seed is used.

**Second game:** its start offers the same choices in its own menu's style, behind its main menu's line for a new party.

## New Game+

**Second game:** New Game+ is not there yet.

When a game ends with every level's special quest done, the end menu of an Enhanced game has one more line: NEW GAME+. It
starts the game again, from a new seed, with the members you created.

- **What they keep:** their place in the party, abilities, class, level, experience, highest hit points and the spells they
  know. They start healed.
- **What they leave behind:** everything they carried, the things their class needs included. The party starts with the opening
  letter only. Prepared spells are cleared.
- **Companions stay behind.** They can be met again. Each free place is filled in character creation, and the new member gets
  the average experience of the party that finished, companions counted.
- **The game is checked first.** A game played from its start to its end in one go starts at once. A game that was loaded in
  between is played again from its first step in the background, with every recorded check compared. You see how far
  it is and can cancel; your game stays as it is. A long game takes a while. If a check differs, New Game+ is not offered, and
  the page says at which step.
- **It needs the record of the whole game.** Autosave and SAVE TIMELINE keep it. A save made in the camp and the end menu's
  SAVE GAME keep only their moment: when you open the page again and go on from one of them, the game has no record from its
  start, and New Game+ is not available for it.
- Before it starts, the page lists the casters who have no spell book or holy symbol, and offers to save the finished game's
  timeline.

## Option keys

Each option's key, used by saved settings and by the release check, with its shorter title in the camp's menu where it has
one, group by group in the menu's order. Keys never change, so a saved setting keeps working when an option is renamed.

| Key | Option | Menu title |
|---|---|---|
| `attackAll` | Attack All |  |
| `autoEnterProtectionWord` | Auto-enter copy-protection word | Auto copy protection |
| `automap` | Automap + autorun |  |
| `autosave` | Autosave | Autosave |
| `clericRestNotice` | Cleric ready notice |  |
| `companionTakesItems` | Companion takes the dropped items | Companion takes items |
| `partyNameEdit` | Edit characters in creation | Edit characters |
| `explorationStatus` | Exploration status |  |
| `directHpToggle` | HP display: click to switch | HP display switch |
| `levelUpDialog` | Level-up summary |  |
| `showMobileInputToggle` | Mobile input |  |
| `modernKeyboard` | Modern keyboard |  |
| `enemyHp` | Monster hit points |  |
| `autoPickupLaunched` | Pick up what was thrown | Pick up thrown |
| `quickLivePlay` | Quick live play |  |
| `quickStonePortals` | Quick stone portals |  |
| `fixDuplicateBuffCast` | Recasting renews blessings | Recast renews |
| `refillSameKind` | Refill the hand after a throw | Refill after throw |
| `chargenAutoroll` | Reroll to targets |  |
| `saveSlots` | Save slots | Save slots |
| `smartPickup` | Smart pickup |  |
| `questTracker` | Special quest tracker |  |
| `effectTimers` | Spell and condition timers | Spell timers |
| `timeline` | Timeline |  |
| `turnBased` | Turn-based mode |  |
| `autoWaitDoorMovement` | Wait for moving doors |  |
| `fixFlyingObjectLimit` | Allow 10+ flying objects | 10+ flying objects |
| `fixAreaSpellSave` | Area spell saves count | Area spell saves |
| `fixLauncherDamage` | Bows and slings do their own damage | Bow and sling damage |
| `fixSpellTargetAbort` | Cancelled target keeps the spell | Cancel keeps spell |
| `fixCompanionNameSpelling` | Companion name spelling | Companion names |
| `fixCompanionAbilities` | Companion scores suit its class | Companion scores |
| `fixCompanionSex` | Companion sex matches the story | Companion sex |
| `fixTrapLaunchLine` | Dart trap fix |  |
| `fixDeclinedBones` | Declined bones keep the cleric's service | Declined bones |
| `fixDisintegrateSave` | Disintegrate saves count | Disintegrate saves |
| `fixEnchantedGlow` | Enchanted items glow under Detect Magic | Enchanted glow |
| `fixUnconsciousDefeat` | End the game when no one is conscious | Unconscious defeat |
| `fixDeadActions` | Fallen members don't count | Fallen don't count |
| `fixFifthMemberAim` | Fifth member can be aimed at | Aim at fifth member |
| `fixFirstBeltSlot` | First belt slot takes belt items only | First belt slot |
| `fixSpentHands` | Glowing hands do not run out | Glowing hands |
| `fixHelmetArmor` | Helmets count for armour class | Helmet armour |
| `fixHpOverflow` | Hit points above 127 |  |
| `fixIconColours` | Item icons in all their colours | Icon colours |
| `fixHeldItemCounts` | Items on the cursor count for encounters | Cursor items count |
| `fixZeroLivingRemoval` | Keep the last living member | Keep last member |
| `fixWholeCellCastStart` | Large monsters cast from the front | Large monster casts |
| `fixLostLines` | Lost lines |  |
| `fixMageLearning` | Mages learn at the right pace | Mage learning pace |
| `fixMagicLauncherProjectileHit` | Magic weapons add their bonus to hit | Weapon hit bonus |
| `fixMulticlassHpRemainder` | Multiclass hit points keep the remainder | Multiclass HP |
| `fixMulticlassSaves` | Multiclass saves use the best class | Multiclass saves |
| `fixFullItemTable` | New items on a full item table | Full item table |
| `fixPresentationFreezes` | No freezes during animations | Animation freezes |
| `fixHeldPartyLost` | Paralysed party is not defeated | Paralysed, not lost |
| `fixGlobalFlagHold` | Party spells last for every caster | Party spell recasts |
| `fixDeferredPositionalSound` | Positional sounds on time | Sounds on time |
| `fixSpeedPotion` | Potion of Speed works |  |
| `fixRacialSave` | Racial bonus: Constitution saves | Racial: CON saves |
| `fixElfWeaponBonus` | Racial bonus: elves with bows and swords | Racial: elves |
| `fixGnomeKoboldBonus` | Racial bonus: gnomes against kobolds | Racial: gnomes |
| `fixHalflingSlingBonus` | Racial bonus: halflings with slings | Racial: halflings |
| `fixRestHealerWait` | Resting healers wait only for themselves | Healers wait alone |
| `fixRestFoodConsumption` | Resting uses food |  |
| `fixRunawayMark` | Runaway companion helps later | Runaway helps later |
| `fixSpellsManual` | Spells as in the manual | Spells per manual |
| `fixStoneRay` | Stone ray works |  |
| `fixStruckArmor` | Struck member's own armour counts | Struck member's AC |
| `fixSustenanceRing` | Sustenance ring |  |
| `fixStealSmallItemSlots` | Thieves search every slot | Thieves search slots |
| `fixToHitProgression` | To-hit improves by class as in the rules | To-hit by class |
| `fixTrapLaunchSquare` | Walled-in trap fires |  |
| `fixItemSpellLevel` | Wand spells at the wand's level | Wand spell level |
| `burningHands` | Burning Hands |  |
| `restoreCloudkill` | Cloudkill |  |
| `restoreCompanionClass` | Companion class from the bones | Companion class |
| `restoreHubCheer` | Hub cheer |  |
| `restoreKnock` | Knock |  |
| `restoreProtectLightning` | Lightning protection |  |
| `restoreLostTexts` | Lost texts |  |
| `restoreReadMagic` | Read Magic |  |
| `restoredEnding` | Restored ending |  |
| `broughtSpells` | Restored spells come along | Restored spells |
| `restoreStinkingCloud` | Stinking Cloud |  |
| `restoreFourthPortal` | The fourth portal | Fourth portal |
| `restoreMouthsQuest` | The stone mouths' quest | Stone mouths' quest |
| `disintegrate2e` | 2e rules for Disintegrate | 2e Disintegrate |
| `attackAllShoots` | Attack All shoots bows and slings | Attack All shoots |
| `balancedStoneskin` | Balanced Stoneskin |  |
| `patrolCarriesEggs` | Bribed patrol carries the eggs | Patrol carries eggs |
| `clericStoryRest` | Cleric rests at story events | Cleric story rests |
| `clericCuresAll` | Cleric's heal cures the whole party | Cleric heals party |
| `mirrorShieldGaze` | Mirror shields protect the holder | Mirror shields |
| `moreCompanions` | More companions | More companions |
| `secondAltar` | Second altar |  |
| `portalStash` | Stash beyond the stone portals | Portal stash |
| `thiefDetection` | Thief's eye | Thief's eye |
| `campaignRunner` | Campaign runner |  |
| `campaignSeed` | Campaign seed |  |
| `runnerSpecialQuests` | Runner does special quests | Runner quests |
| `runnerLevelling` | Runner farms experience | Runner levelling |
| `runnerReplacesCreated` | Runner replaces your characters | Runner swaps party |
