import test from 'node:test';
import assert from 'node:assert/strict';
import { buildLevel, rowsFor, COLS, BRICK_W, GAP, GRID_W, MIN_BRICKS } from '../assets/js/components/level.js';

test('every level has enough bricks for the server to rely on', () => {
  for (let level = 1; level <= 200; level++) {
    const bricks = buildLevel(level, 0, 0);
    assert.ok(bricks.length >= MIN_BRICKS, `level ${level} has ${bricks.length}`);
  }
});

test('levels are the same every time', () => {
  assert.deepEqual(buildLevel(7, 10, 20), buildLevel(7, 10, 20));
});

test('rows grow with the level and stop at nine', () => {
  assert.equal(rowsFor(1), 6);
  assert.ok(rowsFor(5) > rowsFor(1));
  assert.equal(rowsFor(99), 9);
});

test('bricks sit on a grid inside the field', () => {
  assert.equal(GRID_W, COLS * BRICK_W + (COLS - 1) * GAP);
  for (const k of buildLevel(4, 0, 0)) {
    assert.ok(k.x >= 0 && k.x + k.w <= GRID_W);
    assert.ok(k.hp >= 1 && k.hp <= 3 && k.hp === k.max);
  }
});

test('later levels have tougher bricks', () => {
  const tough = level => buildLevel(level, 0, 0).filter(k => k.hp > 1).length;
  assert.equal(tough(1), 0);
  assert.ok(tough(8) > 0);
});