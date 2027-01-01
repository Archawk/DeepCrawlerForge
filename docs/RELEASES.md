# How public releases are produced

The public page is made from the same source as the developers' page. That source, the tests, the tools that compare the engine with the original programs, and the evidence lie in a private repository. A release has these parts:

1. **this public repository**, as a ZIP
2. the developers' package: their repository as it stands, both pages and the receipts of all checks
3. the recordings of the certified runs, one of each game ([CERTIFICATION.md](CERTIFICATION.md))

One set of steps makes all of it, in this order. Each step writes a receipt, and the first one that does not pass stops the release.

1. **The pages.** The developers' page and the public page are built twice from the source, both times with the same bytes, and frozen: from here on every check names them by their SHA-256. The public page is the same page without the developers' tools. Nothing is cut out of a finished page, and nothing is put in.
2. **The tests**, and a look through the pages for words, bytes and addresses of the games.
3. **Both pages side by side.** They play recorded games of both games and have to agree in every checksum, and in what the automatic player decides.
4. **Checks in a browser and beside the original programs:** the start, making a party, the camp, saving and loading, the screens.
5. **The automatic player.** New games are played on the page and counted, won or lost ([HORIZON.md](HORIZON.md)). If something is mended after that, the page's record names each script that changed, and every counted game is played again on the final page: each checksum has to come out the same.
6. **Games of the release before.** A saved game, a game kept by the page itself and an exported timeline are made with the last release, loaded on this one and played on.
7. **The certified runs** are played again on both pages with every checksum equal.
8. **The public package.** `index.html` is the public page printed without the comments and the spacing of its scripts. Every token stays as it is and in its order; the step reads the printed scripts again and compares every token and every node of the syntax tree, or it stops. The page as it stood before goes into the repository as [`source/DeepCrawlerForge.html`](../source/README.md), with the small tool that makes `index.html` out of it, byte for byte. The documents are filled in from the release's own receipts; a place that stays empty stops the package.
9. **The clean audit** against the tested archives of both games: no game file, no run of bytes of one, no unreviewed text of a game. The list of the tested files ([TESTED-GAME-FILES.md](TESTED-GAME-FILES.md)) is made from the same archives.
10. **The smoke test.** The exact `index.html` runs in a headless browser. In the first game it starts a campaign, and in the second it starts from the menu, walks, saves and loads on three levels and looks for the saved games after a reload. In both it checks that the page has no errors, shows none of the developers' tools and asks nothing of another host.

`BUILD-INFO.json` holds the checksums of the pages and the results, `SHA256SUMS` those of every file. The ZIP is built deterministically: the same inputs give an identical ZIP.

## Studio intro

The public page begins with the Archawk Games intro. Its text is drawn as outlines, so no font ships with it, and the package stops if a font is embedded. The smoke test checks that the intro finishes by itself, can be skipped with a key, and leaves the page usable.

## Licence notices

The page carries the copyright, GPL and attribution notice in its head, and a small credit line under the game ("Appropriate Legal Notices" in GPL terms) that links to the licence. When `index.html` is printed it also gets a line that says where its source page is and gives that page's checksum. None of this touches the game screen or its behaviour.

## Versioning

Public versions are `x.y.z`: `y` is a feature release, `z` a repair. Tags use the same number with a `v` prefix.

The 0.x versions were previews. 1.0.0 was the first full release of the first game, and 2.0.0 is the first release with the second game.

## Verifying a download

```sh
sha256sum -c SHA256SUMS
```

`BUILD-INFO.json` has the SHA-256 of `index.html` and of the source page it was printed from (`identity`).
