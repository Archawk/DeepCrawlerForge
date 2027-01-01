# Getting started

## 1. Get the game files

You need the files from the original **DOS** release of *Eye of the Beholder* (1991), of *Eye of the Beholder II* (1991), or of both: each game plays by itself, and a party can go on from the first into the second. You can use your original floppies or CD, or a digital re-release that contains the DOS files. DeepCrawlerForge does not provide these files. Please don't ask for them in issues.

The first game's folder normally contains files like these:

```
EOB.EXE        INTRO.EXE      EOBDATA.SAV    LEVELS.TMP
EOBDATA1.PAK … EOBDATA6.PAK   EYE.PAK
CGA.OVL  EGA.OVL  MCGA.OVL  TGA.OVL
FONT6.FNT  FONT8.FNT
```

The second game's folder looks different: some two hundred single files, among them its program, `LEVEL1.INF` and the other levels, and many pictures (`.CPS`).

[TESTED-GAME-FILES.md](TESTED-GAME-FILES.md) lists the exact file set of each game that this release was verified against, as names, sizes and SHA-256 hashes (no content). For the second game it gives the archive and the main program only, because many of its files' names give away what is in the game. Other versions or languages of the DOS game may work. The engine discovers data structures from your files instead of assuming fixed offsets. However, only the listed set is verified.

## 2. Make a ZIP

**ZIP the whole game folder.** The files may sit in a sub-folder of the ZIP, and other files of the folder may stay in it:

- **Windows:** right-click the game folder → *Send to → Compressed (zipped) folder*.
- **macOS:** right-click the game folder → *Compress*.
- **Linux:** `zip -r eob1.zip EOB`

With both games, make a ZIP for each, or one ZIP with both folders in it, each game in its own: the page then asks which one to start. Files of both games mixed in one folder do not work, because some have the same name.

The first game needs these files (the page names any that are missing when you drop the ZIP):

<!-- c224-needed -->
`EOB.EXE`, `EOBDATA.SAV`, `EOBDATA1.PAK`, `EOBDATA3.PAK`, `EOBDATA4.PAK`, `EOBDATA5.PAK`, `EOBDATA6.PAK`, `FONT8.FNT`, `INTRO.EXE`, `MCGA.OVL`
<!-- /c224-needed -->

The second game needs nearly every file of its folder, so ZIP it whole. The page reads from the levels and the program which files belong to it, and names what is missing. Not needed are saved games, the setup program and the files for other screens and sound cards (`.EGA`, `.SND`, `.OVL`).

Every release checks this list by dropping a ZIP without each file of the tested set and starting a game. A player of the first game reports that a ZIP of the GOG release's installation folder works too, and so does one of the original DOS files (the GOG release is not part of the tested set yet).

The original files are only read. The ZIP is opened in your browser's memory and never modified or uploaded.

## 3. Open DeepCrawlerForge

- **Hosted:** open the project's GitHub Pages address (see README).
- **Local:** download `index.html` and double-click it. Everything runs locally, and the page makes no network requests.

Drop the ZIP onto the **Game data** box, or tap it and choose the file. Mounting takes a few seconds while the engine reads and compiles the game data. A ZIP without a needed file is refused at once, with the missing files named under the box.

## 4. Start playing

On the start screen, choose **AUTHENTIC** (the original experience) or **ENHANCED** (optional modern features). [PLAYING.md](PLAYING.md) covers modes, controls and the Enhanced options.

## Troubleshooting

| Symptom | What to check |
|---|---|
| "This ZIP is missing files the game needs" | ZIP the whole game folder: the named files must be in it (a sub-folder in the ZIP is fine). |
| "This ZIP holds neither of the two games" | None of the files above is in it. ZIP the game folder of the original DOS game. |
| "The second game cannot begin with the files of this ZIP" | Its files are there, but its program is another version than the one DeepCrawlerForge knows, or a file is damaged. ZIP the game folder again. If it stays so, please open an issue with the words in brackets. |
| "DeepCrawlerForge cannot read this version of the program" | The same for the first game: all files are there, but its program is another version, or a file is damaged. ZIP the game folder again. If it stays so, please open an issue with the words in brackets. |
| Nothing happens after dropping the ZIP | Use a standard (non-ZIP64) ZIP. |
| Sound doesn't start | Browsers only allow audio after a click or key press. Click the game screen once. |

If a problem remains, please open an issue (see [CONTRIBUTING.md](../CONTRIBUTING.md)).
