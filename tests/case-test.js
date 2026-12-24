// Tests the page with the tasks (site/case.html) as far as that works without a browser. Its script runs here with the site's
// own data, in a small stand-in for a browser tab: it draws the HTML into a tree, passes on clicks and keys, and keeps the
// history of the tab. Every task of the data is drawn, and the ways through the page are gone through once.
// Run from the repository root: node tests/case-test.js
// It touches no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const { clean } = require('../serve.js');
const SITE = path.join(__dirname, '..', 'site'), PAGE = fs.readFileSync(path.join(SITE, 'case.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')'));
}
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), 'got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));
const none = (name, list) => check(name, !list.length, list.length + ': ' + list.slice(0, 6).join('; '));

// ---------------------------------------------------------------- the tree of a page
// Strict: a tag that stays open or closes in the wrong place, a block inside a <p> and a "<" that is not escaped are errors.
const VOID = /^(br|hr|img|input|wbr)$/, BLOCK = /^(p|div|pre|ul|ol|table|h\d|details|section|article)$/;
const letters = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
let active = null;
class El {
  constructor(tag, attrs, up) { this.tag = tag; this.attrs = attrs || {}; this.parentNode = up || null; this.kids = []; this.on = {}; this.style = {}; this.value = ''; }
  get id() { return this.attrs.id || ''; }
  get className() { return this.attrs['class'] || ''; }
  set className(v) { this.attrs['class'] = v; }
  get textContent() { return this.kids.map((k) => (typeof k === 'string' ? k : k.textContent)).join(''); }
  set textContent(v) { this.kids = [String(v)]; }
  set innerHTML(html) { this.kids = parse(html, this).kids; }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  is(sel) {
    return sel.split(',').some((s) => /^[\w.#[\]="-]+$/.test(s.trim()) && s.trim().match(/[#.]?[\w-]+|\[[^\]]+\]/g).every((p) => {
      const [k, v] = p.replace(/[[\]"]/g, '').split('=');
      return p[0] === '#' ? this.id === p.slice(1) : p[0] === '.' ? this.className.split(' ').includes(p.slice(1)) : p[0] === '[' ? k in this.attrs && (v == null || this.attrs[k] === v) : this.tag === p;
    }));
  }
  querySelectorAll(sel) { return this.kids.reduce((all, k) => (typeof k === 'string' ? all : all.concat(k.is(sel) ? [k] : [], k.querySelectorAll(sel))), []); }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  closest(sel) { return this.is(sel) ? this : this.parentNode && this.parentNode.closest(sel); }
  removeChild(k) { this.kids = this.kids.filter((x) => x !== k); }
  addEventListener(type, fn) { (this.on[type] = this.on[type] || []).push(fn); }
  focus() { active = this; }
}
function parse(html, up) {
  const top = new El('', {}, up);
  let at = top;
  String(html).split(/(<\/?[a-zA-Z][^<>]*>)/).forEach((x, i) => {
    if (i % 2 === 0) { if (x.includes('<')) throw new Error('not escaped: ' + x.slice(0, 50)); if (x) at.kids.push(letters(x)); return; }
    const m = /^<(\/?)([\w-]+)([^>]*)>$/.exec(x), tag = m[2].toLowerCase(), attrs = {};
    if (m[1]) { if (at.tag !== tag) throw new Error('</' + tag + '> closes <' + at.tag + '>'); at = at.parentNode; return; }
    m[3].replace(/([\w-]+)(?:="([^"]*)")?/g, (all, k, v) => { attrs[k] = letters(v || ''); });
    if (BLOCK.test(tag) && at.closest('p')) throw new Error('<' + tag + '> inside a <p>');
    const e = new El(tag, attrs, at === top && up ? up : at);
    at.kids.push(e);
    if (!VOID.test(tag)) at = e;
    if (e.parentNode === up) e.back = top;
  });
  if (at !== top && at !== up) throw new Error('<' + at.tag + '> stays open');
  return top;
}
