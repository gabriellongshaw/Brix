import test from 'node:test';
import assert from 'node:assert/strict';
import { controls, DEFAULT_KEYS } from '../assets/js/core/controls.js';

test('keys start on the defaults', () => {
  assert.deepEqual(controls.keys('left'), DEFAULT_KEYS.left);
  assert.equal(controls.actionForKey('ArrowRight'), 'right');
  assert.equal(controls.actionForKey('Space'), 'start');
  assert.equal(controls.actionForKey('KeyP'), 'pause');
});

test('binding a key moves it from any other action', () => {
  assert.equal(controls.setKey('pause', 2, 'Space'), true);
  assert.equal(controls.actionForKey('Space'), 'pause');
  assert.equal(controls.keys('start')[0], '');
});

test('reserved and invalid keys are refused', () => {
  assert.equal(controls.setKey('left', 0, 'Tab'), false);
  assert.equal(controls.setKey('left', 0, 'bad key!'), false);
  assert.equal(controls.setKey('nope', 0, 'KeyZ'), false);
});

test('touch scheme can be chosen', () => {
  assert.equal(controls.touch('play'), 'follow');
  assert.equal(controls.setTouch('play', 'drag'), true);
  assert.equal(controls.touch('play'), 'drag');
  assert.equal(controls.setTouch('play', 'nope'), false);
});

test('reset restores the defaults', () => {
  controls.reset();
  assert.deepEqual(controls.all().keys, DEFAULT_KEYS);
  assert.equal(controls.touch('play'), 'follow');
});