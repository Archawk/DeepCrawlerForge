# DeepCrawlerForge

**An independently written browser engine for the original DOS game data of *Eye of the Beholder* and *Eye of the Beholder II*, both from 1991. Bring your own game files.**

DeepCrawlerForge is a single HTML file. Open it in a modern browser and give it a ZIP of your own game folder: the first game's, the second game's, or both. You play the original dungeon as a faithful **Authentic** recreation or with optional **Enhanced** quality-of-life features. A party that has finished the first game can go on into the second.

It includes **no game data**. Graphics, text, levels, fonts, sound and even the screen layout are read from your files, in your browser, every time the game starts. Nothing is uploaded.

> **DeepCrawlerForge 2.0.1** (released 2026-12-28). Both games are open from their first level to their ending. See [Certification status](#certification-status).

---

## Play

1. **Online:** open **https://archawk.github.io/DeepCrawlerForge/**
   **Offline:** download `index.html` from this repository (or the release ZIP) and open it in your browser.
2. ZIP the whole folder of your game (a sub-folder inside the ZIP is fine). With both games, make a ZIP for each, or one ZIP with both folders: the page then asks which game to start.
3. Drop the ZIP onto the page, or tap **Drop your game ZIP here**.
4. Choose **AUTHENTIC** or **ENHANCED** on the start screen.
5. Make a party and play. The second game's own menu also takes a party from the first game.

[docs/GETTING-STARTED.md](docs/GETTING-STARTED.md) covers the full steps, the files each game needs, the tested file sets and troubleshooting.

**Requirements:** a legally owned copy of one of the two DOS games, and a current desktop browser. Chromium-based browsers are the tested reference; Firefox, Safari and mobile browsers are expected to work but are not yet part of the verified matrix. On a phone it has been played on one device so far. No server, install or internet connection is needed once the page has loaded.

## Modes

| | Authentic | Enhanced | Game |
|---|---|---|---|
| Original 320×200 screen, rules and input | ✔ | ✔ | both |
| Automap / HUD map | – | ✔ | both |
| Turn-based mode (optional) | – | ✔ | both |
| Timeline scrubber (rewind/branch) | – | ✔ | both |
| Enemy hit points, Attack All, smart pickup, modern keyboard | – | ✔ (each optional) | both |
| Exploration status | – | ✔ (optional) | both |
| Special quest tracker | – | ✔ (optional) | first |
| Fixes for bugs of the original games (Authentic keeps the original) | – | ✔ (each optional) | both |
| Restored content: things the files hold and the original never shows | – | ✔ (each optional) | both |
| Extended content: options that build on the original design | – | ✔ (each optional) | both |
| Campaign runner: hand the game to it, take over at any moment | – | ✔ (optional) | both |
| New Game+ after a finished game with every special quest done | – | ✔ | first |

Each Enhanced feature can be switched on or off separately. Authentic mode never shows modern overlays. See [docs/PLAYING.md](docs/PLAYING.md), and [docs/ENHANCED.md](docs/ENHANCED.md) for every option explained, with the game that has it.

## Certification status

DeepCrawlerForge is developed against the original games. During development, the original DOS programs run as *validators*, and the engine's behaviour is compared with them. Features count as **certified** only when they have been measured to match.

| | First game | Second game |
|---|---|---|
| Levels, all of them open | 12 | 16 |
| Played by the automatic player from a new party to the ending | 37,703 steps | 41,896 steps |
| Actions compared with the running original | 33,337 | 29,511 |
| The same in everything, down to the random number | 33,296 | 29,509 |
| Different, each with a known cause | 41 | 2 |

| | This release |
|---|---|
| Certification frontier | none left, both games are certified to their endings on this version |
| Engine regression suite | 5704 tests: 4811 pass, 0 fail, 893 skipped |
| Mounted start-up self-test | 5/5 PASS |
| Intro / DOS presentation parity | first game: intro, menus, character creation, camp and rest, combat and magic, traps, portals, dialogues and the original ending match the original; the certified run of 2.0.1, compared with the original action by action, played it from a new party to its ending; spells and items are checked one by one against DOS (15 fixture scenarios on this release); second game: the view from every square, the start menu, the making of a party, the camp, the members' pages and the film of the ending were laid beside the original picture by picture; the certified run of 2.0.1, compared with the original action by action, played it from a new party to its ending (see docs/CERTIFICATION.md) |

[docs/CERTIFICATION.md](docs/CERTIFICATION.md) explains what "certified" means, and says for the second game what has been compared with the original and what has not.

## Known differences from the originals

None of them breaks off a game or loses a save.

- **Time.** The world moves in steps of 250 ms. A hand can be ready up to three ticks of the original's clock (1/6 second) earlier or later.
- **Reading a page costs no time.** In the second game's original the clock goes on while somebody talks to you. Here it stands still.
- **First game, armour class.** The original brings it up to date only at certain moments. Here it always follows what is worn and which spells last.
- **First game, rest.** A rest goes on until a paladin's own healing and prayers are back. In the original they do not keep it going.
- **First game, holy symbol.** With one in the hand the attack key does nothing in the original. Here the member strikes with the bare fist.
- **First game, a save written for the original program** does not hold the end of a strength potion, or the mark of a member who died of poison.
- **Second game, nameless remains.** The original offers them for raising, with an empty button that breaks the game. Here they are not offered.

[docs/CERTIFICATION.md](docs/CERTIFICATION.md) lists the smaller ones.

## How it works (short version)

- **Zero embedding.** No original bytes, bitmaps, fonts, text tables, coordinates or level mappings ship in this repository. Everything is harvested at runtime from the files you supply.
- **Deterministic.** One authoritative simulation clock (250 ms turns) and one seeded RNG root. Live play is ordinary turns advanced automatically, so a game is always reproducible.
- **Single file.** No framework and no dependencies. `index.html` is the whole program, for both games. Its scripts are printed without comments and spacing, so that it loads faster; the page to read is [`source/DeepCrawlerForge.html`](source/README.md), the same program with all its comments.

Details are in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Repository layout

```
index.html            both games (public edition, single file)
source/               the same page with all its comments, and the tool that prints index.html out of it
BUILD-INFO.json       exact build identity, frontier and verification summary
SHA256SUMS            checksums of every file in this release
docs/                 player and technical documentation
CHANGELOG.md          public release history
LICENSE               GNU GPL v3 (licence for the DeepCrawlerForge code)
LICENSE-ADDITIONAL-TERMS.md   copyright notice + GPL §7 attribution terms
NOTICE.md             trademarks, game data and provenance statement
```

This repository contains **published releases only**. Development, certification tooling and evidence are kept in a separate workspace. See [docs/RELEASES.md](docs/RELEASES.md) for how a public build is produced from it.

## Reporting problems

Please open an issue using the bug template. The most useful report includes the **build line from `BUILD-INFO.json`**, which of the two games you played, your browser, the mode (Authentic/Enhanced), and, if you have it, an exported timeline. **Never attach game files or saves that contain game data.** See [CONTRIBUTING.md](CONTRIBUTING.md).

## Legal

DeepCrawlerForge is free software, © 2026 Archawk, released under the **GNU GPL v3 or later** ([LICENSE](LICENSE)) with section 7 attribution terms ([LICENSE-ADDITIONAL-TERMS.md](LICENSE-ADDITIONAL-TERMS.md)). You may use, study, share and modify it freely. Anything you distribute that is based on it must stay free under the same licence, keep the credit *"DeepCrawlerForge — original work by Archawk"*, be marked as modified, and use its own name. The licence covers **only the code in this repository**. *Eye of the Beholder*, *Eye of the Beholder II*, their game data and all related trademarks belong to their respective owners, and none of them are included or licensed here. This is an unofficial, non-commercial fan project. It is not affiliated with or endorsed by any rights holder. Read [NOTICE.md](NOTICE.md).
