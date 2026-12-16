// Diagrams for the study guide, the quiz feedback, and the behavioral page. Original drawings, written as SVG
// so they stay sharp at any size, follow the light or dark theme, and work offline.
// Each diagram lists the quiz questions it explains (qs), so a missed question can show it.
// Every number in a diagram is an example made up for practice, unless the caption names a standard.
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

  var D = {};

  // ---------------------------------------------------------------- power
  D['power-chain'] = {
    title: 'The power chain, from the utility to the server',
    caption: 'Power steps down in voltage as it moves toward the rack. The generator backs up the utility, and the UPS battery carries the load for the seconds or minutes the generator needs to start. A failure anywhere on a single path drops every rack behind it, which is why paths are duplicated. Voltages are common North American examples; each site differs.',
    w: 760, h: 372,
    qs: ['pw-01', 'pw-10', 'pw-11'],
    body: function () {
      var s = '', r1 = [10, 196, 382, 568], r2 = [10, 162, 314, 466, 618];
      s += txt(10, 18, '*Outside the building and the electrical rooms');
      s += box(r1[0], 30, 170, 64, 'gray', ['*Utility feed', 'from the grid']);
      s += box(r1[1], 30, 170, 64, '', ['*Medium-voltage', '*switchgear', 'for example 34.5 kV']);
      s += box(r1[2], 30, 170, 64, '', ['*Transformer', 'steps down to 480 V']);
      s += box(r1[3], 30, 182, 64, 'blue', ['*Low-voltage switchgear', 'with transfer switch (ATS)']);
      for (var i = 0; i < 3; i++) s += arrow('M' + (r1[i] + 170) + ' 62 H' + (r1[i + 1] - 4));
      s += box(612, 128, 138, 50, 'orange', ['*Generator', 'starts when utility fails']);
      s += arrow('M681 128 V98', 'orange');
      s += arrow('M588 94 V150 H75 V210');
      s += txt(96, 144, 'to the UPS');
      s += txt(10, 200, '*The critical load path');
      s += box(r2[0], 214, 132, 64, 'green', ['*UPS', 'conditions power,', 'bridges with battery']);
      s += box(r2[1], 214, 132, 64, '', ['*PDU', 'transformer and', 'breakers, to 415/240 V']);
      s += box(r2[2], 214, 132, 64, '', ['*RPP or busway', 'branch circuits', 'over the rows']);
      s += box(r2[3], 214, 132, 64, '', ['*Rack PDU', 'power strip in', 'the cabinet']);
      s += box(r2[4], 214, 132, 64, 'purple', ['*IT equipment', 'server power', 'supplies']);
      for (var j = 0; j < 4; j++) s += arrow('M' + (r2[j] + 132) + ' 246 H' + (r2[j + 1] - 4));
      s += box(10, 300, 132, 40, 'yellow', ['*Batteries', 'minutes of runtime']);
      s += path('M76 300 V278');
      s += txt(162, 316, 'Capacity is counted at more than one point: the utility feed, the generators, the UPS, the PDU,');
      s += txt(162, 332, 'and the rack circuit. The smallest usable rating on the path sets what the rack can draw.');
      s += txt(10, 362, 'ATS: automatic transfer switch. UPS: uninterruptible power supply. PDU: power distribution unit. RPP: remote power panel.');
      return s;
    }
  };

  D['power-redundancy'] = {
    title: 'N, N+1, 2N, and 2N+1',
    caption: 'N is the number of units the load needs. Here the load needs 3 units of 500 kW each, 1,500 kW in all. Every extra unit raises cost and lowers the share of installed capacity you may use: in 2N, each side may run at no more than 50% so that one side can carry everything.',
    w: 760, h: 276,
    qs: ['pw-05', 'pw-06', 'pw-07', 'pw-12', 'pw-13', 'cp-11'],
    body: function () {
      var s = '', P = [
        ['N', '3 units installed', 'No spare.', 'One failure drops load.', [[3, 0]], '100%'],
        ['N+1', '4 units installed', 'One spare unit.', 'Survives one failure.', [[3, 1]], '75%'],
        ['2N', '6 units installed', 'Two full systems, A and B.', 'Survives the loss of a side.', [[3, 0], [3, 0]], '50%'],
        ['2N+1', '8 units installed', 'Two N+1 systems.', 'A side can fail during upkeep.', [[3, 1], [3, 1]], '37.5%']
      ];
      P.forEach(function (p, i) {
        var x = 6 + i * 188;
        s += rect(x, 8, 180, 260, 'zone solid', 12);
        s += txt(x + 90, 36, '#' + p[0], 'tc') + txt(x + 90, 56, p[1], 'tc');
        p[4].forEach(function (row, ri) {
          var n = row[0] + row[1], w = 34, gap = 6, total = n * w + (n - 1) * gap, x0 = x + 90 - total / 2, y = 76 + ri * 48;
          for (var k = 0; k < n; k++) s += rect(x0 + k * (w + gap), y, w, 34, 'box ' + (k < row[0] ? 'blue' : 'green'), 6);
          if (p[4].length > 1) s += txt(x + 12, y + 22, ri ? 'B' : 'A');
        });
        s += txt(x + 90, 190, '~' + p[2], 'tc') + txt(x + 90, 208, '~' + p[3], 'tc');
        s += txt(x + 90, 236, 'Share of installed capacity', 'tc') + txt(x + 90, 254, '*usable for load: ' + p[5], 'tc');
      });
      return s;
    }
  };

  D['power-triangle'] = {
    title: 'kW, kVA, and the 80% rule',
    caption: 'kVA is what the equipment must be sized to carry. kW is the part that does work and that the meter bills. Power factor is kW divided by kVA. For a continuous load, the National Electrical Code limits a circuit to 80% of its breaker rating unless the breaker is listed for 100%.',
    w: 760, h: 250,
    qs: ['pw-02', 'pw-03', 'pw-04'],
    body: function () {
      var s = '';
      s += '<path class="box blue" d="M40 190 H250 V70 Z"/>';
      s += txt(145, 210, '*Real power, kW', 'tc') + txt(145, 226, 'does the work', 'tc');
      s += txt(262, 126, '*Reactive') + txt(262, 142, '*power, kVAR');
      s += txt(118, 112, '*Apparent power, kVA', 'te') + txt(118, 128, 'what the gear carries', 'te');
      s += box(360, 12, 392, 50, '', ['*kW = kVA × power factor', 'a 500 kVA UPS at power factor 0.9 delivers 450 kW']);
      s += box(360, 72, 392, 50, '', ['*Three-phase kVA = volts × amps × 1.732 ÷ 1,000', '1.732 is the square root of 3; volts are line to line']);
      s += box(360, 132, 392, 50, 'orange', ['*Continuous load ≤ 80% of the breaker rating', 'a 30 A circuit carries 24 A all day']);
      s += box(360, 192, 392, 50, 'green', ['*Example: 208 V, three-phase, 30 A circuit', '208 × 24 × 1.732 ÷ 1,000 = 8.6 kVA usable']);
      return s;
    }
  };

  D['power-tiers'] = {
    title: 'Uptime Institute Tier I to IV',
    caption: 'The Tier Standard: Topology rates the design of a site by what it can lose without dropping the IT load. Each tier includes the one below it. A tier is not a measure of uptime percent, and the standard does not use "Tier III+" or similar labels.',
    w: 760, h: 268,
    qs: ['pw-08', 'pw-09'],
    body: function () {
      var s = '', cols = [
        ['Tier I', 'Basic capacity', 'gray', ['N', '1', 'No', 'No']],
        ['Tier II', 'Redundant capacity', 'blue', ['N+1', '1', 'No', 'No']],
        ['Tier III', 'Concurrently', 'green', ['N+1', '1 active, 1 alternate', 'Yes', 'No']],
        ['Tier IV', 'Fault tolerant', 'purple', ['N after any failure', '2 active at once', 'Yes', 'Yes']]
      ], rows = ['Capacity components', 'Distribution paths', 'Planned work without', 'Survives one unplanned'], rows2 = ['', '', 'shutting down IT', 'failure, no IT impact'];
      cols.forEach(function (c, i) {
        var x = 176 + i * 146;
        s += box(x, 8, 138, 56, c[2], ['*' + c[0], c[1], i === 2 ? 'maintainable' : (i === 1 ? 'components' : '')].filter(function (l) { return l !== ''; }));
        c[3].forEach(function (v, r) {
          var good = v === 'Yes', bad = v === 'No';
          s += rect(x, 74 + r * 48, 138, 40, 'box', 8) + txt(x + 69, 99 + r * 48, (good ? '+' : bad ? '!' : '~') + v, 'tc');
        });
      });
      rows.forEach(function (t, r) {
        s += txt(8, (rows2[r] ? 91 : 99) + r * 48, '*' + t);
        if (rows2[r]) s += txt(8, 107 + r * 48, '*' + rows2[r]);
      });
      return s;
    }
  };

  // ---------------------------------------------------------------- cooling
  D['cooling-loop'] = {
    title: 'Where the heat goes: a chilled water plant',
    caption: 'Nearly all the electricity a server draws leaves it as heat. Each loop hands the heat to the next one until it reaches the outside air. A CRAC unit is the short form of the same chain: its own compressor and refrigerant carry the heat to a condenser outside. An economizer skips the chiller when the outside air is cool enough.',
    w: 760, h: 250,
    qs: ['cl-04', 'cl-05', 'cl-09', 'cl-10', 'cl-11'],
    body: function () {
      var s = '', xs = [8, 160, 312, 464, 616], labs = [
        ['purple', '*IT equipment', 'turns power', 'into heat'],
        ['blue', '*CRAH', 'fans blow room air', 'over a water coil'],
        ['', '*Chilled water loop', 'pumps carry heat', 'to the plant'],
        ['green', '*Chiller', 'compressor moves', 'heat between loops'],
        ['orange', '*Cooling tower', 'rejects heat', 'by evaporation']
      ];
      xs.forEach(function (x, i) {
        s += box(x, 40, 136, 70, labs[i][0], labs[i].slice(1));
        if (i < 4) s += arrow('M' + (x + 136) + ' 75 H' + (xs[i + 1] - 4), 'bad');
      });
      s += txt(8, 24, '*Heat moves left to right');
      s += txt(148, 30, 'hot air', 'tc') + txt(300, 30, 'warm water', 'tc') + txt(452, 30, 'warm water', 'tc') + txt(604, 30, 'condenser water', 'tc');
      s += arrow('M532 110 V150 H228 V114', 'blue') + txt(380, 168, 'chilled water returns cold to the CRAH', 'tc');
      s += box(8, 188, 240, 54, 'gray', ['*CRAC (direct expansion, DX)', 'compressor in the unit, condenser outside']);
      s += box(260, 188, 240, 54, 'teal', ['*Economizer', 'uses cool outside air or water directly']);
      s += box(512, 188, 240, 54, 'yellow', ['*Liquid cooling', 'water or coolant at the rack or the chip']);
      return s;
    }
  };

  D['cooling-aisle'] = {
    title: 'Hot aisle and cold aisle',
    caption: 'Racks stand in rows that face each other. Cold air enters the fronts from the cold aisle, and hot exhaust leaves the backs into the hot aisle. Containment is a physical barrier around one of the aisles, so the two air streams do not mix. Mixing wastes cooling: the cooling unit then gets cooler return air and does less work per unit of airflow.',
    w: 760, h: 270,
    qs: ['cl-01', 'cl-02', 'cl-03', 'cl-06', 'cl-12'],
    body: function () {
      var s = '';
      s += rect(4, 206, 752, 40, 'band blue', 6) + txt(380, 231, '*Raised floor: cold supply air under the tiles', 'tc');
      s += rect(4, 6, 752, 34, 'band red', 6) + txt(380, 28, '*Hot return air goes back to the cooling unit', 'tc');
      s += box(14, 56, 96, 150, 'blue', ['*CRAH', 'or CRAC']);
      s += box(214, 76, 86, 130, 'gray', ['*Rack', 'front →']);
      s += box(430, 76, 86, 130, 'gray', ['*Rack', '← front']);
      s += box(646, 76, 86, 130, 'gray', ['*Rack', 'front →']);
      s += rect(300, 76, 130, 130, 'zone blue-o', 6) + txt(365, 100, '*Cold aisle', 'tc') + txt(365, 116, 'fronts face in', 'tc');
      s += txt(160, 100, '*Hot aisle', 'tc') + txt(160, 116, 'backs face in', 'tc');
      s += txt(581, 100, '*Hot aisle', 'tc') + txt(581, 116, 'backs face in', 'tc');
      s += arrow('M62 206 V222 H365 V160', 'blue');
      s += arrow('M352 150 H304', 'blue') + arrow('M378 150 H426', 'blue');
      s += arrow('M210 150 H176 V44', 'bad') + arrow('M520 150 H566 V44', 'bad') + arrow('M642 170 H596 V44', 'bad');
      s += arrow('M150 24 H62 V52', 'bad');
      return s;
    }
  };

  D['cooling-pue'] = {
    title: 'PUE: total facility energy divided by IT energy',
    caption: 'Power usage effectiveness compares everything the site draws with what reaches the IT equipment. A PUE of 1.0 would mean no overhead at all. The Green Grid defined it and ISO/IEC 30134-2 standardizes it as an annual energy ratio, so one reading on a cold day is not a PUE.',
    w: 760, h: 210,
    qs: ['cl-07', 'cl-08'],
    body: function () {
      var s = '', x = 10, parts = [[1000, 'purple', '*IT equipment', '1,000 kW'], [350, 'blue', '*Cooling', '350 kW'], [100, 'orange', '*Power', '100 kW'], [50, 'gray', '', '50']], scale = 740 / 1500;
      parts.forEach(function (p) {
        var w = p[0] * scale;
        s += box(x, 40, w, 60, p[1], p[2] ? [p[2], p[3]] : [p[3]], 4);
        x += w;
      });
      s += txt(10, 26, '*Total facility power: 1,500 kW');
      s += txt(603, 118, 'UPS and', 'tc') + txt(603, 133, 'transformer losses', 'tc');
      s += txt(720, 118, 'lights,', 'tc') + txt(720, 133, 'offices', 'tc');
      s += path('M10 150 H503') + txt(256, 168, 'IT load', 'tc') + path('M507 150 H750', 'dash') + txt(628, 168, 'overhead: 500 kW', 'tc');
      s += txt(10, 198, '*PUE = 1,500 ÷ 1,000 = 1.50') + txt(280, 198, 'Overhead is 50% of the IT load, and one third of the total.');
      return s;
    }
  };

  // ---------------------------------------------------------------- capacity
  D['capacity-stack'] = {
    title: 'Four numbers that are all called "capacity"',
    caption: 'Always ask which one a figure means. Installed capacity includes the redundant units. Usable capacity is what remains with redundancy kept whole. Contracted capacity is what customers have reserved and can draw at any time. Drawn capacity is what the meters show. Capacity is sold against contracts, not against the meter.',
    w: 760, h: 262,
    qs: ['cp-02', 'cp-03', 'cp-04', 'cp-11'],
    body: function () {
      var s = '', sc = 0.34, x0 = 12;
      s += box(x0, 12, 2000 * sc, 44, 'gray', ['*Installed: 2,000 kW', 'two UPS systems of 1,000 kW each (2N)'], 6);
      s += box(x0, 72, 1000 * sc, 44, 'blue', ['*Usable: 1,000 kW', 'one side can carry all of it'], 6);
      s += box(x0, 132, 850 * sc, 44, 'green', ['*Contracted: 850 kW', 'reserved by customers'], 6);
      s += box(x0, 192, 600 * sc, 44, 'purple', ['*Drawn: 600 kW', 'metered peak'], 6);
      s += path('M' + (x0 + 1000 * sc) + ' 116 V176', 'dash');
      s += txt(x0 + 1000 * sc + 14, 88, '*Reserve: 1,000 kW') + txt(x0 + 1000 * sc + 14, 104, 'not for sale. It is the redundancy.');
      s += txt(x0 + 1000 * sc + 14, 150, '*Available to sell: 150 kW') + txt(x0 + 1000 * sc + 14, 166, 'usable minus contracted');
      s += txt(x0 + 600 * sc + 14, 210, '*Contracted but not drawn: 250 kW') + txt(x0 + 600 * sc + 14, 226, 'the customers may still ramp into it');
      s += txt(x0, 254, 'Utilization against usable capacity: contracted 85%, drawn 60%.');
      return s;
    }
  };

  D['capacity-limits'] = {
    title: 'The limit that binds first sets the capacity',
    caption: 'A data hall runs out of power, cooling, or space, and rarely all three together. Here cooling is nearly full, so the free floor space and the free power cannot be used: that is stranded capacity. A forecast has to track each limit, and the date the first one is reached is the date new capacity is needed.',
    w: 760, h: 226,
    qs: ['cp-01', 'cp-12'],
    body: function () {
      var s = '', rows = [['Power', 0.72, 'blue', '720 of 1,000 kW', ''], ['Cooling', 0.94, 'red', '940 of 1,000 kW of heat rejection', '!binds first'], ['Space', 0.6, 'green', '120 of 200 cabinet positions', '']];
      rows.forEach(function (r, i) {
        var y = 14 + i * 62;
        s += txt(10, y + 28, '*' + r[0]);
        s += rect(90, y, 480, 44, 'box', 6) + rect(90, y, 480 * r[1], 44, 'box ' + r[2], 6);
        s += txt(90 + 480 * r[1] - 8, y + 27, '*' + Math.round(r[1] * 100) + '%', 'te');
        s += txt(582, y + 20, '~' + r[3]) + (r[4] ? txt(582, y + 38, r[4]) : '');
      });
      s += txt(10, 212, '*Stranded here: 280 kW of power and 80 cabinet positions that cannot be used until cooling is added.');
      return s;
    }
  };

  // ---------------------------------------------------------------- procurement
  D['proc-cycle'] = {
    title: 'Source to contract, then purchase to pay',
    caption: 'Sourcing chooses the supplier and sets the terms. Purchasing then buys against those terms, one order at a time. A procurement analyst supports both halves: spend analysis and bid comparison in the first, order tracking and invoice exceptions in the second, and the supplier scorecard that feeds the next sourcing round.',
    w: 760, h: 254,
    qs: ['pr-01', 'pr-02', 'pr-03', 'pr-06', 'pr-10'],
    body: function () {
      var s = '', a = ['Define the need', 'Research market', 'RFI, RFQ, RFP', 'Evaluate bids', 'Negotiate', 'Contract'], a2 = ['spend analysis', 'supplier list', 'ask in writing', 'score and TCO', 'price and terms', 'MSA and SOW'];
      var b = ['Requisition', 'Purchase order', 'Receipt', 'Invoice', 'Three-way match', 'Payment'], b2 = ['internal request', 'binding order', 'goods or service', 'supplier bills', 'PO, receipt, invoice', 'on the agreed terms'];
      s += txt(10, 18, '*Source to contract: choose the supplier and the terms');
      a.forEach(function (t, i) {
        var x = 10 + i * 126;
        s += box(x, 28, 112, 54, i === 3 ? 'blue' : '', ['*' + t, a2[i]]);
        if (i < 5) s += arrow('M' + (x + 112) + ' 55 H' + (x + 122));
      });
      s += arrow('M696 82 V108 H66 V140');
      s += txt(10, 132, '*Purchase to pay: buy against the contract');
      b.forEach(function (t, i) {
        var x = 10 + i * 126;
        s += box(x, 144, 112, 54, i === 4 ? 'green' : '', ['*' + t, b2[i]]);
        if (i < 5) s += arrow('M' + (x + 112) + ' 171 H' + (x + 122));
      });
      s += arrow('M696 198 V226 H388', 'orange') + box(160, 208, 226, 38, 'orange', ['*Supplier scorecard and reviews']);
      s += txt(398, 244, 'on-time delivery, quality, cost, response');
      return s;
    }
  };

  D['proc-match'] = {
    title: 'The three-way match',
    caption: 'Accounts payable pays an invoice only when three records agree: what was ordered, what arrived, and what was billed. A mismatch in quantity or price puts the invoice on hold until someone resolves it. Many "the supplier has not been paid" questions end here.',
    w: 760, h: 200,
    qs: ['pr-07'],
    body: function () {
      var s = '';
      s += box(10, 14, 200, 70, 'blue', ['*Purchase order', '40 rack PDUs at $1,200', 'what was ordered']);
      s += box(10, 112, 200, 70, 'teal', ['*Goods receipt', '36 rack PDUs counted', 'what arrived']);
      s += box(280, 62, 200, 70, 'purple', ['*Invoice', '40 rack PDUs at $1,200', 'what is billed']);
      s += arrow('M210 49 H244 V86 H276') + arrow('M210 147 H244 V108 H276');
      s += arrow('M480 80 H544', 'good') + arrow('M480 114 H544', 'bad');
      s += box(548, 54, 204, 40, 'green', ['*All three agree: pay']);
      s += box(548, 100, 204, 56, 'red', ['*Mismatch: hold', '36 received, 40 billed']);
      return s;
    }
  };

  D['proc-tco'] = {
    title: 'Total cost of ownership: the price is the part you see',
    caption: 'Two bids for the same equipment over 10 years. Bid A has the lower purchase price and the higher total, because it costs more to run and to maintain. Compare bids on the total over the life of the asset, with the same assumptions for every bidder.',
    w: 760, h: 230,
    qs: ['pr-04', 'pr-12', 'pr-13'],
    body: function () {
      var s = '', sc = 0.44, rows = [['Bid A', [[400, 'blue'], [60, 'teal'], [520, 'orange'], [180, 'purple'], [30, 'gray']], '$1,190,000'], ['Bid B', [[460, 'blue'], [60, 'teal'], [380, 'orange'], [120, 'purple'], [30, 'gray']], '$1,050,000']];
      rows.forEach(function (r, i) {
        var x = 70, y = 20 + i * 66;
        s += txt(10, y + 28, '*' + r[0]);
        r[1].forEach(function (p) { s += rect(x, y, p[0] * sc, 44, 'box ' + p[1], 4); if (p[0] >= 100) s += txt(x + p[0] * sc / 2, y + 27, '~$' + p[0] + 'k', 'tc'); x += p[0] * sc; });
        s += txt(x + 10, y + 28, '*' + r[2]);
      });
      var leg = [['blue', 'Purchase price'], ['teal', 'Freight and installation'], ['orange', 'Energy over 10 years'], ['purple', 'Maintenance and parts'], ['gray', 'Disposal']], lx = 70;
      leg.forEach(function (l, i) {
        var x = 70 + (i % 3) * 226, y = 164 + Math.floor(i / 3) * 26;
        s += rect(x, y, 16, 16, 'box ' + l[0], 3) + txt(x + 24, y + 13, '~' + l[1]);
      });
      return s;
    }
  };

  // ---------------------------------------------------------------- supply
  D['supply-incoterms'] = {
    title: 'Incoterms 2020: who does what under six common rules',
    caption: 'An Incoterms rule says where delivery happens, which is where the risk of loss passes from the seller to the buyer, and who pays for carriage, insurance, and customs. It does not say when ownership passes or when payment is due. FOB and CIF are for sea and inland waterway transport only. The 2020 edition has 11 rules; this shows 6.',
    w: 760, h: 330,
    qs: ['su-05', 'su-06', 'su-07', 'pr-11'],
    body: function () {
      var s = '', heads = ['Export', 'Main', 'Cargo', 'Import clearance', 'Unloading at'], heads2 = ['clearance', 'carriage', 'insurance', 'and duties', 'destination'];
      var R = [
        ['EXW', 'B', 'B', '-', 'B', 'B', "at the seller's premises, not loaded"],
        ['FCA', 'S', 'B', '-', 'B', 'B', "when handed to the buyer's carrier"],
        ['FOB', 'S', 'B', '-', 'B', 'B', 'on board the vessel at the origin port'],
        ['CIF', 'S', 'S', 'S', 'B', 'B', 'on board the vessel at the origin port'],
        ['DAP', 'S', 'S', '-', 'B', 'B', 'at the named place, ready to unload'],
        ['DDP', 'S', 'S', '-', 'S', 'B', 'at the named place, ready to unload']
      ];
      heads.forEach(function (h, i) { s += txt(112 + i * 84, 20, '*' + h, 'tc') + txt(112 + i * 84, 36, '*' + heads2[i], 'tc'); });
      s += txt(500, 28, '*Risk passes to the buyer');
      R.forEach(function (r, ri) {
        var y = 48 + ri * 40;
        s += txt(10, y + 22, '#' + r[0]);
        for (var c = 1; c <= 5; c++) {
          var v = r[c], cls = v === 'S' ? 'blue' : v === 'B' ? 'orange' : 'gray';
          s += rect(74 + (c - 1) * 84, y, 76, 32, 'box ' + cls, 6) + txt(112 + (c - 1) * 84, y + 21, v === 'S' ? '*Seller' : v === 'B' ? '*Buyer' : 'not required', 'tc');
        }
        s += txt(500, y + 21, '~' + r[6]);
      });
      s += txt(10, 302, 'Under CIF the seller pays the freight to the destination port, but the risk already passed at the origin port.');
      s += txt(10, 320, 'DPU is the one rule where the seller unloads. CIP is the any-mode rule where the seller must insure.');
      return s;
    }
  };

  D['supply-reorder'] = {
    title: 'Reorder point and safety stock',
    caption: 'Stock falls as it is used and jumps when an order arrives. You order when stock reaches the reorder point, which is the demand expected during the lead time plus the safety stock. Safety stock covers demand that runs high or a delivery that runs late. Here: 20 units a week × 6 weeks + 30 = 150.',
    w: 760, h: 280,
    qs: ['su-03', 'su-04'],
    body: function () {
      var s = '';
      s += path('M70 16 V236 H740');
      s += txt(62, 28, 'units', 'te') + txt(740, 254, 'time', 'te');
      // y: 0 units = 236, 270 units = 30 -> 0.763 px per unit
      function y(u) { return 236 - u * 0.763; }
      s += path('M70 ' + y(30) + ' H740', 'dash') + txt(62, y(30) + 4, '30', 'te') + txt(736, y(30) - 6, '+safety stock', 'te');
      s += path('M70 ' + y(150) + ' H740', 'dash orange') + txt(62, y(150) + 4, '150', 'te') + txt(736, y(150) - 6, '*reorder point', 'te');
      s += path('M90 ' + y(270) + ' L330 ' + y(30) + ' V' + y(270) + ' L570 ' + y(30) + ' V' + y(270) + ' L710 ' + y(130), 'thick blue');
      s += txt(62, y(270) + 4, '270', 'te');
      // order placed when stock hits 150: x = 90 + (270-150)/240*240 = 210
      s += '<circle class="fill-blue" cx="210" cy="' + y(150) + '" r="5"/><circle class="fill-blue" cx="450" cy="' + y(150) + '" r="5"/>';
      s += path('M210 ' + (y(150) + 8) + ' V258') + path('M330 ' + (y(30) + 4) + ' V258');
      s += '<path class="ln ar2" d="M214 250 H326"/>' + txt(270, 270, '*lead time: 6 weeks', 'tc');
      s += txt(206, y(150) - 12, 'order placed', 'te') + txt(338, y(270) + 4, 'order arrives');
      return s;
    }
  };

  D['supply-leadtime'] = {
    title: 'Work back from the date the equipment is needed',
    caption: 'For long-lead equipment the order date is set by the schedule, not by the budget cycle. Start at the date the equipment must be on site and subtract transport, factory testing, manufacturing, and drawing approval. If the order date is already in the past, the choices are to pay to expedite, find another source, re-sequence the work, or move the date. The weeks here are an example, not market data.',
    w: 760, h: 232,
    qs: ['su-01', 'su-02', 'pr-08', 'pr-09'],
    body: function () {
      var s = '', x0 = 20, pw = 12, segs = [[8, 'teal', 'Approve drawings', '8 wk'], [40, 'blue', 'Manufacture', '40 wk'], [2, 'purple', '', ''], [2, 'orange', '', '']], x = x0;
      s += txt(x0, 22, '*Switchgear line-up, needed on site in week 52');
      segs.forEach(function (g) {
        var w = g[0] * pw;
        s += box(x, 36, w, 46, g[1], g[2] ? ['*' + g[2], g[3]] : null, 4);
        x += w;
      });
      s += txt(x0 + 49 * pw, 100, 'factory test, 2 wk', 'tc') + path('M' + (x0 + 49 * pw) + ' 88 V82');
      s += txt(x0 + 53 * pw + 34, 64, 'freight, 2 wk');
      s += path('M' + x0 + ' 30 V150') + txt(x0, 166, '*Order by week 0');
      s += path('M' + (x0 + 52 * pw) + ' 30 V150') + txt(x0 + 52 * pw, 166, '*On site: week 52', 'tc');
      s += '<path class="ln ar2" d="M' + (x0 + 4) + ' 132 H' + (x0 + 52 * pw - 4) + '"/>' + txt(x0 + 26 * pw, 124, 'total lead time: 8 + 40 + 2 + 2 = 52 weeks', 'tc');
      s += txt(x0, 196, 'A 3 week slip in drawing approval moves the on-site date 3 weeks, unless float exists later in the schedule.');
      s += txt(x0, 214, 'Track the supplier by milestone (drawings approved, materials ordered, factory test date), not only by the ship date.');
      return s;
    }
  };

  // ---------------------------------------------------------------- analysis
  D['analysis-join'] = {
    title: 'INNER JOIN and LEFT JOIN on a rack table',
    caption: 'An INNER JOIN keeps only the rows that match in both tables, so a rack with no power reading disappears from the result. A LEFT JOIN keeps every rack and fills the missing reading with NULL. In a capacity report, the rack that vanished is often the one you needed to see.',
    w: 760, h: 236,
    qs: ['an-06', 'an-07', 'an-08'],
    body: function () {
      var s = '';
      function table(x, y, title, cols, rows, w) {
        var o = txt(x, y - 6, '*' + title), cw = w / cols.length;
        o += rect(x, y, w, 22, 'box gray', 4);
        cols.forEach(function (c, i) { o += txt(x + 8 + i * cw, y + 16, '`' + c); });
        rows.forEach(function (r, ri) {
          o += rect(x, y + 22 + ri * 22, w, 22, 'box', 0);
          r.forEach(function (c, i) { o += txt(x + 8 + i * cw, y + 38 + ri * 22, (c === 'NULL' ? '!' : '`') + c); });
        });
        return o;
      }
      s += table(10, 24, 'racks', ['rack_id', 'contracted_kw'], [['R01', '8'], ['R02', '8'], ['R03', '12']], 190);
      s += table(10, 144, 'readings', ['rack_id', 'peak_kw'], [['R01', '5.1'], ['R03', '11.4']], 190);
      s += table(270, 24, 'INNER JOIN: 2 rows', ['rack_id', 'contracted', 'peak'], [['R01', '8', '5.1'], ['R03', '12', '11.4']], 220);
      s += table(520, 24, 'LEFT JOIN: 3 rows', ['rack_id', 'contracted', 'peak'], [['R01', '8', '5.1'], ['R02', '8', 'NULL'], ['R03', '12', '11.4']], 230);
      s += arrow('M204 60 H264');
      s += txt(270, 130, 'R02 has no reading, so it is gone.');
      s += txt(520, 152, 'R02 stays. Its peak is NULL: no meter,');
      s += txt(520, 168, 'a failed poll, or an empty rack.');
      s += txt(270, 206, '`SELECT r.rack_id, r.contracted_kw, d.peak_kw');
      s += txt(270, 224, '`FROM racks r LEFT JOIN readings d ON d.rack_id = r.rack_id;');
      return s;
    }
  };

  // ---------------------------------------------------------------- behavioral
  D['star'] = {
    title: 'A STAR answer, with time where it counts',
    caption: 'STAR is one common way to structure an answer to a behavioral question. The widths are a rule of thumb, not an employer\'s rule: keep the setup short, spend most of the time on what you did, and end with a result you can measure.',
    w: 760, h: 140,
    qs: [],
    body: function () {
      var s = '';
      s += box(10, 20, 109, 60, 'blue', ['#S', 'Situation'], 8);
      s += box(121, 20, 72, 60, 'teal', ['#T', 'Task'], 8);
      s += box(195, 20, 405, 60, 'green', ['#A', 'Action'], 8);
      s += box(602, 20, 148, 60, 'orange', ['#R', 'Result'], 8);
      s += txt(16, 104, 'the context,') + txt(16, 120, 'briefly');
      s += txt(127, 104, 'your goal') + txt(127, 120, 'or job');
      s += txt(201, 104, 'What you did, step by step. Say "I", not "we".') + txt(201, 120, 'This is most of the answer.');
      s += txt(608, 104, 'numbers, the outcome,') + txt(608, 120, 'what you learned');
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
