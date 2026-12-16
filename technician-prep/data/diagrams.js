// Diagrams for the study guide and the quiz feedback. Original schematic drawings, not copies of any
// vendor's figure, written as SVG so they
// stay sharp at any size, follow the light or dark theme, and work offline.
// Each diagram lists the quiz questions it explains (qs), so a missed question can show it.
(function () {
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  // Line styles, chosen by the first character of a label line:
  // * bold, = regular, ~ regular small, ` code, ! small red, + small green, # large bold, none = small muted.
  var LH = { '*': 17, '=': 17, '~': 16, '`': 15, '!': 15, '+': 15, '#': 26, '': 15 };
  var CL = { '*': 'tb', '=': '', '~': 'tl', '`': 'tm', '!': 'ts t-bad', '+': 'ts t-good', '#': 'tt huge', '': 'ts' };
  function kind(l) { var c = String(l).charAt(0); return '*=~`!+#'.indexOf(c) >= 0 && c ? c : ''; }
  function strip(l) { return kind(l) ? String(l).slice(1) : String(l); }

  function lines(cx, cy, ls, anchor) {
    var hs = ls.map(function (l) { return LH[kind(l)]; });
    var top = cy - hs.reduce(function (a, b) { return a + b; }, 0) / 2, out = '';
    ls.forEach(function (l, i) {
      top += hs[i];
      out += '<text class="' + (anchor || 'tc') + ' ' + CL[kind(l)] + '" x="' + cx + '" y="' + (top - 4) + '">' + esc(strip(l)) + '</text>';
    });
    return out;
  }
  function box(x, y, w, h, cls, ls, r) {
    return '<rect class="box ' + (cls || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 10 : r) + '"/>' +
      (ls ? lines(x + w / 2, y + h / 2, ls) : '');
  }
  function rect(x, y, w, h, cls, r) {
    return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 10 : r) + '"/>';
  }
  function txt(x, y, s, anchor) {
    return '<text class="' + (anchor || '') + ' ' + CL[kind(s)] + '" x="' + x + '" y="' + y + '">' + esc(strip(s)) + '</text>';
  }
  function path(d, cls) { return '<path class="ln ' + (cls || '') + '" d="' + d + '"/>'; }
  function arrow(d, cls) { return path(d, 'ar ' + (cls || '')); }
  function zone(x, y, w, h, label, cls) {
    return rect(x, y, w, h, 'zone ' + (cls || ''), 12) + (label ? txt(x + 12, y + 20, label) : '');
  }
  // A message between two lifelines in a sequence diagram.
  function msg(x1, x2, y, label, dashed) {
    var dir = x2 > x1 ? 1 : -1;
    return arrow('M' + (x1 + dir * 3) + ' ' + y + ' H' + (x2 - dir * 4), dashed ? 'dash' : '') + txt((x1 + x2) / 2, y - 6, '~' + label, 'tc');
  }

  var D = {};
  function dot(cx, cy, cls, r) { return '<circle class="' + cls + '" cx="' + cx + '" cy="' + cy + '" r="' + (r || 4) + '"/>'; }

  // ---------------------------------------------------------------- hardware
  D['hw-inside'] = {
    title: 'Inside a 2U two-socket rack server, seen from above',
    caption: 'Air enters at the front, passes the drives, the fans, the processors and memory, and leaves at the rear. Green parts can usually be replaced while the server runs (hot-swap). Blue parts need the server shut down and both power cords removed first. The layout is a typical one: the service manual for the exact model is the authority.',
    w: 760, h: 428,
    qs: ['hw-01','hw-05','hw-06','hw-09','hw-10','hw-12'],
    body: function () {
      var s = '';
      s += rect(10, 34, 740, 304, 'zone solid', 8);
      s += txt(14, 24, '*Front (cold aisle)') + txt(746, 24, '*Rear (hot aisle)', 'te');
      s += box(20, 44, 92, 284, 'green', ['*Drive bays', 'drives in', 'carriers', '', '+hot-swap'], 8);
      s += rect(118, 44, 16, 284, 'box purple', 3);
      s += box(142, 44, 56, 284, 'green', ['*Fans', '', 'one row', 'of 4 to 6', '', '+hot-swap', '+on many', '+models'], 8);
      // memory and processors
      s += box(210, 44, 216, 30, 'blue', ['=Memory modules (DIMMs)'], 6);
      s += box(210, 78, 216, 66, 'blue', ['*Processor 2', 'under a heatsink'], 6);
      s += box(210, 148, 216, 30, 'blue', ['=Memory modules (DIMMs)'], 6);
      s += box(210, 194, 216, 30, 'blue', ['=Memory modules (DIMMs)'], 6);
      s += box(210, 228, 216, 66, 'blue', ['*Processor 1', 'under a heatsink'], 6);
      s += box(210, 298, 216, 30, 'blue', ['=Memory modules (DIMMs)'], 6);
      // rear
      s += box(438, 44, 152, 70, 'blue', ['*Risers with PCIe cards', 'network card, HBA, GPU'], 6);
      s += box(438, 120, 152, 48, 'blue', ['*RAID controller', 'cabled to the backplane'], 6);
      s += box(438, 174, 152, 44, 'gray', ['*BMC', 'on the system board'], 6);
      s += box(438, 224, 152, 48, 'blue', ['*Network card', 'OCP or onboard ports'], 6);
      s += box(438, 278, 152, 50, 'gray', ['*Coin cell and TPM', 'on the system board'], 6);
      s += box(602, 44, 138, 138, 'green', ['*Power supply 1', '', '+hot-swap when', '+redundant'], 8);
      s += box(602, 190, 138, 138, 'green', ['*Power supply 2', '', '+hot-swap when', '+redundant'], 8);
      // labels and airflow
      s += path('M126 328 V352') + txt(126, 366, '~Backplane: the drives plug into it', 'tc');
      s += arrow('M20 392 H740', 'blue') + txt(380, 386, '~Airflow, front to rear', 'tc');
      s += rect(20, 404, 14, 14, 'box green', 3) + txt(40, 416, '~Replace while running, if the manual says hot-swap');
      s += rect(330, 404, 14, 14, 'box blue', 3) + txt(350, 416, '~Shut down and unplug both power cords first');
      return s;
    }
  };

  D['hw-panels'] = {
    title: 'Front and rear of a rack server: what to read before you touch it',
    caption: 'The front shows the health of the whole server and of each drive. The rear shows each power supply and each network port. The identify (UID) light is the same server on both sides: turn it on from the BMC, then find the blue light in the row. Colours and blink patterns differ by vendor, so the manual for the model decides what a pattern means.',
    w: 760, h: 322,
    qs: ['dg-01','dg-02','dg-03','dg-07'],
    body: function () {
      var s = '', i;
      s += txt(10, 20, '*Front');
      s += rect(10, 28, 740, 92, 'box gray', 6);
      s += rect(18, 36, 62, 76, 'box', 4);
      s += dot(34, 52, 'fill-good') + txt(44, 56, 'power');
      s += dot(34, 72, 'fill-bad') + txt(44, 76, 'health');
      s += dot(34, 92, 'fill-blue') + txt(44, 96, 'UID');
      for (i = 0; i < 8; i++) {
        s += rect(90 + i * 72, 36, 66, 76, 'box green', 4);
        s += dot(102 + i * 72, 100, 'fill-good', 3) + dot(114 + i * 72, 100, i === 5 ? 'fill-bad' : 'fill-muted', 3);
        s += txt(123 + i * 72, 62, '~Bay ' + i, 'tc');
      }
      s += rect(670, 36, 72, 76, 'box', 4) + txt(706, 64, 'USB, video', 'tc') + txt(706, 80, 'pull-out tag:', 'tc') + txt(706, 96, 'serial number', 'tc');
      s += path('M474 120 V138') + txt(474, 152, '~Each drive carrier: one activity light, one status light. Amber on bay 5 = that drive has a fault.', 'tc');

      s += txt(10, 186, '*Rear');
      s += rect(10, 194, 740, 92, 'box gray', 6);
      s += box(18, 202, 130, 76, 'green', ['*PSU 1', 'to feed A'], 4) + dot(134, 214, 'fill-good');
      s += box(154, 202, 130, 76, 'green', ['*PSU 2', 'to feed B'], 4) + dot(270, 214, 'fill-good');
      s += box(294, 202, 96, 76, 'teal', ['*BMC port', 'management', 'network'], 4);
      s += box(396, 202, 150, 76, 'blue', ['*Network ports', 'link and activity', 'lights on each'], 4);
      s += box(552, 202, 96, 76, '', ['*PCIe slots', 'on risers'], 4);
      s += box(654, 202, 88, 76, '', ['*UID', 'button and', 'blue light'], 4) + dot(730, 214, 'fill-blue');
      s += txt(380, 308, '~One power cord to each feed. A dark or amber PSU light with the cord in place points at that PSU or its feed.', 'tc');
      return s;
    }
  };

  // ---------------------------------------------------------------- rack
  D['rack-elevation'] = {
    title: 'A rack, front view: positions, weight, and power',
    caption: 'Rack units are numbered from the bottom. One rack unit (1U) is 1.75 inches (44.45 mm) high. Heavy equipment goes low so the rack does not tip, and the network switches usually sit at the top. Two rack PDUs on separate feeds run up the rear, and each server has one cord to each. Blanking panels close empty positions so hot air does not flow back to the front.',
    w: 760, h: 452,
    qs: ['rk-01','rk-02','rk-03','rk-05'],
    body: function () {
      var s = '', top = 28, u = 9.5, bottom = top + 42 * u, n;
      function y(pos) { return bottom - pos * u; }               // top edge of position pos
      function block(from, to, cls) { return rect(232, y(to) + 1, 236, (to - from + 1) * u - 2, 'box ' + cls, 2); }
      s += rect(228, top - 4, 244, 42 * u + 8, 'zone solid', 4);
      [1, 5, 10, 15, 20, 25, 30, 35, 40, 42].forEach(function (k) { s += txt(222, y(k) + u - 1, 'U' + k, 'te'); });
      s += block(42, 42, 'purple') + block(41, 41, 'purple') + block(40, 40, 'gray');
      s += block(38, 39, 'yellow');
      for (n = 21; n <= 37; n++) s += block(n, n, 'blue');
      for (n = 9; n <= 19; n += 2) s += block(n, n + 1, 'teal');
      s += block(5, 8, 'orange') + block(1, 4, 'orange');
      // PDUs
      s += rect(176, top, 14, 42 * u, 'box blue', 3) + txt(183, top + 42 * u + 16, '*PDU A', 'tc');
      s += rect(478, top, 14, 42 * u, 'box orange', 3) + txt(485, top + 42 * u + 16, '*PDU B', 'tc');
      s += path('M232 ' + (y(30) + 5) + ' H190', 'blue') + path('M468 ' + (y(30) + 5) + ' H478', 'orange');
      // right-hand labels
      function note(from, to, ls) {
        var a = y(to) + 2, b = y(from - 1) - 2, m = (a + b) / 2;
        s += path('M500 ' + a + ' H508 V' + b + ' H500') + path('M508 ' + m + ' H520');
        ls.forEach(function (l, i) { s += txt(526, m + 4 + (i - (ls.length - 1) / 2) * 15, l); });
      }
      note(40, 42, ['*Switches and cable manager', 'top-of-rack and management']);
      note(38, 39, ['*Blanking panels', 'close empty positions']);
      note(21, 37, ['*1U servers', 'one position each', 'one cord to PDU A, one to PDU B']);
      note(9, 20, ['*2U servers', 'two positions each']);
      note(1, 8, ['*4U storage or GPU chassis', 'heaviest at the bottom']);
      // side view
      s += txt(10, 44, '*Side view');
      s += box(44, 60, 86, 40, 'blue', ['=Server'], 4);
      s += arrow('M8 80 H40', 'blue') + arrow('M134 80 H166', 'bad');
      s += txt(10, 122, '~Front: cold aisle') + txt(10, 138, '~cool air in');
      s += txt(10, 162, '~Rear: hot aisle') + txt(10, 178, '~warm air out,') + txt(10, 194, '~power and cables');
      s += txt(10, 240, '*Loading') + txt(10, 258, '~Fill from the') + txt(10, 274, '~bottom up.') + txt(10, 296, '~Pull out one') + txt(10, 312, '~server at a time.');
      return s;
    }
  };

  D['power-ab'] = {
    title: 'Two power feeds: why each server has a cord to A and a cord to B',
    caption: 'Each feed has its own path from the utility and UPS to its own rack PDU. A server with two power supplies takes one cord from each, so losing one whole feed leaves it running on the other. Two cords in the same PDU give no protection against losing that feed. Before you pull a cord, check which power supply and which feed it is, and that the other one is healthy.',
    w: 760, h: 186,
    qs: ['rk-08','rk-16','rk-06','rk-07'],
    body: function () {
      var s = '';
      s += box(10, 20, 120, 50, 'gray', ['*Utility and', 'generator A']) + arrow('M130 45 H156', 'blue');
      s += box(160, 20, 110, 50, 'blue', ['*UPS A']) + arrow('M270 45 H296', 'blue');
      s += box(300, 20, 130, 50, 'blue', ['*Rack PDU A', 'feed A']) + arrow('M430 45 H486', 'blue');
      s += box(10, 116, 120, 50, 'gray', ['*Utility and', 'generator B']) + arrow('M130 141 H156', 'orange');
      s += box(160, 116, 110, 50, 'orange', ['*UPS B']) + arrow('M270 141 H296', 'orange');
      s += box(300, 116, 130, 50, 'orange', ['*Rack PDU B', 'feed B']) + arrow('M430 141 H486', 'orange');
      s += rect(480, 10, 270, 166, 'zone solid', 10) + txt(615, 98, '*Server', 'tc');
      s += box(490, 20, 120, 50, 'green', ['*Power supply 1']);
      s += box(490, 116, 120, 50, 'green', ['*Power supply 2']);
      s += txt(622, 40, '~either one alone') + txt(622, 56, '~can carry the load');
      s += txt(622, 136, '~1+1 redundancy');
      return s;
    }
  };

  // ---------------------------------------------------------------- workflow
  D['bf-workflow'] = {
    title: 'Break-fix, from ticket to closed',
    caption: 'The replacement itself is one step of eight. The steps before it make sure you work on the right server with the right part, and the steps after it prove the fault is gone and leave a record. If anything does not match the ticket or the procedure, stop and ask before you go on.',
    w: 760, h: 236,
    qs: ['dg-08','dg-09','sf-12'],
    body: function () {
      var s = '', a = [
        ['*1 Read the ticket', 'host, serial number,', 'rack and U, the fault'],
        ['*2 Find the server', 'match the serial number,', 'turn on the UID light'],
        ['*3 Read the evidence', 'event log, LEDs,', 'which part, which slot'],
        ['*4 Confirm it is safe', 'approved, host drained,', 'right part in hand']
      ], b = [
        ['*5 Replace the part', 'ESD strap, follow the', 'procedure step by step'],
        ['*6 Verify', 'LEDs, event log, system', 'sees the part, rebuild runs'],
        ['*7 Record', 'serial numbers out and in,', 'what you did, the result'],
        ['*8 Close or hand over', 'return the failed part,', 'say what is still open']
      ];
      a.forEach(function (l, i) {
        s += box(10 + i * 188, 16, 176, 76, i < 3 ? 'blue' : 'orange', l);
        if (i < 3) s += arrow('M' + (186 + i * 188) + ' 54 H' + (194 + i * 188));
      });
      s += arrow('M662 92 V118 H98 V140');
      b.forEach(function (l, i) {
        s += box(10 + i * 188, 144, 176, 76, i === 0 ? 'green' : i === 1 ? 'teal' : 'gray', l);
        if (i < 3) s += arrow('M' + (186 + i * 188) + ' 182 H' + (194 + i * 188));
      });
      return s;
    }
  };

  // ---------------------------------------------------------------- storage
  D['raid-levels'] = {
    title: 'RAID levels: how many drives can fail',
    caption: 'RAID 0 has no protection. RAID 1 and RAID 10 keep a copy of everything. RAID 5 keeps one drive of parity and RAID 6 keeps two. An array that has lost as many drives as it can survive is degraded: it still works, but one more failure, or pulling the wrong drive, loses the data.',
    w: 760, h: 250,
    qs: ['st-01','st-02','st-03','st-04'],
    body: function () {
      var s = '', cols = [
        ['RAID 0', 'striping', ['D', 'D'], 'gray', ['*2 drives or more', '!survives 0 failures', 'usable: all drives']],
        ['RAID 1', 'mirror', ['D', 'C'], 'blue', ['*2 drives', '+survives 1 failure', 'usable: 1 drive']],
        ['RAID 5', 'single parity', ['D', 'D', 'P'], 'green', ['*3 drives or more', '+survives 1 failure', 'usable: n - 1 drives']],
        ['RAID 6', 'double parity', ['D', 'D', 'P', 'P'], 'teal', ['*4 drives or more', '+survives 2 failures', 'usable: n - 2 drives']],
        ['RAID 10', 'striped mirrors', ['D', 'C', 'D', 'C'], 'purple', ['*4 drives or more', '+1 per mirror pair', 'usable: half']]
      ];
      cols.forEach(function (c, i) {
        var x0 = 8 + i * 150, w = 142, n = c[2].length, dw = 26, gap = 6, start = x0 + (w - (n * dw + (n - 1) * gap)) / 2;
        s += rect(x0, 10, w, 230, 'box', 10);
        s += txt(x0 + w / 2, 34, '*' + c[0], 'tc') + txt(x0 + w / 2, 50, c[1], 'tc');
        c[2].forEach(function (k, j) {
          s += box(start + j * (dw + gap), 64, dw, 70, k === 'D' ? c[3] : k === 'P' ? 'orange' : 'gray', ['*' + k], 5);
        });
        s += txt(x0 + w / 2, 152, 'D data · ' + (c[2].indexOf('P') >= 0 ? 'P parity' : c[2].indexOf('C') >= 0 ? 'C copy' : 'no copy'), 'tc');
        s += lines(x0 + w / 2, 200, c[4]);
      });
      return s;
    }
  };

  // ---------------------------------------------------------------- diagnosis
  D['diag-memory'] = {
    title: 'A memory error in the event log: what to do',
    caption: 'A correctable error was fixed by ECC and the server kept running. Count them: a few are logged and watched, and a DIMM that keeps producing them is replaced under the site\'s threshold. An uncorrectable error could not be fixed, so the server usually halts or restarts, and the DIMM the log names is replaced. If the error returns, swap two DIMMs to learn whether the fault follows the DIMM or stays with the slot.',
    w: 760, h: 344,
    qs: ['dg-04','dg-05','dg-11'],
    body: function () {
      var s = '';
      s += box(250, 10, 260, 44, 'gray', ['*The log reports a memory error', 'note the DIMM slot it names']);
      s += path('M380 54 V70') + arrow('M380 70 H180 V92') + arrow('M380 70 H580 V92');
      s += box(40, 96, 280, 48, 'blue', ['*Correctable (CE)', 'ECC fixed it, the server keeps running']);
      s += box(440, 96, 280, 48, 'red', ['*Uncorrectable (UE)', 'not fixed: halt, restart, or a crashed job']);
      s += arrow('M110 144 V170') + arrow('M250 144 V170') + arrow('M580 144 V170');
      s += box(20, 174, 170, 56, '', ['*A few, then quiet', 'record it and', 'keep watching']);
      s += box(196, 174, 170, 56, 'orange', ['*Many, or rising', 'over the threshold:', 'plan a replacement']);
      s += box(440, 174, 280, 56, 'orange', ['*Replace the named DIMM', 'shut down, unplug, ESD strap, same part number']);
      s += arrow('M281 230 V262 H330') + arrow('M580 230 V262 H430');
      s += box(330, 244, 100, 40, 'teal', ['*Verify', 'log is clean']);
      s += arrow('M380 284 V302');
      s += box(60, 304, 640, 34, 'gray', ['=Error is back? Swap two DIMMs. It follows the DIMM: bad DIMM. It stays with the slot: slot, board, or processor.']);
      return s;
    }
  };

  D['diag-link'] = {
    title: 'A network port with no link: change one thing at a time',
    caption: 'Work from the cheapest check to the most disruptive. Check the label and the seating first, then clean and inspect a fiber connector, then swap the cable, the transceiver, and the port, one at a time, and look at the link light after each change. The part whose swap fixes the link is the faulty part. If nothing changes, the far end or the switch configuration is next, which is usually someone else\'s to check.',
    w: 760, h: 300,
    qs: ['cl-01','cl-02','cl-03','rk-15'],
    body: function () {
      var s = '', st = [
        ['*1 Right port?', 'read both labels,', 'reseat both ends'],
        ['*2 Fiber: inspect', 'and clean, check', 'transmit to receive'],
        ['*3 Swap the cable', 'known good one,', 'same type'],
        ['*4 Swap the optic', 'same type and', 'speed, both ends'],
        ['*5 Try another port', 'on the card or', 'the switch']
      ];
      s += box(250, 8, 260, 40, 'gray', ['*No link light, or the link keeps dropping']);
      s += arrow('M380 48 V70 H80 V86');
      st.forEach(function (l, i) {
        s += box(10 + i * 150, 90, 140, 70, 'blue', l);
        if (i < 4) s += arrow('M' + (150 + i * 150) + ' 125 H' + (158 + i * 150));
        s += arrow('M' + (80 + i * 150) + ' 160 V192', 'good');
      });
      s += box(10, 196, 740, 40, 'green', ['*Link is up after a change: that part was the fault. Record it and put the bad part aside, labelled.']);
      s += arrow('M750 125 H756 V264 H642', 'bad');
      s += box(120, 246, 520, 44, 'orange', ['*Still down after all five', 'far end, switch port setting, or the patch panel: escalate with what you tried']);
      return s;
    }
  };

  // Arrowheads shared by every diagram on the page.
  var DEFS = '<svg id="dg-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    ['', 'good', 'bad', 'blue', 'orange'].map(function (c) {
      return '<marker id="dg-arrow' + (c ? '-' + c : '') + '" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse">' +
        '<path class="dg-head' + (c ? ' dg-head-' + c : '') + '" d="M0,0.6 L10,5 L0,9.4 z"/></marker>';
    }).join('') + '</defs></svg>';

  var seq = 0;
  function svg(id) {
    var d = D[id]; if (!d) return '';
    var n = 'dg' + (++seq);
    return '<svg class="dg" viewBox="0 0 ' + d.w + ' ' + d.h + '" role="img" aria-labelledby="' + n + 't ' + n + 'd">' +
      '<title id="' + n + 't">' + esc(d.title) + '</title><desc id="' + n + 'd">' + esc(d.caption) + '</desc>' + d.body() + '</svg>';
  }
  function ensureDefs() {
    if (!document.getElementById('dg-defs')) document.body.insertAdjacentHTML('afterbegin', DEFS);
  }
  // On a narrow screen a wide drawing scrolls sideways inside its frame. Say so until the reader scrolls it.
  var sizer = typeof ResizeObserver === 'function' ? new ResizeObserver(function (entries) {
    entries.forEach(function (e) {
      var c = e.target;
      c.parentNode.classList.toggle('scrolls', c.scrollWidth > c.clientWidth + 4);
    });
  }) : null;
  // Returns a <figure> element for a diagram.
  function figure(id) {
    var d = D[id]; if (!d) return null;
    ensureDefs();
    var f = document.createElement('figure');
    f.className = 'diagram' + (d.narrow ? ' narrow' : '');
    f.innerHTML = '<div class="canvas" tabindex="0" role="group" aria-label="' + esc(d.title) + '">' + svg(id) + '</div>' +
      '<p class="swipe" aria-hidden="true">Scroll sideways to see the whole drawing →</p>' +
      '<figcaption><b>' + esc(d.title) + '.</b> ' + esc(d.caption) + '</figcaption>';
    var c = f.firstChild;
    if (sizer) sizer.observe(c);
    c.addEventListener('scroll', function () { if (c.scrollLeft > 12) f.classList.add('seen'); }, { passive: true });
    return f;
  }
  // The diagram that explains a quiz question, if any.
  function forQuestion(qid) {
    for (var k in D) if (D[k].qs.indexOf(qid) >= 0) return k;
    return null;
  }

  window.DIAGRAMS = { list: D, figure: figure, forQuestion: forQuestion };
})();
