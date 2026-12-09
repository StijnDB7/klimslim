/* Finds boxes on a worksheet photo, in the browser, without libraries.
   findBoxes(img) -> [{x, y, w, h, kind}] with x/y/w/h from 0 to 1 and kind:
     'pic'  a filled square, such as a picture
     'box'  an outlined empty-ish box, such as a word or letter box
   How: estimate the paper brightness everywhere, mark pixels clearly darker than the paper as ink,
   then look for (1) blobs that are mostly ink and (2) light areas fully enclosed by ink lines. */
(function () {
  const MAX = 900, TONE = .9, MINBOX = .15;

  function gray(img) {
    const nw = img.naturalWidth, nh = img.naturalHeight, k = Math.min(1, MAX / Math.max(nw, nh));
    const W = Math.max(1, Math.round(nw * k)), H = Math.max(1, Math.round(nh * k));
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, W, H);
    const d = g.getImageData(0, 0, W, H).data, out = new Uint8Array(W * H);
    for (let i = 0, j = 0; i < out.length; i++, j += 4) out[i] = (d[j] * 77 + d[j + 1] * 150 + d[j + 2] * 29) >> 8;
    return { W, H, px: out };
  }

  // paper brightness, which follows shadows: measure it in blocks that are plain paper
  // (fairly even and bright), fill the other blocks (pictures, thick print) from their neighbours, then interpolate
  function paper(W, H, px) {
    const S = Math.max(W, H), B = Math.max(8, Math.round(S / 40)), bw = Math.ceil(W / B), bh = Math.ceil(H / B);
    const blk = new Float32Array(bw * bh), known = new Uint8Array(bw * bh), hist = new Uint32Array(256);
    const pct = (n, q) => { let want = n * q, v = 255; while (v > 0 && (want -= hist[v]) > 0) v--; return v };
    for (let by = 0; by < bh; by++) for (let bx = 0; bx < bw; bx++) {
      hist.fill(0); let n = 0;
      for (let y = by * B; y < Math.min(H, by * B + B); y++) for (let x = bx * B; x < Math.min(W, bx * B + B); x++) { hist[px[y * W + x]]++; n++ }
      const hi = pct(n, .1), mid = pct(n, .5), i = by * bw + bx;
      blk[i] = hi; known[i] = mid >= hi * .9 ? 1 : 0;
    }
    if (!known.some(Boolean)) known.fill(1);
    // fill unknown blocks with the average of known neighbours, growing inward
    for (let changed = true; changed;) {
      changed = false; const add = [];
      for (let by = 0; by < bh; by++) for (let bx = 0; bx < bw; bx++) {
        const i = by * bw + bx; if (known[i]) continue;
        let s = 0, c = 0;
        for (let y = Math.max(0, by - 1); y <= Math.min(bh - 1, by + 1); y++) for (let x = Math.max(0, bx - 1); x <= Math.min(bw - 1, bx + 1); x++) if (known[y * bw + x]) { s += blk[y * bw + x]; c++ }
        if (c) add.push([i, s / c]);
      }
      for (const [i, v] of add) { blk[i] = v; known[i] = 1; changed = true }
    }
    // light smoothing
    const mx = new Float32Array(bw * bh);
    for (let by = 0; by < bh; by++) for (let bx = 0; bx < bw; bx++) {
      let s = 0, c = 0;
      for (let y = Math.max(0, by - 1); y <= Math.min(bh - 1, by + 1); y++) for (let x = Math.max(0, bx - 1); x <= Math.min(bw - 1, bx + 1); x++) { s += blk[y * bw + x]; c++ }
      mx[by * bw + bx] = s / c;
    }
    const bg = new Float32Array(W * H);
    for (let y = 0; y < H; y++) {
      const fy = Math.min(bh - 1, Math.max(0, (y + .5) / B - .5)), y0 = Math.floor(fy), y1 = Math.min(bh - 1, y0 + 1), ty = fy - y0;
      for (let x = 0; x < W; x++) {
        const fx = Math.min(bw - 1, Math.max(0, (x + .5) / B - .5)), x0 = Math.floor(fx), x1 = Math.min(bw - 1, x0 + 1), tx = fx - x0;
        const a = mx[y0 * bw + x0] * (1 - tx) + mx[y0 * bw + x1] * tx, b = mx[y1 * bw + x0] * (1 - tx) + mx[y1 * bw + x1] * tx;
        bg[y * W + x] = a * (1 - ty) + b * ty;
      }
    }
    return bg;
  }

  function integral(W, H, m) {
    const I = new Uint32Array((W + 1) * (H + 1));
    for (let y = 0; y < H; y++) { let row = 0; for (let x = 0; x < W; x++) { row += m[y * W + x]; I[(y + 1) * (W + 1) + x + 1] = I[y * (W + 1) + x + 1] + row } }
    return (x0, y0, x1, y1) => I[y1 * (W + 1) + x1] - I[y0 * (W + 1) + x1] - I[y1 * (W + 1) + x0] + I[y0 * (W + 1) + x0]; // [x0,x1) x [y0,y1)
  }

  // connected components (4-neighbour) of mask==1; returns bbox + pixel count + border contact
  function blobs(W, H, mask) {
    const lab = new Int32Array(W * H), out = [], st = new Int32Array(W * H);
    let id = 0;
    for (let s = 0; s < W * H; s++) {
      if (!mask[s] || lab[s]) continue;
      id++; let sp = 0, n = 0, x0 = W, y0 = H, x1 = 0, y1 = 0; st[sp++] = s; lab[s] = id;
      while (sp) {
        const p = st[--sp], x = p % W, y = (p - x) / W; n++;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        if (x > 0 && mask[p - 1] && !lab[p - 1]) { lab[p - 1] = id; st[sp++] = p - 1 }
        if (x < W - 1 && mask[p + 1] && !lab[p + 1]) { lab[p + 1] = id; st[sp++] = p + 1 }
        if (y > 0 && mask[p - W] && !lab[p - W]) { lab[p - W] = id; st[sp++] = p - W }
        if (y < H - 1 && mask[p + W] && !lab[p + W]) { lab[p + W] = id; st[sp++] = p + W }
      }
      out.push({ x0, y0, x1, y1, n, edge: x0 === 0 || y0 === 0 || x1 === W - 1 || y1 === H - 1 });
    }
    return out;
  }

  window.findBoxes = function (img) {
    const { W, H, px } = gray(img), S = Math.max(W, H), bg = paper(W, H, px);
    const ink = new Uint8Array(W * H);
    for (let i = 0; i < ink.length; i++) ink[i] = px[i] < bg[i] * .8 && px[i] < bg[i] - 18 ? 1 : 0;
    const sumInk = integral(W, H, ink);
    // tone: anything a bit darker than the paper, such as the light grey background of a picture
    const tone = new Uint8Array(W * H);
    for (let i = 0; i < tone.length; i++) tone[i] = px[i] < bg[i] * TONE ? 1 : 0;
    const sumTone = integral(W, H, tone);
    const found = [];

    // 1. pictures: areas that are mostly ink
    const r = Math.max(2, Math.round(S * .01)), dense = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const x0 = Math.max(0, x - r), y0 = Math.max(0, y - r), x1 = Math.min(W, x + r + 1), y1 = Math.min(H, y + r + 1);
      dense[y * W + x] = sumTone(x0, y0, x1, y1) > .6 * (x1 - x0) * (y1 - y0) ? 1 : 0;
    }
    for (const b of blobs(W, H, dense)) {
      let { x0, y0, x1, y1 } = b; const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
      if (b.edge || bw < S * .05 || bh < S * .05 || bw * bh > W * H * .2 || bw / bh > 2.2 || bh / bw > 2.2 || b.n < bw * bh * .4) continue; // drawings with white parts can leave a ragged blob
      // trim fuzzy edges: drop outer rows/columns that are less than a quarter tone
      while (y1 - y0 > 4 && sumTone(x0, y0, x1 + 1, y0 + 1) < .25 * (x1 - x0 + 1)) y0++;
      while (y1 - y0 > 4 && sumTone(x0, y1, x1 + 1, y1 + 1) < .25 * (x1 - x0 + 1)) y1--;
      while (x1 - x0 > 4 && sumTone(x0, y0, x0 + 1, y1 + 1) < .25 * (y1 - y0 + 1)) x0++;
      while (x1 - x0 > 4 && sumTone(x1, y0, x1 + 1, y1 + 1) < .25 * (y1 - y0 + 1)) x1--;
      // a blob can run into a neighbour through a shadow: cut at the innermost almost-empty row or column in the outer 30%
      const rowT = y => sumTone(x0, y, x1 + 1, y + 1) / (x1 - x0 + 1), colT = x => sumTone(x, y0, x + 1, y1 + 1) / (y1 - y0 + 1);
      const hh = y1 - y0, ww = x1 - x0;
      for (let y = y0 + Math.round(hh * .3); y > y0; y--) if (rowT(y) < .25) { y0 = y + 1; break }
      for (let y = y1 - Math.round(hh * .3); y < y1; y++) if (rowT(y) < .25) { y1 = y - 1; break }
      for (let x = x0 + Math.round(ww * .3); x > x0; x--) if (colT(x) < .25) { x0 = x + 1; break }
      for (let x = x1 - Math.round(ww * .3); x < x1; x++) if (colT(x) < .25) { x1 = x - 1; break }
      if (x1 - x0 < S * .05 || y1 - y0 < S * .05) continue;
      found.push({ kind: 'pic', x0, y0, x1, y1 });
    }

    // 2. outlined boxes: light areas that are fully closed in by ink lines
    const wall = new Uint8Array(W * H); // ink grown by 1px so small gaps in the lines close
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (ink[y * W + x]) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < H) wall[Y * W + X] = 1;
    }
    for (let i = 0; i < wall.length; i++) wall[i] ^= 1;
    const inPic = (x, y) => found.some(f => x >= f.x0 && x <= f.x1 && y >= f.y0 && y <= f.y1);
    for (const b of blobs(W, H, wall)) {
      const bw = b.x1 - b.x0 + 1, bh = b.y1 - b.y0 + 1;
      if (b.edge || bw < S * .025 || bh < S * .018 || bw * bh > W * H * .1 || b.n < bw * bh * .7 || bw / bh > 9 || bh / bw > 3) continue;
      if (inPic((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2)) continue;
      found.push({ kind: 'box', x0: b.x0 - 2, y0: b.y0 - 2, x1: b.x1 + 2, y1: b.y1 + 2 });
    }

    // only the bigger boxes: small ones (single letters) are dropped. The bar is 15% of a typical picture,
    // or, with no pictures, 40% of the biggest box. A word box under a picture is about 25%, a letter box under 10%.
    const area = f => (f.x1 - f.x0 + 1) * (f.y1 - f.y0 + 1);
    const pics = found.filter(f => f.kind === 'pic').map(area).sort((a, b) => a - b);
    const boxMax = Math.max(0, ...found.filter(f => f.kind === 'box').map(area));
    const bar = pics.length ? pics[pics.length >> 1] * MINBOX : boxMax * .4;
    const kept = found.filter(f => f.kind === 'pic' || area(f) >= bar);
    return kept.map(f => ({ kind: f.kind, x: Math.max(0, f.x0 / W), y: Math.max(0, f.y0 / H), w: Math.min(W, f.x1 + 1) / W - Math.max(0, f.x0 / W), h: Math.min(H, f.y1 + 1) / H - Math.max(0, f.y0 / H) }))
      .sort((a, b) => Math.abs(a.y - b.y) < Math.min(a.h, b.h) / 2 ? a.x - b.x : a.y - b.y); // reading order
  };
})();
