# decisions

Append only. Numbered `WL-nn`. Newest first.

## WL-13 · the open copy · v0.1.2 becomes v1.1 · 6 dec 2026 · PROPOSED

**What.** A clean copy of the repo is made ready to open as a new public repo with one first commit. Nevil pushes by hand. Nothing here is ruled by him yet.

| change | was | now |
|---|---|---|
| the stamp | `some_chords_2026 · v0.1.2` on the sheet, no `VERSION` file | `VERSION` at the root, one line, `v1.1 · 7 dec 2026` · `python3 build.py` copies it into the sheet's foot, its last line · PROPOSED: the first number and the date are his, the date moves to the push day |
| the loading boards | `designs/loading/project/*.dc.html` and `canvas.json`, a Claude Design export | removed: the export never ships · `loading.css` and the two shots stay |
| `CREDITS.md` · README · STATE · `build.py` · the sheet | named the removed files, the old handle, the three-number stamp | follow the cuts |
| WL-08 · WL-04 · WL-11 | the old handle, a money figure, a menu name, a file count, page cites, a canvas link | his own work, private |

**Hashes.** Commit hashes and tags cited before WL-13 are from the old private repo. They are not in this history.

**Still open, his.** The gate of WL-08: before the flip, the words are rewritten in his text, and the line on who it is for (WL-09) is placed. It is not closed here.

## WL-12 · v0.1.2 · the cover ships in wireframe.css · 30 nov 2026

**What.** Nevil, 30 nov 2026, on the locked cover (WL-11): "Yes, build it". Built into the kit as the next release. One file: the cover is a section of `wireframe.css`, before the phone block, because mano workers inlines only `wireframe.css` and `fonts.css` at an exact tag.

| shipped | where |
|---|---|
| `.wf-cover` · `.wf-cover-head` · `.wf-cover-word` · `.wf-cover-num` · `.wf-cover-lines` · `.wf-cover-out` · the cover's `.wf-line` | `wireframe.css`, the section `the cover` |
| `data-done` · `data-now` · `data-walk` | the states, attributes only, no inline style |
| `@keyframes wf-run` · `@keyframes wf-walk` | the run, 1100ms a pass · the walk, 15400ms a page of 14 · ease-in-out, quadratic · by transform |
| section 10, the cover · the run and the walk in section 07's motion row · the stamp `v0.1.2` | the sheet |
| rule 22 · rule 11 · the motion table · `the cover` | README |

**Not shipped.** The run on a foot or a dock (`.wf-run`), the word, the lean (`[aria-busy]`, `.wf-wait`) and the states table stay drawn and not ruled (WL-11). Nothing of them is in the kit.

**The open item of WL-11, closed.** WL-11 left open "rule 11 and the motion table (the run and the walk are new moves)". In WL-11's ruled cover row, the run crosses the line being read (`data-now`) or walks the page one line a pass (`data-walk`). The times are the drawn cover's own, in `designs/loading/project/loading.css`, the section `the cover`: `wf-run 1100ms cubic-bezier(0.45, 0, 0.55, 1)` and `wf-walk 15400ms`. Nevil ruled the cover as drawn: "Yes, lock it", then "Yes, build it". So the run and the walk on the cover are ruled with it. The run on a foot or a dock (`.wf-run`) stays drawn and not ruled. The rest of rule 11 stays built, held (FL-27).

**Choices made in the build.**
1. `.wf-line` was already a text class (`margin: 0 0 var(--s2)`). The cover's line rules are scoped to `.wf-cover-lines > .wf-line`, with `margin: 0`, so the text line keeps its rule unchanged.
2. The safe-area inset sits in the cover's own padding, not in the phone block: a tablet with a home bar is wider than 700px. It is 0 where there is no inset. Only the bottom, as asked; the top is not inset.
3. The reduced-motion block is the kit's own, unchanged: it stops the run, and a stopped run rests off the line at `translateX(-100%)`, cut by the line's `overflow: hidden`. Its comment now names the cover.
4. The header comment and the comment that said "the only motion in the file" now name the cover's run and walk.
5. The cover works inside the `.wf` root or as the root. The README markup drops the drawing's `aria-busy` on the cover: the lean is not ruled, and the kit gives `aria-busy` no rule.
6. Both specimens on the sheet carry `cancel`. The drawn walk had a foot in its place; the brief names `.wf-cover-out` the one live control.
7. On the sheet each specimen sits in a box with `contain: layout paint`, so the fixed cover takes the box as its screen. A sheet rule, not a kit rule.
8. The sheet's samples are the drawing's: `reading` · `photo` · `42%` with 6 lines done, and `loading` · `people` for the walk.
9. The README shot is not retaken: the sheet's top at 1440 by 1000 renders byte for byte the same as `shots/readme_2026-10-25.png`.

**For a caller.** flicks and mano workers are pinned at `v0.1.1`: they see nothing until they bump. polo links the working tree: it gets the new classes at once, and uses none of them. No host is touched here. trainly's OCR still needs a progress logger before its cover can show a number (WL-11).

**Render check.** Headless Chrome, a test page outside the repo, the run and the walk paused mid line by an override in the test page only. With a number, the walk, and reduced motion, at 390 by 844 and 1440 by 900. Headless Chrome will not open a window under 500 wide, so the 390 shots render in a 390 iframe.

**Gates.** `./gates.sh .` PASS, with no new rule in it · `python3 build.py` twice leaves the sheet the same · the em dash grep is 0 on every changed file. The tag `v0.1.2` is not made: Nevil tags. Nothing is pushed.

**The refute, 30 nov 2026.** Three fresh readers found 18: 1 high, 7 medium, 10 low. 15 fixed, one commit each, or one commit where two findings shared a line. The high one: `hidden` did not take the cover down when the cover was the `.wf` root; `.wf-cover[hidden]` now does. The css: reduced motion stops the run outside a `.wf` root too · a long unbroken word wraps and the number keeps its place at 390 · a 15th line and on do not show · the top padding adds the safe-area inset, so choice 2 above now holds top and bottom. The README: the markup is `class="wf wf-cover"` · `role="status"` sits on the head, not on the cover, on the sheet too · the cover sits as a direct child of `body` · `inert` on every sibling, never an ancestor · focus moves to the way out and back · the row `the phone` is `safe area`. The records: the open item of WL-11 is closed above · CLAUDE.md names the cover · the sheet's meta line marks rule 11's run and walk ruled. Left, 3: the way out on a first load and the release stamp are his call (STATE, `owed · nevil`); mano's build stopping on its pinned tag is older than this release and lives in mano (STATE, a handoff note). The live-region move is from ARIA defaults, not from a screen reader run. Every css fix was rendered again in headless Chrome at 390 and 1440, from a folder outside the repo. `./gates.sh .` PASS · `python3 build.py` twice leaves the sheet the same · the em dash grep is 0. Not tagged, not pushed.

## WL-11 · loading · the cover is locked, the rest is drawn and not built · 30 nov 2026

**What.** Nevil asked for a loading wireframe that every app on the kit can take. Three passes on one Design canvas, 30 nov 2026. The canvas and its boards were a Claude Design export: his own work, private, and not in this repo (WL-13). `designs/loading/project/loading.css` and `designs/loading/shots/` stay.

**Ruled.** The cover. Nevil, 30 nov 2026, on the small run alone: "it needs to be strong, it needs to take up the whole screen", "the whole screen needs to be disabled, and only the loading needs to happen then". On the cover as drawn: "Yes, lock it". Locked. Do not reopen.

| part | what it is | status |
|---|---|---|
| the cover · `.wf-cover` | opaque paper over the whole screen, the page under it inert · the app's word at 20px, 600 · a real number at 40px in the mono, flush right · 14 ruled lines, dotted until done, then solid · the run crosses the line being read (`data-now`), or walks the page one line a pass with no number (`data-walk`) · one live control, the way out | **ruled** · 30 nov 2026 |
| which one | the screen can not be used (a first load, an upload, an import, a photo being read): the cover · the screen can still be used (a refresh, the old data on it): the run | **ruled** with the cover |
| the run · `.wf-run[data-wait]` | one rule always in view (a dock or a bar, else the foot) goes dotted after 500ms, one solid run crosses it, 1100ms a pass, ease-in-out, quadratic · moved by transform | drawn · not ruled |
| the word | the app's own word and mark, from its words file · a count only when real | drawn · not ruled |
| the lean · `[aria-busy]` · `.wf-wait` | the one pressed thing sets its label in italic, stays live, a second press is the retry | drawn · not ruled · Claude's own doubt: quiet on a short word |
| states | quick (under 500ms, nothing shows) · wait · held · failed (what landed stays, never a guess) · stale (a failed refresh, the old data stays) · the person's turn (paste, picker, prompt: nothing runs) | drawn · not ruled |

**Left out, and why.** Pass 1 drew every waiting thing as a dotted line in ink: an open rule in a list, a slot, a dotted box, a dotted button, a ghost node. The fit check broke it. Dotted is taken in every host: a row divider, an off chip, an owed fact, a disabled button, a route not yet run (trainly), a stage not yet done (polo). The word "open" is taken in flicks (an expanded row, solid). The foot is out of view in four of five hosts.

**The fit check.** 12 read-only agents on Opus, one reader and one skeptic an app, 30 nov 2026. trainly · flicks · polo · invoice · mano workers: fits with changes. charmander ledger: out of scope, a static page with no wait, and it does not link the kit.

**Found on the side, not fixed here.** invoice draws guessed rows while its month loads and after a failed load: his own work, private · polo's Vite allow list names a kit folder that no longer exists · polo's foot has no stamp and no `credits` · trainly's OCR passes no progress logger, so the cover's number needs one change there.

**Not built.** Nothing is in `wireframe.css`. No host is changed. `designs/loading/project/loading.css` is the drawn css, not a release. Open before a release: rule 11 and the motion table (the run and the walk are new moves; rule 11 is built, not ruled) · whether it ships inside `wireframe.css` (mano workers inlines only that file at a tag) or as its own sheet (polo links the working tree, unpinned) · the lean.

**Not checked.** The cover with a number and the parts sheet were read in headless Chrome (`designs/loading/shots/`). The canvas boards and the walk in motion were not seen: the browser pane is not signed in.

**Gates.** `./gates.sh .` PASS with `designs/` in · the em dash grep is 0.

## WL-10 · v0.1.1 · the font call moves out, LABEL_FONT is exported · 25 oct 2026

**What.** Flicks takes the kit (its release line, rulings 27 and 28, 25 oct 2026, Fable under Nevil's "build the whole thing", his to veto). Flicks makes no outside call, so the `@import` in `wireframe.css` blocked it, and its map measured labels in a face it could not name.

| change | was | now |
|---|---|---|
| the Archivo `@import` | line 1 of `wireframe.css` | `fonts.css`, a new optional sheet, linked before `wireframe.css`. The sheet links it |
| the label face | a string inside `drawLabel` | `export const LABEL_FONT` in `marks.js`; `drawLabel` uses it |
| the stamp | `some_chords_2026 · v0.1.0` | `some_chords_2026 · v0.1.1` |
| CREDITS | the `@import` in `wireframe.css` · `shots/readme_2026-10-23.png` | `fonts.css` · `shots/readme_2026-10-25.png` |

**Kept.** No file renamed, no `wf-` class renamed, no colour changed. `REUSE.toml` lists `fonts.css` under MIT.

**For a caller.** A page that links `wireframe.css` alone now gets the system stack. Polo links this repo: it adds `fonts.css` before `wireframe.css` to keep Archivo, or it stays on `v0.1.0`. Flicks serves Archivo from its own `fonts/`.

**Not fixed here.** README:7 and CLAUDE.md:5 still say the branch waits on his word to merge; STATE says merged, 24 oct 2026. Their words are his to rewrite before the flip.

**Gates.** `./gates.sh .` PASS · `python3 build.py` twice leaves the sheet the same · the em dash grep is 0 · the tag `v0.1.1` sits on this commit.

## WL-09 · who it is for, in his words · 25 oct 2026

**What.** Nevil, 25 oct 2026, verbatim: "it if a wireframe design system for projects nevil is playing around with he might come back to create a ui for it". Filed as his line for question 7. It is **not** placed on the README or the sheet: the words are rewritten in his text before the flip, and a line on a screen is his to name. Typos are his; the rewrite fixes them.

## WL-08 · the rename, everywhere · 25 oct 2026

**What.** Nevil, 25 oct 2026: first "create A" (keep the old names), then "oh no wait let's do B" and "rename it everywhere". B won. He also said: "before public release, we will rewrite it in my text".

| thing | was | now |
|---|---|---|
| GitHub repo | `wireframe-language` | `some-chords`, still private. The old name redirects |
| folder | `public library/wireframe-language` | `public library/some-chords` |
| the sheet | `wireframe_language_2026.html` | `some_chords_2026.html`, and the stamp reads `some_chords_2026 · v0.1.0` |
| README shot | `shots/readme_2026-10-23.png` | `shots/readme_2026-10-25.png` |

**Kept.** The `wf-` class prefix and the file names `wireframe.css`, `marks.js`, `gates.sh`: callers link them, so a rename is a breaking change for flicks and polo, and it is not a name on a screen. Old entries in this file and in the audit keep the old name, because they record what was true then. The library snapshot of R-021 keeps its old name. The tag `v0.1.0` stays on `123220c`.

**The gate before the flip.** The words are rewritten in his text. His line on who it is for is `owed ·`. CLAUDE.md carries the rule.

**Gates.** `./gates.sh .` PASS · `python3 build.py` leaves the sheet the same · polo and charmander re-pointed in the same sitting.

## WL-07 · questions 5, 6 and 7 ruled · 24 oct 2026

**What.** Nevil: "5 b 6 a 7 - 'some chords'".

| question | ruling | built |
|---|---|---|
| 5 one system or three | **b** · three small releases: the tokens and css parts · the canvas grammar (`marks.js`) · the gates | not split yet. `v0.1.0` names the whole kit until the split. Each release is its own later task |
| 6 is the sheet a screen | **a** · the sheet is a document; the no-words rule covers the frame inside it only | nothing to change: the sheet already works this way |
| 7 the name | **`some chords`** | the sheet's title and heading and the README's heading read `some chords`. The repo name, the folder, the file names and polo's link are not renamed: owed · his word |
| 7 who it is for | owed · nevil. One line in his words | nothing written |

**Not ruled.** Colour, parked. A stroke's cap (question 4), the audit's pick was b, still open.

## WL-06 · v0.1.0 and polo re-pointed · 24 oct 2026

**What.** Nevil ruled both of Fable's picks: "yes 1 and 2".

1. The foot's stamp on the sheet reads `wireframe_language_2026 · v0.1.0`; the `owed ·` slot is filled. The tag `v0.1.0` is annotated and sits on that commit, `123220c`, one commit after the merge `1603f5d`, because the tagged tree has to carry the stamp. `./gates.sh .` PASS; `python3 build.py` leaves the sheet the same.
2. Polo links `wireframe.css` from this repo, not the library snapshot. Its record is polo's D-030. On screen only the face changed.

**Not ruled.** One system or three small releases (question 5) · the sheet as a screen (6) · the name and who it is for (7) · colour, parked. If question 5 ends in three releases, `v0.1.0` names the whole kit until then.

## WL-05 · the rulings of 23 oct 2026

**What.** Nevil vetted the canvas `wireframe language · vet`, one decision per board, A (today) against B (his hand), and ruled: "agree on all fronts, except for 12, that is B". The canvas plan is charmander's `briefs/2026-10-23_vet_canvas.md`; the build brief is `briefs/2026-10-23_rulings_build.md`. Built on `his-hand`, one commit per row, then this record. Every commit is UTC. `main` is untouched. Nothing is pushed.

| board | ruling | built |
|---|---|---|
| colour | parked, not refused | every colour value back to `main`'s: `tokens.css`, `wireframe.css`, `marks.js`, the sheet's swatches, contrast and favicon, `gates.sh`'s allowed list. What R-024 measured stays in WL-04, the record |
| 01 state lines | B | kept: every state line in ink, faint by size and dash, no alpha |
| 02 numbers | B | kept: flush right, tabular |
| 03 labels | B | kept: lowercase, untracked |
| 04 the mark | B | `.wf-mark` 13px, 600, lowercase, no tracking, a solid 1px underline as wide as the word |
| 05 the foot | B | kept: the stamp, the count, the legend, `credits` |
| 06 the face | B | `--face` is Archivo first, the system stack after · the Google Fonts `@import` opens `wireframe.css` · a stand-in, his own grotesk `owed ·` · CREDITS: Archivo, Omnibus-Type, SIL OFL 1.1 |
| 07 the kind word | B | a new atom `.wf-kind`: italic, 400, 12px, ink-light |
| 08 fill as a state | A | no change: no fill |
| 09 the see-through chip | A | no change: rule 4 |
| 10 radius | A | no change: radius 0 on every box and control · the board drew corners, not stroke caps |
| 11 the dashed box corners | B | a new part `.wf-box-dashed`, `border-image` from an inline svg tile, `round` · dash 10, gap 10, a 6px arm each way at a corner, the deck at half · border-image held in headless chrome at 120, 260 and 520 wide, 1x and 2x · the pseudo-element fallback was not needed · a plain dashed border shows where border-image fails |
| 12 a mono for data | B | a new token `--mono`, the system mono, a named mono `owed ·` · it carries a number in a table cell, `.wf-stamp`, `.wf-status` and a new `.wf-data` |
| 13 the ring | B | the pick ring says chosen, with its numeral · focus is a square outline, 2px, ink, 3 off · never a second ring |
| 14 motion | B | the principle in the README grammar table and the `marks.js` header · the budget gains element, trigger and easing per move, from flicks `map.js` |

**The seven questions of WL-03.** 1 the serif dress: ruled, no serif, no tracked capitals · 2 grey as a state: ruled, every state line in ink · 3 one mark for two facts: ruled, one fact per mark · 4 the radius on stroke caps: ruled for boxes and controls, radius 0 (board 10) · caps: open, his call · 5 one system or three small releases: open · 6 whether the sheet is a screen: open · 7 the name and who it is for: open. Colour: parked.

**Where the build read a fact, not the brief.**
1. Motion. The brief guessed nudge `ease` on a pan and flight on a pick. `map.js` says both camera moves ease in and out (`ease()`, quadratic, line 216), the nudge comes when a click would leave the film under a box, and the flight when the bar was asked to go somewhere (lines 53 to 58). The reveal is ease-out, cubic (line 493). The tables carry the file's words.
2. The focus outline. On a node with a pick ring, the outline sits 3 off the ring, not off the disc, so the square and the ring never cross. On a node with no ring it sits 3 off the disc, as the brief set it.
3. The mono. The `th` over a number is a label, so it stays in the face. Only the `td` takes the mono.
4. The face reaches the canvas: `marks.js` labels set Archivo first, and the sheet draws them again when the face has loaded.

**Open, his call.** The dashed box's svg carries the ink hex itself, so a change of `--ink` must change it too · the three grey steps on box focus, button hover and field focus (WL-04) · whose the 2023 deck is (R-024).

**The refute, 23 oct 2026.** A fresh subagent tried to break the build. It found no high, three medium and nine low. All twelve are fixed, one commit each.
1. Three STATE lines went stale with the colour revert: polo's hexes pass the gate again, `--dim` is `main`'s, the grammar is ruled.
2. A merge into `main` stopped on two STATE hunks from `main`'s 08e49a1. `main` is merged into `his-hand`, the branch's side kept. A merge into `main` now runs clean.
3. Question 4 said a dash ends butt. Board 10 drew corners, not caps. Radius 0 on boxes and controls is ruled; a stroke's cap is open, his call.
4. Low: the `@import` loads Archivo italic 400, so `.wf-kind` is a true italic · the motion triggers name every call site in flicks `map.js` · README rules 3, 4 and 6 mark only the drawn clause as ruled · the sheet's data is all in the mono · the focus outline snaps to whole pixels · `gates.sh` reads a `%23` hex · the serif dress is ruled out, not offered · row 11 names its fallback · the sheet's meta line names README rules 1, 5, 11 as built, and section 09 names WL-05.

## WL-04 · his hand · proposed, not ruled · 13 oct 2026

**What.** Branch `his-hand`. The kit with only the changes the author's own work settles. The evidence is R-024, in the author's private design library: nine bodies of his work, each read refuted by a skeptic, synthesised and judged from three sides. Everything his work does not settle stays as `main` has it and waits on him in STATE. Nevil rules by merging.

| change | on main | on the branch | evidence (R-024) |
|---|---|---|---|
| the inks go neutral | `--paper #fdfcf8` · `--ink #1c1b18` · `--ink-light #6b675c`, chroma 5, 4, 15 | `#fafafa` · `#0f0f0f` 18.36 : 1 · `#666666` 5.50 : 1, chroma 0 | his CVs of 2024 to 2025, measured. `#666666` is derived: his ink at about 63 percent. His label grey `#9c9c9c` is 2.63 : 1; the floor wins |
| the dark ground takes his values | `--sky #0b0b0d` · `--star #f4f2ec` · `--dim #7e7a71` | `#000000` · `#fafafa` 20.12 : 1 · `#777777` 4.69 : 1 | his two case studies, measured. `#777777` is derived: no dim ink was measured on his dark pages |
| the state pairs and the canvas go to ink | off chip, ghost, edge in ink-light · faint at alpha 0.85 · lit and a leading label as ink against ink-light | the chip, row and table pairs and every canvas line in `--ink` · state by dash and weight · `FAINT_ALPHA` goes · lit is a heavier ghost line · a label leads by weight 600 · `.wf-owed` keeps the light ink · left open: `.wf-box:focus-within`, `.wf-btn:hover` and `.wf-in:focus` still step from ink-light to ink | rule 7 and WL-03. The 2023 deck draws solid and dashed in one dark ink, p008, p010, p013 |
| numbers flush right | `.wf-table .wf-num` left | right, tabular figures, its own column, the th too | his own work, private |
| labels lowercase | `.wf-label` and `.tag` in tracked capitals | lowercase, untracked · `.wf-mark` unchanged | his labels are lowercase and untracked everywhere |
| the foot names the page | a count and a legend | `.wf-stamp` before the count, light ink | the 2020 CV prints its file name · the CVs print page n of 3 · the posts print n/4 |
| credits | none | `CREDITS.md` · a `credits` label in the sheet's foot | CH-10, Nevil 13 oct 2026 |
| where it comes from | the README says the layer was lifted from flicks | a README section, one row per rule or part | R-024's ancestors table |

**Also.** The chip's hover was a step from ink-light to ink. With the off chip in ink, that step is gone, so the hover underlines the word, as `.wf-row` does. The gate's allowed list holds five values for six tokens: `--paper` and `--star` share `#fafafa`. The README shot is taken again: `shots/readme_2026-10-13.png`, 1440 by 1000. The sheet gains a foot: the stamp and the credits label. No new sentence on the sheet; section 02 and the swatch lines changed words and numbers.

**The refute, 13 oct 2026.** A fresh subagent tried to break the branch. It found one high, six medium and six low. Eleven are fixed, one commit each. Two are narrowed, not fixed: the ink claim (3) and `--dim` (9).
1. `.wf-act:hover` went to ink-light, a grey step as a state, on the new `credits` label too. It now thickens its underline to 2px.
2. At 390 the frame's stamp wrapped the foot to 41px, and the foot cut the `3 Parasite` ring. The foot is one line now, cut with an ellipsis, 25px.
3. "Every state line in ink" said more than the build does. The row above and the `--ink` swatch now name the state pairs and the canvas. The three grey steps on box, button and field stay, his call. 6ecfb37's message is not rewritten.
4. The sheet and two file headers still named flicks as the source of the values. Section 09 splits names (flicks) from values (R-024), with a row for the state inks.
5. The README's `when flicks changes` would bring the warm values back, and its list of differences had none of WL-04. Both are rewritten.
6. The lowercase `.tag` lost its mark. It is weight 600 in ink now.
7. The README said `#fafafa` and `#0f0f0f` were measured on every page. R-024 has `#fafafa` from E's A4-3 on and `#0f0f0f` on three name crops and F 2024's name.
8. Low: the sheet's own tables take the dotted ink rule · `gates.sh` reports alpha (css opacity under 1, a canvas `globalAlpha` other than 1) and names `#000000` and `#777777` as the dark ground's only · the faint node's dash is 1 2 at line 1, so it reads as a ring · `lit` is dropped from the solid demos, where it drew nothing · the sheet's stamp has a version slot, `owed ·`.
9. `--dim #777777` has no rule behind it. It is 4.69 : 1 on sky, under the 5.50 floor. The value stays, as the brief set it. The rule is `owed ·`. The darkest grey that clears 5.50 on `#000000` is `#838383` (5.54 : 1), not `#868686` as the refute said.

**Not changed, his call.** The face (the system stack stays; his hand always picks a grotesk) · a mono for data and marks · `.wf-mark` in capitals or lowercase · fill as a state and the one black band · colour as a category code · the see-through chip, FL-22 · radius on controls · the dashed box's drawn corners · the name, and who it is for.

## WL-03 · the atoms audit · 9 oct 2026

**What.** The layer read to atoms and run against R-015's 44-item gate and the hygiene skill's build gates, from the brief of 9 oct 2026. The file: [audit/2026-10-09_atoms.md](audit/2026-10-09_atoms.md). The sheet measured in headless Chrome at 1280 and 390. Flicks, polo and sirens read by a subagent, read only.

**Found.**
1. 54 rows carry a decision: 3 ruled by Nevil (44px targets, the owed slot, keyboard first), 21 built with a written reason and unruled, 30 default. Polo took the whole layer on his word (polo D-028); that rules the adoption, not a value.
2. Two users, not three. Polo links the layer; flicks is its source and keeps its own copy; sirens neither links nor copies it.
3. The canvas breaks rule 7: ink against ink-light says lit, and alpha 0.85 says faint. One ring says chosen and focused. Size says the number and, with no number, ghost or faint.
4. One spacing scale with four strays (2, 6, 56, 64). Five hover treatments; the word action goes lighter where the rest go darker.

**Fixed without asking, one commit each.** 2733fe4 the sheet's prose rule no longer overrides the layer's parts · 89723e2 one bold, 600 · d0a9256 `role="img"` from the frame to its canvas · e7ca74b the box specimen holds data · 0805213 a favicon · 7a9623f faint is named unexplored · 2f19011 the README drops sirens as a user · ca6d0d2 the README shot again · 9a785f6 mends 2733fe4 · e8bae91 the README names abyss.

**The refute.** A fresh subagent broke two claims: the spacing counts were from before the fixes, and 2733fe4 took the 68ch column off one line and missed `.meta`. It moved three rows of the tally (5 · 19 · 30 became 3 · 21 · 30) and corrected six smaller facts. Sirens, the marks table, the contrast and the targets held. All of it is in the audit's last section.

**Waits on Nevil.** Seven questions, part 4 of the audit: the serif dress · grey as a state · one mark for two facts · the radius on stroke caps · one system or three small releases · whether the sheet is a screen · the name and who it is for.

## WL-02 · the refute · 9 oct 2026

**What.** A fresh subagent read the repo after WL-01. It found six things.
1. `gates.sh` gave a false PASS on a path with a space. `echo "$files" | xargs grep` split the path, and `2>/dev/null` hid the error. A css file with `border-radius: 4px` in a folder named `has space` printed PASS.
2. A sheet chip carried a real first name.
3. The sheet's foot line was hidden. The `<p>` had `wf-foot` but not `foot`, so `.frame .foot` did not place it.
4. Two sheet lines were stale. The caption said the titles and scores were the author's own. Section 09 said nothing had run in a second project.
5. `LICENSES/MIT.txt` was missing.
6. The first commit carried a personal email address.

**What changed.**
1. `gates.sh` reads the file list into a bash array from `find -print0` and calls `grep -H` on it. It also reads `.jsx` and `.mjs`. The header and the empty message name the real set. The em dash pattern is `$'\xe2\x80\x94'`, so the file carries no literal em dash. A `.tsx` with `border-radius: 4px; box-shadow: 0 1px red` in `has space/` now prints both hits and FAIL. A single-file run prints the file name.
2. The chip's real first name is replaced by a fictional name, `mj`, on 9 oct 2026.
3. The foot's class is `wf-foot foot`. Once placed, `.sheet p` lifted it 12px and capped it at 68ch, so `.frame .foot` also sets `margin: 0; max-width: none`. The screenshot shows it across the frame's bottom edge.
4. The caption keeps only its first sentence. The section 09 sentence is cut. The sheet's paste block is now the README's.
5. `LICENSES/MIT.txt` is in. `REUSE.toml` adds `*.md` beside `**/*.md`. `AI_POLICY.md` is the updated kit copy.
6. Later commits use the GitHub no-reply address. The first commit waits on Nevil: a rewrite and a force push, his call.

**Also.** The README drops its Claude line; `AI_POLICY.md` carries it. The README gains a clone line and a line on the private names (flicks, polo, R-numbers, FL-numbers).

## WL-01 · the repo opens from R-021 · 9 oct 2026

**What.** This repo starts from the R-021 snapshot in the author's design library (3 oct 2026): the sheet, `wireframe.css`, `marks.js`, `gates.sh`, `build.py`. The library folder stays as the snapshot. This repo is the live copy.

**The three gaps polo found, closed in the first commit.**
1. `gates.sh` now reads `.ts` and `.tsx`. A scratch `.tsx` with `border-radius: 4px` fails the gate.
2. `wireframe.css` adds `--tap: 56px`, a target above 44px where a miss costs (polo's log form). No other token changed.
3. The README notes that a Vite project needs the folder in `server.fs.allow`, with the project's own folder kept in the list.

**Also.** `tokens.css` copies the `:root` block out of `wireframe.css` so the tokens can carry CC0. `wireframe.css` keeps its own copy, so nothing that links it breaks. The sheet's paste block lost its absolute home path. Code is MIT, the sheet and the words CC BY 4.0, `tokens.css` CC0. No font file rides; the sheet uses system fonts.

**Waits on Nevil.** Visibility (private until he flips it) · the author line · direction b · the sheet's sample: a chip that carried a real first name, replaced by a fictional name on 9 oct 2026 (WL-02), and the caption on his own titles and scores, cut the same day.
