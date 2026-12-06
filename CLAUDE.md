# some chords · the anchor

**What.** A wireframe language: two inks on one paper, hairlines, no fill. It is the flicks wire layer, lifted out (R-021 in the author's design library, 3 oct 2026). This repo is the live copy from 9 oct 2026. Live state: [STATE.md](STATE.md). Decisions: [DECISIONS.md](DECISIONS.md).

**Status.** On `main`: most of the grammar ruled by Nevil on 23 oct 2026 (WL-05), merged 24 oct 2026, colour parked. The README marks each rule.

## the files

| file | what |
|---|---|
| `some_chords_2026.html` | the sheet. Live, uses the layer. Add no sentence to it. |
| `wireframe.css` | the layer. Tokens, parts, the cover, phone rules. |
| `fonts.css` | optional. Archivo from Google Fonts, the one outside call. Since v0.1.1. |
| `tokens.css` | the `:root` block of `wireframe.css`, copied out, CC0. Change both together. |
| `marks.js` | the node grammar for a 2d canvas. |
| `gates.sh` | the greppable bans. Reads css, html, js, jsx, mjs, ts, tsx. Paths with spaces are safe. |
| `build.py` | inlines `marks.js` and `VERSION` into the sheet. |
| `VERSION` | the release stamp, one line. The one source. The sheet's foot shows it as its last line. |
| `README.md` | the guide. `REUSE.toml` says which path carries which licence. |
| `CREDITS.md` | people · fonts and licence · assets · code taken in · what AI wrote. The sheet's foot links it. |

## the loop

Plan on Fable · build on Opus · one fresh subagent refutes · run the gates · record in STATE and DECISIONS · commit. Nevil flips visibility by hand.

## the gates

1. `./gates.sh .` prints PASS.
2. `python3 build.py` leaves the sheet unchanged when `marks.js` did not change.
3. The em dash grep is 0 on every file. The banned-word grep is 0.
4. No email, phone or absolute home path in any file. The only real person named is the author, as copyright holder and as the one who rules. Sample people are fictional, from the Spider-Man films.

## rules

- Facts are sacred. A missing fact is an `owed · nevil` slot.
- Writing law: lowercase headers, bold lead-ins, no em dashes, middle dot as separator, dates as `9 oct 2026`.
- Nevil sets visibility by hand. Never change visibility. Never force-push.
- **Before the flip, the words are rewritten in his text** (Nevil, 25 oct 2026). The README, the sheet's prose, CLAUDE.md and every sentence Claude wrote are his to redo. The line on who it is for is his, and it is `owed ·`. Do not offer to flip until that is done.
