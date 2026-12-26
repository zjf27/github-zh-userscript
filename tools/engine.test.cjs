'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const engine = fs.readFileSync(path.join(ROOT, 'src', 'engine.js'), 'utf8')
  .replace('/*__DICT__*/{}', JSON.stringify({
    'Sign in': '登录',
    By: '由',
    On: '开',
    or: '或',
  }))
  .replace('/*__PATTERNS__*/[]', JSON.stringify([
    ['Updated (\\d+) seconds? ago', '更新 $1 秒前', 'updated', 'i'],
  ]))
  .replace('/*__TEMPLATES__*/{}', JSON.stringify({
    'Press {0}{1} now please': '按下{0}{1}即可',
  }));

class Element {
  constructor(tagName, attrs = {}, children = []) {
    this.nodeType = 1;
    this.tagName = tagName.toUpperCase();
    this.attributes = { ...attrs };
    this.childNodes = [];
    this.parentElement = null;
    this.value = '';
    for (const child of children) this.appendChild(child);
  }

  appendChild(child) {
    child.parentElement = this;
    this.childNodes.push(child);
    return child;
  }

  getAttribute(name) {
    return this.attributes[name] || null;
  }

  setAttribute(name, value) {
    this.attributes[name] = value;
  }

  closest(selector) {
    for (let element = this; element; element = element.parentElement) {
      if (selector.split(',').some((part) => matches(element, part.trim()))) return element;
    }
    return null;
  }

  querySelectorAll(selector) {
    const found = [];
    const visit = (element) => {
      for (const child of element.childNodes) {
        if (child.nodeType !== 1) continue;
        if (selector.split(',').some((part) => matches(child, part.trim()))) found.push(child);
        visit(child);
      }
    };
    visit(this);
    return found;
  }
}

class Text {
  constructor(value, nodeType = 3) {
    this.nodeType = nodeType;
    this.nodeValue = value;
    this.parentElement = null;
  }
}

function matches(element, selector) {
  if (selector === '*') return true;
  const tag = /^([a-z-]+)/i.exec(selector);
  if (tag && element.tagName !== tag[1].toUpperCase()) return false;
  for (const [, name, value] of selector.matchAll(/\[([^\]=]+)(?:="([^"]*)")?\]/g)) {
    if (!Object.prototype.hasOwnProperty.call(element.attributes, name)) return false;
    if (value !== undefined && element.attributes[name] !== value) return false;
  }
  for (const [, name] of selector.matchAll(/\.([a-z0-9_-]+)/gi)) {
    if (!(element.getAttribute('class') || '').split(/\s+/).includes(name)) return false;
  }
  return !!tag || selector === '*' || selector[0] === '[' || selector[0] === '.';
}

const updatedPatternCalls = [];
class TrackedRegExp extends RegExp {
  test(value) {
    if (this.source.includes('Updated')) updatedPatternCalls.push(value);
    return super.test(value);
  }
}

function textNodes(root) {
  const nodes = [];
  const visit = (element) => {
    for (const child of element.childNodes) {
      if (child.nodeType === 3) nodes.push(child);
      else if (child.nodeType === 1) visit(child);
    }
  };
  visit(root);
  return nodes;
}

const body = new Element('body');
const exact = body.appendChild(new Element('p', {}, [new Text('Sign in')]));
const nearMatch = body.appendChild(new Element('p', {}, [new Text('Sign in today')]));
const patternHit = body.appendChild(new Element('p', {}, [new Text('Updated 5 seconds ago')]));
const patternSkip = body.appendChild(new Element('p', {}, [new Text('A normal sentence')]));
const shortBy = body.appendChild(new Element('p', {}, [new Text('By')]));
const shortOn = body.appendChild(new Element('p', {}, [new Text('On')]));
const shortOr = body.appendChild(new Element('p', {}, [new Text('or')]));
const label = body.appendChild(new Element('button', { 'aria-label': 'On' }, [new Text('On')]));
const protectedContent = body.appendChild(new Element('div', { class: 'markdown-body' }, [new Text('By')]));
const inlineTemplate = body.appendChild(new Element('div', {}, [
  new Text('Press '),
  new Element('kbd', {}, [new Text('A')]),
  new Text('', 8),
  new Element('kbd', {}, [new Text('B')]),
  new Text(' now'),
  new Text(' please'),
]));

const document = {
  body,
  title: '',
  readyState: 'complete',
  addEventListener() {},
  createTreeWalker(root) {
    const nodes = textNodes(root);
    let index = 0;
    return { nextNode: () => nodes[index++] || null };
  },
};
class MutationObserver {
  observe() {}
}

vm.runInNewContext(engine, {
  window: {},
  document,
  NodeFilter: { SHOW_TEXT: 4 },
  MutationObserver,
  RegExp: TrackedRegExp,
  setTimeout() { return 1; },
});

assert.strictEqual(exact.childNodes[0].nodeValue, '登录');
assert.strictEqual(nearMatch.childNodes[0].nodeValue, 'Sign in today');
assert.strictEqual(patternHit.childNodes[0].nodeValue, '更新 5 秒前');
assert.strictEqual(updatedPatternCalls.length, 1);
assert.deepStrictEqual(updatedPatternCalls, ['Updated 5 seconds ago']);
assert.strictEqual(patternSkip.childNodes[0].nodeValue, 'A normal sentence');
assert.strictEqual(shortBy.childNodes[0].nodeValue, 'By');
assert.strictEqual(shortOn.childNodes[0].nodeValue, 'On');
assert.strictEqual(shortOr.childNodes[0].nodeValue, 'or');
assert.strictEqual(label.childNodes[0].nodeValue, '开');
assert.strictEqual(label.getAttribute('aria-label'), '开');
assert.strictEqual(protectedContent.childNodes[0].nodeValue, 'By');
assert.strictEqual(inlineTemplate.childNodes[0].nodeValue, '按下');
assert.strictEqual(inlineTemplate.childNodes[4].nodeValue, '即可');
assert.strictEqual(inlineTemplate.childNodes[5].nodeValue, '');

console.log('ENGINE_TEST_OK');
