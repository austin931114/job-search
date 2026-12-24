// Terms to test yourself on (subject.html and terms.html): a switch hides the meanings, a tap shows one, and "Not sure" marks a term.
// The mark goes to the answer log ({ kind: 'term', id, rate: 'missed' }, or 'got' when it is taken away), so every device has it
// (review.js termsAgain). A marked term comes first next time, and the review of a plan links to the marked ones.
// On a page, a term is an element with data-term="<id>". In it, .def holds the meaning, a button with data-def shows it, and a
// button with data-unsure sets the mark. The class defs-hidden on the root hides the meanings.
(function () {
  'use strict';
  // wire(root, o): o.log the answer log; o.hidden whether the meanings start hidden; o.changed(again) is called after each mark.
  // Returns { again: { id: true }, paint(): draws the marks again after a change of the page, hide(on): the switch }.
  function wire(root, o) {
    var P = window.Prep, again = window.Learn.termsAgain(o.log || P.load().log);
    function each(fn) { Array.prototype.forEach.call(root.querySelectorAll('[data-term]'), fn); }
    function one(el) {
      var on = !!again[el.getAttribute('data-term')], b = el.querySelector('[data-unsure]');
      el.classList.toggle('not-sure', on);
      if (b) b.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    function hide(on) {
      root.classList.toggle('defs-hidden', on);
      each(function (el) { el.classList.remove('open'); });
    }
    root.addEventListener('click', function (e) {
      var d = e.target.closest('[data-def]'), u = e.target.closest('[data-unsure]'), el = (d || u) && (d || u).closest('[data-term]');
      if (!el) return;
      if (d) { el.classList.add('open'); return; }
      var id = el.getAttribute('data-term'), on = !again[id];
      if (on) again[id] = true; else delete again[id];
      P.record({ kind: 'term', id: id, rate: on ? 'missed' : 'got' });
      // Marked before the meaning was seen: now is the time to read it.
      if (on) el.classList.add('open');
      one(el);
      if (o.changed) o.changed(again);
    });
    hide(!!o.hidden);
    each(one);
    return { again: again, paint: function () { each(one); }, hide: hide };
  }
  window.TermMarks = { wire: wire, SHOW: '<button type="button" class="linkish show-def" data-def>Show the meaning</button>', MARK: '<button type="button" class="small" data-unsure aria-pressed="false">Not sure</button>' };
})();
