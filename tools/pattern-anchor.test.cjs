'use strict';

const assert = require('assert');
const extractAnchor = require('./pattern-anchor.cjs');

assert.strictEqual(extractAnchor('Updated (\\d+) seconds? ago'), 'updated');
assert.strictEqual(extractAnchor('(\\d+) seconds? ago'), 'second');
assert.strictEqual(extractAnchor('(\\d+)\\s+commits?'), 'commit');
assert.strictEqual(extractAnchor('(\\d+)\\s+?seconds?'), 'second');
assert.strictEqual(extractAnchor('(\\d+)\\s?ago'), '');
assert.strictEqual(extractAnchor('foo|bar'), '');
assert.strictEqual(extractAnchor('(foo|bar) results?'), 'result');
assert.strictEqual(extractAnchor('(?:optional)? results?'), 'result');
assert.strictEqual(extractAnchor('(?:foo|bar) baz'), 'baz');
assert.strictEqual(extractAnchor('[A-Z]+ results?'), 'result');
assert.strictEqual(extractAnchor('(\\d+) [a-z]+'), '');
