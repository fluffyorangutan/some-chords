![the sheet](shots/readme_2026-10-25.png)

# some chords

A wireframe language: two inks on one paper, hairlines, no fill. The sheet, [some_chords_2026.html](some_chords_2026.html), is live and uses the layer. Open it first. In the author's design library it is R-021.

**Branches.** `main` only. WL-04, the kit with the changes the author's own work settles (R-024), and WL-05, the rulings of 23 oct 2026, were merged into `main` on 24 oct 2026. Colour is parked: the values are `main`'s.

**Names.** flicks and polo are the author's own projects: flicks opens as a repo of its own, abyss; polo is private. R-numbers are entries in the author's private design library. FL-numbers are flicks decisions.

## the files

| file | what |
|---|---|
| [some_chords_2026.html](some_chords_2026.html) | the sheet. Look here first. |
| [wireframe.css](wireframe.css) | the layer. Tokens, parts, the cover, phone rules. Link it. Do not fork it. |
| [fonts.css](fonts.css) | optional. Archivo from Google Fonts. Link it before `wireframe.css`, or serve Archivo yourself. |
| [tokens.css](tokens.css) | the `:root` token block of `wireframe.css`, copied out, under CC0. `wireframe.css` keeps its own copy. Change both together. |
| [marks.js](marks.js) | the node grammar for a 2d canvas. An es module, no imports. |
| [gates.sh](gates.sh) | greps a project's css, html, js, jsx, mjs, ts and tsx for the bans. |
| [build.py](build.py) | copies `marks.js` and `VERSION` into the sheet. Run it after you edit either. |
| [VERSION](VERSION) | the release stamp, one line. The one source: `build.py` copies it into the last line of the sheet's foot. |
| [CREDITS.md](CREDITS.md) | who made it · the fonts · the assets · the code taken in · what AI wrote. The sheet's foot links it. |

## take it up

```
git clone https://github.com/fluffyorangutan/some-chords && open some-chords/some_chords_2026.html
```

1. Link `wireframe.css` from this repo. Put `class="wf"` on the root of the surface.
2. Keep `--paper`, `--ink`, `--ink-light`. Add no fourth ink.
3. Build every state as dotted against solid. No fill.
4. On a canvas, import `marks.js`. Give each fact its own channel.
5. Run `gates.sh <your source folder>` before you ship. It reads `.css`, `.html`, `.js`, `.jsx`, `.mjs`, `.ts` and `.tsx`.

Paste this into the other project's `CLAUDE.md`:

```
## the wire layer

Take the wire layer from the `some-chords` repo. Link its `wireframe.css`;
do not fork the tokens. Two inks and one paper, hairlines, no fill,
no radius, no shadow, no gradient, no colour. State is dotted against solid.
One channel carries one fact; no two facts share a channel. Targets 44px and up,
`--tap` (56px) where a miss costs. No sentence on a screen: names, data, labels, marks.
A missing fact is an `owed ·` slot.
Run `some-chords/gates.sh` on the source before a commit. README: same repo.
```

**From a Vite project.** Vite serves only files inside the project. To link `wireframe.css` from a folder outside it, add that folder to `server.fs.allow` in `vite.config.ts`. A list you set replaces the default, so keep the project's own folder in it. The shape polo uses, with the path changed:

```ts
const LAYER = join(HERE, '..', 'some-chords');   // HERE is the project folder
server: { fs: { allow: [HERE, LAYER] } },
```

**A bigger target.** `--hit` (44px) is the smallest target. `--tap` (56px) is for a target where a miss costs. Polo uses it on its log form.

## the grammar

**Status.** Three rules were ruled before the his-hand branch (WL-04). Nevil ruled most of the rest on the vet canvas of 23 oct 2026 (WL-05), board by board. Colour is parked. A row marked built is built and not ruled.

| # | rule | status |
|---|---|---|
| 1 | Two inks on one paper. `--ink` 16.8 : 1, `--ink-light` 5.5 : 1. | built · colour parked, 23 oct 2026 |
| 2 | State is dotted against solid. Off is dotted ink. On is solid ink. | **ruled** · 23 oct 2026 · board 01 |
| 3 | No fill, no radius, no shadow, no gradient, no colour. | **ruled** · 23 oct 2026 · no fill, board 08 · no radius on a box or control, board 10 · no shadow, no gradient: built · colour parked · a stroke's cap, his call |
| 4 | A box is opaque, one hairline, ink on focus. A see-through box is banned. | **ruled** · 23 oct 2026 · opaque, board 09 · FL-22 · one hairline, ink on focus: built |
| 5 | An action is a hairline button or an underlined word. | built |
| 6 | One channel per fact. Size is a number. A rising stroke is a second axis. | **ruled** · 23 oct 2026 · one fact per mark, board 13 · size and the rising stroke: built |
| 7 | A lighter grey is never a state. Use size and dash. | **ruled** · 23 oct 2026 · board 01 |
| 8 | Rank with numbers, explain in sentences. No match percentage, score or bar. | **ruled** · flicks contract |
| 9 | No sentence on a screen. Names, data, labels, marks. A missing fact is `owed ·`. | **ruled** · 26 sep 2026, every project |
| 10 | Keyboard first. Targets 44px and up. The map and log fit 13 inches with no scroll. | **ruled** · flicks contract |
| 11 | The css moves colour and border, at 150ms, and the cover's run and walk. The canvas has three named moves: reveal 240ms, nudge 500ms, flight 1100ms. Reduced motion removes the css moves and the run. The budget, move by move, is under `motion`. | the run and the walk: **ruled** with the cover · 30 nov 2026 · WL-11 · the rest: built · held, FL-27 |
| 12 | the frame holds still · the content swaps · geometry moves, words appear · no fade-in | **ruled** · 23 oct 2026 · board 14 |
| 13 | A number sits flush right in its own column, in tabular figures. | **ruled** · 23 oct 2026 · board 02 |
| 14 | A label is lowercase and untracked, in light ink. | **ruled** · 23 oct 2026 · board 03 |
| 15 | A mark is a bold lowercase word, 13px, on a solid 1px underline as wide as the word. No capitals, no tracking. | **ruled** · 23 oct 2026 · board 04 |
| 16 | The foot: the stamp, the count, the legend, `credits`. | **ruled** · 23 oct 2026 · board 05 |
| 17 | The face is Archivo, 400 and 600, italic 400, a stand-in for a grotesk of his own (`owed ·`). The system stack is the fallback. | **ruled** · 23 oct 2026 · board 06 |
| 18 | Data takes the mono, `--mono`: a number in a column, the stamp, the count, `.wf-data`. Names, labels and the mark stay in the face. | **ruled** · 23 oct 2026 · board 12 |
| 19 | The kind beside a name is one italic word in light ink, `.wf-kind`. | **ruled** · 23 oct 2026 · board 07 |
| 20 | A support box is `.wf-box-dashed`: dash and gap equal, every corner closed. | **ruled** · 23 oct 2026 · board 11 |
| 21 | Focus on a node is a square outline, 2px, 3 off. The pick ring says chosen and nothing else. | **ruled** · 23 oct 2026 · board 13 |
| 22 | When the screen can not be used, the wait takes the whole screen: `.wf-cover`, opaque paper, the page under it inert. | **ruled** · 30 nov 2026 · WL-11 |

## motion

The budget. Every move names its element, its trigger, its time and its easing. The canvas rows are from flicks `src/views/map.js`, read 23 oct 2026: `REVEAL_MS`, `NUDGE_MS` and `FLIGHT_MS` at lines 56 to 58, `ease()` at line 216, the reveal's curve at line 493. The triggers are the call sites: `openFound` (line 1297), `focusNode` (1233), `keepInView` (303), `guard` (406), the region drag (2463) and the 0 key (2698). `marks.js` draws one frame and moves nothing.

| move | element | trigger | time | easing |
|---|---|---|---|---|
| the css move | the colour and border of a link, button or field | hover · focus | 150ms | linear |
| reveal | a node, newly lit | a click · a find from the bar | 240ms | ease-out, cubic |
| nudge | the camera | a click · back · an arrow key · a row's focus · a box that grows · a re-rank, when a kept film would sit under a box | 500ms | ease-in-out, quadratic |
| flight | the camera | the bar · a dragged region · the 0 key | 1100ms | ease-in-out, quadratic |
| the run | one solid run, 16% wide, on the cover's line set `data-now` | the host sets `data-now` while a real number climbs | 1100ms a pass, again until the attribute goes | ease-in-out, quadratic · by transform |
| the walk | the same run, one line a pass, top to bottom | the host sets `data-walk` on the cover when no number is real | 1100ms a line, 15400ms a page of 14 | ease-in-out, quadratic, each pass · by transform |
| reduced motion | all of the above | the reader's setting | none | the css moves go · the run rests off the line · flicks skips the reveal and jumps the camera |

**Ruled and not.** The run and the walk are ruled with the cover (WL-11, 30 nov 2026). The rest of rule 11 keeps its status: built, held (FL-27).

## the cover

Ruled 30 nov 2026 (WL-11). In `wireframe.css` since v1.1 (built as v0.1.2, WL-13).

| the screen | the wait |
|---|---|
| can not be used · a first load, an upload, an import, a photo being read | the cover |
| can still be used · a refresh, the old data on it | not the cover |

```html
<header inert>…</header>                       <!-- inert on every sibling of the cover -->
<main inert>…the page…</main>
<div class="wf wf-cover">                       <!-- the .wf root itself · data-walk here when no number is real -->
  <div class="wf-cover-head" role="status">     <!-- the live region: the word and the number, not the button -->
    <p class="wf-cover-word">reading</p>        <!-- the host's own word -->
    <span class="wf-kind">photo</span>          <!-- optional -->
    <span class="wf-cover-num">42%</span>       <!-- only when real -->
  </div>
  <div class="wf-cover-lines" aria-hidden="true">
    <div class="wf-line" data-done></div>       <!-- 14 lines in all -->
    <div class="wf-line" data-now></div>
    <div class="wf-line"></div>
  </div>
  <button class="wf-btn wf-cover-out" type="button">cancel</button>
</div>
```

| part or attribute | what it does |
|---|---|
| `.wf-cover` | opaque paper over the whole screen, fixed, inset 0. Give it `class="wf wf-cover"`, so it carries the face and the reduced-motion rule wherever it sits. Inside a `.wf` root, `wf-cover` alone is enough |
| where it sits | a direct child of `body`. Never inside a panel that sets `position` with a `z-index`: a layer outside that panel can draw over the cover. `z-index: 100` assumes no host layer at 100 or above |
| `inert` on the page under it | the host sets it on every sibling of the cover (a header, a nav, a menu, the page) while the cover is up, and takes it off after. Never on an ancestor of the cover: that makes the way out inert too |
| `role="status"` | on `.wf-cover-head`, not on the cover: a change to the number reads the word and the number, not `cancel` |
| `.wf-cover-word` | the app's own word, from the host's own words file. 20px, 600 |
| `.wf-cover-num` | a real number only, never a guess. 40px, the mono, flush right. No real number: leave it out |
| `.wf-cover-lines` | exactly 14 `.wf-line`. A line is dotted until done |
| `data-done` | on a line: it is done, the line is solid |
| `data-now` | on one line: the run crosses it |
| `data-walk` | on the cover, with no number: the run walks the page. The walk is timed for 14 lines: a 15th and on do not show, and fewer leave the page still for part of each pass |
| `.wf-cover-out` | the one live control, the way out. Full width, `--tap` high |
| focus | when the cover goes up, the host moves focus to `.wf-cover-out`. When it comes down, focus goes back to the control that started the wait |
| no inline style | every state is an attribute, so a strict `style-src 'self'` takes it |
| reduced motion | no run. The word, the number and the done lines carry it |
| safe area | the top and bottom padding add the safe-area inset, at every width. 0 where there is none |

## where it comes from

The layer was lifted from flicks. Most of it is older than flicks: it descends from the author's own pages. R-024 in his private design library read nine bodies of his work and names the page each rule descends from. A p-number is one of R-024's plates. An r-number is a picture on the vet canvas of 23 oct 2026. The letters are R-024's groups: **A** the 2023 deck, in two cuts · **C** and **D** his two case studies · **E** his CVs of 2024 to 2025 · **F** his older CVs, 2019 to 2020 and 2024 · **G** the MÄKI posts of 2025 · **H** the MÄKI prints of 2026.

| rule or part | his page it descends from |
|---|---|
| the inks and the dark ground | parked, 23 oct 2026 · the values are main's, from flicks · what R-024 measured on E, F, C and D stays in WL-04, the record |
| rule 2 · dotted against solid, in one ink | A p008, p010, p013 · solid and dashed boxes in one dark ink |
| `marks.js` · the solid disc and the open ghost | A p013 · a filled box for a named person, an outline for a role to hire |
| `marks.js` · the dotted edge | A p008 · a dashed box hung below for support |
| the pick ring with its numeral | D p019 · a thin ring round a bold numeral |
| weight 600 as the only emphasis · `.wf-h` · `.wf-name` · `.wf-no` | a bold run inside a regular line, in A, C, D, E, F and G |
| `.wf-act` · an underlined word | E and F underline only a link |
| `.wf-table th` over `td` · a grey label over a dark value | E |
| `.wf-num` flush right | E dates flush right on 16 files · H prices flush right · A p002 contents numerals |
| `.wf-label` lowercase and untracked | E grey lowercase questions · C p002 and D p004 bold lowercase labels · A p013 |
| the spaced middle dot | E on about 26 files · F 2020 on 9 of 11 pages |
| `.wf-owed` · a visible empty slot | F on 5 pages · A placeholder logo · A p013 an empty ring for an open role |
| `.wf-foot` · a count and a legend | E page n of 3 on 15 of 16 files · G and H n/4 · A p013 a legend drawn quieter than its marks |
| `.wf-stamp` · the page names itself | F prints its file name on all 11 early pages · E page n of 3 |
| radius 0 | every box, frame and chip in A, C, D, E and F |
| `.wf-mark` · a bold lowercase word on an underline | r01, the underlined lead word · p12, a bold lowercase label · r09 |
| `--face` · a grotesk | p04, a grotesk on his CV · p07, a grotesk on his case study · p16, an extended grotesk on his poster |
| `.wf-kind` · an italic word beside a name | r09, a word beside a role · p02, an italic role under a name · r07, an italic aside before the extras |
| `.wf-box-dashed` · corners closed | r03, measured: dash 19 to 20, gap 19 to 20, a 12px solid run at each corner · p01, solid boxes and dashed support boxes |
| `--mono` · data in a mono | p17, his 2020 CV body in a mono · p16, a mono italic aside · r07, italic numerals |
| the focus outline · one fact per mark | r06, a thin ring round a bold numeral names one item |
| motion · the frame holds, the content swaps | r05, three deck pages, the frame holds · p11, one shape carries the change · p18 |

**Not from his hand.** The hex values (flicks', while colour is parked) · Archivo itself, a stand-in (his pages always set a chosen face; his own pick is `owed ·`) · rule 8 and rule 10 (the flicks contract) · rule 9 (Nevil, 26 sep 2026, newer than the work) · `--tap` (polo) · the hairline box as the base part (his own pages use air and a grey tier, few rules) · the 5.50 : 1 floor.

## the dress, left out on purpose

Direction b puts one serif family on top of the same grammar: Crimson Pro, weights 300 to 600, labels in tracked capitals, actions as underlined words. It is flicks' own, and unruled there. For this kit it is ruled out: no serif, no tracked capitals (WL-05, question 1, 23 oct 2026). A label is lowercase and untracked, as in the author's own labels (R-024). No font file rides in this repo.

## when flicks changes

The line numbers on the sheet (section 09) are from the flicks working tree of 3 oct 2026. When flicks `app.css` or `map.js` changes the wire block, re-read the block. Take its parts, sizes and node grammar into `wireframe.css`, `tokens.css` and `marks.js`. Take its hex values too, while colour is parked. Do not take its ink-light state lines or its faint alpha: on this branch those are WL-04's (the list below). Then run `python3 build.py` and `./gates.sh .` on this repo.

## where it differs from flicks, on purpose

- A bare `.wf-in` keeps a 2px focus ring. The app's wire field shows only a darker border. A field inside a `.wf-box` shows only the box's border.
- The state pair in the app's wire block has no hover look. `.wf-chip` underlines its word on hover.
- The off chip, the row and table rules, the ghost, the edge and the faint node are in ink. Flicks draws the off chip, the ghost and the edge in ink-light, and the faint node in ink-light at alpha 0.85 (WL-04).
- A lit ghost draws a heavier line. A label leads by weight 600. Flicks steps from ink-light to ink (WL-04).
- `.wf-num` sits flush right in its own column (WL-04).
- `.wf-label` and the sheet's `.tag` are lowercase and untracked (WL-04).
- `.wf-mark` is a bold lowercase word, 13px, on a solid 1px underline as wide as the word, no tracking (ruled 23 oct 2026).
- The face, the mono, `.wf-kind`, `.wf-box-dashed`, the focus outline and the motion table come from the vet of 23 oct 2026 (WL-05), not from the app.
- Tokens sit on `:root`, so `--s1` to `--s6` must match the host's own scale or be renamed.
- `.wf-owed`, `.wf-label` and `.wf-stamp` have no direct source in the app. `.wf-mark` comes from `.tvmark`.
- `--tap` has no source in flicks. Polo asked for it.

## not done

- Polo is the first project after flicks to use it. It found three gaps: `gates.sh` did not read `.ts` or `.tsx`, there was no target above 44px, and Vite needs `server.fs.allow`. All three are closed here. A next user finds the next gaps.
- `gates.sh` finds only what a grep can see. A fill used as a state, a shared channel and a sentence on a screen need a human read.
- The sheet's positions on the map are drawn by hand. They are not read off the space.

## grows by release

This repo opens at R-021's size (3 oct 2026) and grows from its users (flicks, where it came from, and polo, which links it), one release per change. Polo's three gaps are the first change, in the first commit of the private repo.

## who

nevil still doesn't know how to read code, but he did design and direct it

See [AI_POLICY.md](AI_POLICY.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

code under MIT · the sheet and the words under CC BY 4.0, the sheet's inlined marks.js under MIT · tokens.css under CC0 · see REUSE.toml
