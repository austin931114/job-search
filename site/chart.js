// Small charts for the data interpretation items. Original code, drawn as SVG so a chart follows the light
// or dark theme and works offline. A chart has at most 3 series. Each one comes with a legend (2 or more
// series), a readout on hover or focus, and the same numbers as a table under the chart.
//
// Spec: { kind: 'bar' | 'line', title, x: [labels], series: [{ name, values: [numbers] }],
//         prefix: '$', suffix: '%', zero: false (line charts only: do not force the axis to start at 0),
//         ref: { value, label } (optional dashed reference line), note: 'text under the chart' }
(function () {
  var W = 640, H = 300, L = 54, R = 20, T = 14, B = 34;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function num(v, spec) {
    var a = Math.abs(v), s;
    if (a >= 1000) s = Math.round(a).toLocaleString('en-US');
    else if (a === Math.round(a)) s = String(a);
    else s = a.toFixed(a < 10 ? 2 : 1).replace(/\.?0+$/, '');
    return (v < 0 ? '-' : '') + (spec.prefix || '') + s + (spec.suffix || '');
  }
  // Round axis steps: 1, 2, 2.5, 5 times a power of ten, giving 4 to 6 ticks.
  function ticks(lo, hi) {
    if (hi === lo) hi = lo + 1;
    var raw = (hi - lo) / 5, p = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), f = raw / p;
    var step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
    var a = Math.floor(lo / step) * step, b = Math.ceil(hi / step) * step, out = [];
    for (var v = a; v <= b + step / 2; v += step) out.push(Math.round(v / step) * step);
    return out;
  }
  // A column with a rounded data end and a square end on the baseline.
  function column(x, y0, y1, w) {
    var up = y1 < y0, h = Math.abs(y1 - y0), r = Math.min(4, w / 2, h), s = up ? -1 : 1;
    return 'M' + x + ' ' + y0 + ' V' + (y1 - s * r) + ' Q' + x + ' ' + y1 + ' ' + (x + r) + ' ' + y1 +
      ' H' + (x + w - r) + ' Q' + (x + w) + ' ' + y1 + ' ' + (x + w) + ' ' + (y1 - s * r) + ' V' + y0 + ' Z';
  }

  function draw(spec) {
    var S = spec.series.slice(0, 3), n = spec.x.length, line = spec.kind === 'line';
    var all = [];
    S.forEach(function (s) { s.values.forEach(function (v) { if (v != null) all.push(v); }); });
    if (spec.ref) all.push(spec.ref.value);
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    if (!line || spec.zero !== false) { lo = Math.min(0, lo); hi = Math.max(0, hi); }
    var tk = ticks(lo, hi), y0v = tk[0], y1v = tk[tk.length - 1];
    var right = R + (line && S.length > 1 ? 0 : 0), pw = W - L - right, ph = H - T - B;
    function Y(v) { return T + ph - (v - y0v) / (y1v - y0v) * ph; }
    var band = pw / n;
    function X(i) { return L + band * (i + 0.5); }
    var g = '';
    tk.forEach(function (v) {
      g += '<line class="vz-grid' + (v === 0 ? ' vz-zero' : '') + '" x1="' + L + '" x2="' + (W - right) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/>' +
        '<text class="vz-tick" x="' + (L - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + esc(num(v, spec)) + '</text>';
    });
    spec.x.forEach(function (lab, i) {
      g += '<text class="vz-tick" x="' + X(i) + '" y="' + (H - B + 18) + '" text-anchor="middle">' + esc(lab) + '</text>';
    });
    function tip(i) {
      return esc(spec.x[i] + ': ' + S.map(function (s) { return (S.length > 1 ? s.name + ' ' : '') + (s.values[i] == null ? 'no value' : num(s.values[i], spec)); }).join(', '));
    }
    if (line) {
      S.forEach(function (s, k) {
        var d = '', pen = false;
        s.values.forEach(function (v, i) {
          if (v == null) { pen = false; return; }
          d += (pen ? ' L' : 'M') + X(i) + ' ' + Y(v); pen = true;
        });
        g += '<path class="vz-line vz-s' + (k + 1) + '" d="' + d + '"/>';
        s.values.forEach(function (v, i) {
          if (v != null) g += '<circle class="vz-dot vz-s' + (k + 1) + '" cx="' + X(i) + '" cy="' + Y(v) + '" r="4"/>';
        });
      });
    } else {
      var k = S.length, bw = Math.min(24, (band * 0.72 - (k - 1) * 2) / k), groupW = k * bw + (k - 1) * 2;
      S.forEach(function (s, j) {
        s.values.forEach(function (v, i) {
          if (v == null) return;
          var x = X(i) - groupW / 2 + j * (bw + 2);
          g += '<path class="vz-bar vz-s' + (j + 1) + '" d="' + column(x, Y(0), Y(v), bw) + '"/>';
          // One series: the value sits on the cap. Two or more: the legend, the readout, and the table carry it.
          if (k === 1) g += '<text class="vz-val" x="' + (x + bw / 2) + '" y="' + (v >= 0 ? Y(v) - 6 : Y(v) + 14) + '" text-anchor="middle">' + esc(num(v, spec)) + '</text>';
        });
      });
    }
    if (spec.ref) {
      g += '<line class="vz-ref" x1="' + L + '" x2="' + (W - right) + '" y1="' + Y(spec.ref.value) + '" y2="' + Y(spec.ref.value) + '"/>' +
        '<text class="vz-tick" x="' + (W - right) + '" y="' + (Y(spec.ref.value) - 5) + '" text-anchor="end">' + esc(spec.ref.label + ' ' + num(spec.ref.value, spec)) + '</text>';
    }
    // Hover and focus targets: one full-height slot for each x position, wider than any mark.
    spec.x.forEach(function (lab, i) {
      g += '<rect class="vz-hit" tabindex="0" role="img" aria-label="' + tip(i) + '" data-tip="' + tip(i) + '" x="' + (L + band * i) + '" y="' + T + '" width="' + band + '" height="' + ph + '"/>';
    });
    return '<svg class="vz" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="' + esc(spec.title || 'Chart') + '">' + g + '</svg>';
  }

  function tableOf(spec) {
    var S = spec.series.slice(0, 3);
    var h = '<table><tr><th></th>' + S.map(function (s) { return '<th>' + esc(s.name) + '</th>'; }).join('') + '</tr>';
    spec.x.forEach(function (lab, i) {
      h += '<tr><td>' + esc(lab) + '</td>' + S.map(function (s) { return '<td>' + (s.values[i] == null ? '' : esc(num(s.values[i], spec))) + '</td>'; }).join('') + '</tr>';
    });
    return h + '</table>';
  }

  // Returns a <figure> element for a chart spec.
  function figure(spec) {
    var f = document.createElement('figure');
    f.className = 'viz';
    var S = spec.series.slice(0, 3), legend = '';
    if (S.length > 1) {
      legend = '<div class="vz-legend">' + S.map(function (s, k) {
        return '<span><i class="vz-key vz-s' + (k + 1) + (spec.kind === 'line' ? ' vz-key-line' : '') + '"></i>' + esc(s.name) + '</span>';
      }).join('') + '</div>';
    }
    f.innerHTML = (spec.title ? '<figcaption class="vz-title">' + esc(spec.title) + '</figcaption>' : '') + legend +
      '<div class="vz-plot">' + draw(spec) + '<div class="vz-tip" hidden></div></div>' +
      (spec.note ? '<p class="vz-note">' + esc(spec.note) + '</p>' : '') +
      '<div class="tw vz-table" hidden>' + tableOf(spec) + '</div><button type="button" class="linkish vz-swap">Show the numbers</button>';
    // The numbers take the place of the picture.
    f.querySelector('.vz-swap').onclick = function () {
      var t = f.querySelector('.vz-table'), on = t.hidden;
      t.hidden = !on; f.querySelector('.vz-plot').hidden = on; this.textContent = on ? 'Show the chart' : 'Show the numbers';
    };
    var plot = f.querySelector('.vz-plot'), tipBox = f.querySelector('.vz-tip');
    function show(e) {
      var t = e.target.closest && e.target.closest('[data-tip]');
      if (!t) { tipBox.hidden = true; return; }
      tipBox.textContent = t.getAttribute('data-tip');
      tipBox.hidden = false;
      var pr = plot.getBoundingClientRect(), tr = t.getBoundingClientRect();
      var x = tr.left + tr.width / 2 - pr.left, half = tipBox.offsetWidth / 2;
      tipBox.style.left = Math.max(half + 4, Math.min(pr.width - half - 4, x)) + 'px';
    }
    plot.addEventListener('pointermove', show);
    plot.addEventListener('focusin', show);
    plot.addEventListener('pointerleave', function () { tipBox.hidden = true; });
    plot.addEventListener('focusout', function () { tipBox.hidden = true; });
    return f;
  }

  window.Chart = { figure: figure, table: tableOf };
})();
