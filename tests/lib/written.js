// A reader who has written three stories and the two short answers for a recruiter call, all made up, in the shape that My stories saves
// (state.beh). Without them a plan first gives the time to write them (site/day.js).
'use strict';
const at = '2027-01-02';
const WRITTEN = { stories: {
  'all-b06': { title: 'One booking system', s: 'Visits were booked in 3 old systems.', t: 'I led the move to one.', a: 'I moved the 2 smallest clinics first.', r: 'Double bookings fell from 10% to 1%.', at },
  'all-b07': { title: 'Friday or Monday', s: 'Another team wanted to release on Friday.', t: 'We had to agree on a date.', a: 'I showed them the test that failed.', r: 'We released one part on Friday.', at },
  'pm-s09': { title: 'The old price list', s: 'I sent 40 customers last year\'s prices.', t: 'I had to correct it.', a: 'I wrote to all 40 the same morning.', r: 'Nobody ordered at a wrong price.', at },
  'all-b02': { s: 'I look after the booking system of a hotel group.', at },
  'all-b04': { s: 'Your customers run hospitals.', at }
} };
// into(store): the saved progress of a browser ({ 'prepSite.v1': JSON }) gets these stories, when it has none of its own.
function into(store) { const s = JSON.parse(store['prepSite.v1'] || '{}'); if (!s.beh) { s.beh = WRITTEN; store['prepSite.v1'] = JSON.stringify(s); } return store; }
module.exports = { WRITTEN, into };
