// Shared helpers for all practice pages. Progress is saved in this browser only (localStorage).
// The pages send nothing anywhere and load nothing from outside.
(function () {
  var KEY = 'dcOpsPrep.v1';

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
  // Escape, then turn `code` into <code>.
  function fmt(s) {
    return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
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

  function nav(here) {
    var pages = [
      ['index.html', 'Start'],
      ['cheatsheet.html', 'Study guide'],
      ['glossary.html', 'Terms'],
      ['technical.html', 'Knowledge quiz'],
      ['simulation.html', 'Scenarios'],
      ['behavioral.html', 'Behavioral']
    ];
    var h = '<a class="brand" href="index.html">Data center ops prep</a><nav aria-label="Pages">';
    pages.forEach(function (p) {
      h += '<a href="' + p[0] + '"' + (p[0] === here ? ' class="here" aria-current="page"' : '') + '>' + p[1] + '</a>';
    });
    h += '</nav>';
    var header = document.createElement('header');
    header.className = 'top';
    header.innerHTML = h;
    document.body.insertBefore(header, document.body.firstChild);
  }

  // Study guide sections for each quiz topic. Sections 1 to 3 are the data center basics that every role in
  // this family is asked about. Sections 4 to 6 depend on the role. Section 7 is the interview itself.
  var TOPICS = {
    'power': { anchor: 'power', name: 'Power chain and redundancy', n: 1, tier: 'more' },
    'cooling': { anchor: 'cooling', name: 'Cooling and efficiency', n: 2, tier: 'more' },
    'capacity': { anchor: 'capacity', name: 'Capacity planning and colocation terms', n: 3, tier: 'more' },
    'procurement': { anchor: 'proc', name: 'Procurement and sourcing', n: 4, tier: 'less' },
    'supply': { anchor: 'supply', name: 'Lead times, inventory, and logistics', n: 5, tier: 'less' },
    'analysis': { anchor: 'analysis', name: 'Excel and SQL analysis', n: 6, tier: 'less' }
  };
  // "Core" is asked in every role of this family. "By role" depends on the posting. The start page says which.
  var TIERS = { more: 'Core', less: 'By role', skip: 'Optional' };
  function tierTag(t) { return '<span class="tier tier-' + t + '">' + TIERS[t] + '</span>'; }

  // A readable name for a source link.
  var SITES = {
    'uptimeinstitute.com': 'Uptime Institute',
    'journal.uptimeinstitute.com': 'Uptime Institute Journal',
    'www.ashrae.org': 'ASHRAE',
    'tc0909.ashraetcs.org': 'ASHRAE TC 9.9',
    'www.thegreengrid.org': 'The Green Grid',
    'www.iso.org': 'ISO',
    'www.energystar.gov': 'ENERGY STAR',
    'www.energy.gov': 'US Department of Energy',
    'datacenters.lbl.gov': 'Berkeley Lab data center center of expertise',
    'www.nfpa.org': 'NFPA',
    'www.osha.gov': 'OSHA',
    'www.se.com': 'Schneider Electric',
    'www.apc.com': 'Schneider Electric (APC)',
    'download.schneider-electric.com': 'Schneider Electric white paper',
    'www.vertiv.com': 'Vertiv',
    'www.eaton.com': 'Eaton',
    'www.ismworld.org': 'ISM',
    'www.ascm.org': 'ASCM',
    'iccwbo.org': 'ICC',
    'www.trade.gov': 'US International Trade Administration',
    'www.fmcsa.dot.gov': 'FMCSA',
    'www.cbp.gov': 'US Customs and Border Protection',
    'hts.usitc.gov': 'US International Trade Commission',
    'www.usitc.gov': 'US International Trade Commission',
    'www.nmfta.org': 'NMFTA',
    'nmfta.org': 'NMFTA',
    'www.fmc.gov': 'Federal Maritime Commission',
    'www.law.cornell.edu': 'Cornell Legal Information Institute',
    'www.acquisition.gov': 'Federal Acquisition Regulation',
    'support.microsoft.com': 'Microsoft Support',
    'learn.microsoft.com': 'Microsoft Learn',
    'www.postgresql.org': 'PostgreSQL documentation',
    'dev.mysql.com': 'MySQL documentation',
    'www.coresite.com': 'CoreSite',
    'www.americantower.com': 'American Tower',
    'www.hines.com': 'Hines',
    'careers.microsoft.com': 'Microsoft Careers',
    'www.microsoft.com': 'Microsoft',
    'www.aligneddc.com': 'Aligned Data Centers',
    'vantage-dc.com': 'Vantage Data Centers',
    'www.legrand.us': 'Legrand',
    'www.legrand.com': 'Legrand',
    'www.oracle.com': 'Oracle',
    'nebius.com': 'Nebius',
    'www.google.com': 'Google',
    'www.equinix.com': 'Equinix',
    'www.digitalrealty.com': 'Digital Realty'
  };
  function sourceLabel(url) {
    var m = /^https?:\/\/([^\/]+)(\/[^?#]*)?/.exec(url || '');
    if (!m) return url;
    var host = m[1];
    return SITES[host] || SITES[host.replace(/^www\./, '')] || host.replace(/^www\./, '');
  }

  function docItem(d) {
    var li = el('li');
    li.innerHTML = '<a href="' + esc(d.url) + '" target="_blank" rel="noopener"><span class="rt">' + esc(d.title) + '</span>' +
      '<span class="rs">' + esc(d.site || sourceLabel(d.url)) + '</span>' + (d.why ? '<span class="rw">' + esc(d.why) + '</span>' : '') + '</a>';
    return li;
  }
  // Reading for one study guide section, from data/media.js.
  function media(key) {
    var M = (window.MEDIA || {})[key];
    var box = document.createDocumentFragment();
    if (!M || !M.docs || !M.docs.length) return box;
    box.appendChild(el('p', { 'class': 'learn-note' }, tierTag('skip') + ' <span>Open a page only when a quiz answer surprises you, or when you want the exact wording of a standard.</span>'));
    box.appendChild(el('h3', { 'class': 'part-title' }, 'Read more'));
    var ul = el('ul', { 'class': 'refs' });
    M.docs.forEach(function (d) { ul.appendChild(docItem(d)); });
    box.appendChild(ul);
    return box;
  }

  // Fill every [data-diagram] and [data-media] placeholder on the page.
  function mount(root) {
    root = root || document;
    Array.prototype.forEach.call(root.querySelectorAll('[data-diagram]'), function (n) {
      var f = window.DIAGRAMS && window.DIAGRAMS.figure(n.getAttribute('data-diagram'));
      if (f) n.parentNode.replaceChild(f, n);
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-media]'), function (n) {
      n.appendChild(media(n.getAttribute('data-media')));
    });
  }

  window.Prep = {
    load: load, save: save, update: update, esc: esc, fmt: fmt, shuffle: shuffle, el: el, copyText: copyText,
    today: today, nav: nav, TOPICS: TOPICS, TIERS: TIERS, tierTag: tierTag, sourceLabel: sourceLabel, media: media, mount: mount
  };
})();
