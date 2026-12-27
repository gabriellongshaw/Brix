import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanRun, checkRun, maxBricks, maxScore } from '../api/game.js';

test('a run needs a score, bricks and levels', () => {
  assert.deepEqual(cleanRun({ score: 30, bricks: 20, levels: 0 }), { score: 30, bricks: 20, levels: 0 });
  assert.equal(cleanRun({ score: 30, bricks: 20 }), null);
  assert.equal(cleanRun({ score: -1, bricks: 2, levels: 0 }), null);
});

test('a fair run passes', () => {
  assert.equal(checkRun({ score: 1200, bricks: 70, levels: 1 }, 90), null);
});

test('bricks faster than a ball can break them are refused', () => {
  assert.equal(checkRun({ score: 400, bricks: 300, levels: 7 }, 20), 'bricks');
  assert.ok(maxBricks(60) > maxBricks(30));
  assert.ok(maxScore(60) > maxScore(30));
});

test('score must match what bricks can be worth', () => {
  assert.equal(checkRun({ score: 50, bricks: 10, levels: 0 }, 30), 'score-low');
  assert.equal(checkRun({ score: 400, bricks: 10, levels: 0 }, 30), 'score-high');
});

test('levels need enough bricks behind them', () => {
  assert.equal(checkRun({ score: 600, bricks: 30, levels: 1 }, 60), 'levels');
  assert.equal(checkRun({ score: 600, bricks: 48, levels: 1 }, 60), null);
});

test('runs that are too short are refused', () => {
  assert.equal(checkRun({ score: 0, bricks: 0, levels: 0 }, 1), 'too-short');
});