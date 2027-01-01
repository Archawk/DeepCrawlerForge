# Changelog

Public releases of DeepCrawlerForge. Each entry is written for players. The development release notes are more detailed and stay in the development workspace.

0.205.0 is the first public release. The entries below it describe earlier development previews that were not published.

<!-- Release sessions: add the new entry at the top. The heading MUST contain the development
     release id (e.g. Dev95RG-Candidate176); the packager refuses a final build otherwise. -->

## 2.1.0
- **The start page says less.** One line says what the page is, a few sentences say what goes into the ZIP. If a file is missing, the page names
  it, as before. With a game in, the game stands right under the title.
- **A ZIP of the folder in which both games lie** asks which game to start. So far only a ZIP with the two folders side by side did; with a
  folder around them the second game started without a question.
- **Five points closer to the originals**, in Authentic and in Enhanced. A saved game takes them over from where you load it; what is
  already recorded plays back as it was:
  - First game: when a rest is over right after a monster's blow, the fight goes on as usual. Until now that monster could strike for the whole
    hour of the rest at once, some 150 blows, and the party was dead. This was in every version since 1.2.0.
  - First game: a door that shuts around the party does not hold it any more. The party can leave on either side.
  - First game: a rest goes on while a mage or a cleric still learns spells. A paladin's own prayers do not keep it going.
  - First game: when a blow ends a rest in the moment in which a spell runs out, the blow comes first and the spell ends after it.
  - Second game: when a haste runs out in a rest, the members behind its caster rest their hands as long as in the original.
- **A wrong file dropped on a running game** does no harm any more: the page says what is wrong with it, and the game goes on.
- **Six options keep what you chose.** *Cancelled target keeps the spell*, *Recasting renews blessings*, *Keep the last living member* and
  *HP display: click to switch* were on again whenever the page was opened anew, *Campaign seed* and *Campaign runner* were off again.
- ***Hit points above 127* holds at a level gain too** (first game). Until now a strong member whose new level took them past 127 hit points died of it,
  as in the original, although the option was on. A saved game takes it over from where you load it.
- ***Cancelled target keeps the spell* works** (first game). Until now the spell was spent all the same, and the timeline went wrong behind it:
  scrubbing back over such a place could end in a slightly different game.
- **After a defeat the clock stands still**, in both games. Until now time went on being written down behind the defeat although nothing moved any
  more, and after a few seconds the button *Rewind 40 steps* only led back into that. Now it leads back into the fight.
- **Small things on the screen**: the white frame around a hand is gone while a page is open that takes the keys (scribing, the questions of a rest);
  the walker on the button for turn-based play goes grey whenever the clock stands, not only in turn-based play;
  the spell list shuts when the page of a new level opens; it opens at the first rank at once, as the original's, and no longer shows the rank looked
  at last for a moment; a game saved by another version is announced once, not twice.
- **Load Game knows your own games** (first game, Enhanced). Until now it called every one of them a game from another version, and the timeline's
  window got a line about that at each load. A game of an earlier version now goes on where you left it; until now it stood one step before that,
  and your next step began a side branch.
- **Horizon gets stuck less often.** It waits for a web in front of tired hands and then cuts it. On the way home after the last fight it finds the key
  of a portal, even under other things in a niche. And it no longer makes a camp that would kill more of the party than it saves.
- **When Horizon stops by itself, it says why in a plain sentence**, for example that it is going in circles. So far the message was made of names
  out of its own machinery. Those stand in the browser's console now, for whoever reports a fault.
- **Horizon does not wait for ever** when its planning in the background ends in an error. The page then plans that step itself and names the error
  in the browser's console.
- **The AI button in the timeline's row** starts and stops Horizon again, as a click on the eye does, and is lit while Horizon plays. The speed
  button beside it no longer stops Horizon: it only sets the speed, and the dots under the eye follow at once.
- **A version of the first game's program that the page cannot read whole** is not started, and the page says so. So far a game began in which
  some rules were DeepCrawlerForge's own.
- **A smaller page.** `index.html` is about a quarter smaller than in 2.0.1. Its source has been put in order from the ground up. That changes
  nothing in play: recorded games of both games run on it with every checksum equal, and the automatic player decides as before.

## 2.0.1
- **The page asks your own files for its last three lines.** What the first game says at a way that is shut, at a door that nobody can force and at
  the end of a rest stood in the page itself since 1.0.0, in capital letters. Now it comes out of your game files, like everything else that the
  games say.
- **Horizon** no longer goes to and fro near a trap that shoots when it is on its way back to an earlier level. One game with Enhanced's options
  had stopped for that.
- **A ZIP of the first game without `INTRO.EXE`** is refused, and the page names the file that is missing. Until now it said that the second
  game's data was mounted.
- **The recordings and the checks.** The recordings of the two certified runs held some lines that lie packed in the game files, or that the second
  game shows in small letters. They are references into your files now, like the rest, and every package is searched for such lines, in any
  letters, before it goes out.
- No rule of either game has changed. Both certified runs and all 48 counted games of 2.0.0 were played again on this version from their first
  step, and every checksum of the whole world came out the same.

## 2.0.0
- **The second game.** DeepCrawlerForge now also plays *Eye of the Beholder II*: all sixteen levels, from the start menu to the ending, with its
  opening and its ending film, its own making of a party, camp, spells, talks and sounds. Like the first game it is read from your own files.
  ZIP the game's folder and drop it onto the page; if files are missing, the page names them. `docs/CERTIFICATION.md` says what was compared with
  the running original and what was not.
- **From the first game into the second.** When the first game is finished, its end menu goes on into the second one and straight to the choice
  of the four members who come along, with their levels, experience and most of their things, as in the original. In Enhanced a game from
  before can be given as a save file, or as a timeline or a save that DeepCrawlerForge has written, without the first game's files. The restored
  spells and scrolls and the prize of the restored ending come along too, and a caster without a spell book or a holy symbol gets one.
- **Both games in one page.** One ZIP may hold both folders: the page asks which game to start. Dropping the other game's ZIP while a game runs
  asks before anything is closed. Each game keeps its own saved games; the second one has six with names in its camp, in either mode.
- **The first question looks like the game.** Authentic or Enhanced is asked in the main menu of the game you mounted, no longer on a page of
  DCF's own. The arrow keys and Enter choose there as in the other menus. Between the menu and the game the screen is black, as in the originals.
- **Enhanced in the second game.** 46 options of the first game work in it as well, among them the timeline, the automap, turn-based play,
  autosave, monster hit points, Attack All and the modern keyboard. 16 are its own, each with its switch:
  - *Bug fixes:* arrows and spells can strike the fifth member too (Fifth member can be aimed at); each blow is weighed against the armour of
    the member it strikes (Struck member's own armour counts); a party is lost only when nobody is conscious any more (Paralysed party is not
    defeated); mages learn their higher spells in the time the rules give (Mages learn at the right pace); an arrow does the damage of its
    bow and a stone that of its sling, not one point (Bows and slings do their own damage); a ray that never worked turns members to stone
    (Stone ray works); six lines that could never come up are said (Lost lines); a trap that fired inside the wall fires out of it (Walled-in
    trap fires); a companion who slips away in the night with some of your things helps you much later, as the game means it, and not only those
    who turned this companion away (Runaway companion helps later).
  - *Restored content:* the stone mouths' quest gets its missing end; two lost texts are shown; the fourth portal leads back from a level that
    had no way out; the restored spells of the first game come along.
  - *Extended content:* three people whom the original lets go can join the party (More companions); mirror shields protect whoever holds
    them; a second altar raises the dead; Attack All shoots with bows and slings as
    well, as it always does in the first game.
- **The racial bonuses of the manuals** are four options with names alike now (Enhanced, under Bug fixes, each on in a new game). Two are new:
  *Racial bonus: halflings with slings* in both games and *Racial bonus: gnomes against kobolds* in the first, each +1 to hit, which the manuals
  promise and the originals never add. The other two are those of before: elves with bows and swords, and the Constitution bonus to saving
  throws of dwarves, gnomes and halflings. A game in progress has the two new ones off until you switch them on there. In the first game the
  elves' bonus has counted for swords only until now; it counts for bows too, also in a saved game once you load it.
- **Glowing hands do not run out** (Enhanced, a bug fix in both games, on in a new game). The originals make a real thing of the glowing hand of
  Shocking Grasp and Vampiric Touch and forget to free its place after a hit. In the second game the spell fails for good from the sixth time on.
  In the first, the seventh hit writes over the pattern of a key, and a niche on level 9 gives a glowing hand instead of it. With the fix neither
  happens. A game in progress goes on as it was.
- **Two small things of the second game are as in the original now**, in new games; a game in progress goes on as it was. What a thief takes out of a
  pack keeps its line in the game's table of things, so no new thing gets its number. And in the last fight the hand that strikes the blow at which
  the foe changes its shape rests from the end of that scene on, 1.8 seconds longer than before.
- **Balanced Stoneskin is on in a new Enhanced game** of either game. Stoneskin then lasts ten minutes per caster level instead of until monsters
  have knocked it off. A game in progress keeps its own rule, and an option you have set yourself stays as you set it.
- **Live play keeps the original's pace, whatever you press.** In both games the world now goes by the clock on the wall, as in the originals: what
  the party does takes none of its time. Until now every stroke, turn and step moved the world a little on top of that, so a fight ran one and a
  half to two times as fast while you struck, and up to three times while you turned. What you press while a monster's blow is shown is done after
  it, one key after the other, as the originals do it. Turn-based play and recorded games are as before. In Enhanced, *Quick live play* (off)
  brings the quicker way of 1.2.0 back.
- **The first game: more of the original's rules, and its words and sounds.** All of this was found beside the running original after 1.2.0. A
  saved game takes the rules when you load it; a timeline of an earlier version replays as it was recorded.
  - Inscriptions that only a dwarf, a gnome or an elf can read are read when one of them is in the party. Until now nobody could read any of
    them: 46 places on six levels. (With Fallen members don't count, somebody who is dead or unconscious does not read.)
  - A step against a wall and a blow from behind are heard, and so is the burst of a spell in the air. What a monster does by magic has a sound
    of its own.
  - The message window keeps its lines when two members change places.
  - A blow that misses writes nothing any more: the hand shows it. The two sentences that say why a blow is not possible stay in Enhanced only,
    because they help; the original has them for spells alone. A spell that strikes by touch says why it did not strike.
  - A rest tells each prayer, each learned spell and each healing when it happens. Spells that end are called by their names in the program, the
    end of a slowed poison is told, and behind the question for whom a spell is cast stands the name of whom you choose. In Authentic the window
    is empty after a rest, as in the original.
  - What is in the air when the party leaves a level comes down there and lies on the floor when you come back. Until now it was gone.
  - A mage learns new spells in a rest only with a spell book among their own things, and the rest does not wait for one who has none.
  - A thrown thing that is no weapon does one point of harm. Until now it did one or two.
  - Through some doors and grates a hand reaches the floor of the square ahead.
  - A burst that comes with a step of the party is seen from the square before the step.
  - A hit with Shocking Grasp or Vampiric Touch uses up one of six places, and from the seventh on it writes over another thing: a niche on level 9
    then gives a glowing hand instead of the jewelled key, and one of four locked doors stays shut. The game can still be won. (In Enhanced,
    Glowing hands do not run out keeps the key right.)
  - Four more that hardly anybody will see: the hour of a rest that a question has cut in two is one hour for the monsters; hunger that is due
    at the very end of an action waits for the next one; every monster in a cone throws for its resistance; the number over a hurt member counts
    among that member's timers.
- **On a phone:** held sideways the whole picture is seen, names can be typed in full screen too, a long press no longer also picks up the
  weapon, and the timeline's slider no longer catches a finger that scrolls the page.
- **Horizon, the automatic player** (the campaign runner, off by default), plays the second game too: from a new party to the ending, in 41,896 steps in the certified run.
  An open page of a member is shut when it begins to play. New in both games:
  - A walk to a square picked on the map used to end at the first monster, at a barred way and at a door that needs more than a push. With the
    campaign runner on, Horizon now goes on to the same square by itself.
  - When it stops, for whatever reason, the game is in turn-based mode (where that option is on), so nothing goes on while you look at the map.
  - Its choice of armour counts enchantments and curses everywhere. Until now two sets of armour could change places again and again.
  - What it puts away goes into the free places of a pack first, and into a hand only when there is no other.
  - A step that is refused again and again no longer ends its game: it lets that step go for a turn and does something else.
  In the second game:
  - Before a rest a mage who knows the spell for it identifies the party's magical items, one after another, what is worn or held first.
  - It does its thinking beside the page, for every single step, so the picture goes on moving while it plans.
  In the first game:
  - At the end of a game it goes down to the last level without detours. Until now it could pass one portal some 190 times first (seen in two games).
  - Where it had no next step on the last level it goes back to the last monster, if that is all that is left.
  - It steps out of the way of a spell in the air when standing there would cost hit points, and leaves a switch alone that only shoots.
  - It gives a mage the spell book back when somebody else carries it.
  - On Level 12 its decisions take less than half the time they took in 1.2.0 (measured in three games on desktop computers).
- **Below the picture** the line of what is explored marks the level the party is on.
- **A lighter page.** `index.html` is about a fifth smaller than it would be: its scripts are printed without comments and spacing. The same page with all of them is in the repository, in `source/`.
- **The Enhanced guide** says for every option which game has it. In the page it shows what goes for the game that is loaded.

## 1.2.0
- **New Game+** (Enhanced): when a game ends with every level's special quest done, the end menu offers NEW GAME+. The
  members you created start again, healed, with their level, experience, abilities and known spells. Their equipment and
  the companions stay behind. A free place is filled in character creation, at the average experience of the party that
  finished. A game that was loaded in between is first played again in the background and compared with its own record.
- **Horizon, the automatic player** (the campaign runner, off by default), is most of this release. It goes back for a
  special quest it had to leave open, counts keys before it spends them, handles poison and paralysing monsters with a
  plan, leaves the level to rest when monsters will not let it, goes to another level once for everything due there,
  and heads for the end when every quest is done. Before it stops for want of a next step it goes to every square of the level it has not
  seen. Many causes of loops and stops are fixed. In the last
  batch, 24 new games played with the original's rules and without help, it reached the end with every special quest
  done in 23, lost the party in none and stopped in 1. `docs/HORIZON.md` has the details.
- **Horizon's decisions:** half of them take at most 145 ms and 95 in 100 at most 668 ms (on desktop computers). The slowest
  ones still take seconds.
- **Two more bug fixes** (Enhanced, each on by default in a new game). Helmets count for armour class: the original gives
  a helmet a value and never uses it. Constitution bonus to saving throws: the original gives it to the wrong characters;
  with the fix dwarves, gnomes and halflings get it.
- **More of the original's rules**, read from the original program; most were also checked in the running original:
  - Casting Bless again always spends the prepared spell. Whether the time starts again is the option Recasting
    renews blessings, as before; with it on, the first cast's end no longer cuts the second one short.
  - When Aid ends, whatever a member lost beyond its extra hit points comes back. A second Aid while the first one lasts adds its points on
    top and starts its time anew. (The option Recasting renews blessings is for Bless only now.)
  - An item taken out of a wall niche leaves the others in the original's order.
  - When several things come down on one square, what came last lies on top, as in the original: what you threw first lies under what a slain
    monster drops. A pile that a level's own program moves is turned over.
  - One kind of flying spell lost its effect when it landed. It has it now.
  - While ten things are in the air, a throw is refused and the hand has to rest all the same; an arrow or a stone from a
    launcher is gone. (Allow 10+ flying objects, on by default in Enhanced, lifts the limit.)
  - A stuck door is forced by the member with the highest plain strength.
  - A press a little beside a door's knob still reaches it: up to four points of the picture, as in the original. Until now it was two.
  - A press on the knob of a door that is still moving turns it round; until now the door finished first. The knob of an open door asks for
    an odd number of monsters in the doorway: one or three hold it open, two do not. That oddity is the original's own.
  - A lasting spell, paralysis, the strength of a drink and each round of poison and hunger last one tick longer (a tick of
    the original's clock is 55 ms). New games only.
  - A poisoned member loses ten hit points in every hour of a rest. Until now such a rest was certain death. New games only.
  - Another bite of a poisonous monster, or a bad potion, ends the effect of Slow Poison: the poison hurts again until the member is slowed or
    cured anew.
  - After a throw the hand takes what lies on the belt, the last of its three places first, whatever it is. With an empty belt it stays
    empty. In Enhanced the new option Refill the hand after a throw (on by default) goes on filling it with a thing of the same
    kind, from the belt, the quiver and the pack.
  - A place that does not take a thing refuses it in the original's words.
  - A hand, the belt or the head takes anything of a kind that belongs there, also what the member's class cannot use: a mage can carry a
    sword for somebody. Such a hand cannot strike with it. Only for armour the class is asked. Until now such a thing was refused.
  - A hand in which a spell's glow or blade stands takes nothing else until the spell has struck or its time is over: a click with a thing
    does nothing there. What such a hand holds in an older game can be taken out.
  - A holding spell that every monster it meets resists is not used up: it flies on and tries again.
  - A blow with a hand or a blade charged by a spell is a plain miss when the monster's resistance to magic stops it, and the charge
    stays for the next blow; until now it was lost. The first such charge of a game meets no resistance at all. The harm
    it does takes the strength of whoever bears it, as with any weapon.
  - With two monsters ahead, a prayer that wounds by touch strikes the one that the caster's own blow would strike.
  - A weapon with a minus: strength, dice and minus count in one sum, and a blow whose sum is nothing is a miss. Until now every hit did at
    least one point.
  - A spell in the air hits with the level its caster has at that moment, not with the level at the cast. For a character of several
    classes it is the level of the class the spell belongs to.
  - A magic missile of the party's own no longer strikes the party when it walks after it. A ball of fire, an ice storm and a bolt of
    lightning still do.
  - Monsters that wait until somebody attacks them come for the party at a blow that misses, too.
  - Two ambushes on Level 3 take place now. The level's own program wakes monsters that stand like statues when the party steps on certain
    squares; until now they stood there for ever.
  - A monster that throws things lets five of its turns go by between two throws, as those that cast spells do, and strikes meanwhile when it
    stands beside the party. Until now it threw all it had one after the other.
  - Things corrode on Level 9. Every strike of one kind of monster there that wounds takes one thing of metal from the member for good, worn,
    held or in the pack, and a line says what is lost. Keys, portal stones, holy symbols, books and leather are safe. Until now nothing ever
    happened.
  - The lightning of one kind of monster on Level 3 strikes like every other spell in the air: it hits the member in its way, who may save for
    half the damage. Until now it did all of its damage, to anyone in the party.
  - A spell that strikes every monster of a square serves them in the original's order.
  - A ball of fire and its like hurt some kinds of monsters in full a little less often: 11 of the 22 kinds save one or two points easier.
  - A ball of fire, an ice storm or a bolt of lightning from a trap or a monster strikes the monsters in its way and hurts them. Until now it
    flew through them and met the party only.
  - The camp's pages for choosing spells cost nothing any more: what is ready and still wanted stays ready, and only newly chosen spells have
    to be learned. Until now a look at the page made every spell of that member unready.
  - A paladin's own healing comes back during a rest, once in eight hours, without being prayed for. A paladin
    chooses prayers from the ninth level on; until then the one place on the list is for that healing.
  - A paladin can use the one kind of thing that is made for clerics alone, by the original's own table of who may use what.
  - When a haste ends during a rest, a hand that has not rested enough by then needs its full time afterwards. Until now it still needed half.
  - A monster that walks off the edge of a map comes in at the other side, as the party always did.
  - A monster that joined a level later stands on the same foot as before when you come back to that level.
  - Two monsters of one kind can stand side by side on one square of Level 11 and strike together. Until now the second one found no room
    there: how large a monster is follows from its body alone, not from its pictures.
  - While a spell on the party, a stone portal or a monster's blow is shown, and during a rest, the rest of the world stands still, also what
    is in the air. What has come due in the meantime happens once, at the end. (In Enhanced the bug fix No freezes during animations, on by
    default, lets the world go on during a blow, as before.)
  - Attack uses what is in the hand: a bow or another launcher shoots, a thing to throw is thrown, also at a monster right ahead, and a weapon
    strikes. A launcher with nothing to shoot, and a blow from a back row, only cost the hand a short rest; nobody strikes with a bow any
    more.
  - A pile of things keeps the order in which they fell only until the party leaves the level; then the original puts them in an order of
    its own.
  - A hand that is resting throws nothing. Until now one could throw from the belt as fast as one clicked.
  - Monsters that wait mark time instead of standing frozen, and every monster steps after its blow as in the original. A spell that hits
    and shows a picture takes the original's moment for it. With such details a whole game can be laid beside the original, action by
    action.
- **In Authentic** the right mouse button uses a hand also while a thing hangs on the cursor, as in the original.
- **A save written for the original program:** a hand that was resting when you saved stays usable there. Until now it was shut for good
  once its rest was over. Things in a quiver are written the way the original writes them, and a member's haste is read back from such
  a file.
- **A new game takes your settings**, also after another game was open in the same page. Until now it could take over that
  game's fixes, food rule and maps.
- **On the screen:** the live game goes on while the spell list is open, as in the original; a monster that is hit stays
  lit for one tick of the original's clock; ATTACK ALL stands between the portraits and MAP, and with six members the back
  rows come forward one after the other; nothing is drawn over an end screen any more; the restored ending's menu stands
  on the same screen as the original's, and the end menu follows the pointer.
- **Fullscreen size:** beside the screen's shape and scaling there is a third choice. Fit screen fills the screen; Integer
  scale uses the largest whole multiple of the picture that fits.
- **Attack All and thrown weapons:** Attack All uses only hands that you could use with a click. A thrown weapon you pick
  up goes back into a hand only if it can be used from that hand.
- **Long games:** the autosave hardly holds the game up any more (on a game of 30,607 steps the longest pause was 540 to
  690 ms and is about 50 ms now), and picking up thrown things takes much less time (eight things on a game of 40,951
  steps: 1.7 seconds instead of 19).
- **The timeline replays true in more cases:** a stone portal that opened while you watched, a click on a door or its
  button, long waits, feeding a member, what a level does when the party arrives through a portal, and a save that is
  written before the first level was left.
- **The file of the end menu's SAVE GAME can be loaded:** Import Timeline, in the camp and on the start screen, reads it, also
  one written by 1.1.0. Until now no menu could.
- **The locked door on the restored ending's way** opens with a click on its keyhole.

## 1.1.0
- **Horizon plans walls that move** (the campaign runner, off by default): where a level's own switches and squares change
  the walls as the party walks (a ring of walls that shifts each time the party steps round it, plates that turn pits into
  floor and back, a lever whose wall stands far away, squares that carry the party elsewhere), it works out from the level's
  own scripts which steps and switches open the way, and in which order, before it moves; it tries each such step in a copy of
  the game first. It also takes a locked door's keyhole on the way when it carries the key, and goes on to the last level by
  its portal as soon as it can. Level 2's lift, Level 3's field of pits, Level 4's moving walls to the companion and Level 11's
  star walls are crossed this way.
- **Horizon, from many long runs:** dozens of stops, loops and back-and-forth trips fixed on Levels 2 to 11; a party held by
  a paralysing blast walks out of its line, and the member who carries the cure is kept out of the front rank; one value
  reading decides what it drops when the packs are full (a raise-dead scroll is never dropped); the portal stash takes an item
  back when a member can use it again. Horizon keeps improving after 1.1.0: it can still stall or lose a fight on the deepest
  levels, and some of its decisions take seconds.
- **Headless runs page:** paste a list of seeds (one run each), see a result line per run and copy them all; choose to play
  with your Enhanced options or with the original's rules; each run's file is kept in the browser as it plays, so a crash or a
  closed page loses nothing (the page offers the kept files when it opens again); long runs use far less memory.
- **Save slots** (Enhanced quality of life, on by default): the camp keeps six named saves instead of one; the start screen's
  Load menu lists them.
- **The M key** (manipulate) no longer runs the program of the square ahead or underfoot: in some doorways it started a
  dialogue that held the party in place. As in the original, a click on the view runs a wall control, a door handle or an
  alcove only (reported by a player).
- **More of the original's rules:** a holy symbol opens the prayer menu for any member who holds it; a companion who joins in
  place of a removed member keeps the experience the original gives; an Enhanced item (the end's prize, the restored scrolls)
  stays itself when dropped and picked up; Smart and Random parties follow the original's portrait rule (no face twice, each
  member's face of the member's sex).
- **The first game's opening** is played by DCF's own code, its scenes and music read from your game's files.
- **The timeline:** a spell's sparkle in the view plays again when a timeline is replayed; a recorded step that changed nothing
  no longer makes a replay part from the game it recorded.

## 1.0.0
- **Autosave** (Enhanced, on by default): each game is saved in your browser as you play, under its own entry, and the last
  five games are kept. The main menu's Load Game continues the most recent one with its whole timeline, or lists them to pick
  from. A game saved by an earlier version loads and takes the newer rules.
- **The restored ending, complete** (Enhanced restored content): the finale, the way back up and an epilogue, with the ending's
  pages in the original's text box. The Cloudkill scroll lies at its end.
- **Seven more bug fixes** (Enhanced, each on by default, each reproduced in the original first): the Level 9 dart trap whose
  darts never left the walls; a saving throw against a monster's disintegrate that was rolled and ignored; spells that fell
  short of the manual or wrapped round to heal the monster; multiclass hit points that lost their fraction at every level;
  the elves' bonus with swords and bows; the limit of ten flying objects, past which a throw, a shot or a trap's dart was
  lost; and the to-hit progression, whose four rates the original gives to the wrong classes (a cleric improved every level,
  a fighter only two points in three levels).
- **2e rules for Disintegrate** (Enhanced extended content, on by default): a member a monster disintegrates turns to dust;
  Raise Dead fails, the dwarves' cleric still helps.
- **More of the original's rules**, each found by checking play against the original: a spell's remaining time stays with the
  member through a swap; Dispel Magic ends each spell as its own expiry would; resting ends party-wide spells for the whole
  party; Raise Dead's race test; the paladin's prayers; the Ring of Wizardry's 4th and 5th level slots; a paralysed member
  does not attack, throw or use an item; which member a monster's spell strikes, and what the party's own area spell does
  when it bursts on the party's square; a companion who joins when the item table is full; items no longer lost at the
  portal stash.
- **Screens and clicks as the original's:** the dialogue, camp, defeat and Drop Character pages; the view's buttons and click
  margins (a Stone item clicked at a portal stays in hand); the spell menu opening at the first rank; monsters keeping their
  place in a square until the game moves them. The party no longer moves while the Camp menu is open, and a spell's animation
  no longer stalls in turn-based mode.
- **The timeline on long games:** a branch list with a main line, pins and pruning; a turn typed into the counter; scrubbing
  by keyframes; one button to show or hide the controls; a loaded game keeps its history. Faster and smaller on games of tens
  of thousands of steps.
- **The map offers the runner's route** wherever autorun cannot get there by itself: behind a door it cannot open, or on
  another level. Accepting it turns the campaign runner on.
- **The automap marks where a teleporter sets the party down.** Until now a square counted as visited only when the party
  stepped into it, so a landing square inside a teleporter maze never showed on the map. New games take this; a game saved
  by an earlier version takes it when loaded.
- **The Enhanced menu** shows what the running game chose for each option that is part of the game's rules, and the version
  is shown beside the title.
- **Companions:** the fighter/thief of More companions is made with the highest constitution her race allows; a new option,
  Runner replaces your characters (Tools & automation, off by default), lets the runner take a companion who rates better
  for the role in place of a character you created.
- **Headless runs page:** a run can be paused, resumed, stopped and continued; its timeline and its timing (where each step's
  time went) are saved with it; Save all also saves stopped runs.
- **Horizon, the automatic player** (the campaign runner, off by default): it gains experience where monsters keep coming when
  the party is too weak to go on (Runner farms experience, on by default), leaves an area for later when it is too dangerous
  now, handles paralysis, judges what a shot or spell would do before it uses one, makes Level 9's offering, and says under
  the game what it is heading for. Horizon keeps improving after 1.0: it does not yet work out Level 4's moving walls (so it
  does not reach the companion there from the pit's side), Level 3's field of pits or Level 2's lift by itself, it can
  stall on Levels 7, 9 and 11, and on some levels a step takes seconds.

## 0.227.0 — Dev95TH-Candidate227 (preview, not published; carried into 1.0)
- **One set of rules:** every rule found by checking the original game is now part of every game. The Enhanced tool "Use the
  latest rules in this game" is gone: there is nothing left to switch on. A timeline recorded by an earlier version without some
  of those rules plays on with them, so its recorded checks no longer match.
- **Items in a doorway** lie where the original draws them, in front of the door leaf and behind it.
- **The start page asks which folder to play** when your ZIP holds more than one game folder.
- **The timeline's replay** prints the messages of each step again, and the history shows a long wait in ticks.
- **The Enhanced Level-up summary** shows again (with the default options it never did).
- **Clearer option names and descriptions** in the Enhanced menus and the guide.
- **Horizon, the automatic player:** it cuts its way out when webs close behind it, walks around squares that move it elsewhere,
  takes a pit that is the only way on (and never one that leads nowhere), rests before a drop it would not survive and away from
  monsters, waits to heal before it steps onto unexplored ground, stops casting a spell that does nothing to a monster, gives up
  an item it cannot reach or pick up, no longer walks the stairs up and down between two goals, finds its way past Level 12's
  mirror walls, fights a spellcasting monster from the square next to it (or out of its line) instead of two or three squares in
  front of it, and decides a little faster. Its planning no longer leaves entries in the timeline.
- **The campaign runner is off by default:** turn it on under Tools & automation to hand the game to Horizon.

## 0.226.0 — Dev95TG-Candidate226 (preview, not published; carried into 1.0)
- **More companions** (Enhanced extended content, on in new Enhanced games): two characters the original lets you only fight or
  let go can join the party instead.
- **Thief's eye** (Enhanced extended content): a thief who is awake may notice, in view, what the original never shows; a line in
  the message window and a mark on the map, once per find.
- **The message window and the party panels' frames** as the original draws them.
- **More of the original's rules** (new games, and a running game through "Use the latest rules in this game"): a spell that hits
  one monster hits the one the original picks; the sparks of a spell's impact take the place of the hit flash's pause; each
  character's timed effects keep the original's slots. Each was found by checking a new game's first uses against the original.
- **Horizon, the automatic player:** it takes the companions a level offers, gains levels where monsters return when the party
  is clearly too weak to go on, keeps out of the line of monsters that attack from a distance, does not walk past a monster it
  cannot beat in melee to fetch an item, and leaves alone a wall niche whose item costs the party some of its own things.
- **Smaller and cleaner:** code the game never runs was removed, measured over every check the release runs.

## 0.225.0 — Dev95TF-Candidate225 (preview, not published; carried into 1.0)
- **The defeat screen as the original draws it:** its window, text and wrapping come from the game's own text printer.
- **Party spells and who cast them:** a party spell's duration is kept per caster, as in the original. The original's flaw (the
  spell ends with the first caster's time even when a second caster recast it) is kept in Classic. The new Enhanced bug fix
  "Party spells last for every caster" (on in new Enhanced games) makes it last until the last caster's time ends.
- **The holy symbol beside a weapon** opens the spell page as in the original.
- **A smarter Smart party:** two fighters or paladins in front, a cleric and a mage behind, each rolled favourably for its class.
- **Horizon, the automatic player, plays new games further:** it rests for as little food as it can (and casts a ready cure
  instead of resting past it), fetches food lying in a wall niche when the party is hungry, walks around squares that move the
  party, looks again before giving up on an area, and decides faster. In a test game it played from a new party through the
  special quests of Levels 3, 4 and 5 to Level 6.
- **Smaller downloads:** the packages carry no bytes of the original game; the files that held them are restored from your own
  game archive.

## 0.224.4 — Dev95TE-Candidate224e (preview, not published; carried into 1.0)
- **Resting as the original rests, also with a hungry party** (new games, and a running game through "Use the latest rules in
  this game"): the healers spend every cure of an eight-hour stretch on the member they chose when it began; a cleric whose cures
  are still coming back holds the healers until they are all back, and they are then cast together; a member without food
  memorizes nothing; the healers' question comes when a cleric has hit points and food; the starving question comes with the
  food the eighth hours bring, not when the rest begins; and the question whether to rest until healed comes in the hour in which
  nothing is left to memorize, so a rest ends where the original's ends. Checked against the original game, hour by hour.
- **Horizon, the automatic player:** hunger, feeding and resting are one plan, taken before exploring: it feeds the clerics first
  (a cleric without food memorizes nothing), may give a starving cleric a ration kept for a special, rests on through the
  starving question while the rest still heals someone or brings spells back and ends a rest that no longer helps, and while
  food is short rests for wounds only through cures or for a member in danger. It fetches food past a trap square that has
  already sprung, fights before walking off beside monsters, takes a portal's key and what lies at hand before walking away,
  and decides faster.
- **Scribe as the original's:** choose the mage, then the scroll; each choice writes that scroll at once.
- **The character pages as the original's** with poisoned, paralysed, unconscious and dead members (the Character Info page's
  title and numbers, which hands are shaded, the item pictures).
- **New Enhanced bug fix "Item icons in all their colours":** the original drops colours its picture format has no room for (a
  few pixels of one axe); the fix draws every colour. On in a new Enhanced game.
- **Saves for the original game** keep a running Prayer, Bless or Detect Magic's end in the caster's record, where the original
  keeps it.
- Recordings replay exactly as they were recorded.

## 0.224.3 — Dev95TD-Candidate224d (preview, not published; carried into 1.0)
- **Horizon, the automatic player, plays on where it stopped on Level 2:** it no longer walks one corridor up and down for an
  item it cannot reach (its routes now go round every square that moves the party or changes the level), and in the rooms
  where wall controls carry the party from pocket to pocket it uses the control that opens the way to the stairs.
- **Horizon decides faster:** two checks it ran at every simulated step and one drawing step now reuse what they already
  know; on Level 2 its slowest decisions take about a third of the time they took.
- Recordings replay exactly as they were recorded; no game rule changed.

## 0.224.2 — Dev95TC-Candidate224c (preview, not published; carried into 1.0)
- **The game starts straight with the intro.** The setup questions (graphics, sound, mouse) are no longer asked: the game uses
  VGA, the mouse and sound, and sound and mouse can be switched in the camp's Preferences.
- **A sound switch on the game bar.** The speaker next to the volume slider turns the sound off and on. It is the same switch
  as the sound setting in the camp's Preferences, your browser remembers it, and a new game starts with it.
- **Resting as in the original:** a rest begun at the camp ends back at the camp; when no rest is needed the original's box
  says so; the questions before a rest stand on the camp's window; the message line keeps quiet while the party rests; and in a
  new game, when no spell is left to memorize and someone is still hurt, the game asks at once whether to rest until healed.
- **The camp's choosing pages** (Memorize, Pray, Scribe) mark the members who cannot be chosen, as the original does.
- **The Enhanced overview:** a click on a category's name opens its options; its box switches the whole category (with the
  keyboard: Enter opens, Space switches).
- **Saves:** a saved game you load and save again keeps its items exactly, including items the game made and the item stacks of
  the other levels.
- **Character creation** uses the normal mouse pointer, as the rest of the game does. The Enhanced EDIT and REMAKE controls are
  the game's own buttons where Reroll and Modify stand, CANCEL is on the Play button, and the Reroll-to-targets boxes sit beside
  the ability scores.
- **Quitting** asks the original's question in its own box over the Game Options page.
- Recordings replay exactly as they were recorded; the new rest question applies to new games (and to a running game through
  "Use the latest rules in this game").

## 0.224.1 — Dev95TB-Candidate224b (preview, not published; carried into 1.0)
- **The setup and the character creation are DCF's own screens.** They are drawn from your game's files and checked against the
  original: the same pages, the same rolls and the same characters. The keyboard and the mouse work as in the original.
- **Enhanced creation:** Smart and Random parties, Reroll to targets, Rename, and editing a made character before the game:
  EDIT reopens the stats page (reroll, modify, faces), REMAKE goes through race, class and alignment again with your current
  choices selected; CANCEL or Esc leaves the character as it was (the option "Edit characters in creation").
- **The Enhanced options** are named in plain words and listed alphabetically within each category; a DEFAULTS row sets every
  option to a new game's default, and the overview always shows the line to the guide.
- **The camp looks as in the original:** its outlined text and each page title in its own colour, the row the original keeps
  focused, the Memorize and Pray pages, the page where you choose a member, and the rest: the resting line in its colour, the
  panel's frame and the hours line, the framed box when the party has rested and the framed questions before a rest (someone
  poisoned, starving or still injured, or the healers' offer).
- **Saves:** a save written by DCF keeps the spells a mage scribed since the game began; loading a save of the original keeps the
  party's spells and conditions with their time left (Aid, Stone Skin, Armor, poison, paralysis, Slow Poison).
- **Horizon, the campaign runner,** gets past the second level's locks in a new game: a key it has proven is the goal it keeps,
  and it notices when it goes round in long circles.
- Nothing about the game itself changes: recordings replay exactly as they were recorded.

## 0.224.0 — Dev95TA-Candidate224 (preview, not published; carried into 1.0)
- **Volume control.** A ♪ slider on the bar above the game sets the volume from silent to twice the original's level (100% is
  the original's). Your browser remembers it; it is never part of a game or a save.
- **What to put in the ZIP.** The start page says: ZIP the whole game folder (a folder inside the ZIP is fine), and lists the
  files a game needs. A ZIP missing one of them is refused at once, naming the file; a ZIP of something else says so instead of
  going quiet. Players report that a ZIP of the GOG release's game folder works as well as one of the original DOS files.
- **Short descriptions in the Enhanced menu.** Every option has a short description that fits the box under the list on one
  page; ? GUIDE, the ? key, Tab or a click on the box open the full guide at that option, marked.
- **The Modern keyboard description** names the strafe keys right: A and D.
- **Horizon, the campaign runner,** plays on past Level 2 of a new game (it used to stop there when run without a screen), solves
  the special quests of a new game's first two levels by itself (the quests' controls and the items they take are read from
  each level's own programs), no longer swaps a weapon in and out of a hand, and no longer walks back to a level it was sent to earlier.
- **Autosave:** a saved game with a missing piece no longer stops later autosaves; it loads its backup instead and says so.
- Nothing about the game itself changes: recordings replay exactly as they were recorded.

## 0.223.0 — Dev95SZ-Candidate223 (preview, not published; carried into 1.0)
- **Easier to find your way in the Enhanced options.** The start screen's Enhanced menu opens on an overview of its five
  categories, each with its state and what it is for; click a category to switch it as a whole, or go through its options one
  by one. Long descriptions show MORE >> and turn the page with a click or tap.
- **The Enhanced options guide in the game:** the full page of every Enhanced option, with contents, a filter and the options that
  are on now marked, opens from the start page, the ? button above the game, the Enhanced menu's ? GUIDE button and the camp's
  Enhancements menu.
- **Fullscreen** fits the game below the bar at the top: the top of the picture is no longer hidden.
- **The start page** says which files the game folder's ZIP needs.
- **The camp's Preferences and Game Options pages** look as in the original (the same panel and buttons as the camp's first page).
- **More of the original's rules** (each checked against the DOS game; new games take them, recordings replay as recorded): the
  party-wide spells reach every member's record as in the original, a fallen member's included; one cleric blessing also makes
  the monsters' attacks miss more often while it lasts; the touch spells are held in the hand as the original's own item; a cured
  poison or paralysis leaves its timer to run out harmlessly; the poison potion allows the saving throw the original allows.

## 0.222.0 — Dev95SY-Candidate222 (preview, not published; carried into 1.0)
- **Spells checked one by one against the original DOS game.** Each spell is cast from a prepared game state and compared with
  the original: the casting, its picture and timing, its random roll, and every byte of the party's records afterwards. The
  differences found are fixed below; the table of what is checked so far ships with the development workspace.
- **More of the original's rules** (each checked against the DOS game; new games take them, recordings replay as recorded): a
  cleric spell that the original turns into an armour class limit scaled by the cleric's level works as that limit, not as a flat
  bonus; a protection spell no longer improves the armour class on the character sheet: as in the original, it lowers the monsters'
  attack rolls against the protected character instead, so the chance of being hit stays the same.
- **Saved games:** the extra hit points of a temporary hit point spell, a stone protection's charges and the armour spell's protection pool are
  written into the original game's save file, as the original writes them.
- **New Enhanced option:** **"Magical vestment improves with level"** (Bug fixes): in the original the vestment's armour class
  limit gets worse above the cleric's fifth level; with the fix it gets better.

## 0.221.0 — Dev95SX-Candidate221 (preview)
- **Now plays to the end of the first game.** The certified campaign crossed Level 12, pushed the end monster onto its trap and
  played the original ending, each step checked against the original DOS game, the ending's pictures, sounds, text pages and its
  exit included. Killing the end monster with a blow instead plays the ending as the original does then.
- **More of the original's rules** (each checked against the DOS game): a door that a level makes a solid wall stays solid; a step
  out of a block asks the wall the party walks into, as the original does; a scroll used from the hand is read; the game's
  bookkeeping after a spell's picture runs as the original runs it; a magic weapon's plus helps it hit only where the original lets
  it (new games; recordings replay as recorded).
- **The Enhanced ending** (Restored content): after the trap, the escape the original never finished. Pick up the gem, find the
  sealed region open, return to the hub by the portals, open its last portal, climb out, and at the rubble at the exit the
  opening tunnel plays backwards with the opening music, then the original's ending text, then the end-of-game menu.
- **The end of the game:** after the original ending, and after the Enhanced ending's text, a menu: save the game, save the
  timeline, save the original game's save file (for the DOS game), or return to the main menu.
- **Enhanced options:** **"Magic weapons add their bonus to hit"** (the former launcher fix) now covers melee too: a magic axe,
  dagger, mace or halberd adds its plus to hit; "Use the latest rules in this game" on for players; option titles that fit their rows;
  a tab to hide the small map; a level-up summary; Reroll to targets.
- **Horizon (the autoplayer)** reads a raise scroll the party carries, finishes a care round before it walks, pushes the end
  monster onto the trap in a plan that keeps the party alive, and plays both endings.

## 0.220.0 — Dev95SW-Candidate220 (preview)
- **Now plays through Level 11.** The certified campaign solved Level 11's special, carried the cure back to the hub on Level 5,
  took the stone portals back to Level 11 and reached Level 12, each step checked against the original DOS game.
- **More of the original's rules** (each checked against the DOS game; new games take them, recordings replay as recorded):
  a dialogue page takes the item it asks for when the page shows; a companion who joins brings the spellbook and prepared spells of
  the character it was; the stone portal's opening and similar sequences count the game's own clock; a wall niche takes exactly the
  items the original lets it take.
- **Shown as in the original:** items are named as the original names them, identified or not; the small inventory slots are drawn
  as the original draws them; an invisible character's portrait is filled the way the original fills it.
- **New Enhanced options:** **"The first belt slot takes belt items only"** (Bug fixes; in the original it takes any item, a body
  armour included), **Quick stone portals** (Quality of life), the hub's cheer when the cure is delivered (Restored content); the
  Sustenance ring fix now finds its wearers by the original's own ring check; the effect badges count paralysis down and show an
  endless ring for an effect with no end.
- **Horizon (the autoplayer) is much faster** on a fresh game: a step that took half a minute takes a few seconds, and the view
  draws about twice as fast while it plays.
- **Horizon's choices:** it cuts through webs, leaves sleeping monsters asleep, never puts a sling on a pressure plate, takes the
  stone portals when they make the way shorter (fetching a portal key from a wall niche), finds its way out of rooms whose ways
  open only when wall pieces line up, and no longer walks back and forth at buried items, monsters' lines of fire or portal walls.

## 0.219.0 — Dev95SV-Candidate219 (preview)
- **Still plays through Level 10.** The certified campaign went on from Level 10 down into Level 11, each step checked against the
  original DOS game.
- **One more of the original's rules:** a character with two or three classes makes its saving throws as its first class, at that
  class's level, as in the original. A new Enhanced bug fix, **"Multiclass saves use the best class"** (on in a new Enhanced game),
  lets such a character save with the best of its classes instead.
- **Horizon (the autoplayer) minds the food:** with the Rest food fix on, it rests only for what a rest buys, so the party no longer
  sleeps its food away; when someone is hungry it casts a prepared food spell before anyone eats a ration, and when food runs short
  it prepares the spell for a caster who can cast it.
- **Horizon is faster on the early levels**, with the same choices: about a third faster on Level 3, and its slowest decisions on
  Levels 1 and 2 take seconds instead of over a minute.
- **Horizon's choices:** it turns toward stairs the short way, takes the levels its trips pass for spare items, and no longer walks
  back and forth when its packs are full or steps that do not move it; it no longer flips switches that close off the way it came.
- **The Enhanced features page** says what the original's rest check does with the sustenance ring (it is meant to spare a ring
  wearer from the rest's hunger and never runs) and what the fixes do today.

## 0.218.0 — Dev95SU-Candidate218 (preview)
- **Still plays through Level 10.** The certified campaign went on from Level 9 to Level 10, through the stone portal to the
  dwarves' camp and back down, each step checked against the original DOS game.
- **One more of the original's rules:** a spell's impact sparkles only for the spells whose impact the original sparkles (a hold
  spell's impact does not), and a hold spell's resistance roll is the original's.
- **The original's sparkles on the view:** when undead are turned away, when the push wand is used and for one spell, the view
  sparkles as in the original, and the game pauses for it as the original does.
- **Doors keep their look:** a locked door is drawn as the kind of door it opens into, as in the original, so it no longer
  changes its look while it opens.
- **Horizon (the autoplayer) is about twice as fast**, and loading a long timeline takes seconds instead of about twenty.
- **Horizon's choices:** it no longer moves a weight off a door's plate to make room; it takes the items at the party's feet
  first; it fetches food first when the party is starving and eats it instead of keeping it; it gives arrows to the member with
  the bow; it keeps the back row's hands as they were set up; it puts into a hand only what that member can use there; and it no
  longer walks back and forth at niches, switches, stairs and stone portals.
- **The map:** the level is drawn beside its legend, and where the quick map walk stops short (for example at a door held by a
  pressure plate), the map offers Horizon's route to that square.
- **Loading a timeline** from the start screen no longer shows the starting party first.

## 0.217.0 — Dev95ST-Candidate217 (preview)
- **Still plays through Level 10.** The certified campaign went on from Level 8 down through Level 9 toward Level 11.
- **Horizon (the autoplayer) thinks in seconds instead of minutes.** It prepares each level in the background while you play, so
  entering a level or starting Horizon no longer pauses the game for a minute.
- **Horizon's eye shows when it is ready:** it sparkles while Horizon prepares and flashes when it is ready. Click it while it
  sparkles and Horizon starts by itself at the flash.
- **Map routes by Horizon:** where the quick map walk cannot reach a square, the map offers Horizon's route, even across levels,
  checks it before offering it and draws it before the walk starts. Simple routes still use the quick map walk.
- **The map shows the other levels you have been to:** PageUp and PageDown, or the arrows beside the level's number, switch
  between them. Click a known square on another level and Horizon offers to take the party there.
- **Horizon's choices:** a companion's bones that the priests could raise are never used as a weight on a pressure plate; spare
  scrolls are weighed by whether anyone can still use them (a mage spell is kept while a mage may still join); Horizon heads on
  down instead of trying every switch on a level it has finished, and no longer walks back and forth in a few corridors.
- Nothing in the game's rules changed: recordings replay exactly, and the single simulation clock is unchanged.

## 0.216.0 — Dev95SS-Candidate216 (preview)
- **Still plays through Level 10.** The certified campaign went back up to the dwarves' camp and down again, doing the special quests of Levels 6 to 10 on the way; checking Level 11 comes next.
- **More of the original's rules:**
  - the stone portals play their sequence with the original's timing;
  - a thrown or fired item stops at the wall it hits as the original's walls decide, and a wall that answers a thrown item runs its mechanism;
  - a potion's portrait flash takes its time before the potion works;
  - a magic arrow, dart or dagger hits like a plain one (the original adds the bonus only to a few item types, and never the bow's);
  - trap and script items appear up to the original's full item table;
  - a large monster's spell starts where the original starts it; a dying monster drops its loot before the party's experience is counted;
  - the timers due in the tick of a move, a monster's hit flash in the last tick of an action, and the monsters' visual timer during a pause keep the original's timing.
- **Very long games:** the game clock stays exact however long a campaign runs (spells with a presentation and doors failed after very many game days).
- **New Enhanced options**, all explained on the new page `docs/ENHANCED.md` (every Enhanced option: what it does, its default, and for a bug fix what the original does and what the fix changes):
  - *Large monsters cast from the front* (bug fix);
  - *Items appear on a full item table* (bug fix);
  - *Enchanted items glow under Detect Magic* (bug fix, display only);
  - *Magic launcher and projectile add their bonus to hit* (bug fix, after the second edition's rules);
  - *Stash beyond the stone portals* (extended content).
- **Horizon (the autoplayer)** equips the party and stands it by role, keeps its weapons and collects better ones, raises the dead before going deeper, travels through the stone portals, fights monsters it cannot beat in melee from range (and with wands), keeps the items the game still asks for and lets go of the rest, keeps off trap squares, finds the keys and weights a locked way needs, collects a special quest's items from where the level puts them, and keeps a copy of a magic item for each member who would use it, leaving the spare copies beside the stairs.
- Games started with this version follow the new rules. Recordings made before keep the behaviour they were recorded with, so they still replay exactly. The single simulation clock is unchanged.

## 0.215.0 — Dev95SR-Candidate215 (preview)
**Since 0.213.0** (the last published release; 0.214.0 was not published, and its entry below gives the details):
- **Level 10 is open.** The certified campaign has played it through to the way down to Level 11: it now plays through Level 10.
- **More of the original's rules:**
  - a monster's poisonous or paralysing attacks strike once per attack sequence, and a member who already has the condition makes no saving throw for it;
  - forcing a door works on the doors the original lets you force; on the deeper levels a keyhole or a button runs its own mechanism and is no longer forced open;
  - when a companion offers to join a full party, the story moves on when you choose who leaves (or cancel), as in the original;
  - a member who leaves the party drops their items on the squares the original uses (east and west were swapped);
  - a monster's hit flash ends the pause after its attack, as the original's single countdown does.
- **A saved game in the original's format** now holds each member's current Armor Class, their invisibility and similar states, poison, paralysis and Slow Poison with their timers, and the spells' expiry times.
- **Horizon (the autoplayer)** digs out a quest item buried under other items on the floor, waits for a fetch before walking on, and no longer puts an item it just took from a niche straight back.
- Games started with this version follow the new rules. Recordings made before keep the behaviour they were recorded with, so they still replay exactly. The single simulation clock is unchanged.

## 0.214.0 — Dev95SQ-Candidate214 (not published)
- A monster's poisonous or paralysing attacks now strike once per attack sequence, as in the original: after all its attacks, and only when they did damage, the member makes one saving throw for each effect. It used to be one per hit.
- A saved game in the original's format now holds each member's current Armor Class (a joined companion's or a re-equipped member's value used to stay as it was).
- Internal: the game's program is found by what it is, not by its file name, and the number of levels comes from your game files. Your game files and recordings load and replay as before.
- It still plays through Level 9. Games started with this version follow the new rule; recordings made before keep the behaviour they were recorded with, so they still replay exactly. The single simulation clock is unchanged.

## 0.213.0 — Dev95SP-Candidate213 (preview)
**Since 0.208.0** (the last published release; 0.209.0 to 0.212.0 were not published, and their entries below give the details):
- **Levels 7, 8 and 9 are open.** The drow levels and the level below them are certified against the original and playable: it now plays through Level 9.
- **The encounters show who you meet**, drawn as the original draws them from your game files, with the dialogue in the original's text area.
- **More of the original's rules:** a monster can save for half against a Fireball; a missile that lands on the party rolls its damage before it picks its target; a dead member is no longer poisoned; the level's monster placements, monster moves and the ambient sounds keep the original's order and timing; the squares that steal an item take the one the original takes; a trap's magic missile flies out of the wall it starts in.
- **New Enhanced options:** *Thieves search every slot* (the original's own slip is kept in Authentic play) and three companion options (sex as the story names it, abilities in their places, class from the bones).
- **Loading and saving:** a game folder zipped with its setup program first loads; saving to the original's format works with restored items in the pack.
- **Horizon (the autoplayer)** keeps track of the game's quests: it brings what an encounter asks for back in one trip, takes the quest companion along, gathers and places the items a special quest asks for, and finds its way through levels split into parts and past doors only a key opens.
- Recordings made with earlier versions keep the behaviour they were recorded with, so they still replay exactly. The single simulation clock is unchanged.

**In this release:**
- Level 9 is open: the certified campaign has played it through to the way down to Level 10.
- Horizon finds the way off a level whose stairs lie behind doors no switch opens: it walks back across the level to the keyhole the way needs, keeps the key in hand until it has used it, and then takes the way down.
- Horizon waits for its own missile to pass before it steps into its path, and lets a hurt party rest before walking on to a quest.

## 0.212.0 — Dev95SO-Candidate212 (preview)
- When a level places a new monster, it now does so at the moment the party's step makes it due, after the monsters that moved by then, as in the original. The new monster's hit points are rolled where the original rolls them.
- A magic missile that a trap fires from inside a wall now flies out along the corridor until it meets a wall, as in the original. It used to strike the wall it started in.
- Horizon (the autoplayer) keeps one list of the game's quests: what an encounter asks for, whom it wants to see again, and each level's special quest. It takes a quest companion along (when the party is full, the weakest companion no quest needs leaves; the characters you created stay), brings what is asked for back in one trip, and stops to have a fallen member raised on the way.
- Horizon gathers the items a special quest asks for and drops or places them, and knows when a level is split into parts joined only by stairs or a teleporter.
- Horizon no longer picks up an item behind the party without turning to it first, no longer uses a door switch that would change nothing, and no longer orders a group attack that would fire a launcher.
- It still plays through Level 8. Games started with this version follow the new rules; recordings made before keep the behaviour they were recorded with, so they still replay exactly. The single simulation clock is unchanged.

## 0.211.0 — Dev95SN-Candidate211 (preview)
- Levels 7 and 8 are open: the drow levels are certified against the original and playable. It now plays through Level 8.
- A monster struck by a Fireball (or another spell that allows it) can save for half damage, as in the original.
- A spear or other missile that lands on the party rolls its damage before it picks the member it hits, as in the original.
- The ambient sounds keep their timing when the party takes the stairs.
- When a level places a new monster, it does so after the monsters have moved that tick, and monsters move in the original's order. A monster that steps onto the spot first now blocks the new one, as in the original.
- The squares that steal a small item from the party now take the item the original takes and put it where the original puts it (in a wall niche, not on the floor). The original's own slip is kept: one roll out of 27 starts past the last slot and never searches it. New Enhanced option *Thieves search every slot* (Bug fixes) fixes that.
- Horizon can carry an item back to the encounter that asked for it, and does the special quests of the levels on the way.
- Games started with this version follow the new rules; recordings made before keep the behaviour they were recorded with, so they still replay exactly. The single simulation clock is unchanged.

## 0.210.0 — Dev95SM-Candidate210 (preview)
- A game folder zipped with its setup program first now loads. The game's main program is found by what it is, not by its file name or its place in the ZIP.
- The start screen no longer names one game: "Load your original game data (a ZIP of the game folder)" and "Drop your game ZIP here".
- Saving to the original's save format no longer fails when the party carries a restored scroll or the quest prize of the restored ending. The original game has no record for those items, so the save leaves them out; they stay in your DeepCrawlerForge game.
- A restored item that lies on top of other items can be picked up. It could not.
- It still plays through Level 6. The single simulation clock is unchanged, and the certified recording replays to the same results.

## 0.209.0 — Dev95SL-Candidate209 (preview)
- The encounters show who you meet. The injured dwarf, the dwarven cleric (with a companion raised from bones beside him) and the camp's greeter are drawn as the original draws them, read from your game files. The dialogue sits in the original's text area, and nothing (the timeline controls, the effect timers, the spell boxes) is drawn over it.
- A party member who dies no longer stays poisoned. In the original, death clears poison and paralysis, so there is no poison question at every rest and no poison message while the party sleeps. Games started with this version follow that rule; recordings made before keep the behaviour they were recorded with, so they still replay exactly.
- New Enhanced options for the companions. The original's own records stay the default in Authentic play.
  - *Companion sex as the story text names it* (Bug fixes, on by default): a companion takes the sex its own story gives it.
  - *Companion abilities in their places* (Bug fixes, on by default): a companion whose main ability is its lowest score has it exchanged into place, when the game's own rules allow the result.
  - *Companion class from the bones* (Restored content, on by default): a companion whose bones lie with an item of one class joins as that class, when it meets that class's requirements.
- A companion who replaces a party member picks up the dropped items without the long pause.
- A joined companion keeps its race in a save.
- It still plays through Level 6. The single simulation clock is unchanged.

## 0.208.0 — Dev95SK-Candidate208 (preview)
- A sharper picture. The game now fills its whole frame: the thin frame line no longer takes two pixels from it. In the window the picture is 640 pixels wide, exactly twice the original, so every pixel is exact, and *Pixelated* no longer has uneven columns.
- The *Sharp* scaler is shown pixel for pixel at any display scaling (125 %, 150 %, 200 %), also in fullscreen. At 150 % the browser used to soften the fullscreen picture once more.
- The page no longer carries the developer's DOS comparison tools: about 200 KB of validator, trace and audit code that only the development workspace uses. The game plays exactly as before: the certified recording replays to the same results, and the stripped page and the full development page stay identical step for step.
- The game itself is unchanged: it still plays through Level 6. (Thanks for the question.)

## 0.207.0 — Dev95SJ-Candidate207 (preview)
- The preview now plays through Level 6, the last level of the dwarven ruins. The certified campaign continues from the Level 6 arrival to the Level 7 arrival (turn 12521).
- Spells you cast at monsters hit or miss as the original rolls them, and they fly on the same timer as arrows and thrown items.
- Monsters use their spells as the original lets them: also right in front of the party, and only when they face the party within range with a clear line.
- A monster's ice storm strikes each party member as in the original, and its neighbouring blocks too.
- Darts and other items from traps start where the original puts them.
- Stoneskin works as in the original: it stops monsters' blows only, and Dispel Magic leaves it on. These rules change what earlier recordings compute, so this release's certified timeline starts at the Level 6 arrival. The history before it is certified on 0.206.0.
- Enhanced:
  - *Balanced Stoneskin* (Extended content, off by default) makes Stoneskin wear off after a while, blocks recasting while it lasts, ends it when you rest and lets Dispel Magic remove it.
  - *Area spell saves count* (Bug fixes, on by default): in the original every member takes half damage from an area spell, whatever the saving throw. With the fix, a member who fails the save takes all of it.
- The campaign runner finds Level 6's way down by itself: shelf walls, a key in a niche, three keyholes in turn. It rests and recovers before walking on, and it no longer walks into its own spells.
- The single simulation clock is unchanged.

## 0.206.0 — Dev95SI-Candidate206 (preview)
- The preview now plays through Level 5, the first two levels of the dwarven ruins. The certified timeline runs from Level 1, turn 0, to the Level 6 arrival (turn 10369) and replays exactly from its start.
- The game is shown as it was on the original monitor: the 320x200 picture is stretched to 4:3 (320x240), and a sharp scaler keeps every pixel crisp at any window size. The game bar has two choices: *Original monitor (4:3)* or *Square pixels*, and *Sharp* or *Pixelated*. Clicks land where they did. (Thanks for the feedback.)
- The Inventory page and the party panels are drawn as the original draws them: the arrow count in the quiver sits where the original prints it (it was a little high), the name, the condition line, the hit point and food bars and their colours, the panels' hand boxes and frames. Members five and six now have their panels, the colours follow the level's palette, and companions show their own faces.
- The encounters of the dwarven ruins play as in the original, checked step by step against DOS: the companions who join (and the slot they take, with their own class, levels and experience), the dwarven cleric's healing and resurrection, the dwarves' camp. When the party is full, the join text comes first and the companion takes the place of the member you choose.
- Monsters on a level you return to move as the original moves them; a fall through a pit keeps the direction you face; resting is silent, as in the original.
- The sounds and the screen of a teleporter step match the original in every frame; a keyhole's sounds match too.
- The campaign runner answers encounters, does each level's special quest (and walks back to an open one), keeps out of closed traps, rests and recovers when hurt, keeps a poisoned member alive with spells and potions until a cure, opens locked ways with keys, levers and plates, leaves neutral monsters alone and finishes forced doors.
- Enhanced: a companion who replaces a party member picks up the member's items (Quality of life, on by default); the dwarven cleric's heal cures the whole party (Extended content, on by default).
- Saved timelines are much smaller (the long certified timeline went from 99 MB to under 10 MB); older timelines still load.
- The answer to the manual's question is stored as a token, so no word of the manual is in a timeline. The development tools no longer carry addresses of the original program.
- The single simulation clock is unchanged.

## 0.205.0 — Dev95SH-Candidate205 (preview)
- Fights follow the original's rules more closely:
  - arrows, thrown items and spells hit or miss as the original rolls them;
  - multi-class characters no longer always hit;
  - clerics and paladins holding a holy symbol turn undead automatically, as in the original;
  - when a monster hits the party, the game pauses for a moment, as the original does (Enhanced has a bug fix that removes the pause; it is on by default).
- The first time you take certain stairs down, the game asks for a word from the manual, as the original does. Enhanced can enter it for you (off by default).
- Wandering monsters come back on the levels where the original brings them back, at the same moments.
- When the whole party has fallen, the game is over, as in the original, with a button to rewind. Enhanced also ends the game when no one is left conscious (a bug fix, on by default).
- The bug-fix choices are part of your game: a saved game or timeline plays back the same whatever your current settings.
- Below the screen (Enhanced): which levels' special quests you have finished, and how much of each level you have explored.
- The campaign runner:
  - can be told to play to the start of a level (walking back to it if you are past it) or to the end of the game;
  - stops at once when you take over;
  - avoids fights it cannot win, puts on armour and shields it finds, and does not rest next to monsters.
- The history menu lists the start of each level.
- The Enhanced menu at the start shows every option's full description: long lists are split into pages, and a long text continues with Tab or a click. The DeepCrawlerForge title after the studio intro stays on screen a little longer.
- The Enhanced menu has a new category, Extended content, for options that build on the original design. Its options (the cleric rests at story events; the drow patrol keeps the eggs it takes as a bribe, so they can be won back) and three new encounter bug fixes apply to the encounters of later levels (beyond this preview), which now follow the original more closely.
- Because the fight rules changed, the certified timeline is rebuilt from the start of the game. This preview's certified timeline runs from Level 1, turn 0, to the Level 4 arrival (turn 6348) and replays exactly from its start. This preview plays through the end of Level 3.
- The single simulation clock is unchanged.

## 0.202.0 — Dev95SG-Candidate202 (preview)
- Two things the original game does in the background every moment now happen here too:
  - about every second and a half, every monster on the level gets a small random change to how it is drawn;
  - on the first levels, distant dungeon sounds play near the party at random intervals.
  Both use the game's dice, so every later roll now follows the original exactly. Every value is read from your copy of the game.
- The campaign runner:
  - casts protection and attack spells only when a fight is dangerous;
  - shows the spellbook while it casts in live play;
  - no longer falls back and forth through the Level-2 pits;
  - tries levers when it is stuck;
  - waits instead of stepping into its own arrow;
  - stops pulling a lever back and forth while holding an item.
  - no longer walks back and forth between a lever and a far corridor on Level 2, and finds its way out of the pit pocket there;
  - waits for a monster to clear the way, or walks up and fights it, instead of giving up;
  - finishes Level 2 instead of wandering it for thousands of turns: teleport squares no longer count as unexplored, it understands the elevator (press the button twice), and it no longer shuts itself in with door switches;
  - puts arrows into the quiver, and no longer prints a burst of bogus "taken" messages;
  - highlights the spell it is casting, and keeps its eye icon visible while the spellbook is open.
- The restored-scroll options no longer tell where the scroll is hidden.
  - It also plans about three times faster, so live play no longer slows down near the end of Level 1.
- Because the dice now follow the original more closely, the certified timeline is rebuilt again from Level 2. This preview's certified timeline runs from Level 2, turn 1121, to turn 2121 and replays exactly from its start.
- The single simulation clock is unchanged.

## 0.201.0 — Dev95SF-Candidate201 (preview)
- Monster timing now matches the original game to the tick, also while arrows and thrown items are in the air:
  - a monster acts only once its moment has passed, not on it;
  - a flying item checks for a hit again whenever a monster or the party moves;
  - monsters and flying items take their turns in time order within each quarter second.
- A monster turning on the spot now makes its footstep sound, as in the original. The rattle you hear at the start of a new game is the kobolds nearby: the sound is loud when they are close and fades as they walk away.
- The campaign runner arms the back row with the party's bows and slings and shoots, opens doors deeper into a level, eats a ration when it still adds food, and leaves spare items next to stairs so they are easy to find again.
- Because monster timing changed, the certified timeline is being rebuilt from Level 2. This preview's certified timeline runs from Level 2, turn 1121, to turn 1179 and replays exactly from its start.
- The provenance notice now describes how the original program is used during development and at runtime.
- The single simulation clock is unchanged.

## 0.200.0 — Dev95SE-Candidate200 (preview)
- The campaign runner goes down the Level-3 stairs and reaches Level 4.
- Two details now match the original game:
  - moving the party wakes monsters the way the original does, also after stairs and teleporters;
  - a trap that places a monster finishes the rest of its work (on Level 4, walls change) in the same step.
- The runner keeps its distance from monsters whose touch poisons or paralyses when it has something to shoot, will not rest while someone is poisoned and nothing can cure it, and leaves an item on the Level-1 pressure plate so the door stays open.
- The engine no longer contains any byte pattern of the original program: everything it reads is found by decoding your copy of the game. The provenance notice is updated accordingly.
- The certified timeline continues to Level 4, turn 6151, and replays exactly from its start.
- The single simulation clock is unchanged.

## 0.199.0 — Dev95SD-Candidate199 (preview)
- The campaign runner goes down to Level 3 and completes its special quest. It places the four blue gems in the eye slots until the eyes turn purple, then takes all four back, and the level rewards the party.
- Three details now match the original game:
  - a level the party has never visited loads fresh from the game files, even when the save file holds an old copy of it;
  - the monster clean-up on a level counts the party's steps, not time;
  - a wall clicked with nothing on the mouse cursor sees an empty hand, not a character's weapon.
- The certified timeline continues to Level 3, turn 5936, and replays exactly from its start.
- The single simulation clock is unchanged.

## 0.198.0 — Dev95SC-Candidate198 (preview)
- Taking an item from a wall niche that has a script now runs that script, as in the original game.
- On Level 2 the campaign runner uses all four dagger carvings and completes the level's special quest. It also clears a doorway held by two skeletons, and it puts away an item it does not need before pulling a lever.
- The certified timeline continues to turn 3582. The stairs down to Level 3 are not reached yet.
- The engine now reads the original program by decoded instructions instead of byte patterns. Every value it reads is unchanged.
- The single simulation clock is unchanged.

## 0.196.0 — Dev95SA-Candidate196 (preview)
- The campaign runner now opens doors that take a moment to open, such as stuck doors that must be forced, and waits for them instead of giving up.
- On Level 2 the runner forces four stuck doors, takes the Silver Key from its niche and opens the second lock, and places daggers in three of the four dagger carvings. The certified timeline continues to turn 2065.
- Three details now match the original game:
  - some stuck doors could not be clicked;
  - spinners turned the party to a fixed direction instead of turning it relative to its facing;
  - an arrow put into a non-empty quiver did not become the first one.
- The single simulation clock is unchanged.

## 0.195.0 — Dev95RZ-Candidate195 (preview)
- Horizon stops at a certified Level-2 regional dead end instead of cycling through pits and resting without progress.
- The certified timeline continues to turn 1553. The dagger-sensitive wall route remains under investigation.
- Game rules and the single simulation clock are unchanged.

## 0.194.0 — Dev95RY-Candidate194 (preview)
- The campaign runner's Level-2 key solution is now checked step by step against the original game running under emulation: the throw onto the pressure plate, the walk past the pit, and the key in the lock.
- Saves exported from DeepCrawlerForge now keep the current level's changes when loaded in the original game. Opened doors and closed pits no longer revert.
- Runner fix: right after opening a lock, it no longer lifts and puts back a lock pick endlessly.
- Game rules unchanged.

## 0.193.0 — Dev95RX-Candidate193 (preview)
- The campaign runner gets past the Level-2 lock: it keeps the pit shut with an item thrown onto the pressure plate, fetches the Silver Key from its niche and opens the locked door.
- The runner plans in a background worker, so the view stays smooth while it plays.
- Runner fixes: no casting during a rest, no endless stair walking when both levels are explored, climbing out of a pit's landing area by the ladder.
- Game rules unchanged.

## 0.192.0 — Dev95RW-Candidate192 (preview)

- Wands work: right-click a wand in a hand. Each use takes a charge; the Wand of Slivias pushes monsters back. As in the original, a wand's missile spells hit with the holder's level; the new Enhanced bug fix "Wand spells at the wand's level" (on by default) uses the wand's.
- Potions work, and identified items show their full original names ("Potion of Healing", "Wand of Lightning", "Staff +2"). As in the original the Potion of Speed does nothing; the new Enhanced bug fix "Potion of Speed works" (on by default) hastes the drinker.
- Cone of Cold hits the original's squares (one ahead, three at two, three at three).
- Distant sounds are heard within the same moment, as in the original; door and monster attack sounds use the original's volume at the party.
- Messages: "casts" uses the original spell names; a poisoned character shows "is poisoned!".

## 0.191.0 — Dev95RV-Candidate191 (preview)

- Fireball, Ice Storm and Flame Strike hit every monster in the square they land in, and no longer the squares around it, as in the original.
- Hold Person and Hold Monster try to hold every monster in the square they land in, as in the original.
- Monster steps and distant sounds are heard one sound late, as in the original. In Enhanced mode the new bug fix "Positional sounds on time" (on by default) plays each at once.

## 0.190.0 — Dev95RU-Candidate190 (preview)

- The intro plays its original music and its scene sound effects. The original intro uses its own sound bank, which DCF had not been playing.
- AdLib sound comes from the original sound driver found in your game files, played through a new OPL2 (AdLib chip) synthesizer. Checked against the original write by write.
- The main menu is silent, as in the original; the intro music no longer continues into it.

## 0.189.0 — Dev95RT-Candidate189 (preview)

- The Read Magic scroll now lies in the hidden Level 5 room, which holds four restored scrolls: Burning Hands, Stinking Cloud, Cloudkill and Read Magic.
- The hidden room's wall opens when any of those four is switched on (Enhanced mode, Restored content). With all four off it stays solid, as in the original.
- Knock stays on Level 2. Protection from Lightning has no scroll; clerics pray for it.

## 0.188.0 — Dev95RS-Candidate188 (preview)

- Spells are now matched to the original's spell records by what the records contain, not by their names. Every spell behaves exactly as before.
- Wands point to the right spells through the original's wand table (Frost casts Cone of Cold, Curing casts Cure Serious Wounds). Using wands is still to come.
- Restored spells in Enhanced mode (Restored content, one switch per spell): Knock, Protection from Lightning, Stinking Cloud, Cloudkill and Read Magic. The original never finished them; Authentic mode keeps them unfinished.
- Their scrolls: Read Magic on Level 1, Knock on Level 2, Stinking Cloud and Cloudkill in the hidden Level 5 room.
- The Burning Hands scroll can be found again (it was disappearing when the level was entered).

## 0.187.0 — Dev95RR-Candidate187 (preview)

- Starting a new party right after quitting to the main menu no longer stops with "unstubbed INT 21h/AH=41". A mouse move at the wrong moment could make the original pick its Load game row; your input now waits until the original has left its main menu.
- AUTOROLL appears once the portrait is chosen, together with the RE-ROLL / MODIFY buttons.
- The Horizon eye stays visible while an inventory is open.
- Horizon (the automatic explorer):
  - keeps the Spellbook and Holy Symbol in the casters' hands, so the Mage and the Cleric/Paladin can cast;
  - uses the least useful item (for example a Rock) to hold a floor plate, never a casting implement;
  - no longer opens and closes the same doors or presses do-nothing buttons over and over;
  - fights a monster it keeps circling next to;
  - heals badly wounded members, casts protection before a close fight and casts attack spells at monsters in line.
- Timed spells that run out now replay exactly as they were played.

## 0.186.0 — Dev95RQ-Candidate186 (preview)

- Clicking a plain wall no longer "forces" a door that is not there (a doorway could appear in the wall). Checked against the DOS original, which does nothing there.
- Horizon (the automatic explorer):
  - no longer freezes after casting at an enemy while its own spell is still in the air;
  - waits for a spell to finish before casting the next one;
  - fights a monster that blocks its way instead of stepping back and forth;
  - handles running out of food: no resting while starving, it ends the rest at the starving prompt.
- Horizon plans about twice as fast.
- Autosave writes only what changed since the last save.

## 0.185.0 — Dev95RP-Candidate185 (preview)

- Floor plates work as in the original: the door a plate opens closes again when you step off it, unless you leave an item on the plate.
- Clicking into an open doorway no longer counts as an attempt to break the door open.
- Horizon (the automatic explorer):
  - no longer gets stuck walking back into a pit or shuttling between two squares;
  - remembers the squares you already explored when you start it mid-game;
  - eats rations before the party starves;
  - puts arrows in the quiver and readies throwing weapons;
  - dismisses the "rested" summary before moving on;
  - leaves an item on a floor plate so the door it opens stays open.
- Arrows you pick up with the Enhanced quick pick-up go straight into the quiver.
- Autosave does less work on long games.

## 0.184.0 — Dev95RO-Candidate184 (preview)

- Character creation: Smart and Random parties are created in a few seconds and shown straight in the original party screen, where you can rename characters (or delete, replace and modify them as usual).
- Autoroll now sits beside the stats: pick the stat to maximise (or the total) and press AUTOROLL.
- The mouse is much smoother during character creation.
- Load Game uses the original menu look.
- Quitting to the main menu from Camp no longer leaves the timeline bar on screen.
- Horizon (the automatic explorer) casts spells, stops walking into its own thrown daggers and keeps its controls visible.
- Replays of long games now match what happened when you played.

## 0.183.0 — Dev95RN-Candidate183

- Doors: while a door opens, you see the monsters and items behind it through the opening, and through the gaps of a closed barred door, as the original draws them (checked pixel for pixel against the DOS original). Nothing can be hit or picked up through a door that is not open.
- Monsters keep the original game's timing, and the monster types that do so in the original now attack right after stepping next to you.
- Some creatures no longer take up a whole square, as in the original.
- Long games stay fast: the saved timeline is many times smaller and autosave no longer pauses the game.

## 0.182.0 — Dev95RM-Candidate182 — first public preview

- First public build. Play Authentic or Enhanced with your own *Eye of the Beholder* DOS files; nothing from the game is included.
- Playable to level 2. Level 1 is certified against the original game running in a DOS emulator; level 2 is still being certified (see `docs/CERTIFICATION.md`).
- The original intro, main menu, setup program and character creation run from your own game files and match the DOS version.
- Enhanced: Smart and Random parties get generated names you can edit; autoroll can be turned off in the Enhanced features menu.
- Armor Class follows the original game's calculation, checked against the DOS original.
- Monsters use the original game's own record fields: their Armor Class, to-hit number and hit points match the DOS original.
- Loading a saved position restores exactly what was saved.
- Game archives are read more flexibly (any folder depth, whole-folder zips), and missing files are listed.
- Touch controls for setup and character creation.
- An Archawk Games intro plays when the page opens. Click, tap or press a key to skip it; it is off when your system asks for reduced motion.
