// Shared helpers for all practice pages. Progress is saved in this browser only (localStorage).
// The pages send nothing anywhere and load nothing from outside.
(function () {
  var KEY = 'dataAiPrep.v1';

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
      ['technical.html', 'Quiz'],
      ['scenarios.html', 'Scenarios'],
      ['behavioral.html', 'Behavioral']
    ];
    var h = '<a class="brand" href="index.html">Data and AI engineer prep</a><nav aria-label="Pages">';
    pages.forEach(function (p) {
      h += '<a href="' + p[0] + '"' + (p[0] === here ? ' class="here" aria-current="page"' : '') + '>' + p[1] + '</a>';
    });
    h += '</nav>';
    var header = document.createElement('header');
    header.className = 'top';
    header.innerHTML = h;
    document.body.insertBefore(header, document.body.firstChild);
  }

  // Study guide sections for each quiz topic, in the order of the study guide.
  // tier 'more' is tested for every data role in the track; 'less' depends on the role (see the start page).
  var TOPICS = {
    'sql': { anchor: 'sql', name: 'SQL and window functions', n: 1, tier: 'more' },
    'python': { anchor: 'py', name: 'Practical Python', n: 2, tier: 'more' },
    'modeling': { anchor: 'mod', name: 'Data modeling', n: 3, tier: 'more' },
    'pipelines': { anchor: 'pipe', name: 'Pipelines and data quality', n: 4, tier: 'more' },
    'dbt': { anchor: 'dbt', name: 'dbt', n: 5, tier: 'less' },
    'streaming': { anchor: 'strm', name: 'Batch and streaming', n: 6, tier: 'less' },
    'cloud': { anchor: 'cloud', name: 'Cloud data platforms', n: 7, tier: 'less' },
    'llm': { anchor: 'llm', name: 'LLM applications', n: 8, tier: 'less' },
    'ops': { anchor: 'ops', name: 'Azure cloud operations', n: 9, tier: 'less' }
  };
  var TIERS = { more: 'Core', less: 'Role-specific', skip: 'Can skip' };
  function tierTag(t) { return '<span class="tier tier-' + t + '">' + TIERS[t] + '</span>'; }

  // A readable name for a source link: the site.
  var SITES = {
    'www.postgresql.org': 'PostgreSQL docs',
    'docs.snowflake.com': 'Snowflake docs',
    'docs.databricks.com': 'Databricks docs',
    'docs.delta.io': 'Delta Lake docs',
    'cloud.google.com': 'Google Cloud docs',
    'docs.cloud.google.com': 'Google Cloud docs',
    'ai.google.dev': 'Google AI docs',
    'www.sqlite.org': 'SQLite docs',
    'sqlite.org': 'SQLite docs',
    'docs.python.org': 'Python docs',
    'wiki.python.org': 'Python wiki',
    'peps.python.org': 'Python PEP',
    'pandas.pydata.org': 'pandas docs',
    'docs.pytest.org': 'pytest docs',
    'www.kimballgroup.com': 'Kimball Group',
    'docs.getdbt.com': 'dbt docs',
    'airflow.apache.org': 'Apache Airflow docs',
    'spark.apache.org': 'Apache Spark docs',
    'kafka.apache.org': 'Apache Kafka docs',
    'nightlies.apache.org': 'Apache Flink docs',
    'flink.apache.org': 'Apache Flink docs',
    'parquet.apache.org': 'Apache Parquet docs',
    'iceberg.apache.org': 'Apache Iceberg docs',
    'openlineage.io': 'OpenLineage docs',
    'docs.aws.amazon.com': 'AWS documentation',
    'aws.amazon.com': 'AWS',
    'learn.microsoft.com': 'Microsoft Learn',
    'platform.claude.com': 'Anthropic docs',
    'docs.claude.com': 'Anthropic docs',
    'docs.anthropic.com': 'Anthropic docs',
    'www.anthropic.com': 'Anthropic',
    'platform.openai.com': 'OpenAI docs',
    'developers.openai.com': 'OpenAI docs',
    'modelcontextprotocol.io': 'Model Context Protocol',
    'www.coinbase.com': 'Coinbase',
    'jobs.comcast.com': 'Comcast careers',
    'corporate.comcast.com': 'Comcast',
    'www.navyfederal.org': 'Navy Federal',
    'www.eplus.com': 'ePlus'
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
    box.appendChild(el('h3', { 'class': 'part-title' }, 'Read more'));
    box.appendChild(el('p', { 'class': 'learn-note' }, '<span>Official pages for this section. Open one when a quiz answer surprises you.</span>'));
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
    today: today, nav: nav, TOPICS: TOPICS, TIERS: TIERS, tierTag: tierTag, sourceLabel: sourceLabel, fmtDur: fmtDur, media: media, mount: mount
  };
})();
