// Gives a test a clock that starts at ten in the morning and then goes on. What a plan offers depends on the time of the day (site/day.js), so
// without this a test would pass at noon and fail in the evening. require('./lib/clock.js') changes Date for the test itself. A page in a
// context of its own gets it with { Date }.
//   at(hour, days)  this hour in ms, so many days from today. 9.5 is half past nine.
//   to(hour, days)  the clock jumps there.
//   ahead(late)     a Date that is ahead of the clock by late() ms.
'use strict';
const Real = Date;
let off = 0;
class Clock extends Real {
  constructor(...a) { if (a.length) super(...a); else super(Real.now() + off); }
  static now() { return Real.now() + off; }
}
function at(hour, days) { const d = new Real(); d.setDate(d.getDate() + (days || 0)); d.setHours(Math.floor(hour), Math.round((hour % 1) * 60), 0, 0); return d.getTime(); }
function to(hour, days) { off = at(hour, days) - Real.now(); }
function ahead(late) {
  return class extends Clock {
    constructor(...a) { if (a.length) super(...a); else super(Clock.now() + late()); }
    static now() { return Clock.now() + late(); }
  };
}
to(10);
global.Date = Clock;
module.exports = { at, to, ahead };
