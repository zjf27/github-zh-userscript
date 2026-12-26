'use strict';

const assert = require('assert');
const childProcess = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');

class TextNode {
  constructor(value) {
    this.nodeType = 3;
    this.nodeValue = value;
    this.parentElement = null;
  }

  getRootNode() {
    let node = this;
    while (node.parentElement) node = node.parentElement;
    return node;
  }
}

class Element {
  constructor(tagName, attrs) {
    this.nodeType = 1;
    this.tagName = tagName.toUpperCase();
    this.attributes = Object.assign({}, attrs);
    this.childNodes = [];
    this.parentElement = null;
    this.shadowRoot = null;
    this.attributeWrites = 0;
  }

  appendChild(child) {
    child.parentElement = this;
    this.childNodes.push(child);
    return child;
  }

  getAttribute(name) {
    return Object.prototype.hasOwnProperty.call(this.attributes, name) ? this.attributes[name] : null;
  }

  setAttribute(name, value) {
    this.attributeWrites++;
    this.attributes[name] = String(value);
  }

  matches(selector) {
    if (selector === '*') return true;
    if (selector.startsWith('[')) {
      const match = /^\[([^\]]+)\]$/.exec(selector);
      return !!match && this.getAttribute(match[1]) !== null;
    }
    if (selector.startsWith('.')) {
      return (this.getAttribute('class') || '').split(/\s+/).includes(selector.slice(1));
    }
    const tag = /^([a-z-]+)/i.exec(selector);
    if (!tag || this.tagName.toLowerCase() !== tag[1].toLowerCase()) return false;
    const attrMatches = selector.match(/\[([^\]]+)\]/g) || [];
    return attrMatches.every((attr) => this.matches(attr));
  }

  closest(selectors) {
    const list = selectors.split(',').map((selector) => selector.trim());
    for (let node = this; node; node = node.parentElement) {
      if (list.some((selector) => node.matches(selector))) return node;
    }
    return null;
  }

  querySelectorAll(selectors) {
    const list = selectors.split(',').map((selector) => selector.trim());
    const found = [];
    const visit = (node) => {
      for (const child of node.childNodes) {
        if (child.nodeType !== 1) continue;
        if (list.some((selector) => child.matches(selector))) found.push(child);
        visit(child);
      }
    };
    visit(this);
    return found;
  }

  get textContent() {
    return this.childNodes.map((node) => node.nodeType === 3 ? node.nodeValue : node.textContent).join('');
  }

  set textContent(value) {
    this.childNodes = [new TextNode(String(value))];
    this.childNodes[0].parentElement = this;
  }
}

function testEngineMutations() {
  const text = fs.readFileSync(path.join(ROOT, 'src', 'engine.js'), 'utf8')
    .replace('/*__DICT__*/{}', '/*__DICT__*/{"Your name":"你的姓名","Issues":"议题","Save changes":"保存更改"}');
  const head = new Element('head');
  const title = head.appendChild(new Element('title'));
  title.appendChild(new TextNode('Issues · GitHub'));
  const body = new Element('body');
  const html = new Element('html');
  html.appendChild(head);
  html.appendChild(body);

  const timers = [];
  let observer;
  const document = {
    body,
    documentElement: html,
    readyState: 'complete',
    addEventListener() {},
    createTreeWalker(root) {
      const nodes = [];
      const visit = (node) => {
        for (const child of node.childNodes || []) {
          if (child.nodeType === 3) nodes.push(child);
          else visit(child);
        }
      };
      visit(root);
      let index = 0;
      return { nextNode: () => nodes[index++] || null };
    },
    get title() { return title.textContent; },
    set title(value) { title.textContent = value; },
  };
  const context = {
    document,
    window: {},
    NodeFilter: { SHOW_TEXT: 4 },
    MutationObserver: class {
      constructor(callback) {
        this.callback = callback;
        this.observations = [];
        observer = this;
      }
      observe(target, options) { this.observations.push({ target, options }); }
    },
    setTimeout(callback, delay) {
      const timer = { callback, delay };
      timers.push(timer);
      return timer;
    },
    clearTimeout() {},
  };
  vm.runInNewContext(text, context);

  const observation = observer.observations.find((item) => item.target === html);
  assert(observation, 'document root should be observed');
  assert.strictEqual(observation.options.attributes, true);
  assert.deepStrictEqual(Array.from(observation.options.attributeFilter), [
    'placeholder', 'title', 'aria-label', 'alt', 'data-confirm', 'aria-description',
  ]);

  const runFlush = () => {
    const index = timers.findIndex((timer) => timer.delay === 60);
    assert.notStrictEqual(index, -1, 'expected a queued translation flush');
    timers.splice(index, 1)[0].callback();
  };
  const deliver = (records) => observer.callback(records);

  const input = body.appendChild(new Element('input', { placeholder: 'unknown' }));
  input.setAttribute('placeholder', 'Your name');
  deliver([{ type: 'attributes', target: input, attributeName: 'placeholder' }]);
  runFlush();
  assert.strictEqual(input.getAttribute('placeholder'), '你的姓名', 'attribute mutations should translate');
  const writes = input.attributeWrites;
  deliver([{ type: 'attributes', target: input, attributeName: 'placeholder' }]);
  runFlush();
  assert.strictEqual(input.attributeWrites, writes, 'translated attributes should not be written repeatedly');

  const textNode = body.appendChild(new TextNode('Save changes'));
  deliver([{ type: 'childList', target: body, addedNodes: [textNode] }]);
  runFlush();
  assert.strictEqual(textNode.nodeValue, '保存更改');
  deliver([{ type: 'characterData', target: textNode }]);
  assert.strictEqual(timers.some((timer) => timer.delay === 60), false, 'engine text writes should not be requeued');

  textNode.nodeValue = 'Issues';
  deliver([{ type: 'characterData', target: textNode }]);
  runFlush();
  assert.strictEqual(textNode.nodeValue, '议题', 'later page text changes should still translate');

  title.childNodes[0].nodeValue = 'Save changes · GitHub';
  deliver([{ type: 'characterData', target: title.childNodes[0] }]);
  assert.strictEqual(document.title, '保存更改 · GitHub', 'title-only changes should translate');
}

function testReadmeCountAudit() {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'github-zh-audit-'));
  try {
    for (const dir of ['data', 'dist', 'tools']) fs.mkdirSync(path.join(temp, dir));
    for (const file of [
      'data/dict.json', 'data/ref-dict.json',
      'data/patterns.json', 'data/patterns-2.json', 'data/patterns-3.json', 'data/patterns-4.json',
      'data/templates.json', 'data/templates-2.json', 'data/templates-3.json', 'data/templates-4.json',
      'data/templates-5.json', 'data/templates-6.json',
      'dist/github-zh-userscript.user.js', 'dist/github-zh-userscript.meta.js',
      'tools/audit.cjs', 'tools/pattern-anchor.cjs',
      'package.json', 'README.md',
    ]) {
      const destination = path.join(temp, file);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.copyFileSync(path.join(ROOT, file), destination);
    }
    const auditPath = path.join(temp, 'tools', 'audit.cjs');
    const baseline = childProcess.spawnSync(process.execPath, [auditPath], { encoding: 'utf8' });
    assert.strictEqual(baseline.status, 0, baseline.stdout + baseline.stderr);

    const readmePath = path.join(temp, 'README.md');
    fs.writeFileSync(readmePath, fs.readFileSync(readmePath, 'utf8').replace('跨节点模板 201 条', '跨节点模板 200 条'));
    const drifted = childProcess.spawnSync(process.execPath, [auditPath], { encoding: 'utf8' });
    assert.strictEqual(drifted.status, 1, 'README count drift should fail audit');
    assert.match(drifted.stdout, /\[ERROR\] readme\.counts: 跨节点模板 README=200 实际=201/);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
}

testEngineMutations();
testReadmeCountAudit();
console.log('ENGINE_MUTATIONS_OK');
