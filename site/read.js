// The cheat sheet (read.html): what a plan needs to know, to read. It has no questions and no ratings.
//   read.html?card=<id> or job=<family>, with kind= and time=, or mix=<name>. Without a plan in the address: the plan opened last.
//   v=15, 60 or full: the length. c=<concept> or t=<topic>: that one in full, over the list. tab=custom: the tab Customize.
// concepts.js decides what stands on a sheet and what a filter leaves of it. This file draws it, with functions from data to HTML
// (window.ReadPage) that tests/read-test.js runs without a browser, and handles the taps. It saves under state.read:
//   v      the length
//   mine   the reader's changes, for each plan (as in Concepts.sheet)
//   at     the area that is shown, for each plan: its id, or * for all of them
//   y      how far down the reader was, for each plan and length
//   f      the filters, for each plan: { all, kind, sort, q } as in Concepts.pick, and my, the area of the tab Customize
// The last three stay on this device (SKIP in sync.js).
// Nothing opens and closes (owner, 2026-12-24): one area is shown at a time, chosen in a list beside it, or in a field on a phone. Typed words
// show every area that has them. A concept, and in Full a topic, are pages of their own, with Back to the same place.
// flow=<id>-<n>: the sheet is a part of a set (practice.js). Then the parts of the set stand above it, the controls are left out, and the button
// at the bottom leads to the next area, and after the last one to the next part. The area is kept in the practice, for every device.
(function () {
  'use strict';
  var TABLES = [['facts', 'Facts to remember'], ['commands', 'Commands'], ['pairs', 'Don\'t confuse']], SORTS = [['', 'Important first'], ['az', 'A to Z']];
  function P() { return window.Prep; }
  function SP() { return window.StudyPlan; }
  function A() { return window.Ask; }
  function C() { return window.Concepts; }
  function esc(s) { return P().esc(s); }
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function flat(l) { return Array.prototype.concat.apply([], l); }
  // The name of a concept is the only bold text of an entry.
  function text(s) { return P().fmt(String(s).replace(/\*\*/g, '')); }
  function plain(html) { return String(html).replace(/<[^>]+>/g, ' ').replace(/&\w+;|&#\d+;/g, ' ').replace(/\s+/g, ' ').trim(); }
  function many(n, one) { return n + ' ' + (n === 1 ? one : one === 'match' ? 'matches' : one + 's'); }

  // What the functions below need: the plan o, the length v, the reader's changes, the filters and the sheet that they give. A filter for an
  // area that this sheet does not have is none.
  function context(o, v, mine, f) {
    var sheet = C().sheet(o, mine, !!(f || {}).all), g = {};
    Object.keys(f || {}).forEach(function (k) { if (k !== 'area' || sheet.areas.some(function (a) { return a.id === f.area; })) g[k] = f[k]; });
    return { o: o, v: v, mine: mine || {}, parts: (mine || {}).parts, f: g, sheet: sheet };
  }
  function flow() { return window.Practice ? window.Practice.flowNow() : null; }
  function address(ctx, extra) {
    var q = SP().ctx(ctx.o).slice(1) + '&v=' + ctx.v.id + (flow() ? '&flow=' + P().params.get('flow') : '');
    Object.keys(extra || {}).forEach(function (k) { q += '&' + k + '=' + encodeURIComponent(extra[k]); });
    return P().href('read.html', q);
  }
  function versionOf(id) { return C().VERSIONS.filter(function (v) { return v.id === id; })[0] || null; }
  function last() { return C().VERSIONS[C().VERSIONS.length - 1]; }
  function filters(ctx) { return ctx.f || {}; }
  function kind(ctx) { return C().kindOf(filters(ctx).kind); }
  // The areas with what the version and the filters leave of them (Concepts.pick).
  function areas(ctx) { return C().pick(ctx.sheet, ctx.v.id, filters(ctx), ctx.parts); }
  function conceptsOf(a) { return flat(a.topics.map(function (t) { return t.concepts; })); }
  // What one piece of the list is called, for the counts.
  function unit(ctx) { return filters(ctx).q ? 'match' : kind(ctx).one; }

  // An area: its name, how much is in it, and its text. on: it is shown on the screen. Print shows all of them.
  function section(a, ctx, on, html) {
    return '<section class="area' + (on ? ' on' : '') + '" data-of="' + esc(a.id) + '"><h2 tabindex="-1">' + esc(a.name) + '<span>' + many(a.n, unit(ctx)) + '</span></h2><div class="in" id="in-' + esc(a.id) + '">' + html + '</div></section>';
  }

  // ------------------------------------------------------------ one concept
  // say: explains each short form once, for all that is drawn with it (Concepts.speller).
  function pieces(p, say) { return p.pieces.map(function (x) { return '<span data-from="' + esc(x.from) + '">' + text(say(x.text)) + '</span>'; }).join(' '); }
  // What a thing is stands right under its name, so only the other parts have a label.
  function lines(x, labels, say) {
    return x.parts.filter(function (p) { return p.pieces; }).map(function (p) { return '<p class="pt">' + (labels && p.id !== 'what' ? '<span class="k">' + text(p.name) + ':</span> <span class="d">' + pieces(p, say) + '</span>' : pieces(p, say)) + '</p>'; }).join('');
  }
  // "Must know": the tag of a concept of the sheet.
  function tag(c) { return ' <span class="lv' + (c.tag === C().VERSIONS[0].id ? ' top' : '') + '">' + versionOf(c.tag).tag + '</span>'; }
  // What stands beside a name: its long form, unless the first line gives it: "TTL. Time to live: a limit attached to data", "OSPF (Open Shortest
  // Path First) is a routing protocol". Without one, the long forms of the short forms in it that the page has not explained yet (say, a speller).
  function named(x, link, say) {
    var p = (x.parts || []).filter(function (y) { return y.pieces; })[0], first = p ? p.pieces[0].text.replace(/\*/g, '').toLowerCase() : '', long = x.full || say.beside(x.name), l = long.toLowerCase(), more;
    if (first.indexOf(l) === 0 || first.indexOf('(' + l + ')') > 0) return link;
    // A name that is the long form itself explains the short one beside it: "Availability Zone AZ".
    more = x.full ? say(long) : long;
    return link + beside(more.toLowerCase() === l + ' (' + x.name.toLowerCase() + ')' ? long : more);
  }
  function beside(long) { return long ? ' <span class="fn">' + text(long) + '</span>' : ''; }
  function link(id, ctx, name) { return '<a class="cn" href="' + esc(address(ctx, { c: id })) + '" data-c="' + esc(id) + '">' + text(name) + '</a>'; }
  // In the list: the name, which opens the concept in full, and short lines. 15 min has no tags: it has a line for every topic.
  // brief: only the line of the concept, for the matches in Full.
  function entry(c, ctx, say, brief) {
    var x = brief ? C().card(c.id, C().VERSIONS[0].id) : C().view(c, ctx.v.id, filters(ctx).kind, ctx.parts), labels = x.parts.length > 1 || (x.parts[0] || {}).id !== 'what';
    return '<li class="c" id="c-' + esc(c.id) + '"><p class="ch"><span>' + named(x, link(c.id, ctx, x.name), say) + '</span>' + (ctx.v.line ? '' : tag(c)) + '</p>' + lines(x, labels, say) + '</li>';
  }
  // A text on a wide screen: its chart beside it. Without a chart, the parts under its headings (faults, commands) stand beside the first part.
  function beside2(chart, html) {
    var i = chart ? -1 : html.indexOf('<h6'), a = i > 0 ? html.slice(0, i) : html;
    // Only between two parts, never inside of one.
    if (i > 0 && (a.match(/<[a-z]/g) || []).length - (a.match(/<(br|img|hr)\b/g) || []).length !== (a.match(/<\//g) || []).length) i = -1;
    return chart ? '<div class="two pic">' + chart + '<div>' + html + '</div></div>' : i > 0 ? '<div class="two"><div>' + a + '</div><div>' + html.slice(i) + '</div></div>' : html;
  }
  // In full: the same lines, then the checked texts with their charts, tables, faults and commands, the smaller words and the sources.
  // seen: the texts that stand on the page already, each with the concept that shows it. all: a list that collects the sources, for a page with
  // one list at its end.
  function whole(id, ctx, seen, say, all) {
    var x = C().card(id, last().id, ctx.parts), done = {}, sources = all || [], html = lines(x, true, say);
    x.parts.forEach(function (p) { (p.pieces || []).forEach(function (y) { done[y.from] = true; }); });
    x.parts.forEach(function (p) {
      if (p.id === 'texts') p.list.forEach(function (ref) {
        var t, name = text(C().title(ref));
        if (own(seen, ref) && seen[ref] !== id) { html += '<p class="see">See also: <a href="' + esc(address(ctx, { c: seen[ref] })) + '" data-c="' + esc(seen[ref]) + '">' + name + '</a></p>'; return; }
        seen[ref] = id;
        t = A().read(ref, C().rest(ref, done));
        if (!t) return;
        html += '<div class="txt" data-from="' + esc(ref) + '"><h5>' + name + '</h5>' + beside2(A().q(ref, null).chart, t.html.replace(/<(\/?)h[34]\b/g, '<$1h6')) + '</div>';
        t.sources.forEach(function (s) { if (!sources.some(function (y) { return y.u === s.u; })) sources.push(s); });
      });
      if (p.id === 'also') html += '<div class="also"><h5>' + p.name + '</h5><dl>' + p.list.map(function (w) {
        var s = C().word(w) && C().card(w, last().id);
        return s ? '<div data-from="' + esc(w) + '.short"><dt>' + named(s, text(s.name), say) + '</dt><dd>' + (s.parts[0] && s.parts[0].pieces ? pieces(s.parts[0], say) : '') + '</dd></div>' : '';
      }).join('') + '</dl></div>';
    });
    return html + (all ? '' : origin(sources));
  }
  // One concept as a page of its own: its title as text, its name, and all of the above. The name comes first, because say explains a short form once.
  function single(id, ctx) {
    var x = C().card(id, last().id), say = C().speller(C().areaOf(id), [id]);
    return { title: text(x.name), name: named(x, text(x.name), say), html: whole(id, ctx, {}, say) };
  }
  function origin(sources) { return sources.length ? '<div class="src"><h5>Sources</h5>' + A().sourceList(sources) + '</div>' : ''; }

  // ------------------------------------------------------------ the list
  function questions(t) { return '<a class="pq" href="' + esc(A().href.learn({ topic: t.id })) + '">Practice questions</a>'; }
  function table(cls, title, rows) { return rows ? '<div class="tb ' + cls + '"><h3>' + esc(title) + '</h3><table><tbody>' + rows + '</tbody></table></div>' : ''; }
  function tables(a, say) {
    var html = TABLES.map(function (T) {
      return table(T[0], T[1], a.rows.filter(function (x) { return x.table === T[0]; }).map(function (x) {
        var y = C().cells(x);
        return '<tr data-from="' + esc(x.source.join(' ')) + '"><th scope="row">' + text(y[0]) + beside(say.beside(y[0])) + '</th><td>' + text(say(y[1])) + '</td></tr>';
      }).join(''));
    }).join('');
    return html ? '<div class="tbs">' + html + '</div>' : '';
  }
  // What stands in an area. 15 min has one list, because each of its topics has only a line or two, and so has a list from A to Z. 60 min has the
  // concepts of each topic under its name. In Full a topic is a page of its own (topic()), so here it is a row with the names of its concepts.
  // Typed words show the concepts that have them, also in Full.
  function inside(a, ctx) {
    var f = filters(ctx), say = C().speller(a.id, conceptsOf(a).map(function (c) { return c.id; })), full = !ctx.v.words, cards = kind(ctx).cards;
    function list(l) { return l.length ? '<ul class="cs">' + l.map(function (c) { return entry(c, ctx, say, full && cards); }).join('') + '</ul>' : ''; }
    function row(t) {
      return '<li><a href="' + esc(address(ctx, { t: t.id })) + '" data-t="' + esc(t.id) + '"><b>' + esc(t.name) + '</b> <small>' + t.concepts.map(function (c) { return text(C().nameOf(c.id)); }).join(', ') + '</small></a></li>';
    }
    return (full && cards && !f.q ? '<ul class="tl">' + a.topics.map(row).join('') + '</ul>' : ctx.v.line || f.sort === 'az' ? list(conceptsOf(a)) : a.topics.map(function (t) {
      return '<div class="topic" id="t-' + esc(t.id) + '"><h3>' + esc(t.name) + beside(say.beside(t.name)) + ' ' + questions(t) + '</h3>' + list(t.concepts) + '</div>';
    }).join('')) + tables(a, say) + a.charts.map(function (x) {
      return '<div class="fig"><p class="ch">' + link(x.id, ctx, C().nameOf(x.id)) + '</p>' + A().q(x.ref, null).chart + '</div>';
    }).join('');
  }
  function list(ctx) { return areas(ctx).map(function (a) { return section(a, ctx, true, inside(a, ctx)); }).join(''); }
  // The choice of an area: a list beside the text, or on a phone a field above it. l: the areas, at: the one that is shown, or ALL.
  var ALL = '*';
  function chooser(l, at) {
    var rows = l.map(function (a) { return [a.id, a.name, a.n]; }).concat([[ALL, 'All at once', l.reduce(function (n, a) { return n + a.n; }, 0)]]);
    return '<ul class="rows2 side">' + rows.map(function (x) { return '<li><button type="button" data-area="' + esc(x[0]) + '" aria-pressed="' + (x[0] === at) + '"><span class="t"><b>' + esc(x[1]) + '</b></span><span class="m">' + x[2] + '</span></button></li>'; }).join('') + '</ul>' +
      '<label class="which"><span>Area</span>' + select('data-at', 'area', 'Area', rows.map(function (x) { return [x[0], (x[0] === ALL ? x[1] : brief(x[0])) + ' (' + x[2] + ')']; }), at) + '</label>';
  }
  // The concepts of one topic in full, and what its texts say about commands and symptoms (Ask.more). seen as in whole().
  function topic(t, ctx, seen) {
    var ids = t.concepts.map(function (c) { return c.id; }), say = C().speller(C().areaOf(ids[0]), ids), more = A().more(t.id), sources = [];
    // On a topic about the interview itself, what you see is what the interviewer asks. That belongs to the questions.
    var see = C().talks(t.id) ? [] : more.see.filter(function (x) { return !C().advises('', plain([x.see, x.check, x['do']].join(' '))); });
    function step(name, html) { return html ? '<p><span class="k">' + name + ':</span> ' + html + '</p>' : ''; }
    return t.concepts.map(function (c) { var x = C().card(c.id, last().id); return '<article class="full" id="c-' + esc(c.id) + '"><h4>' + named(x, text(x.name), say) + tag(c) + '</h4>' + whole(c.id, ctx, seen, say, sources) + '</article>'; }).join('') +
      table('commands', 'Commands', more.cmds.map(function (x) { return '<tr><th scope="row">' + x.c + '</th><td>' + x.m + '</td></tr>'; }).join('')) +
      table('signs', 'What you see, and what to do', see.map(function (x) { return '<tr><th scope="row">' + x.see + '</th><td>' + step('Check', x.check) + step('Do', x['do']) + '</td></tr>'; }).join('')) + origin(sources);
  }
  // "108 concepts from 81 topics, about 14 minutes." With filters: "12 matches in 3 areas."
  function sum(ctx, l) {
    var n = 0, words = 0, topics = 0;
    l.forEach(function (a) { n += a.n; words += a.words; });
    if (filters(ctx).q || kind(ctx).id) return many(n, unit(ctx)) + ' in ' + many(l.length, 'area') + '.';
    ctx.sheet.areas.forEach(function (a) { if (l.some(function (x) { return x.id === a.id; })) topics += a.topics.filter(function (t) { return t.concepts.some(function (c) { return C().shows(ctx.v.id, c.from); }); }).length; });
    return many(n, 'concept') + ' from ' + many(topics, 'topic') + (ctx.v.words ? ', about ' + many(Math.max(1, Math.round(words * ctx.v.minutes / ctx.v.words)), 'minute') : ', one topic at a time') + '.';
  }
  function planName(o) { return o.mix || SP().name(o).replace(/,[^,]*$/, ''); }
  function group(name, items, now, key) {
    return '<div class="pick" role="group" aria-label="' + name + '">' + items.map(function (x) { return '<button type="button" data-' + key + '="' + x[0] + '" aria-pressed="' + (x[0] === now) + '">' + x[1] + '</button>'; }).join('') + '</div>';
  }
  // Print is for a sheet with a word limit. All of Full would be a book.
  function head(ctx, tab) {
    function go(id, name) { return '<button type="button" class="btn ghost" data-tab="' + id + '">' + name + '</button>'; }
    return '<div class="head"><h1>Cheat sheet</h1>' + (flow() ? '' : tab === 'custom' ? go('read', 'Back to the sheet') : (ctx.v.words ? '<button type="button" class="btn ghost" data-print>Print</button>' : '') + go('custom', 'Customize')) + '</div>' + (flow() ? '' : '<p class="one-line">' + esc(planName(ctx.o)) + '</p>');
  }
  function select(attr, id, name, items, now) {
    return '<select ' + attr + '="' + esc(id) + '" aria-label="' + esc(name.replace(/`/g, '')) + '">' + items.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (String(x[0]) === String(now || '') ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</select>';
  }
  // The short name of an area, because a list on a phone is narrow.
  function brief(area) { return A().capital(A().areaName(area)); }
  // How many filters are on.
  function chosen(f) { return ['all', 'kind', 'sort', 'q'].filter(function (k) { return f[k]; }).length; }
  function filtersName(f) { var n = chosen(f); return 'Filters' + (n ? ' (' + n + ')' : ''); }
  function controls(ctx, open) {
    var f = filters(ctx);
    return '<div class="switch">' + group('Length', C().VERSIONS.map(function (v) { return [v.id, v.name]; }), ctx.v.id, 'v') +
      '<input type="search" data-q placeholder="Filter by words" aria-label="Filter by words" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(f.q || '') + '">' +
      '<button type="button" class="btn ghost" data-filters aria-expanded="' + !!open + '" aria-controls="filters">' + filtersName(f) + '</button>' +
      '<div id="filters" class="filters' + (open ? ' open' : '') + '">' + [
        ['all', 'Show', [['', 'My plan'], ['1', 'All areas']], f.all ? '1' : ''],
        ['kind', 'Kind', C().KINDS.map(function (k) { return [k.id, k.name]; }), f.kind],
        ['sort', 'Order', SORTS, f.sort]
      ].map(function (x) { return '<label><span>' + x[1] + '</span>' + select('data-f', x[0], x[1], x[2], x[3]) + '</label>'; }).join('') + '</div></div>';
  }
  // What stands between the controls and the areas l: how much it is, or that there is nothing.
  function summary(ctx, l) {
    var f = filters(ctx), on = chosen(f) > 0, clear = '<button type="button" class="linkish" data-clear>Clear filters</button>';
    if (l.length) return '<p class="one-line sum">' + sum(ctx, l) + (on ? ' ' + clear : '') + '</p>';
    return '<div class="nextup"><h2>' + (on ? 'Nothing found' : 'No cheat sheet for this round yet') + '</h2><p>' + (!on ? 'You can add topics by hand under Customize.' : (f.q ? 'Nothing on this sheet has these words.' : 'This sheet has nothing of that kind.') + (ctx.v.words ? ' Full has more.' : '')) + '</p>' +
      (on && !f.all ? '<button type="button" class="btn big" data-wide>Look in all areas</button> ' : '') + (on ? clear : '') + '</div>';
  }

  // ------------------------------------------------------------ the tab Customize
  function changes(mine) { return Object.keys(mine).reduce(function (n, k) { return n + Object.keys(mine[k]).length; }, 0); }
  function asked(t) { return t.auto ? (t.n ? 'asked ' + many(t.n, 'time') : 'in your plan') : 'not in your plan'; }
  // since(v): "From 15 min", "Full only": where something starts.
  function since(v) { return v.words ? 'From ' + v.name : v.name + ' only'; }
  // my: the area whose topics are shown. At first it is the most reported one of the plan.
  function custom(ctx, my) {
    var n = changes(ctx.mine), parts = ctx.parts || {}, all = C().VERSIONS, l = C().choices(ctx.o, ctx.mine), first = (ctx.sheet.areas[0] || {}).id, g;
    [my, first, l[0].id].forEach(function (id) { g = g || l.filter(function (x) { return x.id === id; })[0]; });
    return '<p class="note">The sheet follows your plan by itself (Auto). Change only what you want to change.</p>' +
      '<p class="reset"' + (n ? '' : ' hidden') + '>' + many(n, 'change') + '. <button type="button" class="btn ghost" data-reset>Back to automatic</button></p>' +
      '<div class="cols"><section><h2 class="ct">What each length shows</h2><ul class="set">' + C().PARTS.filter(function (p) { return !p.list && p.id !== 'what'; }).map(function (p) {
        return '<li><span>' + p.name + '</span>' + select('data-part', p.id, p.name, all.map(function (v) { return [v.id, since(v)]; }), parts[p.id] || p.from) + '</li>';
      }).join('') + '</ul></section><section><h2 class="ct">Topics and concepts</h2><p class="note">Asked: how often interview reports for this job and round name a topic.</p><label class="myarea"><span>Area</span>' +
      select('data-my', 'area', 'Area', l.map(function (x) { return [x.id, brief(x.id) + ' (' + x.topics.filter(function (t) { return t.on; }).length + ' of ' + x.topics.length + ')']; }), g.id) + '</label><div class="set">' + g.topics.map(function (t) {
        return '<div class="tp"><label><input type="checkbox" data-on="' + esc(t.id) + '"' + (t.on ? ' checked' : '') + '><span><b>' + esc(t.name) + '</b> <small>' + asked(t) + '</small></span></label>' +
          (t.on ? '<button type="button" data-mine="' + esc(t.id) + '" aria-haspopup="dialog" aria-label="' + esc(t.name + ': ' + many(t.concepts.length, 'concept')) + '">' + many(t.concepts.length, 'concept') + '</button>' : '') + '</div>';
      }).join('') + '</div></section></div>';
  }
  // The concepts of one topic of that tab, for the sheet over the page.
  function choice(ctx, id) {
    var t = flat(C().choices(ctx.o, ctx.mine).map(function (g) { return g.topics; })).filter(function (x) { return x.id === id; })[0];
    return { title: t.name, sub: asked(t), html: '<ul class="set">' + t.concepts.map(function (c) {
      return '<li><span>' + text(c.name) + '</span>' + select('data-pin', c.id, c.name, [['', 'Auto: ' + (c.from === 'hide' ? 'hide' : since(versionOf(c.from)).replace('From', 'from'))]].concat(C().VERSIONS.map(function (v) { return [v.id, since(v)]; }), [['hide', 'Hide']]), c.pin) + '</li>';
    }).join('') + '</ul>' };
  }

  // ------------------------------------------------------------ the page
  // now: the areas on the page. turn: counts the drawings, so that a text that arrives late is not put into a newer one. tapped: the link that
  // opened a page over the list. panel: the filters are open. typing: the timer that waits until the reader stops typing. seen: how far down
  // the page was at the last scroll, because a page that is closing can report another number (seen in WebKit).
  var box, ctx, tab = 'read', now = [], turn = 0, tapped = '', panel = false, typing = 0, seen = 0;
  function saved() { var r = P().load().read; return r && typeof r === 'object' ? r : {}; }
  function keep(fn) { P().update(function (s) { s.read = s.read && typeof s.read === 'object' ? s.read : {}; fn(s.read); }); }
  function mineOf(o) { var m = (saved().mine || {})[SP().key(o)] || {}; return { topics: m.topics || {}, concepts: m.concepts || {}, parts: m.parts || {} }; }
  // An older version had a filter for one area. A saved one is not used any more.
  function filtersOf(o) { var f = !flow() && (saved().f || {})[SP().key(o)]; f = Object.assign({}, f && typeof f === 'object' ? f : {}); delete f.area; return f; }
  function each(l, fn) { Array.prototype.forEach.call(l, fn); }
  // The area that is shown: the one the reader chose for this plan, or else the first. Typed words show all.
  function shown() {
    var id = flow() ? (window.Practice.held() || {}).at : (saved().at || {})[SP().key(ctx.o)];
    if (filters(ctx).q || id === ALL) return ALL;
    return now.some(function (a) { return a.id === id; }) ? id : (now[0] || {}).id;
  }
  function part(name) { return box.querySelector('[data-' + name + ']'); }
  function at() { return window.pageYOffset || document.documentElement.scrollTop || 0; }
  // How far down the reader was the last time, with this plan and this length or tab.
  function place() { return flow() ? 'set' : tab === 'custom' ? 'custom' : ctx.v.id; }
  function depth() { return ((saved().y || {})[SP().key(ctx.o)] || {})[place()] || 0; }
  function param(k) { return new URLSearchParams(window.location.search).get(k); }
  function here() { return window.history.state || {}; }
  // Loads the texts that these concepts and rows show, then goes on.
  function load(concepts, rows, v, then) { A().load(C().needs(concepts, rows, v, C().partsFor(filters(ctx).kind, ctx.parts)), then, { src: false }); }
  // The page itself never moves the reader: it goes back to where it was.
  function goTo(y) { window.scrollTo(0, y || 0); seen = at(); }
  function put(el, html) { el.innerHTML = html; A().fix(el); P().mount(el); }

  // The tab Customize, or the list with its controls. then: what to do once the text of the shown areas stands.
  function draw(then) {
    var body = part('body');
    clearTimeout(typing);
    part('head').innerHTML = head(ctx, tab); box.setAttribute('data-len', ctx.v.id);
    if (tab === 'custom') { turn++; body.innerHTML = custom(ctx, filters(ctx).my); if (then) then(); return; }
    body.innerHTML = (flow() ? '' : controls(ctx, panel)) + '<div data-sum role="status"></div><div class="by"><div data-choose></div><div><div data-areas></div><p class="after" data-after></p></div></div>';
    fill(then);
  }
  // Everything under the controls. The shown area gets its text first. The others follow when the page is at rest, so that print has them.
  function fill(then) {
    var mine = ++turn, f = filters(ctx), at;
    function on(a) { return at === ALL || a.id === at; }
    function go() {
      if (mine !== turn) return;
      now = areas(ctx); at = shown();
      part('sum').innerHTML = summary(ctx, now);
      part('choose').innerHTML = now.length > 1 && !f.q ? chooser(now, at) : '';
      box.querySelector('.by').classList.toggle('all', at === ALL);
      part('areas').innerHTML = now.map(function (a) { return section(a, ctx, on(a), ''); }).join('');
      after(at);
      inTurn(now.filter(on), 0, function () {
        if (then) then();
        if (ctx.v.words) inTurn(now.filter(function (a) { return !on(a); }), 30);
      });
    }
    // Typed words, the order and the comparisons depend on what the texts say, so these come first.
    if (!f.q && !f.sort && !kind(ctx).part) { go(); return; }
    part('sum').innerHTML = '<p class="one-line sum">Loading.</p>';
    load(flat(ctx.sheet.areas.map(conceptsOf)).filter(function (c) { return C().shows(ctx.v.id, c.from); }), flat(ctx.sheet.areas.map(function (a) { return a.rows; })), ctx.v.id, go);
  }
  // The way to the next area, at the end of the one that is shown. It says which one of how many, so that the end is in sight.
  function after(at) {
    var i = now.findIndex(function (a) { return a.id === at; }), next = i < 0 ? null : now[i + 1];
    function go(cls, name) { return next ? '<button type="button" class="btn ' + cls + '" data-next="' + esc(next.id) + '">Next: ' + esc(name) + ' (' + (i + 2) + ' of ' + now.length + ')</button>' : ''; }
    part('after').innerHTML = flow() ? '' : go('big', next && next.name);
    if (flow()) part('dock').innerHTML = go('primary', next && brief(next.id)) || '<button type="button" class="btn primary" data-over>' + esc(window.Practice.ahead().label) + '</button>';
  }
  // The parts of the set, above the sheet.
  function parts(x) { return '<div class="stepline"><a class="back" href="' + esc(A().href.plan(x.f.set.o)) + '">My plan</a>' + window.Steps.segs([]) + '</div>'; }
  // Shows another area in the same place. to: go to its title, for a reader who comes from the end of the one before.
  function choose(id, to) {
    var top = part('areas');
    if (flow()) window.Practice.hold({ at: id, i: now.findIndex(function (a) { return a.id === id; }), n: now.length });
    else keep(function (r) { r.at = r.at && typeof r.at === 'object' ? r.at : {}; r.at[SP().key(ctx.o)] = id; });
    each(box.querySelectorAll('[data-area]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-area') === id)); });
    each(box.querySelectorAll('.area'), function (el) { el.classList.toggle('on', id === ALL || el.getAttribute('data-of') === id); });
    box.querySelector('[data-at]').value = id; box.querySelector('.by').classList.toggle('all', id === ALL);
    after(id);
    inTurn(now.filter(function (a) { return id === ALL || a.id === id; }), 0);
    if (to || top.getBoundingClientRect().top < 0) top.scrollIntoView();
    if (to) focusOn('.area.on h2');
    stay();
  }
  // Fills these areas one after the other, with so many milliseconds between them, unless the page is drawn anew in the meantime.
  function inTurn(l, wait, then) {
    var mine = turn;
    if (!l.length) { if (then) then(); return; }
    function one() { if (mine === turn) into(l[0], function () { inTurn(l.slice(1), wait, then); }); }
    if (wait) setTimeout(one, wait); else one();
  }
  // Draws what stands in an area, once.
  function into(a, then) {
    var el = document.getElementById('in-' + a.id), mine = turn;
    if (!el || el.firstChild) { if (then) then(); return; }
    el.innerHTML = '<p class="muted">Loading.</p>';
    load(ctx.v.words || !kind(ctx).cards ? conceptsOf(a) : [], a.rows, ctx.v.id, function () {
      A().load(a.charts.map(function (x) { return x.ref; }), function () { if (mine !== turn) return; put(el, inside(a, ctx)); if (then) then(); }, { src: false });
    });
  }
  // Every topic of the sheet with something in it, one after the other: { area, topic }.
  function topics() { return flat(ctx.sheet.areas.map(function (a) { return a.topics.filter(function (t) { return t.concepts.length; }).map(function (t) { return { area: a, topic: t }; }); })); }
  // Shows a page over the list. The list stays in the document, so that Back finds it as it was. Returns the function that fills the page:
  // its title as text, its name and the line under it as HTML, and what stands below. y: how far down the reader was there.
  function over(key, y) {
    var el = part('one'), back = '<p class="stepline"><a class="back" href="' + esc(address(ctx)) + '" data-back>Cheat sheet</a></p>';
    box.classList.add('single'); el.innerHTML = back + '<p class="muted">Loading.</p>'; goTo(0);
    return function (title, name, line, html) {
      if (box.getAttribute('data-c') !== key) return;
      document.title = plain(title) + ', Cheat sheet';
      put(el, back + '<h1 tabindex="-1">' + name + '</h1><p class="one-line">' + line + '</p>' + html);
      el.querySelector('h1').focus({ preventScroll: true });
      goTo(y);
    };
  }
  function concept(id, show) {
    var p = topics().filter(function (y) { return y.topic.concepts.some(function (c) { return c.id === id; }); })[0];
    load([id], [], last().id, function () {
      var x = single(id, ctx);
      show(x.title, x.name, p ? esc(p.area.name + ', ' + p.topic.name) + tag(p.topic.concepts.filter(function (c) { return c.id === id; })[0]) : '', '<div class="body"><article class="full">' + x.html + '</article></div>' + (p ? '<p>' + questions(p.topic) + '</p>' : ''));
    });
  }
  // The concepts of the topic, beside it on a wide screen. spot: marks the one that is being read.
  function contents(t) {
    return '<nav class="toc" aria-label="On this page"><p>On this page</p><ul>' + t.concepts.map(function (c) { return '<li><button type="button" data-jump="' + esc(c.id) + '">' + text(C().nameOf(c.id)) + '</button></li>'; }).join('') + '</ul></nav>';
  }
  function spot() {
    var l = Array.prototype.slice.call(box.querySelectorAll('.toc [data-jump]')), at = l[0], end = window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 2;
    if (!l.length || !l[0].offsetHeight) return;
    l.forEach(function (b) { var el = document.getElementById('c-' + b.getAttribute('data-jump')); if (el && box.querySelector('.body').contains(el) && (el.getBoundingClientRect().top < 160 || end && el.getBoundingClientRect().top < window.innerHeight / 2)) at = b; });
    l.forEach(function (b) { if (b === at) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  }
  function reading(id, show) {
    var l = topics(), i = l.findIndex(function (x) { return x.topic.id === id; }), p = l[i], next = l[i + 1];
    // The reader took the topic off the sheet, or the address is that of another plan.
    if (!p) { window.history.replaceState(null, '', address(ctx)); route(); return; }
    load(p.topic.concepts.map(function (c) { return c.id; }), [], last().id, function () {
      A().loadMore(id, function () {
        show(esc(p.topic.name), esc(p.topic.name), esc(p.area.name) + ', ' + many(p.topic.concepts.length, 'concept') + ' ' + questions(p.topic), '<div class="read">' + contents(p.topic) + '<div class="body">' + topic(p.topic, ctx, {}) +
          (next ? '<p class="after"><a class="btn big" href="' + esc(address(ctx, { t: next.topic.id })) + '" data-t="' + esc(next.topic.id) + '">Next: ' + esc(next.topic.name + (next.area === p.area ? '' : ' (' + next.area.name + ')')) + '</a></p>' : '') + '</div></div>');
        spot();
      });
    });
  }
  // The page that the address names. The search and the pop-ups of the site use the history too, so this may find the page as it should be.
  function route() {
    var c = param('c'), t = param('t'), key = c && (C().word(c) || own(window.CONCEPTS.cards, c)) ? 'c ' + c : t && own(window.CONCEPTS.topics, t) ? 't ' + t : '';
    if (key) { if (box.getAttribute('data-c') !== key) { box.setAttribute('data-c', key); (key.charAt(0) === 'c' ? concept : reading)(key.slice(2), over(key, here().y)); } return; }
    if (!box.hasAttribute('data-c')) return;
    box.removeAttribute('data-c');
    box.classList.remove('single'); part('one').innerHTML = ''; document.title = 'Cheat sheet';
    goTo(depth());
    // The focus goes back to the name that was tapped.
    if (tapped) focusOn('[data-list] ' + tapped);
  }
  function renew() { ctx = context(ctx.o, ctx.v, mineOf(ctx.o), filtersOf(ctx.o)); }
  // After a change in the tab Customize: the same place, with the new state, and the focus where it was. The sheet with the concepts of a topic
  // lies over the page and stays as it is.
  function again(t) {
    var y = at(), key = ['data-on', 'data-part', 'data-my'].filter(function (k) { return t.hasAttribute(k); })[0];
    renew(); draw(function () { goTo(y); if (key) focusOn('[' + key + '="' + t.getAttribute(key) + '"]'); });
  }
  function focusOn(sel) { var el = box.querySelector(sel); if (el) el.focus({ preventScroll: true }); }
  function setMine(kind, id, value, auto) {
    keep(function (r) {
      var k = SP().key(ctx.o), m;
      r.mine = r.mine || {}; r.mine[k] = r.mine[k] || {}; m = r.mine[k][kind] = r.mine[k][kind] || {};
      if (auto) delete m[id]; else m[id] = value;
    });
  }
  function setFilter(to) {
    keep(function (r) {
      var k = SP().key(ctx.o), f;
      r.f = r.f && typeof r.f === 'object' ? r.f : {}; f = r.f[k] = r.f[k] && typeof r.f[k] === 'object' ? r.f[k] : {};
      Object.keys(to).forEach(function (x) { if (to[x]) f[x] = to[x]; else delete f[x]; });
    });
    renew();
  }
  function stay(y) { if (!box.hasAttribute('data-c')) keep(function (r) { var k = SP().key(ctx.o); r.y = r.y || {}; r.y[k] = r.y[k] || {}; r.y[k][place()] = Math.round(typeof y === 'number' ? y : at()); }); }
  // Draws the page anew, with the focus on this control.
  function redraw(sel) { draw(function () { focusOn(sel); }); }
  // Goes to a concept or a topic. Each step of the history knows how far down the page was, and how many steps ago the list was (back).
  function follow(t) {
    var k = t.hasAttribute('data-t') ? 't' : 'c', id = t.getAttribute('data-' + k), to = {}, s = here(), back = box.hasAttribute('data-c') ? s.back && s.back + 1 : 1;
    stay(); to[k] = id;
    if (back === 1) tapped = 'a[data-' + k + '="' + id + '"]';
    window.history.replaceState({ back: s.back, y: Math.round(at()) }, '');
    window.history.pushState({ back: back }, '', address(ctx, to)); route();
  }

  function click(e) {
    var t = e.target.closest ? e.target.closest('a[data-c], a[data-t], a[data-back], button') : null, id, y;
    if (!t || (t.tagName === 'A' && (e.metaKey || e.ctrlKey || e.shiftKey || e.button))) return;
    if (t.tagName === 'A') e.preventDefault();
    if (t.hasAttribute('data-back')) {
      // A page that was opened by its own address has no list behind it.
      if (here().back) window.history.go(-here().back);
      else { window.history.replaceState(null, '', address(ctx)); route(); }
    } else if (t.tagName === 'A') follow(t);
    else if (t.hasAttribute('data-print')) inTurn(now, 0, function () { window.print(); });
    else if (t.hasAttribute('data-v')) {
      stay(); id = t.getAttribute('data-v'); keep(function (r) { r.v = id; });
      ctx.v = versionOf(id); window.history.replaceState(null, '', address(ctx)); redraw('[data-v="' + id + '"]');
    } else if (t.hasAttribute('data-tab')) {
      stay(); tab = t.getAttribute('data-tab'); renew();
      window.history.replaceState(null, '', address(ctx, tab === 'custom' ? { tab: tab } : {}));
      draw(function () { goTo(depth()); focusOn('[data-tab="' + tab + '"]'); });
    } else if (t.hasAttribute('data-filters')) {
      panel = !panel; t.textContent = filtersName(filters(ctx)); t.setAttribute('aria-expanded', String(panel)); document.getElementById('filters').classList.toggle('open', panel);
    } else if (t.hasAttribute('data-clear')) { setFilter({ all: '', kind: '', sort: '', q: '' }); redraw('[data-v="' + ctx.v.id + '"]'); }
    else if (t.hasAttribute('data-wide')) { setFilter({ all: '1' }); redraw('[data-v="' + ctx.v.id + '"]'); }
    else if (t.hasAttribute('data-area')) choose(t.getAttribute('data-area'));
    else if (t.hasAttribute('data-jump')) box.querySelector('.body #c-' + t.getAttribute('data-jump')).scrollIntoView();
    else if (t.hasAttribute('data-next')) choose(t.getAttribute('data-next'), true);
    else if (t.hasAttribute('data-over')) window.location.href = window.Practice.over();
    else if (t.hasAttribute('data-mine')) {
      id = t.getAttribute('data-mine'); y = choice(ctx, id); y.inside = box;
      P().sheet(y).addEventListener('close', function () { focusOn('[data-mine="' + id + '"]'); });
    } else if (t.hasAttribute('data-reset')) { keep(function (r) { if (r.mine) delete r.mine[SP().key(ctx.o)]; }); again(t); }
  }
  function change(e) {
    var t = e.target, id = t.getAttribute('data-f'), x;
    if (id) { x = {}; x[id] = t.value; setFilter(x); redraw('[data-f="' + id + '"]'); return; }
    if (t.hasAttribute('data-at')) { choose(t.value); return; }
    if (t.hasAttribute('data-my')) setFilter({ my: t.value });
    else if (t.hasAttribute('data-on')) {
      id = t.getAttribute('data-on'); x = null;
      C().choices(ctx.o, null).forEach(function (g) { g.topics.forEach(function (y) { if (y.id === id) x = y; }); });
      setMine('topics', id, t.checked, x && x.auto === t.checked);
    } else if (t.hasAttribute('data-pin')) setMine('concepts', t.getAttribute('data-pin'), t.value, t.value === '');
    else if (t.hasAttribute('data-part')) { id = t.getAttribute('data-part'); setMine('parts', id, t.value, C().PARTS.some(function (p) { return p.id === id && p.from === t.value; })); }
    else return;
    again(t);
  }
  function none() { return '<h1>Cheat sheet</h1><div class="nextup"><h2>Which interview is it?</h2><p>Choose the job and the round first. Then this page shows what you need to know for it.</p><a class="btn big" href="' + esc(P().href('index.html')) + '">Choose an interview</a></div>'; }
  function start() {
    A().ready(function () {
      var o = SP().here() || SP().recent();
      box = document.getElementById('main');
      P().nav('read.html');
      if (!o) { box.innerHTML = none(); return; }
      P().fetchFiles(SP().cardFiles(o), function () {
        var r = saved(), wait = 0, x = flow();
        tab = param('tab') === 'custom' && !x ? 'custom' : 'read';
        ctx = context(o, versionOf(param('v')) || versionOf(r.v) || C().VERSIONS[0], mineOf(o), filtersOf(o));
        panel = !!filters(ctx).q;
        if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
        box.innerHTML = '<div data-list>' + (x ? parts(x) : '') + '<div data-head></div><div data-body><p class="muted">Loading.</p></div></div><div data-one></div>' + (x ? '<div class="dock" data-dock></div>' : '');
        box.addEventListener('click', click); box.addEventListener('change', change);
        box.addEventListener('input', function (e) { if (!e.target.hasAttribute('data-q')) return; clearTimeout(typing); typing = setTimeout(function () { setFilter({ q: e.target.value.trim() }); fill(); }, 200); });
        window.addEventListener('popstate', route);
        window.addEventListener('pagehide', function () { stay(seen); });
        window.addEventListener('scroll', function () { seen = at(); clearTimeout(wait); wait = setTimeout(stay, 250); spot(); }, { passive: true });
        draw(function () { goTo(x ? 0 : depth()); route(); });
      });
    }, { need: ['terms', 'concepts', 'workstyles'], more: function () { return ['concepts.js'].concat(P().params.get('flow') ? ['practice.js', 'steps.js'] : []); } });
  }

  window.ReadPage = { start: start, context: context, areas: areas, list: list, single: single, topic: topic, controls: controls, summary: summary, versionOf: versionOf };
})();
