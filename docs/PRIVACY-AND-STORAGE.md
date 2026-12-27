# Privacy and storage

- **No network.** The public `index.html` makes no network requests: no fonts, CDNs, analytics or telemetry. Every release is smoke-tested for this.
- **Your game files stay local.** The ZIP you drop is read into browser memory, is never uploaded, and is not stored by the page.
- **What is stored, and where.** The page uses your browser's own storage for this site only:
  - `localStorage`: the selected profile (`dcf_profile`), Enhanced options, restored-content toggles, the screen shape, filter and fullscreen size, the sound volume (`dcf-master-volume`) and the sound switch (`dcf-sound`). For the last twelve save files of the first game that you wrote in the original's form also a short note of what that form has no room for: which member has restored spells, scrolls or the prize, a companion's people, and which spells were restored in that game (`dcf-party-notes`). It is used when such a file goes into the second game.
  - `IndexedDB`: for each of the two games the last five you played in Enhanced, each with its timeline (option Autosave), and the saves you make in the camp (first game: up to six in Enhanced, one in Authentic; second game: up to six in each mode). A running game is saved after a short pause in play, at most every 15 seconds, and when the page is hidden (you switch tabs or leave). Checkpoints store only what changed since the start of the timeline, so long games stay small.
- **Clearing.** Clearing site data in your browser removes everything the page has stored. Your game files are not affected.

When you open the hosted GitHub Pages copy, GitHub serves the file and may keep standard web server logs under its own privacy policy. Opening a downloaded `index.html` locally involves no server at all.
