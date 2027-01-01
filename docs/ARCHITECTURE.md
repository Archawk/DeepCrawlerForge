# Architecture

This is a technical overview of the DeepCrawlerForge engine as shipped in `index.html`.

## 1. One file, no build

The whole program is one self-contained HTML document: markup, styles and some 730 `<script>` blocks. There are no dependencies, bundlers, CDNs or network calls. The developers keep it as a folder with one file a script, sorted by what the scripts are about; a small program strings them together. Their order is part of the program: a later script may step into a function that an earlier one has given, and the page keeps a list of who stands in which function, in which order.

Both games run on one engine. Where the second game's program does something in another way, a module of its own answers instead of the first game's reading; the program that is mounted decides which one is asked. What was read from one game's files is never used for the other.

## 2. Zero embedding: runtime harvesting

Nothing from the original game is stored in the program. When you drop your ZIP:

1. The ZIP is read into an in-memory virtual file system (VFS). PAK archives are expanded into their member files.
2. **Structural discovery** finds the data the engine needs inside your executables and data files. It uses executable structure (MZ relocations, call and reference patterns, table shapes) instead of hard-coded offsets. Examples are UI chrome, fonts, the viewport rectangle, item and monster tables, spell and message text, trigger programs, sound drivers and the intro program.
3. Level files are compiled into runtime mazes, wall and decoration sets, and trigger programs.
4. When a discovery is ambiguous, the engine **fails closed**. It reports "unresolved" instead of guessing, and Authentic mode never shows a guessed value.

The practical rule for contributors and reviewers: no original byte, coordinate, colour, filename-to-content mapping, level/block/item/event mapping or observed timing may be written into the code as a constant.

## 3. Deterministic simulation

- **One authoritative gameplay clock.** The world advances in turns of 250 ms of game time. There are no other gameplay timers.
- **Live mode is not a second engine.** It injects ordinary *Wait* actions every 250 ms. Live and turn-based play of the same inputs give identical results.
- **One RNG root.** A campaign captures a single 16-bit source seed when it starts, and all later randomness is timeline state. Character generation and pre-game presentation use private copies and never consume gameplay randomness.
- **World hash.** A compact hash of the complete world state (level, position, facing, turn, clocks, party, monsters, items, flags, RNG) identifies every moment of a game.
- **Timeline.** Every action is journaled with sparse checkpoints and branches. Restores happen from checkpoints with zero replay, and replays must reproduce recorded hashes exactly.

## 4. Presentation

- The 320×200 screen is composited from harvested chrome and graphics, then scaled with pixel-exact rendering. Fullscreen changes only the presentation layer and never the simulation.
- The **openings** of both games are played by DeepCrawlerForge's own code. It reads from your start programs which pictures, texts and melodies come, where and when, and plays them by a clock of their own, apart from the game's clock and its random numbers.
- **Some of your program's own routines run in the page**, in a small interpreter: the sound drivers, and in the second game those that draw the play screen, the members' pages, the camp and the talks. They get what they need to know from DeepCrawlerForge and give back sounds or pictures, nothing else. The world, its rules, its clock and its random numbers are never theirs.
- **Sound and music (AdLib).** What the driver writes to the sound card goes to an OPL2 (AdLib chip) synthesizer written for DeepCrawlerForge, so music and effects are the original driver's own output. PC speaker and Tandy sound use a simpler renderer.

## 4a. Studio intro

When the page loads, a short intro (about 8 s) plays in its own full-screen overlay. First comes "Archawk Games presents", then a DeepCrawlerForge title card marked *unofficial fan project · bring your own game files*. It introduces the engine, not the game you load afterwards.

- It starts only after the engine has finished loading, so it runs smoothly. Until then the overlay is plain black.
- A click, tap or any key skips it. It is not shown at all when the system asks for reduced motion.
- It removes itself completely afterwards.
- It has no connection to the game: it doesn't read or change engine state, and it has no gameplay clock, timer or randomness.
- Its text is drawn as outlines, so it loads no font and makes no network requests.

## 5. Profiles

There are two ways to play, over one engine:

| Profile | Purpose |
|---|---|
| Authentic | The original's screen, rules and input only |
| Enhanced | The original's screen with optional features, each with a switch of its own |

Enhanced features that affect gameplay are recorded as timeline state. A replay therefore knows which rules were active.

## 6. Certification (development side)

Correctness is established by comparing with the original DOS programs, which run in development as **validators only**. What they show is evidence: it decides pass or fail, but it never becomes a value or a table of the engine. Single scenes, screens and rules are compared one by one, and for each game a whole game of the automatic player, from the new party to the ending, is laid beside the running original action by action ([CERTIFICATION.md](CERTIFICATION.md)).

This tooling, the ledger and the evidence are not part of the public repository.

## 7. The public edition

Two pages come out of the same source. The developers' page also holds their tools: the originals running beside the engine, the programs that compare the two, a view for looking into a level. The public page is built without them ([RELEASES.md](RELEASES.md)). Everything else on it is the same, script by script; before a release both pages play recorded games side by side and have to agree in every checksum and every decision of the automatic player.

- The whole page is in this repository as its own source, with all comments: [`source/DeepCrawlerForge.html`](../source/README.md).
- `index.html` is that page printed without the comments and the spacing of its scripts, so that it loads faster. Every token stays as it is and in its order, and the step that prints it proves that.
- A line under the game shows the copyright, the licence and an *unofficial fan project, not affiliated* disclaimer.
- `BUILD-INFO.json` holds the SHA-256 of both.

## 8. Known limits

- The browser/OS matrix is not fully verified yet; Chromium is the reference.
- Intro presentation parity with DOS is partial (see the status table in the README).
- Standard ZIP only (no ZIP64).
