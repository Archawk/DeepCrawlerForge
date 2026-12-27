# The source

`DeepCrawlerForge.html` is the source of the public page: the same program with all its comments and its spacing. `index.html` in the folder above is this page, printed without them, so that it loads faster. Nothing else is different: nothing is renamed, rewritten or left out.

Read and change `DeepCrawlerForge.html`. It runs in a browser as it is. To make `index.html` out of it again you need Node.js and the parser acorn (`npm install acorn`):

```
node light-page-v1.js --html DeepCrawlerForge.html --out ../index.html --source "source/DeepCrawlerForge.html in https://github.com/Archawk/DeepCrawlerForge"
```

The step proves by itself that the program is the same: it reads the printed scripts again and compares every token and every node of the syntax tree. The same source page gives the same `index.html`, byte for byte; the SHA-256 of both is in `BUILD-INFO.json` (`identity`), and the line at the top of `index.html` names the source page's.

If you publish a changed version, publish its source as well: GPL-3.0-or-later with the additional terms in `LICENSE-ADDITIONAL-TERMS.md`.
