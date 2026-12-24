// Turns the Mermaid sources in research_notes/Concept charts into small static pictures for the site. No page loads Mermaid.
//   node tools/build-charts.mjs                      all charts: writes site/data/charts/ and the group "charts" of site/data/files.js
//   node tools/build-charts.mjs --try <file or folder> [...]   drafts: names the problems, writes nothing into the site
//   --sheet <folder>   also saves pictures of the charts, 6 on each: phone width in light, iPad width in dark
// It needs a copy of mermaid.min.js, version 11: MERMAID_JS=/path/mermaid.min.js, or that path in private/mermaid-path.txt. It draws
// in the browser of career-ops/node_modules (playwright).
//
// A source is one .mmd file, named after the question it explains, with "-" instead of "#": network-dns.mmd is network#dns.
//   accTitle: the title. accDescr: one sentence that says what the chart shows. Both are Mermaid's own words for it.
//   Kinds: flowchart TD, sequenceDiagram, stateDiagram-v2 and erDiagram.
//   A question is a hexagon {{Is it cached?}}. Classes, as in db[Reads the row]:::key, and in a stateDiagram as "class Waiting key":
//     key   the one point that matters most: thick border and bold text. In a sequence, the one Note is that point
//     good  where it works, bad  where it stops, dim  what is only there for the picture
//   A row of a table is written as Mermaid wants it, "int trip_id PK". The picture shows its key and its name, not its type.
// The folder "To check" beside the sources holds drafts that no second reader has finished. They are not drawn for the site.
// The limits are in LIMIT below. A chart that breaks one is named, and the site gets no chart until all of them are fine.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import vm from 'node:vm';
import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), SITE = path.join(ROOT, 'site');
export const SRC = path.join(ROOT, 'research_notes', 'Concept charts'), OUT = path.join(SITE, 'data', 'charts');
// width: 306 px is what a card leaves on a phone of 375 px, so 322 at 14 px gives text of 13.3 px there. height: a page shows a
// picture at most 60% as high as the screen, 490 px on both devices, so 520 gives 13.2 px. All sizes in px.
export const LIMIT = { boxes: 9, words: 5, width: 322, height: 520, bytes: 8192, actors: 4, messages: 10, label: 7, title: 60, alt: 230 };
const FONT = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', SCALE = 1.15;

// ------------------------------------------------------------ sources
const attr = (src, k) => (new RegExp('^\\s*' + k + '\\s*:\\s*(.+)$', 'm').exec(src) || [])[1]?.trim() || '';
export const nameOf = (ref) => ref.replace('#', '-');
// Every question of the site by the name of its file, and the merged ones by the new address.
export function questions(site = SITE) {
  const w = {}; w.window = w; vm.createContext(w);
  ['data/subjects.js', 'data/moved.js'].forEach((f) => { const p = path.join(site, f); if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), w, { filename: f }); });
  const map = new Map(), parts = (w.MOVED || {}).parts || {};
  const follow = (r) => { for (let i = 0; i < 10 && Object.hasOwn(parts, r) && parts[r] !== r; i++) r = parts[r]; return r; };
  const add = (r) => { if (!map.has(nameOf(r))) map.set(nameOf(r), follow(r)); };
  w.SUBJECTS.forEach((g) => g.list.forEach((s) => ['read', 'deeper'].forEach((k) => String(s[k] || '').split(/\s+/).filter(Boolean).forEach(add))));
  Object.keys(parts).forEach(add);
  return map;
}
export function read(files, refs = questions()) {
  return files.map((f) => { const src = fs.readFileSync(f, 'utf8'), name = path.basename(f, '.mmd'); return { file: f, name, ref: refs.get(name) || '', src, title: attr(src, 'accTitle'), alt: attr(src, 'accDescr') }; });
}
const list = (p) => fs.statSync(p).isDirectory() ? fs.readdirSync(p).filter((f) => f.endsWith('.mmd')).sort().map((f) => path.join(p, f)) : [p];

// ------------------------------------------------------------ the browser, one at a time on this computer
function mermaidFile() {
  const note = path.join(ROOT, 'private', 'mermaid-path.txt');
  const p = process.env.MERMAID_JS || (fs.existsSync(note) ? fs.readFileSync(note, 'utf8').trim() : '');
  if (!p || !fs.existsSync(p)) throw new Error('No mermaid.min.js. Name one in MERMAID_JS or in private/mermaid-path.txt');
  return p;
}
async function browser(fn) {
  const lock = path.join(os.tmpdir(), 'build-charts.lock');
  for (;;) {
    try { fs.mkdirSync(lock); break; } catch (e) {
      if (Date.now() - (fs.statSync(lock, { throwIfNoEntry: false })?.mtimeMs || 0) > 180000) { fs.rmSync(lock, { recursive: true, force: true }); continue; }
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  const { chromium } = createRequire(path.join(ROOT, 'career-ops', 'package.json'))('playwright');
  let br;
  try { br = await chromium.launch(); return await fn(br); } finally { if (br) await br.close(); fs.rmSync(lock, { recursive: true, force: true }); }
}

// ------------------------------------------------------------ one chart, inside the browser
// Mermaid finds the places of boxes, lines and texts. This draws them again with the fewest marks: no styles, no markers, no
// script and only two ids, so that the same file fits light and dark mode. Classes: see the block "charts" of site/ui.css.
async function draw({ src, wrap, rank, font }) {
  const actors = (src.match(/^\s*participant\b/gm) || []).length, one = { fontFamily: font, fontSize: 14, htmlLabels: false };
  const gap = actors > 3 ? 6 : actors > 2 ? 16 : 70, width = actors > 3 ? 71 : actors > 2 ? 94 : 116;
  mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'base', ...one, themeCSS: '.key text, .key tspan { font-weight: 650; }', themeVariables: { fontFamily: font, fontSize: '14px' },
    flowchart: { htmlLabels: false, useMaxWidth: false, nodeSpacing: 14, rankSpacing: rank, padding: 6, wrappingWidth: wrap, diagramPadding: 4, subGraphTitleMargin: { top: 2, bottom: 6 } },
    state: { useMaxWidth: false, nodeSpacing: 18, rankSpacing: rank + 2, padding: 6 }, er: { useMaxWidth: false, diagramPadding: 8, nodeSpacing: 22, rankSpacing: 44, entityPadding: 8, minEntityWidth: 70, minEntityHeight: 34 },
    sequence: { useMaxWidth: false, wrap: true, mirrorActors: false, diagramMarginX: 2, diagramMarginY: 2, width, height: 34, actorMargin: gap, wrapPadding: 2, boxMargin: rank > 25 ? 11 : 6, boxTextMargin: 4, noteMargin: 8, messageMargin: 26, messageFontSize: 14, noteFontSize: 14, noteFontWeight: 650, actorFontSize: 14, actorFontWeight: 650 } });
  if (/^\s*erDiagram/m.test(src)) src = src.replace(/^(\s+)\w+ (\w+)(?: (PK|FK|UK))?\s*$/gm, (all, a, name, key) => a + (key ? key + '_ ' : 'o ') + name);
  // A state gets its class only when the class has a style.
  ['key', 'good', 'bad', 'dim'].forEach((c) => { if (/^\s*(stateDiagram|flowchart|erDiagram)/m.test(src) && !new RegExp('classDef ' + c + '\\b').test(src)) src += '\n  classDef ' + c + ' stroke-width:2px'; });
  const dia = await mermaid.mermaidAPI.getDiagramFromText(src), kind = dia.type.replace(/-v2$/, '');
  // Every word of the source. A word that is not here was cut, because its box is too narrow for it.
  const bare = (x) => x.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''), known = new Set(src.replace(/<br\s*\/?>/g, ' ').split(/[\s|"\[\](){}]+/).map(bare));
  const { svg } = await mermaid.render('m', src), host = document.getElementById('host');
  host.innerHTML = svg;
  const S = host.querySelector('svg'), o = S.getScreenCTM(), problems = [], boxes = [], texts = [], labels = [], routes = [];
  const X = (v) => v - o.e, Y = (v) => v - o.f;
  // Parts of the picture, from back to front.
  const layer = { zone: [], life: [], line: [], dash: [], head: [], box: [], mark: [], label: [], text: [] };
  const seen = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 };
  const see = (x, y, r = 0) => { seen.x0 = Math.min(seen.x0, x - r); seen.y0 = Math.min(seen.y0, y - r); seen.x1 = Math.max(seen.x1, x + r); seen.y1 = Math.max(seen.y1, y + r); };
  const R = (el) => { const b = el.getBBox(), m = el.getScreenCTM(); return { x: X(m.e + b.x), y: Y(m.f + b.y), w: b.width, h: b.height }; };
  // Texts: one entry for each printed line, with the middle of the line.
  function rows(el) {
    let l = [...el.querySelectorAll('.text-outer-tspan')];
    if (!l.length) l = [...el.querySelectorAll('tspan')];
    if (!l.length) l = [el];
    return l.filter((t) => t.textContent.trim()).map((t) => { const b = t.getBoundingClientRect(); return { s: t.textContent.trim().replace(/\s+/g, ' '), x: X(b.left), y: Y(b.top), w: b.width, h: b.height }; });
  }
  const words = (l) => l.map((t) => t.s).join(' ').split(' ').filter((t) => /[\p{L}\p{N}]/u.test(t)).length;
  function text(l, cls, left) {
    l.forEach((t) => { see(t.x, t.y); see(t.x + t.w, t.y + t.h); texts.push({ ...t, cls: cls || '' }); layer.text.push({ t: 'text', x: left ? t.x : t.x + t.w / 2, y: t.y + t.h / 2 + 5, s: t.s, cls, left }); });
  }
  function box(b, cls, r) { see(b.x, b.y, 1.5); see(b.x + b.w, b.y + b.h, 1.5); layer.box.push({ t: 'rect', ...b, r, cls }); }
  function shape(d, cls, b) { see(b.x, b.y, 1.5); see(b.x + b.w, b.y + b.h, 1.5); layer.box.push({ t: 'path', d, cls }); }
  // Lines: the points of the path, and an arrow head that is drawn, not referred to.
  function points(d, dx, dy) { return [...d.matchAll(/([MLC])([^MLCZ]+)/gi)].map((m) => { const n = m[2].trim().split(/[\s,]+/).map(Number); return [m[1], ...n.map((v, i) => v + (i % 2 ? dy : dx))]; }); }
  function line(el, cls, tip) {
    const m = el.getScreenCTM(), dx = X(m.e), dy = Y(m.f), n = el.getTotalLength(), a = el.getPointAtLength(n), b = el.getPointAtLength(Math.max(0, n - 6)), s = el.getPointAtLength(0), t = el.getPointAtLength(Math.min(n, 6));
    const seg = el.tagName === 'line' ? [['M', a.x * 0 + s.x + dx, s.y + dy], ['L', a.x + dx, a.y + dy]] : points(el.getAttribute('d'), dx, dy);
    layer[cls === 'dash' ? 'dash' : 'line'].push(seg);
    for (let i = 0; i <= 24; i++) { const p = el.getPointAtLength(n * i / 24); see(p.x + dx, p.y + dy, 1); }
    const end = [a.x + dx, a.y + dy], start = [s.x + dx, s.y + dy], dir = (p, q) => { const x = p.x - q.x, y = p.y - q.y, k = Math.hypot(x, y) || 1; return [x / k, y / k]; };
    routes.push({ el, dx, dy, n });
    return { end, start, out: dir(a, b), back: dir(s, t), tip };
  }
  function head(p, d, reach) {
    const tx = p[0] + d[0] * reach, ty = p[1] + d[1] * reach, bx = tx - d[0] * 8.5, by = ty - d[1] * 8.5;
    see(tx, ty, 1); layer.head.push([[tx, ty], [bx - d[1] * 4.2, by + d[0] * 4.2], [bx + d[1] * 4.2, by - d[0] * 4.2]]);
  }
  function label(g) {
    const l = [...g.querySelectorAll('text')].flatMap(rows); if (!l.length) return;
    const x0 = Math.min(...l.map((t) => t.x)), x1 = Math.max(...l.map((t) => t.x + t.w)), y0 = Math.min(...l.map((t) => t.y)), y1 = Math.max(...l.map((t) => t.y + t.h));
    const b = { x: x0 - 3, y: y0 - 1, w: x1 - x0 + 6, h: y1 - y0 + 2 };
    layer.label.push({ t: 'rect', ...b, r: 0, cls: 'l' }); labels.push({ ...b, s: l.map((t) => t.s).join(' '), n: words(l) }); text(l);
  }
  const named = (n) => String(n.cssClasses || n.cssClass || '').split(/\s+/).filter((c) => ['key', 'good', 'bad', 'dim'].includes(c))[0] || '';

  if (kind === 'sequence') {
    const last = Math.max(...[...S.querySelectorAll('.messageLine0,.messageLine1,rect.note,.loopLine')].map((el) => { const b = R(el); return b.y + b.h; })) + 12;
    [...S.querySelectorAll('rect.actor')].forEach((el) => { const b = R(el), t = [...el.parentNode.querySelectorAll('text')].flatMap(rows); box(b, 'b', 8); text(t, 'n'); boxes.push({ ...b, s: t.map((x) => x.s).join(' '), n: words(t), cls: '' }); });
    [...S.querySelectorAll('.actor-line')].forEach((el) => { const x = X(el.getScreenCTM().e) + el.x1.baseVal.value, y = Y(el.getScreenCTM().f) + el.y1.baseVal.value; layer.life.push([['M', x, y], ['L', x, last]]); see(x, last); });
    [...S.querySelectorAll('.messageLine0,.messageLine1')].forEach((el) => { const l = line(el, el.classList.contains('messageLine1') ? 'dash' : 'line'); if (/cross/.test(el.getAttribute('marker-end') || '')) { const [x, y] = l.end; layer.mark.push([['M', x - 5, y - 5], ['L', x + 5, y + 5], ['M', x + 5, y - 5], ['L', x - 5, y + 5]]); } else head(l.end, l.out, 2.5); });
    [...S.querySelectorAll('.messageText')].forEach((el) => { const t = rows(el); labels.push({ s: t.map((x) => x.s).join(' '), n: words(t), message: true, x: t[0].x, y: t[0].y, w: t[0].w, h: t[0].h }); text(t, 'm'); });
    [...S.querySelectorAll('rect.note')].forEach((el) => { const r = R(el), b = { x: r.x - 5, y: r.y, w: r.w + 10, h: r.h }, t = [...el.parentNode.querySelectorAll('text')].flatMap(rows); box(b, 'k', 4); text(t, 'kt'); boxes.push({ ...b, s: t.map((x) => x.s).join(' '), n: words(t), cls: 'key', note: true }); });
    [...S.querySelectorAll('.loopLine')].forEach((el) => { const m = el.getScreenCTM(), p = ['x1', 'y1', 'x2', 'y2'].map((k) => el[k].baseVal.value); layer.zone.push({ t: 'path', d: [['M', p[0] + X(m.e), p[1] + Y(m.f)], ['L', p[2] + X(m.e), p[3] + Y(m.f)]], cls: 'z' }); see(p[0] + X(m.e), p[1] + Y(m.f), 1); see(p[2] + X(m.e), p[3] + Y(m.f), 1); });
    [...S.querySelectorAll('.labelText,.loopText')].forEach((el) => { const t = rows(el); if (t.length) { layer.label.push({ t: 'rect', x: t[0].x - 3, y: t[0].y - 1, w: Math.max(...t.map((x) => x.w)) + 6, h: t.length * t[0].h + 2, r: 0, cls: 'l' }); text(t, el.classList.contains('labelText') ? 'n' : ''); } });
  } else {
    const heads = [], data = dia.db.getData(), at = new Map(), dom = [...S.querySelectorAll('.nodes .node, .root > .nodes > g')];
    data.nodes.forEach((n) => { const el = dom.find((e) => e.id && (e.id === 'm-' + (n.domId || n.id) || e.id === (n.domId || '') || e.id.replace(/^m-(flowchart-|state-)?/, '').replace(/-\d+$/, '') === n.id)); if (el) at.set(n.id, el); });
    [...S.querySelectorAll('.cluster')].forEach((el) => { const b = R(el.querySelector('rect,path')), t = [...el.querySelectorAll('text')].flatMap(rows); see(b.x, b.y, 1); see(b.x + b.w, b.y + b.h, 1); layer.zone.push({ t: 'rect', ...b, r: 10, cls: 'z' }); text(t, 't'); t.forEach((x) => heads.push(x)); });
    data.nodes.filter((n) => !n.isGroup).forEach((n) => {
      const el = at.get(n.id); if (!el) return problems.push('box not found: ' + n.id);
      const c = named(n), cls = c === 'key' ? 'k' : c === 'good' ? 'g' : c === 'bad' ? 'r' : c === 'dim' ? 'd' : 'b';
      if (n.shape === 'stateStart' || n.shape === 'stateEnd') { const b = R(el), x = b.x + b.w / 2, y = b.y + b.h / 2; see(x, y, 8); layer.box.push({ t: 'circle', x, y, r: 6, cls: 'dot' }); if (n.shape === 'stateEnd') layer.box.push({ t: 'circle', x, y, r: 9, cls: 'ring' }); return; }
      if (kind === 'er') {
        const b = R(el.querySelector('.label-container,.outer-path') || el), name = [...el.querySelectorAll('.label.name text')].flatMap(rows), all = name.length ? name : [...el.querySelectorAll('text')].flatMap(rows).slice(0, 1);
        const keys = [...el.querySelectorAll('.attribute-type text')].map(rows).map((l) => l[0]), names = [...el.querySelectorAll('.attribute-name text')].map(rows).map((l) => l[0]);
        box(b, cls, 6); text(all, cls === 'k' ? 'kt' : 'n'); boxes.push({ ...b, id: n.id, s: all.map((t) => t.s).join(' '), n: words(all), cls: c, rows: names.length });
        if (names.length) { const y = names[0].y - 5; layer.mark.push([['M', b.x, y], ['L', b.x + b.w, y]]); }
        keys.forEach((k) => { if (k && k.s !== 'o') text([{ ...k, s: k.s.replace('_', '') }], 'p', true); }); names.forEach((k) => { if (k) text([k], '', true); });
        return;
      }
      const b = R(el.querySelector('.label-container') || el), t = [...el.querySelectorAll('.label text')].flatMap(rows), ask = n.shape === 'hexagon' || n.shape === 'diamond' || n.shape === 'question', p = (l) => l.map((q, i) => [i ? 'L' : 'M', ...q]);
      if (n.shape === 'hexagon') { const k = 9; shape(p([[b.x + k, b.y], [b.x + b.w - k, b.y], [b.x + b.w, b.y + b.h / 2], [b.x + b.w - k, b.y + b.h], [b.x + k, b.y + b.h], [b.x, b.y + b.h / 2]]).concat([['Z']]), cls === 'b' ? 'q' : cls, b); }
      else if (ask) shape(p([[b.x + b.w / 2, b.y], [b.x + b.w, b.y + b.h / 2], [b.x + b.w / 2, b.y + b.h], [b.x, b.y + b.h / 2]]).concat([['Z']]), cls === 'b' ? 'q' : cls, b);
      else if (n.shape === 'cylinder') { const k = 5; b.x -= 5; b.w += 10; shape([['M', b.x, b.y + k], ['A', b.w / 2, k, b.x + b.w, b.y + k], ['L', b.x + b.w, b.y + b.h - k], ['A', b.w / 2, k, b.x, b.y + b.h - k], ['Z'], ['M', b.x, b.y + k], ['a', b.w / 2, k, b.x + b.w, b.y + k]], cls, b); }
      else box(b, cls, n.shape === 'stadium' ? b.h / 2 : kind === 'stateDiagram' ? 10 : 6);
      text(t, cls === 'k' ? 'kt' : ''); boxes.push({ ...b, id: n.id, s: t.map((x) => x.s).join(' '), n: words(t), cls: c });
    });
    const paths = [...S.querySelectorAll('.edgePaths path')];
    paths.forEach((el) => {
      const c = el.getAttribute('class') || '', l = line(el, /dotted|dashed/.test(c) ? 'dash' : 'line'), end = el.getAttribute('marker-end') || '', start = el.getAttribute('marker-start') || '';
      const ed = data.edges.find((e) => e.id === el.getAttribute('data-id')) || {}; Object.assign(routes[routes.length - 1], { from: ed.start, to: ed.end });
      if (kind === 'er') {
        // One bar: exactly one. Ring: may be none. Crow's foot: many.
        [[end, l.end, l.out], [start, l.start, l.back]].forEach(([m, q, d]) => {
          const k = (/er-(\w+?)(?:Start|End)/.exec(m) || [])[1], z = (a, s) => [q[0] - d[0] * a - d[1] * s, q[1] - d[1] * a + d[0] * s], bar = (a) => [['M', ...z(a, 6)], ['L', ...z(a, -6)]];
          if (!k) return;
          if (/More/.test(k)) layer.mark.push([['M', ...z(0, 7)], ['L', ...z(11, 0)], ['L', ...z(0, -7)]]);
          if (k === 'onlyOne') layer.mark.push(bar(6), bar(10)); if (k === 'oneOrMore') layer.mark.push(bar(14)); if (k === 'zeroOrOne') layer.mark.push(bar(6));
          if (/^zero/.test(k)) { const c0 = z(k === 'zeroOrMore' ? 15 : 13, 0); layer.box.push({ t: 'circle', x: c0[0], y: c0[1], r: 4, cls: 'ring' }); }
        });
      } else { if (end) head(l.end, l.out, kind === 'flowchart' ? 4 : 0); if (start) head(l.start, l.back, kind === 'flowchart' ? 4 : 0); }
    });
    [...S.querySelectorAll('.edgeLabels .edgeLabel')].forEach(label);
    // A line may cross only its own two boxes, and a label no box.
    routes.forEach((r) => { for (let i = 0; i <= 40; i++) { const p = r.el.getPointAtLength(r.n * i / 40), x = p.x + r.dx, y = p.y + r.dy, hit = boxes.find((b) => b.id !== r.from && b.id !== r.to && x > b.x + 1 && x < b.x + b.w - 1 && y > b.y + 1 && y < b.y + b.h - 1); if (hit && r.from) { problems.push('a line crosses the box "' + hit.s + '"'); break; } } });
    routes.forEach((r) => { for (let i = 0; i <= 60; i++) { const p = r.el.getPointAtLength(r.n * i / 60), x = p.x + r.dx, y = p.y + r.dy, hit = heads.find((t) => x > t.x && x < t.x + t.w && y > t.y && y < t.y + t.h); if (hit) { problems.push('a line crosses the name "' + hit.s + '"'); break; } } });
    // Two lines should not cross, except where they meet at a box.
    const dots = routes.map((r) => Array.from({ length: 61 }, (_, i) => { const p = r.el.getPointAtLength(r.n * i / 60); return [p.x + r.dx, p.y + r.dy]; })), nameOf = (id) => (boxes.find((b) => b.id === id) || { s: id }).s;
    const side = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])), near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 16;
    routes.forEach((r, i) => routes.slice(i + 1).forEach((q, k) => {
      const A = dots[i], B = dots[i + 1 + k], ends = [A[0], A[60]].filter((p) => near(p, B[0]) || near(p, B[60]) || r.from === q.from || r.from === q.to || r.to === q.from || r.to === q.to);
      for (let m = 0; m < 60; m++) for (let n = 0; n < 60; n++) {
        if (side(A[m], A[m + 1], B[n]) * side(A[m], A[m + 1], B[n + 1]) < 0 && side(B[n], B[n + 1], A[m]) * side(B[n], B[n + 1], A[m + 1]) < 0 && !ends.some((p) => near(p, A[m]))) return problems.push('two lines cross: "' + nameOf(r.from) + ' to ' + nameOf(r.to) + '" and "' + nameOf(q.from) + ' to ' + nameOf(q.to) + '"');
      }
    }));
    labels.forEach((l) => boxes.concat(labels).forEach((b) => { if (b !== l && l.x + 3 < b.x + b.w && b.x + 3 < l.x + l.w && l.y + 3 < b.y + b.h && b.y + 3 < l.y + l.h) problems.push('the label "' + l.s + '" lies on "' + b.s + '"'); }));
  }

  // ---- write it, with whole tenths of a pixel, starting at 0 0
  const M = 1.5, ox = M - seen.x0, oy = M - seen.y0, f = (v) => String(Math.round(v * 10) / 10), W = Math.ceil(seen.x1 - seen.x0 + 2 * M), H = Math.ceil(seen.y1 - seen.y0 + 2 * M);
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const D = (seg) => seg.map((c) => c[0] === 'Z' ? 'Z' : c[0] === 'A' || c[0] === 'a' ? 'A' + f(c[1]) + ' ' + f(c[2]) + ' 0 0 ' + (c[0] === 'A' ? 1 : 0) + ' ' + f(c[3] + ox) + ' ' + f(c[4] + oy) : c[0] + c.slice(1).map((v, i) => f(v + (i % 2 ? oy : ox))).join(' ')).join('').replace(/ -/g, '-');
  // Straight lines need two points only.
  const thin = (seg) => { const p = seg.flatMap((c) => c.slice(1)), xs = p.filter((_, i) => !(i % 2)), ys = p.filter((_, i) => i % 2); return Math.max(...xs) - Math.min(...xs) < 0.8 || Math.max(...ys) - Math.min(...ys) < 0.8 ? [seg[0], ['L', xs[xs.length - 1], ys[ys.length - 1]]] : seg; };
  const mark = (p) => p.t === 'rect' ? '<rect class="' + p.cls + '" x="' + f(p.x + ox) + '" y="' + f(p.y + oy) + '" width="' + f(p.w) + '" height="' + f(p.h) + '"' + (p.r ? ' rx="' + f(p.r) + '"' : '') + '/>'
    : p.t === 'circle' ? '<circle class="' + p.cls + '" cx="' + f(p.x + ox) + '" cy="' + f(p.y + oy) + '" r="' + p.r + '"/>'
    : p.t === 'path' ? '<path class="' + p.cls + '" d="' + D(p.d) + '"/>'
    : '<text' + (p.cls || p.left ? ' class="' + [p.cls, p.left ? 's' : ''].filter(Boolean).join(' ') + '"' : '') + ' x="' + f(p.x + ox) + '" y="' + f(p.y + oy) + '">' + esc(p.s) + '</text>';
  const one1 = (l, cls) => l.length ? '<path class="' + cls + '" d="' + l.map((s) => D(thin(s))).join('') + '"/>' : '';
  const body = layer.zone.map(mark).join('') + one1(layer.life, 'v') + one1(layer.line, 'e') + one1(layer.dash, 'e a') +
    (layer.head.length ? '<path class="h" d="' + layer.head.map((t) => D([['M', ...t[0]], ['L', ...t[1]], ['L', ...t[2]], ['Z']])).join('') + '"/>' : '') +
    layer.box.map(mark).join('') + (layer.mark.length ? '<path class="e" d="' + layer.mark.map(D).join('') + '"/>' : '') + layer.label.map(mark).join('') + layer.text.map(mark).join('');
  return { kind, w: W, h: H, body, problems: [...new Set(problems)], boxes: boxes.map((b) => ({ s: b.s, n: b.n, cls: b.cls, note: !!b.note, rows: b.rows || 0 })), labels: labels.map((l) => ({ s: l.s, n: l.n })),
    messages: S.querySelectorAll('.messageLine0,.messageLine1').length, broken: [...new Set(texts.flatMap((t) => t.s.split(' ')).map(bare).filter((x) => x && !known.has(x) && !/^[PFU]K$/.test(x)))] };
}

// ------------------------------------------------------------ all charts
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function frame(c, d) {
  const id = 'chart-' + nameOf(c.ref || c.name);
  return '<svg xmlns="http://www.w3.org/2000/svg" class="cchart" role="img" aria-labelledby="' + id + '-t ' + id + '-d" width="' + Math.round(d.w * SCALE) + '" height="' + Math.round(d.h * SCALE) + '" viewBox="0 0 ' + d.w + ' ' + d.h + '"><title id="' + id + '-t">' + escape(c.title) + '</title><desc id="' + id + '-d">' + escape(c.alt) + '</desc>' + d.body + '</svg>';
}
function problemsOf(c, d) {
  const p = d.problems.slice(), solid = d.boxes.filter((b) => !b.note), seq = d.kind === 'sequence';
  if (!c.ref) p.push('no question of the site has this name');
  if (!c.title) p.push('no accTitle'); else if (c.title.length > LIMIT.title) p.push('the title is longer than ' + LIMIT.title + ' characters');
  if (!c.alt) p.push('no accDescr'); else if (c.alt.length > LIMIT.alt) p.push('the description is longer than ' + LIMIT.alt + ' characters');
  if (/[\u2013\u2014]/.test(c.src)) p.push('em dash or en dash');
  if (solid.length > LIMIT.boxes) p.push(solid.length + ' boxes, at most ' + LIMIT.boxes);
  if (seq && solid.length > LIMIT.actors) p.push(solid.length + ' participants, at most ' + LIMIT.actors);
  if (seq && d.messages > LIMIT.messages) p.push(d.messages + ' messages, at most ' + LIMIT.messages);
  d.boxes.forEach((b) => { if (b.n > LIMIT.words + (b.note ? 3 : 0)) p.push('the box "' + b.s + '" has ' + b.n + ' words, at most ' + (LIMIT.words + (b.note ? 3 : 0))); if (b.rows > 5) p.push('the table "' + b.s + '" has ' + b.rows + ' rows, at most 5'); });
  d.labels.forEach((l) => { if (l.n > LIMIT.label) p.push('the label "' + l.s + '" has ' + l.n + ' words, at most ' + LIMIT.label); });
  // A message of a sequence can take several printed lines, so its words are counted in the source.
  if (seq) c.src.split('\n').forEach((l) => {
    const t = (/^\s*\w+\s*-{1,2}(?:>>?|x|\))\s*[+-]?\w+\s*:\s*(.+)$/.exec(l) || [])[1], n = t ? t.replace(/<br\s*\/?>/g, ' ').split(/\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x)).length : 0;
    if (n > LIMIT.label) p.push('the message "' + t + '" has ' + n + ' words, at most ' + LIMIT.label);
  });
  const keys = d.boxes.filter((b) => b.cls === 'key').length;
  if (keys !== 1) p.push(keys + ' boxes are marked as the one that matters most, not 1');
  if (d.w > LIMIT.width) p.push('it is ' + d.w + ' px wide, at most ' + LIMIT.width);
  if (d.h > LIMIT.height) p.push('it is ' + d.h + ' px high, at most ' + LIMIT.height);
  d.broken.forEach((s) => p.push('a word is cut at "' + s + '"'));
  const n = Buffer.byteLength(d.svg); if (n > LIMIT.bytes) p.push(n + ' bytes, at most ' + LIMIT.bytes);
  return p;
}
export async function render(charts, sheet) {
  return browser(async (br) => {
    const pg = await br.newPage({ viewport: { width: 1400, height: 1000 } }), out = [];
    await pg.setContent('<!doctype html><meta charset="utf-8"><style>*{margin:0}body{font:14px ' + FONT.replace(/"/g, "'") + '}#host{position:absolute;left:0;top:0}</style><div id="host"></div>');
    await pg.addScriptTag({ path: mermaidFile() });
    for (const c of charts) {
      let d, last;
      // The widest texts and the widest gaps that fit, as long as no word is cut. A source can fix the width of the texts: %% wrap: 90
      const fixed = Number((/^\s*%%\s*wrap:\s*(\d+)/m.exec(c.src) || [])[1]), fits = (x) => x.w <= LIMIT.width && x.h <= LIMIT.height, tries = [30, 23].flatMap((rank) => (fixed ? [fixed] : [150, 132, 118, 106, 96, 88, 80, 72]).map((wrap) => ({ rank, wrap })));
      const over = (x) => Math.max(0, x.w - LIMIT.width) + Math.max(0, x.h - LIMIT.height) + 1000 * x.broken.length;
      for (const t of tries) {
        let x;
        try { x = await pg.evaluate(draw, { src: c.src, ...t, font: FONT }); last = null; } catch (e) { last = String(e.message || e).split('\n').slice(0, 4).join(' '); break; }
        if (!d || over(x) < over(d)) d = x;
        if (!x.broken.length && fits(x) || !/flowchart|state/.test(x.kind)) break;
      }
      if (last) { out.push({ ...c, problems: ['Mermaid cannot draw it: ' + last] }); continue; }
      d.svg = frame(c, d); out.push({ ...c, ...d, problems: problemsOf(c, d) });
    }
    if (sheet) await sheets(br, out.filter((c) => c.svg), sheet);
    return out;
  });
}
// Pictures to look at: 6 charts on each, in the card of a question page.
async function sheets(br, charts, dir) {
  fs.mkdirSync(dir, { recursive: true });
  const css = ['style.css', 'ui.css'].map((f) => fs.readFileSync(path.join(SITE, f), 'utf8')).join('\n');
  for (const [name, scheme, col] of [['phone-light', 'light', 343], ['ipad-dark', 'dark', 650]]) {
    const across = col > 400 ? 2 : 3, pg = await br.newPage({ viewport: { width: across * (col + 14) + 14, height: 816 }, colorScheme: scheme });
    for (let i = 0; i < charts.length; i += 6) {
      const part = charts.slice(i, i + 6);
      await pg.setContent('<!doctype html><meta charset="utf-8"><style>' + css + '</style><style>body{overflow:visible}main{max-width:none;margin:0;padding:14px;display:grid;grid-template-columns:repeat(' + across + ',' + col + 'px);gap:14px;align-items:start}.q{padding:1.15rem;margin:0}.q .answer{margin:0;padding:0;border:0}.q .answer .chart{margin:0}.q figcaption{font-size:14px;line-height:1.3}small{color:var(--muted);font-weight:400}</style><main>' +
        part.map((c) => '<article class="q"><div class="answer"><figure class="chart"><figcaption>' + escape(c.title) + ' <small>' + escape(c.name) + (c.problems.length ? ' (' + c.problems.length + ')' : '') + '</small></figcaption>' + c.svg + '</figure></div></article>').join('') + '</main>');
      await pg.screenshot({ path: path.join(dir, name + '-' + String(i / 6 + 1).padStart(2, '0') + '.png'), fullPage: true });
    }
    await pg.close();
  }
}

// ------------------------------------------------------------ the files of the site
export function write(charts) {
  const by = {}, index = {};
  charts.forEach((c) => { const g = c.ref.includes('#') ? c.ref.split('#')[0] : 'sections'; (by[g] = by[g] || {})[c.ref] = { title: c.title, alt: c.alt, svg: c.svg }; });
  const top = '// Written by tools/build-charts.mjs from research_notes/Concept charts. Do not edit it by hand.\n', files = {};
  Object.keys(by).sort().forEach((g) => {
    const rows = Object.keys(by[g]).sort().map((r) => { index[r] = 'data/charts/' + g + '.js'; return JSON.stringify(r) + ': ' + JSON.stringify(by[g][r]); });
    files[g + '.js'] = top + 'window.CHARTS = window.CHARTS || {};\nObject.assign(window.CHARTS, {\n' + rows.join(',\n') + '\n});\n';
  });
  files['index.js'] = top + '// The file that holds the chart of a question. A question that is not here has none.\nwindow.CHART_FILES = {\n' + Object.keys(index).sort().map((r) => '  ' + JSON.stringify(r) + ': ' + JSON.stringify(index[r])).join(',\n') + '\n};\n';
  fs.mkdirSync(OUT, { recursive: true });
  fs.readdirSync(OUT).filter((f) => f.endsWith('.js') && !files[f]).forEach((f) => fs.rmSync(path.join(OUT, f)));
  Object.keys(files).forEach((f) => { const p = path.join(OUT, f); if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== files[f]) fs.writeFileSync(p, files[f]); });
  // The group "charts" of the list of data files.
  const F = path.join(SITE, 'data', 'files.js'), old = fs.readFileSync(F, 'utf8'), names = ['index.js'].concat(Object.keys(files).filter((f) => f !== 'index.js').sort());
  const group = '"charts": [\n' + names.map((f) => '    "data/charts/' + f + '"').join(',\n') + '\n  ]';
  const now = /"charts": \[[^\]]*\]/.test(old) ? old.replace(/"charts": \[[^\]]*\]/, group) : old.replace(/\n  \]\n\};\s*$/, '\n  ],\n  ' + group + '\n};\n');
  if (now !== old) fs.writeFileSync(F, now);
  return names;
}

async function main(argv) {
  const at = argv.indexOf('--sheet'), sheet = at < 0 ? '' : argv[at + 1], rest = argv.filter((a, i) => at < 0 || (i !== at && i !== at + 1)), trial = rest[0] === '--try';
  const sources = trial ? rest.slice(1).flatMap(list) : list(SRC);
  let charts = read(sources);
  // Two sources for one question, after a merge: the one with the new name stays.
  if (!trial) charts = charts.filter((c) => { const same = charts.filter((d) => d.ref && d.ref === c.ref); if (same.length < 2 || (same.find((d) => nameOf(d.ref) === d.name) || same[0]) === c) return true; console.log('not used, ' + c.ref + ' has another one: ' + c.name); return false; });
  const done = await render(charts, sheet), bad = done.filter((c) => c.problems.length);
  done.forEach((c) => { if (trial || c.problems.length) console.log((c.problems.length ? 'FIX ' : 'ok  ') + c.name + (c.w ? ' ' + c.w + ' x ' + c.h + ' px, ' + Buffer.byteLength(c.svg) + ' bytes' : '') + c.problems.map((p) => '\n    ' + p).join('')); });
  if (trial) return bad.length ? 1 : 0;
  if (bad.length) { console.log(bad.length + ' of ' + done.length + ' charts have problems. Nothing written.'); return 1; }
  const names = write(done), size = done.map((c) => Buffer.byteLength(c.svg));
  console.log(done.length + ' charts in ' + (names.length - 1) + ' files, ' + Math.round(size.reduce((a, b) => a + b, 0) / 1024) + ' KB, the largest ' + (Math.max(...size) / 1024).toFixed(1) + ' KB.');
  return 0;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).then((c) => { process.exitCode = c; }, (e) => { console.error(e.message); process.exitCode = 1; });
