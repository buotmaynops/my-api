const test = require('node:test');
const assert = require('node:assert');
const { add } = require('../src/logic');

test('add returns the sum', () => assert.strictEqual(add(2, 3), 5));
test('add handles negative numbers', () => assert.strictEqual(add(-2, 1), -1));
test('add rejects non-numbers', () => assert.throws(() => add(NaN, 1)));
