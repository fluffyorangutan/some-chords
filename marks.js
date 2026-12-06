// marks.js · the flicks node grammar, lifted out of src/views/map.js (FL-20 to FL-25).
// the hex values are main's, from flicks: colour is parked, 23 oct 2026.
// ink on every node, edge and label is WL-04's (R-024).
// an es module with no imports. it draws on a 2d canvas context and touches no dom.
//
// one number drives size. one channel carries each fact, and no two facts share one:
//   size          a number the person gave (flicks: a score)
//   solid         held · a thing in the record
//   dotted        a ghost · a candidate, not yet held
//   faint         unexplored · revealed by a click, not held. smaller and a sparser dash
//   ring + numeral  chosen · a pick, in order
//   square outline  focus · where the keyboard is. the kit's :focus-visible as a mark, never a second ring
//   stroke rising a second axis (flicks: love), never a size and never a fill
//
// a lighter grey is never a state. a lighter grey is how a stroke falls under 3 : 1.
//
// motion, ruled 23 oct 2026: the frame holds still · the content swaps · geometry moves,
// words appear · no fade-in. marks.js draws one frame and moves nothing. the moves a canvas
// may make, from flicks src/views/map.js (read 23 oct 2026), element · trigger · time · easing:
//   reveal  a node, newly lit · a click, a find from the bar · 240ms · ease-out, cubic
//   nudge   the camera · a click, back, an arrow key, a row's focus, a box that grows, a re-rank,
//           when a kept film would sit under a box · 500ms · ease-in-out, quadratic
//   flight  the camera · the bar, a dragged region, the 0 key · 1100ms · ease-in-out, quadratic
// under reduced motion flicks skips the reveal and jumps the camera.
//
// left out, because the app keeps them in map.js and they are not the grammar: the
// 240ms reveal growth, the 0.58 far-zoom (pass { zoom: 0.58 } for it), and label
// placement with flip and collision. drawLabel puts a name where you tell it.

export const INK = '#1c1b18';         // every state line, fill and label
export const INK_LIGHT = '#6b675c';   // a missing fact only. never a state
export const PAPER = '#fdfcf8';       // under a label, so a line passes under the name

// the label face, 11px. drawLabel sets it, and 600 before it when a label leads.
// a caller measures a label in it, so its own boxes match the drawn ones.
export const LABEL_FONT = '11px "Archivo", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif';

export const GHOST_DASH = [1.6, 1.8];
export const FAINT_DASH = [1, 2];     // dots, where the ghost has dashes. this, a thinner line and a smaller size tell faint from ghost
export const EDGE_DASH = [2, 3];      // an edge is secondary to a node, so it is dotted

export const PICK_GAP = 4.5;          // the pick ring sits this far out from the node
export const PICK_LINE = 2.2;         // and is this heavy
export const FOCUS_OFFSET = 3;        // the focus outline sits this far off the node, or off its ring
export const FOCUS_LINE = 2;          // and is this heavy: the kit's outline, 2px, offset 3

// size is the number and nothing else. a thing with no number has one size.
// flicks scores run 0 to 10 and only 5.5 and up grow the dot.
export function radius(value, { state = 'solid', zoom = 1, base = 2.6, floor = 5.5, step = 1.45,
                                ghost = 3.2, faint = 2.2 } = {}) {
  if (value === null || value === undefined) return (state === 'faint' ? faint : ghost) * zoom;
  return (base + Math.max(0, value - floor) * step) * zoom;
}

// draw one node. n = { x, y, value, state, lit, up, pick, focus }
//   state  'solid' | 'dotted' | 'faint'
//   lit    true under the pointer, in the open card, or chosen: a heavier ghost line.
//          a solid or faint node draws no lit look. its label leads instead: drawLabel lead
//   up     true draws the rising stroke (the second axis)
//   pick   true draws the heavy ring: chosen, one fact. the numeral is a label, set by the caller
//   focus  true draws the square outline: focus, one fact. chosen and focused draws both
export function drawNode(g, n, opts = {}) {
  const st = n.state || 'solid';
  const rad = radius(n.value, { ...opts, state: st });
  g.save();
  g.beginPath();
  g.arc(n.x, n.y, rad, 0, Math.PI * 2);
  if (st === 'solid') {
    g.setLineDash([]);
    g.fillStyle = INK;
    g.fill();
  } else if (st === 'dotted') {
    g.setLineDash(GHOST_DASH);
    g.lineWidth = n.lit ? 2 : 1.2;
    g.strokeStyle = INK;
    g.stroke();
  } else {
    g.setLineDash(FAINT_DASH);
    g.lineWidth = 1;
    g.strokeStyle = INK;
    g.stroke();
  }
  g.restore();

  if (n.up) {
    g.save();
    g.beginPath();
    g.moveTo(n.x, n.y - rad - 1.5);
    g.lineTo(n.x, n.y - rad - 7);
    g.lineWidth = 1.2;
    g.strokeStyle = INK;
    g.stroke();
    g.restore();
  }
  if (n.pick) {
    g.save();
    g.setLineDash([]);
    g.beginPath();
    g.arc(n.x, n.y, rad + PICK_GAP, 0, Math.PI * 2);
    g.lineWidth = PICK_LINE;
    g.strokeStyle = INK;
    g.stroke();
    g.restore();
  }
  if (n.focus) {
    // a square, 2px, in ink. its inner edge sits FOCUS_OFFSET off the node, or off the
    // pick ring when there is one, so the two marks never cross.
    const edge = rad + (n.pick ? PICK_GAP + PICK_LINE / 2 : 0) + FOCUS_OFFSET;
    const h = edge + FOCUS_LINE / 2;      // the stroke's centre line
    // snap each side to the device grid, so the 2px line covers whole pixels on all four sides.
    const m = g.getTransform ? g.getTransform() : { a: 1, d: 1, e: 0, f: 0 };
    const snap = (v, k, o) => {
      const w = Math.round(FOCUS_LINE * Math.abs(k)), half = w % 2 ? 0.5 : 0;
      return (Math.round(v * k + o - half) + half - o) / k;
    };
    const x0 = snap(n.x - h, m.a, m.e), x1 = snap(n.x + h, m.a, m.e);
    const y0 = snap(n.y - h, m.d, m.f), y1 = snap(n.y + h, m.d, m.f);
    g.save();
    g.setLineDash([]);
    g.lineWidth = FOCUS_LINE;
    g.lineJoin = 'miter';
    g.strokeStyle = INK;
    g.strokeRect(x0, y0, x1 - x0, y1 - y0);
    g.restore();
  }
}

// a line between two nodes, dotted, in ink. the dash says secondary.
export function drawEdge(g, a, b) {
  g.save();
  g.strokeStyle = INK;
  g.setLineDash(EDGE_DASH);
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(a.x, a.y);
  g.lineTo(b.x, b.y);
  g.stroke();
  g.restore();
}

// a name, on a paper patch so a line passes under it and never through it.
// ink always. weight 600 when it leads (picked, focused, hovered), 400 when it does not.
export function drawLabel(g, text, x, y, { lead = false, no = null, font } = {}) {
  const f = font || LABEL_FONT;
  g.save();
  g.font = f;
  g.textBaseline = 'middle';
  const bold = '600 ' + f;
  const tf = lead ? bold : f;
  let nw = 0;
  if (no) { g.font = bold; nw = g.measureText(String(no)).width + 5; }
  g.font = tf;
  const w = nw + g.measureText(text).width;
  g.fillStyle = PAPER;
  g.fillRect(x - 2, y - 7, w + 4, 14);
  g.fillStyle = INK;
  if (no) { g.font = bold; g.fillText(String(no), x, y); g.font = tf; }
  g.fillText(text, x + nw, y);
  g.restore();
  return { x: x - 2, y: y - 7, w: w + 4, h: 14 };
}
