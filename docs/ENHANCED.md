# Enhanced features

DeepCrawlerForge has two profiles. **Authentic** plays the original game exactly: its screen, rules, timing, input and its
bugs. **Enhanced** keeps the same original game underneath and adds options on top. This page lists every Enhanced option and
explains what it changes, and for the bug fixes, what the original does and what the fix does instead.

This page is kept current with every release: each option in the Enhanced menu appears here, with its default, and every
release is checked against the menu before it is published.

## How the options work

- The Enhanced menu on the start screen groups the options into five categories (Quality of life, Bug fixes, Restored
  content, Extended content, Tools & automation). Each option can be switched on or off on its own, and each category can be
  switched as a whole. The default shown below is what a new Enhanced game starts with.
- **Authentic never uses any of them.** Every original behaviour described below is what Authentic plays.
- **Options that change the game's rules are part of the game.** A bug fix, a restored spell or an extended rule is stored in
  the game's state when the game starts or when you change it, and the change is an event on the timeline. A saved game or a
  timeline replays the same way whatever your current settings are. Display and convenience options (the automap, the HP
  display, the keyboard) do not touch the game's state.
- **How the original's behaviour is known.** Each bug fix describes a behaviour of the original DOS program that was
  reproduced in the original running in an emulator and read from its own code. DeepCrawlerForge plays the original
  behaviour by default (and always in Authentic); the fix is offered on top. Nothing from the original game is shipped: every
  rule is read from the game files you provide, when the game starts.
- **Menu titles.** The in-game Enhancements menu has one row per option, its state box at the right; an option whose name is
  longer than the row allows is shown there by a short menu title (the Option keys table lists them). The full name is the one
  used on the start screen and in this document.

## Quality of life

| Option | Default | What it does |
|---|---|---|
| Automap + autorun | On | A full automap and a small map below the screen, built only from squares the party has visited. Click a known square to see the way there, confirm, and the party walks it over known safe squares and through ordinary button doors. Autorun stops at a fight, at your input, at a blockage or where the map ends. When the campaign runner is on and autorun cannot reach the square (a door it cannot open, or a way that leads through another level), the map offers the runner's route instead: it draws the way on this level and asks HORIZON ROUTE THERE?, with the steps and doors, or the levels it passes through. The route is offered only when the runner can walk every level of it. Confirm, and the runner walks there through stairs and other level changes, fighting when it must, and stops on the square. If it finds no way after all, it stops and says so. When autorun itself stops short of the square (the way changed under it, for example a door a pressure plate holds, or a door it cannot work), the map opens again with the runner's route to that square, one click to go on. The map can also show the other levels the party has reached: PageUp and PageDown, or the arrows beside the level's number under the map's X, switch between them (the party's arrow shows only on its own level). With the campaign runner on, click a known square on another level and the map offers the runner's route there (HORIZON ROUTE TO LEVEL n?, with the levels it passes), checked on every level including the last one; confirm, and the runner takes the party there. The small map in the view's corner has a tab on its edge: click it to slide the map away, and again to bring it back (remembered in your browser). |
| Timeline | On | Step backwards and forwards through your game, replay it, and branch from any earlier point. Every action is recorded, and the same actions always give the same result. |
| Enemy HP | On | Each visible monster's hit points above it, as bars or numbers to match the party's display. |
| Turn-based mode | On | The live/turn-based switch (Space). Turn-based: the world waits for your action. Live: as in the original, the world moves on every 250 ms. Both are the same turn system, so the same inputs give the same game either way. |
| Attack All | On | A button below the movement arrows (and Tab): every ready front-row hand attacks; back-row members with a melee weapon step forward to attack and the formation is restored; then the ranged attacks. |
| Modern keyboard | On | W/S forward and back, A/F strafe, Q/E turn (the arrows still work), F1-F6 select a character, Shift+W/A/S/D move the hand and inventory focus, G pick up/place/swap, Shift+G Smart pickup, Backspace drop, U use, T throw, M manipulate, Tab Attack All, \` automap, Space live/turn-based, Enter casts the highlighted spell, P items/stats. |
| Smart pickup | On | Shift+G puts the floor item into the first free pack slot of the character whose inventory is open (or the selected one). With a full pack nothing happens. |
| Mobile input | Off | Shows the switch for the touch input mode. |
| Buff refresh | On | Casting a timed blessing (Bless, Aid and the like) again while it is still active uses the prepared spell and renews its time, without repeating its one-time effects. Switched off, the second cast is refused and the spell stays prepared. The original uses up the spell and renews nothing. |
| Door auto-wait | On | While a door is opening or closing, the game waits for it with ordinary 250 ms waits, so you do not have to. |
| Direct HP toggle | On | Switch between hit-point bars and numbers directly. |
| Level-up summary | On | When a member gains a level, a page in the game's own frame shows each class and its new level, the hit points gained and the spell slots added at each rank. With several members, More turns to the next one; Close dismisses it; on the last page Memorize opens the spell screen. The game's own message still appears; nothing in the game changes. |
| Thrown auto-pickup | On | Items the party threw or fired are picked up again when the party walks onto them. An arrow or other missile that goes back into a quiver briefly opens that character's inventory, so you see where it went. |
| Effect timers | On | The time left on active spells and conditions, shown on the portraits. A spell state with no end of its own (such as invisibility) shows a full ring; paralysis shows the time it has left. |
| Reroll to targets | On | In character creation, click ability names (or TOTAL below them) to mark targets. With targets marked, the program's own Reroll button (or its key) rolls on quickly, visibly, until every marked value is at least as good as before the click and one is better, and stops there; press Reroll again to improve further. At most 400 rerolls a click; every roll is the program's own. With no target marked, Reroll is the original's single roll. |
| Party names: rename | On | In character creation, click a name to rename the character. |
| Auto-enter copy-protection word | Off | The original asks for a word from its manual on the first way down to Level 2 and to Level 7. DeepCrawlerForge shows the word below the screen to click or type; with this on it is entered for you. The check still runs as in the original, so the game is unchanged. |
| Special quest tracker | On | Below the screen: which levels' special quests are done (read from the levels' own programs). |
| Exploration status | On | Below the screen: how much of each visited level the party has seen. |
| Cleric rested notice | On | A message when the cleric in the dwarves' camp is ready to serve again after his service was used. |
| Companion takes the dropped items | On | When a companion takes a member's place, it picks up the dropped member's items, wields the best weapon, wears what improves its armour and packs the rest; what does not fit stays on the floor. Each move is an ordinary action on the timeline. |
| Quick stone portals | Off | The stone portal's opening sequence plays quickly. Off, it takes as long as in the original (its delays count the game's clock). |

## Bug fixes

All bug fixes are on in a new Enhanced game.

| Option | In the original | With the fix |
|---|---|---|
| Target-abort fix | Cancelling a spell's target selection loses the prepared spell. | The spell stays prepared. |
| Dead char removal | The last living member can be removed from the party, and play goes on with nobody alive. | The last living member cannot be removed. |
| Rest food fix | The food a rest should use up is never taken: the check meant to spare a member who wears the sustenance ring is wired so that the whole rest drain never runs. | Resting uses food at the rate and in the amounts the game's own data sets, for every member the original's check does not spare: a member wearing the sustenance ring in a ring slot keeps its food (the check's own answer, confirmed against the original program). A game started before Candidate220 keeps its earlier rest, which used everyone's food. |
| HP overflow fix | Hit points are stored in a byte that holds at most 127: a character healed or levelled above that wraps around to a negative value and dies. | Hit points above 127 are kept. |
| Sustenance ring | A worn sustenance ring does not stop the party getting hungry. | A member wearing it in a ring slot does not get hungry while the party walks (and, with the Rest food fix, while it rests). The wearer is found by the original's own rest check. Before Candidate220 the fix looked for the ring by a name no item carries and spared no one; a game started before keeps that. |
| The first belt slot takes belt items only | The first of the three belt slots takes any item, a body armour included (the two below it take only belt items). | The first belt slot takes what the other two take. |
| Dead-action fix | A dead or unconscious member still counts for the party's abilities, for example a dead thief still picks locks. | Only members who are up count. |
| Positional sounds on time | A sound with a place in the dungeon (a monster's step, a distant door) is held back and played with the next such sound or at the end of the game loop's pass. | Each plays at once. |
| Wand spells at the wand's level | A wand's spell (a magic missile, a fireball, a lightning bolt) takes the wand's power level only while it is cast, then hits with the wielder's own level. | The spell keeps the wand's level. |
| Potion of Speed works | The potion only tells the drinker it feels fast. | The drinker is hasted, as by the Haste spell. |
| Presentation freezes fix | While some presentations play (a visible monster's melee attack, among others) the game's single main loop stops, but its clock runs on: nothing moves and no input is read, then every timer that fell due fires at once. | The presentation plays and the world and party go on. |
| End the game when no one is conscious | The game ends only when a character dies, and monsters attack only conscious characters, so a party that is all unconscious lies there for ever. | The game ends as soon as nobody is conscious. |
| Declined bones keep the cleric's service | Bringing bones to the cleric in the dwarves' camp and then declining the raised companion loses both the bones and the cleric's service, because both are taken before the question. | Declining keeps the bones and the service. |
| Items on the cursor count for encounters | When an encounter asks whether the party has an item (a potion, an egg, bones), only the packs are searched. | An item held on the cursor counts too. |
| Companion names as in the story text | One companion's character record spells its name differently from the story text. | The companion takes the story's spelling when it joins. |
| Area spell saves count | Against a monster's area spell every member takes half damage, whether the saving throw succeeds or not. | A member who saves takes half; one who fails takes all of it. |
| Companion sex as the story text names it | One companion's record has the other sex than its story names. | The companion takes the sex its story names. |
| Companion abilities in their places | One companion's class requires an ability in which it has its lowest score. | That score is exchanged with its highest other score, within the original's rules for a valid character. |
| Thieves search every slot | A level script that steals a small item starts at a random slot, and its highest start lies past the last slot, so the last ring slot is never reached. | Every slot can be searched. |
| Large monsters cast from the front | A monster that fills its whole square casts its spell from the square's north-west quarter, so one facing south or east sends it a step later than one facing north or west. | It casts from the front of its square, whichever way it faces. |
| Items appear on a full item table | When every item record is in use (a long game with many traps and kills), new items (monster loot, items made by traps and scripts) are not created, so later loot is lost. | They are created. A save exported for the original game keeps the party's items first and leaves extra floor items out. |
| Enchanted items glow under Detect Magic | Some items that the game names with a plus (a +1 rock, a +4 dart) are not marked as magic in the item file, so they do not glow under Detect Magic, although their bonus counts. | They glow. |
| Magic weapons add their bonus to hit | The hit roll adds a weapon's magic bonus only for three item types (two kinds of sword among them, no missile), in melee and when something is thrown or fired: a magic axe, dagger, mace or halberd, and a magic arrow or dart, hit no better than plain ones (their bonus still adds to the damage). The magic bonus of the bow or sling that fires a missile is never used. | As in the second edition's rules: every magic weapon adds its bonus to the hit roll, in melee and thrown or fired, and so does the launcher that fired a missile. Damage is unchanged. |
| Multiclass saves use the best class | A character with two or three classes makes every saving throw as its first class, at its first class's level: a fighter/cleric saves as a fighter even where a cleric's save is better. | It saves with the best of its classes, each at its own level, with the same single roll. |

## Restored content

Content that exists in the game's files but cannot be reached or does not work in the original.

| Option | Default | What it does |
|---|---|---|
| Burning Hands | On | A Burning Hands scroll at a hidden place in the dungeon. |
| Restored ending | On | The ending the game's files hold but never play. The end monster, killed on its trap, gives its experience and leaves a gem that the original references but never places; the region the original seals behind the party opens again. The party carries the gem via the portal network back to the hub, where it opens the one portal no other item opens, into a closed part of the second level; its ladder leads up to the dead end before the rubble of the dungeon's entrance. Facing the rubble there, the party sees the opening sequence of the intro play backwards (the rocks rise back into the roof and the entrance opens) with the intro's music, then the original's closing pages and, when every level special is done, its bonus page, and the end-of-game menu: save the game (DeepCrawlerForge's save, the timeline or the original game's save file), continue into the second game with the party (in a build that includes the second game), or return to the main menu. The same menu follows the original ending. |
| Read Magic | On | The unfinished Read Magic spell (it reads the party's wands), and its scroll at a hidden place. |
| Knock | On | The unfinished Knock spell (it opens the locked door or lock in front of the party), and its scroll beside the first mage scroll of its level. |
| Stinking Cloud | On | The empty Stinking Cloud spell (a lingering cloud that holds monsters), and its scroll at a hidden place. |
| Cloudkill | On | The empty Cloudkill spell (a lingering poison cloud), and its scroll at a hidden place. |
| Lightning protection | On | The empty cleric spell that guards against lightning: the caster takes no lightning damage while it lasts. |
| Companion class from the bones | On | A companion whose bones lie with an item that character creation gives to one class only, and who meets that class's requirements, joins as that class (one fighter's bones lie with a paladin's holy symbol). |
| Hub cheer | On | The hub's figure in a pose the original carries in its encounter picture sheet and never draws (the arms raised): on the page where the party hands over the item the hub asks for, the figure raises its arms, and the hub's kin in view cheer, raised and lowered by turns with the game clock, until the party leaves its square. A display option: it does not touch the game's state. |

## Extended content

Options that build on the original's design.

| Option | Default | What it does |
|---|---|---|
| Cleric rests at story events | On | The cleric in the dwarves' camp is ready to serve again when the prince returns and when the king is healed (the original renews him only when you walk away and come back). |
| Bribed patrol carries the eggs | On | The patrol keeps the eggs it takes as a bribe, and they fall where its leader dies (the original deletes them). |
| Cleric's heal cures the whole party | On | The healing of the cleric in the dwarves' camp cures poison and paralysis of every member (the original cures only the members it reaches before its healing runs out). |
| Balanced Stoneskin | Off | Stoneskin lasts ten minutes per caster level, cannot be cast again on a member who still has charges, ends when the party rests and can be dispelled. In the original its charges last until monsters knock them away, which, with no material cost and charges that survive rest, is close to permanent protection. Needed to carry Stoneskin into the second game. |
| Stash beyond the stone portals | On | When a stone portal opens you may step into a small room between its two ends and leave items there; they always follow you to your current level. The same stone opens either portal of the room. |

## Tools & automation

| Option | Default | What it does |
|---|---|---|
| Campaign seed | Off | Controls to choose or reuse the seed of a deterministic campaign. |
| Campaign runner | On | Hand the game to the runner (Horizon): it plays on, for example to the start of a level, and stops at once when you take over. Its moves are ordinary timeline actions, so they can be rewound like your own. While you play, it prepares in the background (in its own copy of the game, paced by the game's clock), so when you hand it the game or it enters a level it has prepared, its first move comes in seconds instead of about a minute. The eye at the top of the view shows it: sparkles turn around the eye while the runner prepares, and it flashes when the runner is ready. Click the eye while it sparkles and the runner starts by itself at the flash (click again to cancel). Once started, the runner plans in the background in most situations, including fights, traps, item drops and map walks, so the view keeps moving while it thinks. With the Rest food fix on, a rest costs food, and the runner rests only for what a rest buys: it rests for a member at or under half its hit points, or for spells once at least half of the party's prepared spells are spent and the food it carries (the members' own and the food in the packs) would stay at or above half a full stomach per member after the rest; it stops resting once the spells are back and nobody is at or under half, leaving the rest of the wounds to the healers' spells. Without the fix, rests cost no food and it rests as before. The runner sees the party's food as a whole: the members' own, the food in the packs, what a rest will cost, and the food spells. When someone is hungry and a food spell is ready, it casts the spell, which feeds everyone, before anyone eats a ration; a rest that is preparing a food spell counts as food on the way. When food runs short and nobody has a food spell prepared, it plans one for a caster who knows it and can cast it (holding the item that caster casts through), but only when that caster would rest anyway: committing a spell plan clears the caster's prepared spells, as the game's own camp does. On its way to another level it takes the stone portals when they make the way shorter by levels: those whose keys the party carries, and one whose key lies on the current level within reach (it fetches that key first, from the floor or from a wall niche). |
| Runner does special quests | On | The runner finishes each level's special quest when it can: it reads the quest from the level's own programs, tries the steps out in reversible probes and plays them with ordinary actions. It also walks back to a level it left with its quest open. When a step needs an item left on a pressure plate as a weight, it leaves the item the party can best spare (a spare of a common kind first), never the remains of a companion a cleric service could raise, a scroll a cleric of the party cannot yet pray for, or the only copy of a scroll a later mage may still need. |
| Use the latest rules in this game | On | A game started before some corrections of the original's rules (each checked against the original) takes them at your first action after you load it, and a message says how many were taken; switched on during a game, it takes them at once. The change is recorded on the timeline. Off: a game keeps the rules it was recorded with. A new game always has them all. Never used by the Campaign runner. |

## Option keys

For the build check and for reading saved settings, each option's key (and its short title in the in-game menu, where it has one):

| Key | Option | Menu title |
|---|---|---|
| `automap` | Automap + autorun |  |
| `timeline` | Timeline |  |
| `enemyHp` | Enemy HP |  |
| `turnBased` | Turn-based mode |  |
| `attackAll` | Attack All |  |
| `modernKeyboard` | Modern keyboard |  |
| `smartPickup` | Smart pickup |  |
| `showMobileInputToggle` | Mobile input |  |
| `fixDuplicateBuffCast` | Buff refresh |  |
| `autoWaitDoorMovement` | Door auto-wait |  |
| `directHpToggle` | Direct HP toggle |  |
| `levelUpDialog` | Level-up summary |  |
| `autoPickupLaunched` | Thrown auto-pickup |  |
| `effectTimers` | Effect timers |  |
| `chargenAutoroll` | Reroll to targets |  |
| `partyNameEdit` | Party names: rename |  |
| `autoEnterProtectionWord` | Auto-enter copy-protection word | Auto copy protection |
| `questTracker` | Special quest tracker |  |
| `explorationStatus` | Exploration status |  |
| `clericRestNotice` | Cleric rested notice |  |
| `companionTakesItems` | Companion takes the dropped items | Companion takes items |
| `quickStonePortals` | Quick stone portals |  |
| `fixSpellTargetAbort` | Target-abort fix |  |
| `fixZeroLivingRemoval` | Dead char removal |  |
| `fixRestFoodConsumption` | Rest food fix |  |
| `fixHpOverflow` | HP overflow fix |  |
| `fixSustenanceRing` | Sustenance ring |  |
| `fixDeadActions` | Dead-action fix |  |
| `fixDeferredPositionalSound` | Positional sounds on time | Sounds on time |
| `fixItemSpellLevel` | Wand spells at the wand's level | Wand spell level |
| `fixSpeedPotion` | Potion of Speed works |  |
| `fixPresentationFreezes` | Presentation freezes fix | Animation freeze fix |
| `fixUnconsciousDefeat` | End the game when no one is conscious | Unconscious defeat |
| `fixDeclinedBones` | Declined bones keep the cleric's service | Declined bones fix |
| `fixHeldItemCounts` | Items on the cursor count for encounters | Cursor items count |
| `fixCompanionNameSpelling` | Companion names as in the story text | Companion names |
| `fixAreaSpellSave` | Area spell saves count | Area spell saves |
| `fixCompanionSex` | Companion sex as the story text names it | Companion sex |
| `fixCompanionAbilities` | Companion abilities in their places | Companion abilities |
| `fixStealSmallItemSlots` | Thieves search every slot | Thieves search slots |
| `fixWholeCellCastStart` | Large monsters cast from the front | Large monster casts |
| `fixFullItemTable` | Items appear on a full item table | Full item table fix |
| `fixEnchantedGlow` | Enchanted items glow under Detect Magic | Enchanted glow |
| `fixMagicLauncherProjectileHit` | Magic weapons add their bonus to hit | Weapon hit bonus |
| `fixMulticlassSaves` | Multiclass saves use the best class | Multiclass saves |
| `fixFirstBeltSlot` | The first belt slot takes belt items only | First belt slot fix |
| `burningHands` | Burning Hands |  |
| `restoredEnding` | Restored ending |  |
| `restoreReadMagic` | Read Magic |  |
| `restoreKnock` | Knock |  |
| `restoreStinkingCloud` | Stinking Cloud |  |
| `restoreCloudkill` | Cloudkill |  |
| `restoreProtectLightning` | Lightning protection |  |
| `restoreCompanionClass` | Companion class from the bones | Companion class |
| `restoreHubCheer` | Hub cheer |  |
| `clericStoryRest` | Cleric rests at story events | Cleric story rests |
| `patrolCarriesEggs` | Bribed patrol carries the eggs | Patrol carries eggs |
| `clericCuresAll` | Cleric's heal cures the whole party | Cleric heals party |
| `balancedStoneskin` | Balanced Stoneskin |  |
| `portalStash` | Stash beyond the stone portals | Portal stash |
| `campaignSeed` | Campaign seed |  |
| `campaignRunner` | Campaign runner |  |
| `runnerSpecialQuests` | Runner does special quests | Runner quests |
| `adoptLatestRules` | Use the latest rules in this game | Use latest rules |
