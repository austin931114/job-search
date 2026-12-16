// Shared helpers for the analyst practice pages. Progress is saved in this browser only (localStorage).
// The pages send nothing anywhere and load nothing from outside.
(function () {
  var KEY = 'analystPrep.v1';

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
      ['guide.html', 'Study guide'],
      ['glossary.html', 'Terms'],
      ['quiz.html', 'Quiz'],
      ['scenarios.html', 'Scenarios'],
      ['behavioral.html', 'Behavioral']
    ];
    var h = '<a class="brand" href="index.html">Analyst prep</a><nav aria-label="Pages">';
    pages.forEach(function (p) {
      h += '<a href="' + p[0] + '"' + (p[0] === here ? ' class="here" aria-current="page"' : '') + '>' + p[1] + '</a>';
    });
    h += '</nav>';
    var header = document.createElement('header');
    header.className = 'top';
    header.innerHTML = h;
    document.body.insertBefore(header, document.body.firstChild);
  }

  // Study guide sections for each quiz topic. Sections 1 to 4 are asked of every analyst candidate.
  // Sections 5 to 10 belong to one employer each: `who` names it. Section 11 (hiring stages) and
  // section 12 (behavioral answers) have no quiz topic.
  var TOPICS = {
    'sql': { anchor: 'sql', name: 'SQL', n: 1, tier: 'more', who: 'All roles' },
    'stats': { anchor: 'stats', name: 'Statistics and experiments', n: 2, tier: 'more', who: 'All roles' },
    'excel': { anchor: 'excel', name: 'Excel', n: 3, tier: 'more', who: 'All roles' },
    'bi': { anchor: 'bi', name: 'Power BI and Tableau', n: 4, tier: 'more', who: 'All roles' },
    'case': { anchor: 'case', name: 'Business cases', n: 5, tier: 'less', who: 'Capital One' },
    'payments': { anchor: 'pay', name: 'Payment networks', n: 6, tier: 'less', who: 'Capital One' },
    'credit': { anchor: 'credit', name: 'Mortgage credit risk', n: 7, tier: 'less', who: 'Freddie Mac' },
    'salesops': { anchor: 'sales', name: 'Sales operations', n: 8, tier: 'less', who: 'Cisco' },
    'ba': { anchor: 'ba', name: 'Requirements, delivery, and balance sheet risk', n: 9, tier: 'less', who: 'Navy Federal' },
    'govdata': { anchor: 'gov', name: 'Public sector data', n: 10, tier: 'less', who: 'Fairfax County' }
  };
  // Core topics are asked of every analyst candidate. The others matter for one employer.
  var TIERS = { more: 'Core', less: 'By employer', skip: 'Optional' };
  function tierTag(t) { return '<span class="tier tier-' + t + '">' + TIERS[t] + '</span>'; }

  // A readable name for a source link.
  var SITES = {
    'www.postgresql.org': 'PostgreSQL documentation',
    'learn.microsoft.com': 'Microsoft Learn',
    'support.microsoft.com': 'Microsoft Support',
    'help.tableau.com': 'Tableau Help',
    'www.itl.nist.gov': 'NIST e-Handbook of Statistical Methods',
    'www.nist.gov': 'NIST',
    'www.openintro.org': 'OpenIntro Statistics',
    'openstax.org': 'OpenStax',
    'help.salesforce.com': 'Salesforce Help',
    'trailhead.salesforce.com': 'Salesforce Trailhead',
    'www.salesforce.com': 'Salesforce',
    'developer.salesforce.com': 'Salesforce Developers',
    'www.cisco.com': 'Cisco',
    'investor.cisco.com': 'Cisco Investor Relations',
    'jobs.cisco.com': 'Cisco Careers',
    'careers.cisco.com': 'Cisco Careers',
    'www.freddiemac.com': 'Freddie Mac',
    'guide.freddiemac.com': 'Freddie Mac Seller/Servicer Guide',
    'sf.freddiemac.com': 'Freddie Mac Single-Family',
    'capitalmarkets.freddiemac.com': 'Freddie Mac Capital Markets',
    'crt.freddiemac.com': 'Freddie Mac Credit Risk Transfer',
    'careers.freddiemac.com': 'Freddie Mac Careers',
    'www.fhfa.gov': 'FHFA',
    'www.federalreserve.gov': 'Federal Reserve Board',
    'www.frbservices.org': 'Federal Reserve Financial Services',
    'www.ecfr.gov': 'Code of Federal Regulations',
    'www.consumerfinance.gov': 'CFPB',
    'www.occ.treas.gov': 'OCC',
    'www.occ.gov': 'OCC',
    'www.fdic.gov': 'FDIC',
    'www.fasb.org': 'FASB',
    'www.sec.gov': 'SEC filing',
    'www.capitalonecareers.com': 'Capital One Careers',
    'www.capitalone.com': 'Capital One',
    'investor.capitalone.com': 'Capital One Investor Relations',
    'www.discoverglobalnetwork.com': 'Discover Global Network',
    'www.discover.com': 'Discover',
    'usa.visa.com': 'Visa',
    'www.visa.com': 'Visa',
    'www.mastercard.us': 'Mastercard',
    'www.mastercard.com': 'Mastercard',
    'www.fairfaxcounty.gov': 'Fairfax County',
    'www.governmentjobs.com': 'Fairfax County job site',
    'www.navyfederal.org': 'Navy Federal',
    'jobs.navyfederal.org': 'Navy Federal Careers',
    'ncua.gov': 'NCUA',
    'www.ncua.gov': 'NCUA',
    'scrumguides.org': 'The Scrum Guide',
    'www.scrumguides.org': 'The Scrum Guide',
    'agilemanifesto.org': 'Agile Manifesto',
    'www.iiba.org': 'IIBA',
    'www.opm.gov': 'US Office of Personnel Management',
    'www.hhs.gov': 'US Department of Health and Human Services',
    'www.census.gov': 'US Census Bureau',
    'www.bls.gov': 'US Bureau of Labor Statistics',
    'www.cdc.gov': 'CDC',
    'pubmed.ncbi.nlm.nih.gov': 'PubMed',
    'www.sqlite.org': 'SQLite documentation',
    'dev.mysql.com': 'MySQL documentation'
  };
  function sourceLabel(url) {
    var m = /^https?:\/\/([^\/]+)(\/[^?#]*)?/.exec(url || '');
    if (!m) return url;
    return SITES[m[1]] || m[1].replace(/^www\./, '');
  }

  function fmtDur(sec) {
    if (!sec) return '';
    sec = Math.round(sec);
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return h ? h + ':' + p(m) + ':' + p(s) : m + ':' + p(s);
  }

  function docItem(d) {
    var li = el('li');
    li.innerHTML = '<a href="' + esc(d.url) + '" target="_blank" rel="noopener"><span class="rt">' + esc(d.title) + '</span>' +
      '<span class="rs">' + esc(d.site || sourceLabel(d.url)) + '</span>' + (d.why ? '<span class="rw">' + esc(d.why) + '</span>' : '') + '</a>';
    return li;
  }
  // Official reading for one study guide section, from data/media.js.
  function media(key) {
    var M = (window.MEDIA || {})[key];
    var box = document.createDocumentFragment();
    if (!M || !M.docs || !M.docs.length) return box;
    box.appendChild(el('p', { 'class': 'learn-note' }, tierTag('skip') + ' <span>Open a page only when a quiz answer surprises you.</span>'));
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

  // An exhibit. Text whose lines hold " | " becomes a table (the first line is the header, and a line of
  // dashes is skipped). Several tables are separated by a blank line, and a line with no bar is a caption.
  // Anything else is shown as preformatted text.
  function table(text) {
    var blocks = String(text).split(/\n\s*\n/), html = '';
    blocks.forEach(function (b) {
      var lines = b.split('\n').filter(function (l) { return l.trim(); });
      var rows = lines.filter(function (l) { return l.indexOf('|') >= 0; });
      if (rows.length < 2) { html += '<pre>' + esc(b) + '</pre>'; return; }
      var cap = lines.filter(function (l) { return l.indexOf('|') < 0; });
      var head = true, t = '';
      rows.forEach(function (l) {
        var cells = l.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map(function (c) { return c.trim(); });
        if (cells.every(function (c) { return /^:?-{2,}:?$/.test(c) || c === ''; })) return;
        t += '<tr>' + cells.map(function (c) { return head ? '<th>' + esc(c) + '</th>' : '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
        head = false;
      });
      html += '<div class="tw exhibit">' + (cap.length ? '<p class="ex-cap">' + cap.map(fmt).join(' ') + '</p>' : '') + '<table>' + t + '</table></div>';
    });
    return html;
  }

  window.Prep = {
    load: load, save: save, update: update, esc: esc, fmt: fmt, shuffle: shuffle, el: el, copyText: copyText,
    today: today, nav: nav, TOPICS: TOPICS, TIERS: TIERS, tierTag: tierTag, sourceLabel: sourceLabel, fmtDur: fmtDur, media: media, mount: mount, table: table
  };
})();
