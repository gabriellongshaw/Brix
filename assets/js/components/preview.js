import { World } from './world.js';
import { drawPaddle, drawBall, drawBrick } from './paddle.js';
import { paletteFor } from '../core/cosmetics.js';
import { BRICK_W, BRICK_H, GAP } from './level.js';

export function createScene(theme) {
  const world = new World(theme);
  return world;
}

function setup(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return null;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

export function drawRows(ctx, palette, { x, y, cols, rows, scale = 1 }) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      drawBrick(ctx, palette, { row, col, x: col * (BRICK_W + GAP), y: row * (BRICK_H + GAP), w: BRICK_W, h: BRICK_H, hp: 1, max: 1, flash: 0 });
    }
  }
  ctx.restore();
}

export function drawLook(canvas, base, look, { scene, time = 0 } = {}) {
  const view = setup(canvas);
  if (!view) return;
  const { ctx, w, h } = view;
  const palette = paletteFor(base, look, time);
  if (scene) {
    if (scene.w !== w || scene.h !== h) scene.resize(w, h);
    scene.draw(ctx);
  }
  const scale = Math.max(0.5, Math.min(h / 150, w / 200, 1));
  const rows = 2;
  const cols = 4;
  const gridW = cols * (BRICK_W + GAP) * scale;
  drawRows(ctx, palette, { x: w / 2 - gridW / 2 + (GAP * scale) / 2, y: h * 0.12, cols, rows, scale });
  drawBall(ctx, palette, { x: w * 0.6, y: h * 0.52, r: 6 * Math.max(0.8, scale), time, trail: [{ x: w * 0.52, y: h * 0.7 }, { x: w * 0.55, y: h * 0.62 }, { x: w * 0.58, y: h * 0.55 }] });
  drawPaddle(ctx, palette, { x: w / 2, y: h * 0.82, w: 64 * Math.max(0.8, scale) });
}