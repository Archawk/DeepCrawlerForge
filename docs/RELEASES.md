# How public releases are produced

Development happens in a private workspace that holds the full engine for both games (including the Forge workbench), the certification tooling, the ledger and the evidence. Every development release produces five packages:

1. the current development HTML
2. the runner timeline
3. the full standalone master handover
4. the certification checkpoint
5. **this public repository**, as a ZIP

Since 1.0.0 there is no certification checkpoint any more (4). The runner timeline (2) is the recording of a certified run; 2.0.0 has two of them, one of each game.

Package 5 is generated mechanically from package 3 by a packager that lives in the master handover. It is never edited by hand. Each build:

1. **Verifies identity.** The development HTML must match the hash recorded for the release.
2. **Leaves the DOS tools out.** The development HTML carries the tools that run the original DOS programs beside the engine and compare them (validators, traces, probes, audits). A plan made for the exact release build lists each piece of that code, and the packager checks it against the build before cutting it. The plan was proved against every script of the build: nothing that stays refers to, reads, or depends on what is cut. After the cut, no removed name may still be referenced, or the build stops. The second game's own modules stay: the plan has to say so, and the packager stops when the plan and the page do not agree. The intro, setup, character creation and music still run the original's own routines from your files, so the small processor model they use stays.
3. **Derives the public HTML.** It locks the profiles to Authentic/Enhanced, removes the Forge selector, installs the frontier gate (for the first game), opens the second game, removes external fonts and tidies the page head. Every edit is anchored, and a missing or duplicated anchor stops the build.
4. **Prints the page.** As the last step the page's scripts are printed without their comments and spacing: that is `index.html`. Every token stays as it is and in its order; the packager reads the printed scripts again and compares every token and every node of the syntax tree, or it stops. The page as it stood before this step goes into the repository as [`source/DeepCrawlerForge.html`](../source/README.md), with the small tool that makes `index.html` out of it, byte for byte.
5. **Renders the documents** from templates, using the release's own status values. An unresolved placeholder stops the build.
6. **Runs the clean audit** against the tested archives of both games: no game-data file types, no byte-identical files, no unreviewed verbatim game text. The list of the tested files ([TESTED-GAME-FILES.md](TESTED-GAME-FILES.md)) is made from the same archives.
7. **Runs the smoke test.** The exact `index.html` runs in a headless browser. With the first game's files the test confirms that Forge can't be reached, boots a game, and checks that the frontier gate refuses the next level without changing the world. With the second game's files it starts a game from the menu, walks, saves and loads on the first level, on a second one and on the highest one, and looks for the saved games after a reload. In both it checks that the page has no errors and makes no network requests.
8. **Writes `BUILD-INFO.json` and `SHA256SUMS`.** `BUILD-INFO.json` also records what the strip removed, and the checksums of the development build, the source page and `index.html`. The ZIP is built deterministically, so rebuilding the same inputs produces an identical ZIP.

## Studio intro

When enabled in the release config, the packager places the Archawk Games intro directly after `<body>`. Its text is drawn as outlines, so no font ships with it, and the packager stops if a font is embedded. The smoke test checks that the intro finishes by itself, can be skipped with a key, and leaves the page usable.

## Licence notices in the build

The packager writes the copyright, GPL and attribution notice into the head of `index.html`, below it a line that says where the source page is and gives its checksum, and adds a small credit line under the game ("Appropriate Legal Notices" in GPL terms) that links to the licence. Neither touches the game screen or its behaviour.

## Versioning

Public versions are `x.y.z`: `y` is a feature release, `z` a repair. Tags use the same number with a `v` prefix.

The 0.x versions were previews. 1.0.0 was the first full release of the first game, and 2.0.0 is the first release with the second game.

## Verifying a download

```sh
sha256sum -c SHA256SUMS
```

`BUILD-INFO.json` lists the development build hash (`identity.masterHtmlSha256`) the public file was derived from.
