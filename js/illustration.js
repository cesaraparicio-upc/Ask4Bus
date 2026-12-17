/* Draws the night map and the four moments of the idea. It is an illustration: the routes are fixed drawings, nothing is calculated. */
(function () {
  'use strict';
  const MAP = window.TORRE_BARO, $ = id => document.getElementById(id), svg = $('svg');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, NS = 'http://www.w3.org/2000/svg';
  const C = { night: '#0E1A2E', forest: '#12233A', house: '#2A3E5C', road: '#3A5274', far: '#8FA3C0', peach: '#FFB27A', light: '#F4EEE8' };
  const METRO = 0, YOU = 3, FIRST = 17, LAST = 14;
  const stops = MAP.stops.map(([name, x, y]) => ({ name, x, y }));

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    (parent || svg).append(e); return e;
  }
  const line = pts => pts.map(p => p.map(v => Math.round(v * 10) / 10).join(',')).join(' ');

  /* the land fades out at its edges, so the map has no visible frame */
  const defs = el('defs', {});
  el('feGaussianBlur', { stdDeviation: 26 }, el('filter', { id: 'soft', x: '-10%', y: '-10%', width: '120%', height: '120%' }, defs));
  el('rect', { x: 46, y: -90, width: MAP.w - 92, height: MAP.h + 30, rx: 60, fill: '#fff', filter: 'url(#soft)' }, el('mask', { id: 'edge', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: MAP.w, height: MAP.h }, defs));
  const land = el('g', { mask: 'url(#edge)' }), road = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  el('path', { d: MAP.forest, fill: C.forest, 'fill-rule': 'evenodd' }, land);
  el('path', { d: MAP.highway, fill: '#1C2E49' }, land);
  MAP.roads.forEach(p => el('polyline', { points: line(p), stroke: C.road, 'stroke-width': 6, ...road }, land));
  el('path', { d: MAP.buildings, fill: C.house }, land);
  const trial = el('polyline', { stroke: C.light, 'stroke-width': 4.5, 'stroke-dasharray': '2 12', ...road });
  const route = [26, 15, 6].map(w => el('polyline', { stroke: C.peach, 'stroke-width': w, opacity: w > 6 ? .13 : 1, ...road }));
  const marks = el('g', {}), bus = el('g', {});
  el('rect', { x: -25, y: -13, width: 50, height: 26, rx: 7, fill: C.peach, stroke: C.night, 'stroke-width': 4 }, bus);
  el('rect', { x: 11, y: -8.5, width: 7, height: 17, rx: 2, fill: C.night }, bus);
  const labels = el('g', {});

  /* a point at some distance along a route, with the direction of travel */
  function measure(pts) {
    const at = [0]; for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts, at, length: at[at.length - 1] };
  }
  function cut(m, s) {
    let i = 1; while (i < m.at.length - 1 && m.at[i] <= s) i++;
    const p = m.pts[i - 1], q = m.pts[i], t = Math.min(1, (s - m.at[i - 1]) / (m.at[i] - m.at[i - 1] || 1));
    const x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t;
    return { x, y, dir: Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI, ahead: [[x, y], ...m.pts.slice(i)] };
  }
  const reach = (m, stop, from) => { let best = 0, d = Infinity; m.pts.forEach((p, i) => { const q = Math.hypot(p[0] - stops[stop].x, p[1] - stops[stop].y); if (m.at[i] >= (from || 0) && q < d - 1) { d = q; best = m.at[i]; } }); return best; };
  const booked = measure(MAP.routes.booked), chosen = measure(MAP.routes.gaps[0]);
  const atYou = reach(chosen, YOU), atFirst = reach(chosen, FIRST, atYou);

  let beat = -1, moved = 70, unit = 1, timer = 0, last = 0, seen = false;
  function label(i, text) {
    const s = stops[i], size = 14.5 * unit, right = s.x < 600;
    el('text', { x: s.x + (right ? 1 : -1) * (14 + 10 * unit), y: s.y + size * .34, 'text-anchor': right ? 'start' : 'end', 'font-size': size, 'font-weight': 650, fill: C.light, stroke: C.night, 'stroke-width': 5 * unit, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }, labels).textContent = text || s.name;
  }
  function draw() {
    const now = cut(beat === 3 ? chosen : booked, moved), k = Math.max(1, unit * .62);
    route.forEach(r => r.setAttribute('points', line(now.ahead)));
    bus.setAttribute('transform', `translate(${now.x} ${now.y}) rotate(${now.dir}) scale(${k})`);
    marks.textContent = ''; labels.textContent = '';
    stops.forEach((s, i) => {
      if (i === METRO) { el('rect', { x: s.x - 15, y: s.y - 15, width: 30, height: 30, rx: 6, fill: C.light }, marks); el('text', { x: s.x, y: s.y + 8, fill: C.night, 'text-anchor': 'middle', 'font-weight': 800, 'font-size': 23 }, marks).textContent = 'M'; return; }
      const to = i === LAST || (i === FIRST && !(beat === 3 && moved > atFirst));
      el('circle', { cx: s.x, cy: s.y, r: (to ? 11 : 8) * k, fill: to ? C.peach : C.night, stroke: to ? C.peach : C.far, 'stroke-width': 3 }, marks);
    });
    label(METRO, 'Metro');
    if (beat < 1) { label(FIRST, 'First drop-off'); label(LAST, 'Second drop-off'); }
    if (beat > 0 && !(beat === 3 && moved > atYou)) {
      const s = stops[YOU];
      el('circle', { cx: s.x, cy: s.y, r: 16 * k, fill: C.light, stroke: C.night, 'stroke-width': 4 }, marks);
      label(YOU, 'You, Casal de Barri');
    }
  }
  function frame(t) {
    if (beat !== 3 || !seen) { last = 0; return; }
    if (last) moved = Math.min(chosen.length, moved + Math.min(100, t - last) * .075);
    last = t; draw();
    if (moved < chosen.length) requestAnimationFrame(frame); else last = 0;
  }
  const beats = [...$('story').children], gaps = [...$('gaps').children];
  function tryGap(i) { trial.setAttribute('points', line(MAP.routes.gaps[i])); gaps.forEach((g, k) => g.classList.toggle('on', k === i)); }
  function tell(n) {
    if (n === beat) return;
    beat = n; moved = 70; last = 0; clearInterval(timer); trial.setAttribute('points', '');
    if (n === 2) { let i = 0; tryGap(0); if (!calm) timer = setInterval(() => tryGap(i = (i + 1) % 3), 1700); }
    draw();
    if (n === 3 && !calm && seen) requestAnimationFrame(frame);
  }
  new ResizeObserver(() => { const m = svg.getScreenCTM(); unit = Math.max(.8, 1 / (m ? m.a : 1)); draw(); }).observe(svg);
  tell(0);
  const middle = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) tell(beats.indexOf(e.target)); }), { rootMargin: '-62% 0px -37% 0px' });
  beats.forEach(b => middle.observe(b));
  new IntersectionObserver(es => es.forEach(e => { seen = e.isIntersecting; if (seen && beat === 3 && !calm && !last) requestAnimationFrame(frame); })).observe($('map'));
})();
