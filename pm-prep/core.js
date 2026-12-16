// Shared helpers for the program manager practice pages. data/files.js lists the data files; this file
// loads them in order, then runs the page. Progress is saved in this browser only (localStorage).
// The pages send nothing anywhere and load nothing from outside.
(function () {
  var FILES = window.TRACK_FILES || [];
  var params = new URLSearchParams(location.search);
  var KEY = 'pmPrep.v1';

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage may be blocked */ }
  }
  function update(fn) { var s = load(); fn(s); save(s); return s; }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  // Escape, then turn `code` into <code> and **bold** into <b>.
  function fmt(s) {
    return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') e.className = attrs[k];
      else if (k.indexOf('on') === 0) e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    if (html != null) e.innerHTML = html;
    return e;
  }
  function copyText(text, btn) {
    function done() {
      if (!btn) return;
      var old = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(function () { btn.textContent = old; }, 1500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { alert('Copy failed. Select the text and copy it by hand.'); }
      document.body.removeChild(ta);
    }
  }
  function today() {
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function mins(m) {
    if (m < 60) return m + ' min';
    var h = Math.floor(m / 60), r = m % 60;
    return h + ' h' + (r ? ' ' + r + ' min' : '');
  }

  // A link to another page: href('quiz.html', 'topics=planning&start=1').
  function href(page, extra) {
    var hash = '';
    var at = page.indexOf('#');
    if (at >= 0) { hash = page.slice(at); page = page.slice(0, at); }
    return page + (extra ? '?' + extra : '') + hash;
  }

  var PAGES = [
    ['index.html', 'Start'],
    ['guide.html', 'Study guide'],
    ['terms.html', 'Terms'],
    ['quiz.html', 'Quiz'],
    ['scenarios.html', 'Scenarios'],
    ['behavioral.html', 'Behavioral']
  ];
  function nav(here) {
    var h = '<a class="brand" href="index.html">Program manager prep</a><nav aria-label="Pages">';
    PAGES.forEach(function (p) {
      h += '<a href="' + p[0] + '"' + (p[0] === here ? ' class="here" aria-current="page"' : '') + '>' + p[1] + '</a>';
    });
    h += '</nav><a class="small" style="margin-left:auto" href="../index.html">All tracks</a>';
    var header = document.createElement('header');
    header.className = 'top';
    header.innerHTML = h;
    document.body.insertBefore(header, document.body.firstChild);
  }

  // How much a part matters when time is short. The start page of each track gives the reasons.
  var TIERS = { more: 'More important', less: 'Less important', skip: 'Can skip' };
  function tierTag(t) { return TIERS[t] ? '<span class="tier tier-' + t + '">' + TIERS[t] + '</span>' : ''; }

  // Topics of the loaded track, by id: { name, tier, n (position in the study guide), minutes, why }.
  var TOPICS = {};
  function indexTopics() {
    ((window.TRACK || {}).topics || []).forEach(function (t, i) {
      TOPICS[t.id] = { id: t.id, name: t.name, tier: t.tier || 'less', n: i + 1, minutes: t.minutes || 0, why: t.why || '' };
    });
  }

  // A readable name for a source link: the site name without "www.".
  function sourceLabel(url) {
    var m = /^https?:\/\/([^\/]+)/.exec(url || '');
    return m ? m[1].replace(/^www\./, '') : String(url || '');
  }

  // Load the data files in order, then gloss.js when the page wants term cards, then run the page.
  function ready(fn, opts) {
    opts = opts || {};
    document.addEventListener('DOMContentLoaded', function () {
      var files = FILES.slice();
      if (opts.gloss) files.push('gloss.js');
      var failed = [];
      (function next(i) {
        if (i >= files.length) {
          indexTopics();
          if (failed.length || !FILES.length) {
            var note = el('div', { 'class': 'feedback bad' }, (FILES.length ? 'These data files did not load: ' + failed.map(function (f) { return '<code>' + esc(f) + '</code>'; }).join(', ') + '.' : 'The file list <code>data/files.js</code> did not load.') + ' Keep the whole <code>pm-prep</code> folder together.');
            var m = document.querySelector('main');
            if (m) m.insertBefore(note, m.firstChild);
          }
          fn(window.TRACK || {});
          return;
        }
        var s = document.createElement('script');
        s.src = files[i];
        s.onload = function () { next(i + 1); };
        s.onerror = function () { failed.push(files[i]); next(i + 1); };
        document.head.appendChild(s);
      })(0);
    });
  }

  window.Prep = {
    load: load, save: save, update: update, esc: esc, fmt: fmt, shuffle: shuffle, el: el,
    copyText: copyText, today: today, mins: mins, href: href, nav: nav, TIERS: TIERS, tierTag: tierTag, TOPICS: TOPICS,
    sourceLabel: sourceLabel, ready: ready, params: params
  };
})();
