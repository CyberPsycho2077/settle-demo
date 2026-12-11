/* Settle demo: the mouth model used by the brushing coach and the practice dashboard.
   An occlusal (top-down) view of both arches: 28 adult teeth placed along an elliptical arch by arc
   length, so every tooth sits at its true spacing. Zones follow the brushing order. */
window.SettleTeeth = (() => {
  'use strict';

  const CX = 160, RX = 100, RY = 84, CY_UP = 106, CY_LO = 182, GAP = 1.8;
  // Per side, from the midline outwards: width along the arch, depth across it, corner radius, kind.
  const TEETH = [
    [24, 15, 6, 'inc'], [19, 14, 6, 'inc'], [19, 18, 9, 'can'],
    [19, 20, 8, 'pm'], [19, 21, 8, 'pm'], [25, 25, 9, 'mol'], [23, 24, 9, 'mol']
  ];
  const ORDER = ['UL', 'UF', 'UR', 'LR', 'LF', 'LL'];

  // Arc-length lookup from the midline (t = 90deg). side 1 = screen right (t falls), -1 = screen left (t rises).
  const table = (side) => {
    const rows = [[0, Math.PI / 2]];
    let t = Math.PI / 2, s = 0;
    const dt = 0.0005;
    while (s < 260) {
      s += Math.hypot(RX * Math.sin(t), RY * Math.cos(t)) * dt;
      t += side > 0 ? -dt : dt;
      rows.push([s, t]);
    }
    return rows;
  };
  const TABLES = { 1: table(1), '-1': table(-1) };
  const thetaAt = (d, side) => {
    const rows = TABLES[side];
    let lo = 0, hi = rows.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (rows[mid][0] < d) lo = mid + 1; else hi = mid;
    }
    return rows[lo][1];
  };
  const P = (t, upper) => [CX + RX * Math.cos(t), upper ? CY_UP - RY * Math.sin(t) : CY_LO + RY * Math.sin(t)];
  const T = (t, upper) => [-RX * Math.sin(t), upper ? -RY * Math.cos(t) : RY * Math.cos(t)];
  const f = (v) => String(Math.round(v * 100) / 100);

  const total = TEETH.reduce((a, x) => a + x[0] + GAP, 0);
  const frontEnd = TEETH.slice(0, 3).reduce((a, x) => a + x[0] + GAP, 0);

  // Arc along the arch centreline from a distance on the screen-left side to one on the screen-right side.
  const arcPath = (upper, dLeft, dRight) => {
    const tl = thetaAt(dLeft, -1), tr = thetaAt(dRight, 1);
    const [x1, y1] = P(tl, upper), [x2, y2] = P(tr, upper);
    const large = tl - tr > Math.PI ? 1 : 0;
    return `M ${f(x1)} ${f(y1)} A ${RX} ${RY} 0 ${large} ${upper ? 1 : 0} ${f(x2)} ${f(y2)}`;
  };
  // Arc covering one side zone, always drawn left to right across the screen.
  const sidePath = (upper, side, dA, dB) => {
    let [x1, y1] = P(thetaAt(dA, side), upper), [x2, y2] = P(thetaAt(dB, side), upper);
    if (side < 0) [x1, y1, x2, y2] = [x2, y2, x1, y1];
    return `M ${f(x1)} ${f(y1)} A ${RX} ${RY} 0 0 ${upper ? 1 : 0} ${f(x2)} ${f(y2)}`;
  };

  const zones = {}, points = {};
  for (const row of ['U', 'L']) {
    const upper = row === 'U';
    for (const side of [-1, 1]) {
      let d = GAP / 2;
      TEETH.forEach(([w, h, r, kind], i) => {
        const centre = d + w / 2;
        d += w + GAP;
        const t = thetaAt(centre, side);
        const [x, y] = P(t, upper), [tx, ty] = T(t, upper);
        const ang = Math.atan2(ty, tx) * 180 / Math.PI;
        const zone = row + (i < 3 ? 'F' : side < 0 ? 'L' : 'R');
        let g = `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})"><rect class="tooth" x="${f(-w / 2)}" y="${f(-h / 2)}" width="${w}" height="${h}" rx="${r}"></rect>`;
        if (kind === 'mol') g += `<path class="groove" d="M ${f(-w * 0.28)} 0 H ${f(w * 0.28)} M 0 ${f(-h * 0.22)} V ${f(h * 0.22)}"></path>`;
        else if (kind === 'pm') g += `<path class="groove" d="M ${f(-w * 0.22)} 0 H ${f(w * 0.22)}"></path>`;
        g += '</g>';
        (zones[zone] = zones[zone] || []).push(g);
        (points[zone] = points[zone] || []).push([x, y]);
      });
    }
  }

  // Where the toothbrush sits for each zone, as percentages of the 320 x 288 drawing.
  const anchors = {};
  for (const z of ORDER) {
    const pts = points[z];
    const x = pts.reduce((a, p) => a + p[0], 0) / pts.length;
    const y = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    anchors[z] = [(x / 320 * 100).toFixed(1) + '%', (y / 288 * 100).toFixed(1) + '%'];
  }

  const DEFS = `<defs>
<radialGradient id="tEnamel" cx="0.38" cy="0.3" r="0.85"><stop offset="0" stop-color="#FFFFFF"></stop><stop offset="0.62" stop-color="#F7F3FB"></stop><stop offset="1" stop-color="#DDD3EA"></stop></radialGradient>
<radialGradient id="tActive" cx="0.38" cy="0.3" r="0.85"><stop offset="0" stop-color="#EADDF8"></stop><stop offset="0.55" stop-color="#A585C8"></stop><stop offset="1" stop-color="#6A4787"></stop></radialGradient>
<radialGradient id="tClean" cx="0.38" cy="0.3" r="0.85"><stop offset="0" stop-color="#FFFFFF"></stop><stop offset="0.6" stop-color="#E2D6F1"></stop><stop offset="1" stop-color="#B5A0CF"></stop></radialGradient>
<filter id="tShadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.1" flood-color="#5E4878" flood-opacity="0.28"></feDropShadow></filter>
</defs>`;

  // opts: { small, glow, focus: zone id or null, label }
  const svg = (opts = {}) => {
    const gumEnd = total - 4;
    let out = `<svg class="teeth${opts.small ? ' small' : ''}" viewBox="0 0 320 288" role="img" aria-label="${opts.label || 'Mouth map'}">${DEFS}`;
    for (const row of ['U', 'L']) {
      const p = arcPath(row === 'U', gumEnd, gumEnd);
      out += `<path class="gum-outer" d="${p}"></path><path class="gum-inner" d="${p}"></path>`;
    }
    if (opts.glow) {
      for (const row of ['U', 'L']) {
        const upper = row === 'U';
        out += `<path class="glow" data-zone="${row}F" d="${arcPath(upper, frontEnd, frontEnd)}"></path>`;
        out += `<path class="glow" data-zone="${row}L" d="${sidePath(upper, -1, frontEnd + 1, total)}"></path>`;
        out += `<path class="glow" data-zone="${row}R" d="${sidePath(upper, 1, frontEnd + 1, total)}"></path>`;
      }
    }
    out += '<g filter="url(#tShadow)">';
    for (const z of ORDER) out += `<g class="zone${opts.focus === z ? ' focus' : ''}" data-zone="${z}" data-state="todo">${zones[z].join('')}</g>`;
    return out + '</g></svg>';
  };

  return { svg, anchors, order: ORDER };
})();
