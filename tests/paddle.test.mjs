import test from 'node:test';
import assert from 'node:assert/strict';
import { withAlpha } from '../assets/js/components/paddle.js';

test('alpha can be added to hex and hsl colours', () => {
  assert.equal(withAlpha('#ec4899', 0.5), '#ec489980');
  assert.equal(withAlpha('#ec4899', 0), '#ec489900');
  assert.equal(withAlpha('hsl(150, 90%, 65%)', 0.4), 'hsla(150, 90%, 65%, 0.4)');
});