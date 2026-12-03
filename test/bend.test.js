const test = require('node:test');
const assert = require('node:assert');
const arc = require('../index.js');
test('a sweep produces a bend and a zero radius produces none', () => {
  const curves = arc({ px: 0, py: 0, cx: 10, cy: 0, rx: 6, ry: 4, sweepFlag: 1 });
  assert.ok(curves.length >= 1);
  assert.strictEqual(typeof curves[0].x, 'number');
  assert.deepStrictEqual(arc({ px: 0, py: 0, cx: 10, cy: 0, rx: 0, ry: 4 }), []);
});
