import { clamp, seeded } from '../core/utils.js';

export const COLS = 8;
export const BRICK_W = 36;
export const BRICK_H = 16;
export const GAP = 4;
export const GRID_W = COLS * BRICK_W + (COLS - 1) * GAP;
export const MIN_BRICKS = 40;

const PATTERNS = [
  () => true,
  (row, col) => !(col % 4 === 3 && row % 2 === 0),
  (row, col) => !((col === 3 || col === 4) && row < 2),
  (row, col) => !((col === 0 || col === 7) && row % 2 === 1)
];

export const rowsFor = level => Math.min(9, 5 + Math.ceil(level / 2));

export function buildLevel(level, left, top) {
  const rows = rowsFor(level);
  const present = PATTERNS[(level - 1) % PATTERNS.length];
  const rnd = seeded(level * 7919 + 13);
  const p3 = level >= 4 ? clamp((level - 3) * 0.04, 0, 0.3) : 0;
  const p2 = clamp((level - 1) * 0.07, 0, 0.5);
  const bricks = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < COLS; col++) {
      if (!present(row, col)) continue;
      const roll = rnd();
      const hp = roll < p3 ? 3 : roll < p3 + p2 ? 2 : 1;
      bricks.push({
        row,
        col,
        x: left + col * (BRICK_W + GAP),
        y: top + row * (BRICK_H + GAP),
        w: BRICK_W,
        h: BRICK_H,
        hp,
        max: hp,
        flash: 0
      });
    }
  }
  return bricks;
}