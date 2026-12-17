import { World } from './world.js';
import { Particles } from './particles.js';
import { fitStage, FIELD_W } from './stage.js';
import { drawPaddle, drawBall, drawBrick, drawPowerup, PADDLE_H } from './paddle.js';
import { buildLevel, GRID_W, BRICK_W, BRICK_H, GAP } from './level.js';
import { readPalette } from '../core/theme.js';
import { paletteFor, isAnimated } from '../core/cosmetics.js';
import { currentLook } from './look.js';
import { clamp, rand } from '../core/utils.js';
import { audio } from '../core/audio.js';

const CEIL = 62;
const HUD_CLEARANCE = 74;
const PADDLE_LIFT = 74;
const PADDLE_W = 64;
const WIDE_W = 104;
const PADDLE_SPEED = 440;
const BALL_R = 6;
const START_LIVES = 3;
const MAX_LIVES = 5;
const MAX_BALLS = 8;
const SERVE_DELAY = 0.9;
const DROP_CHANCE = 0.11;
const WIDE_TIME = 12;
const SLOW_TIME = 10;
const SLOW_FACTOR = 0.72;
const MIN_VERTICAL = 0.24;

export const baseSpeed = level => Math.min(420, 270 + (level - 1) * 14);

export class Game {
  constructor(canvas, hooks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.hooks = hooks;
    this.best = hooks.best || 0;
    this.look = currentLook();
    this.world = new World(this.look.world);
    this.world.bindSky(mode => {
      document.documentElement.dataset.sky = mode;
    });
    this.basePalette = readPalette();
    this.palette = paletteFor(this.basePalette, this.look);
    this.particles = new Particles();
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.held = { left: false, right: false };
    this.time = 0;
    this.last = 0;
    this.state = 'ready';
    this.frame = this.frame.bind(this);
    this.resize();
    this.reset();
    requestAnimationFrame(t => {
      this.last = t;
      this.frame(t);
    });
  }

  get ceil() {
    return Math.max(CEIL, HUD_CLEARANCE / this.view.scale);
  }

  get brickTop() {
    return this.ceil + 40;
  }

  get paddleY() {
    return this.view.viewH - PADDLE_LIFT;
  }

  resize() {
    this.view = fitStage(this.canvas);
    this.world.resize(this.view.viewW, this.view.viewH);
    if (this.paddle) {
      this.clampPaddle();
      this.layoutBricks();
    }
  }

  layoutBricks() {
    const left = this.gridLeft();
    for (const k of this.bricks) {
      k.x = left + k.col * (BRICK_W + GAP);
      k.y = this.brickTop + k.row * (BRICK_H + GAP);
    }
  }

  gridLeft() {
    return this.view.fieldX0 + (FIELD_W - GRID_W) / 2;
  }

  setLook() {
    this.look = currentLook();
    this.world.setTheme(this.look.world);
    this.setPalette();
  }

  setPalette() {
    this.basePalette = readPalette();
    this.palette = paletteFor(this.basePalette, this.look);
  }

  reset() {
    const v = this.view;
    this.score = -1;
    this.bricksBroken = 0;
    this.levelsCleared = 0;
    this.level = 1;
    this.lives = START_LIVES;
    this.paddle = { x: (v.fieldX0 + v.fieldX1) / 2, w: PADDLE_W };
    this.target = null;
    this.bricks = buildLevel(1, this.gridLeft(), this.brickTop);
    this.balls = [];
    this.drops = [];
    this.power = { wide: 0, slow: 0 };
    this.serve = 0;
    this.banner = 0;
    this.shake = 0;
    this.flash = 0;
    this.particles.clear();
    this.state = 'ready';
    this.addStuckBall();
    this.emitScore(0);
    this.hooks.onLives?.(this.lives);
    this.hooks.onLevel?.(this.level);
  }

  start() {
    this.reset();
    this.state = 'playing';
    this.serve = SERVE_DELAY;
    this.banner = 1.5;
  }

  pause() {
    if (this.state !== 'playing') return false;
    this.state = 'paused';
    this.held = { left: false, right: false };
    return true;
  }

  resume() {
    if (this.state === 'paused') this.state = 'playing';
  }

  hold(name, down) {
    if (name in this.held) this.held[name] = down;
  }

  toLogical(x) {
    return x / this.view.scale;
  }

  drag(dx) {
    if (this.state !== 'playing') return;
    this.paddle.x += dx / this.view.scale;
    this.clampPaddle();
  }

  follow(x) {
    if (this.state !== 'playing') return;
    this.target = this.toLogical(x);
  }

  release() {
    this.target = null;
  }

  clampPaddle() {
    const v = this.view;
    const half = this.paddle.w / 2;
    this.paddle.x = clamp(this.paddle.x, v.fieldX0 + half, v.fieldX1 - half);
  }

  emitScore(value) {
    if (value === this.score) return;
    this.score = value;
    this.hooks.onScore(value);
  }

  addStuckBall() {
    this.balls.push({ x: this.paddle.x, y: this.paddleY - PADDLE_H / 2 - BALL_R - 1, dx: 0, dy: -1, speed: baseSpeed(this.level), stuck: true, trail: [] });
  }

  launch() {
    for (const b of this.balls) {
      if (!b.stuck) continue;
      b.stuck = false;
      const a = rand(-0.45, 0.45);
      b.dx = Math.sin(a);
      b.dy = -Math.cos(a);
      audio.sfx('serve');
    }
  }

  spawnDrop(brick) {
    if (Math.random() > DROP_CHANCE) return;
    const types = this.lives < MAX_LIVES ? ['wide', 'wide', 'wide', 'multi', 'multi', 'multi', 'slow', 'slow', 'heart'] : ['wide', 'multi', 'slow'];
    this.drops.push({ x: brick.x + brick.w / 2, y: brick.y + brick.h / 2, type: types[Math.floor(Math.random() * types.length)] });
  }

  collect(p) {
    audio.sfx('pickup');
    if (p.type === 'heart') {
      this.lives = Math.min(MAX_LIVES, this.lives + 1);
      this.hooks.onLives?.(this.lives);
    } else if (p.type === 'wide') this.power.wide = WIDE_TIME;
    else if (p.type === 'slow') this.power.slow = SLOW_TIME;
    else this.multiply();
    this.particles.emit(p.x, p.y, 8, { s0: 40, s1: 140, l0: 0.3, l1: 0.5, z0: 1.5, z1: 3, color: '#ffffff' });
  }

  multiply() {
    const live = this.balls.filter(b => !b.stuck);
    for (const src of live.slice(0, 3)) {
      for (const turn of [-0.4, 0.4]) {
        if (this.balls.length >= MAX_BALLS) return;
        const cos = Math.cos(turn);
        const sin = Math.sin(turn);
        this.balls.push({ x: src.x, y: src.y, dx: src.dx * cos - src.dy * sin, dy: src.dx * sin + src.dy * cos, speed: src.speed, stuck: false, trail: [] });
      }
    }
  }

  breakBrick(k) {
    this.bricksBroken++;
    this.emitScore(this.score + k.max);
    audio.sfx('brick');
    const colors = this.palette.bricks;
    const color = colors[k.row % colors.length];
    this.particles.emit(k.x + k.w / 2, k.y + k.h / 2, 7, { s0: 40, s1: 190, l0: 0.3, l1: 0.65, z0: 1.5, z1: 3.2, gravity: 360, color });
    this.spawnDrop(k);
  }

  hitBrick(k, ball) {
    k.hp--;
    k.flash = 0.12;
    ball.speed = Math.min(baseSpeed(this.level) + 110, ball.speed + 0.7);
    if (k.hp <= 0) this.breakBrick(k);
    else audio.sfx('tough');
  }

  keepAngled(b) {
    if (Math.abs(b.dy) < MIN_VERTICAL) {
      b.dy = (b.dy < 0 ? -1 : 1) * MIN_VERTICAL;
      const side = Math.sqrt(1 - b.dy * b.dy);
      b.dx = (b.dx < 0 ? -1 : 1) * side;
    }
  }

  stepBall(b, dt) {
    const v = this.view;
    const r = BALL_R;
    const speed = b.speed * (this.power.slow > 0 ? SLOW_FACTOR : 1);
    const steps = Math.max(1, Math.ceil((speed * dt) / 3));
    const sdt = dt / steps;
    for (let i = 0; i < steps; i++) {
      b.x += b.dx * speed * sdt;
      b.y += b.dy * speed * sdt;
      if (b.x - r < v.fieldX0) {
        b.x = v.fieldX0 + r;
        b.dx = Math.abs(b.dx);
        audio.sfx('bounce');
      } else if (b.x + r > v.fieldX1) {
        b.x = v.fieldX1 - r;
        b.dx = -Math.abs(b.dx);
        audio.sfx('bounce');
      }
      if (b.y - r < this.ceil) {
        b.y = this.ceil + r;
        b.dy = Math.abs(b.dy);
        audio.sfx('bounce');
      }
      const p = this.paddle;
      const top = this.paddleY - PADDLE_H / 2;
      if (b.dy > 0 && b.y + r >= top && b.y - r <= top + PADDLE_H && Math.abs(b.x - p.x) <= p.w / 2 + r) {
        const offset = clamp((b.x - p.x) / (p.w / 2), -1, 1);
        const angle = offset * 1.0;
        b.dx = Math.sin(angle);
        b.dy = -Math.cos(angle);
        b.y = top - r;
        b.speed = Math.min(baseSpeed(this.level) + 110, b.speed + 3);
        audio.sfx('bounce');
      }
      for (const k of this.bricks) {
        if (k.hp <= 0) continue;
        const cx = clamp(b.x, k.x, k.x + k.w);
        const cy = clamp(b.y, k.y, k.y + k.h);
        const ddx = b.x - cx;
        const ddy = b.y - cy;
        if (ddx * ddx + ddy * ddy > r * r) continue;
        const mx = k.x + k.w / 2;
        const my = k.y + k.h / 2;
        const ox = k.w / 2 + r - Math.abs(b.x - mx);
        const oy = k.h / 2 + r - Math.abs(b.y - my);
        if (ox < oy) {
          const side = b.x < mx ? -1 : 1;
          b.dx = side * Math.abs(b.dx);
          b.x = mx + side * (k.w / 2 + r + 0.01);
        } else {
          const side = b.y < my ? -1 : 1;
          b.dy = side * Math.abs(b.dy);
          b.y = my + side * (k.h / 2 + r + 0.01);
        }
        this.hitBrick(k, b);
        break;
      }
      this.keepAngled(b);
    }
  }

  loseLife() {
    this.lives--;
    this.hooks.onLives?.(this.lives);
    this.power = { wide: 0, slow: 0 };
    this.drops = [];
    this.shake = this.reducedMotion ? 0 : 0.7;
    this.flash = this.reducedMotion ? 0 : 0.6;
    audio.sfx('lose');
    try {
      navigator.vibrate?.(30);
    } catch {}
    if (this.lives <= 0) {
      this.die();
      return;
    }
    this.addStuckBall();
    this.serve = SERVE_DELAY + 0.3;
  }

  die() {
    this.state = 'over';
    audio.sfx('hit');
    const { x } = this.paddle;
    for (const color of [this.palette.runner, this.palette.runnerDark, this.palette.scarf]) {
      this.particles.emit(x, this.paddleY, 12, { s0: 60, s1: 300, l0: 0.5, l1: 1.1, z0: 2, z1: 5, gravity: 500, color });
    }
    this.shake = this.reducedMotion ? 0 : 1;
    const isBest = this.score > this.best;
    if (isBest) this.best = this.score;
    this.hooks.onOver({ score: this.score, best: this.best, isBest, bricks: this.bricksBroken, levels: this.levelsCleared });
  }

  clearLevel() {
    this.levelsCleared++;
    this.level++;
    audio.sfx('level');
    for (const color of [this.palette.runner, this.palette.scarf, '#fde047', '#ffffff']) {
      this.particles.emit((this.view.fieldX0 + this.view.fieldX1) / 2, this.view.viewH * 0.4, 14, { s0: 80, s1: 320, l0: 0.5, l1: 1.1, z0: 2, z1: 4, gravity: 380, color });
    }
    this.bricks = buildLevel(this.level, this.gridLeft(), this.brickTop);
    this.drops = [];
    this.balls = [];
    this.addStuckBall();
    this.serve = SERVE_DELAY + 0.7;
    this.banner = 1.6;
    this.hooks.onLevel?.(this.level);
  }

  update(dt) {
    const p = this.paddle;
    const ax = (this.held.right ? 1 : 0) - (this.held.left ? 1 : 0);
    if (ax) p.x += ax * PADDLE_SPEED * dt;
    if (this.target !== null && this.target !== undefined) p.x += (this.target - p.x) * Math.min(1, dt * 18);
    this.power.wide = Math.max(0, this.power.wide - dt);
    this.power.slow = Math.max(0, this.power.slow - dt);
    const want = this.power.wide > 0 ? WIDE_W : PADDLE_W;
    p.w += (want - p.w) * Math.min(1, dt * 10);
    this.clampPaddle();
    this.banner = Math.max(0, this.banner - dt);

    for (const b of this.balls) {
      if (b.stuck) {
        b.x = p.x;
        b.y = this.paddleY - PADDLE_H / 2 - BALL_R - 1;
      }
    }
    if (this.serve > 0) {
      this.serve -= dt;
      if (this.serve <= 0) this.launch();
    }

    for (const b of this.balls) {
      if (b.stuck) continue;
      this.stepBall(b, dt);
      b.trail.push({ x: b.x, y: b.y });
      if (b.trail.length > 9) b.trail.shift();
    }
    this.bricks = this.bricks.filter(k => k.hp > 0);
    for (const k of this.bricks) k.flash = Math.max(0, k.flash - dt);
    const floor = this.view.viewH + 14;
    this.balls = this.balls.filter(b => b.stuck || b.y - BALL_R < floor);

    for (const d of this.drops) {
      d.y += 95 * dt;
      if (this.state === 'playing' && Math.abs(d.x - p.x) < p.w / 2 + 15 && Math.abs(d.y - this.paddleY) < 14) {
        d.y = this.view.viewH + 100;
        this.collect(d);
      }
    }
    this.drops = this.drops.filter(d => d.y < this.view.viewH + 30);

    if (!this.bricks.length) this.clearLevel();
    else if (!this.balls.length) this.loseLife();
  }

  frame(now) {
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    if (this.state !== 'paused') {
      this.time += dt;
      this.world.update(dt, this.state === 'playing' ? 1 + Math.min(this.level * 0.08, 1) : 0.5);
      if (this.state === 'playing') this.update(dt);
      else if (this.state === 'ready') {
        for (const b of this.balls) {
          b.x = this.paddle.x;
          b.y = this.paddleY - PADDLE_H / 2 - BALL_R - 1;
        }
      }
      this.particles.update(dt);
      this.shake = Math.max(0, this.shake - dt * 2.5);
      this.flash = Math.max(0, this.flash - dt * 3.5);
    }
    this.draw();
    requestAnimationFrame(this.frame);
  }

  draw() {
    const ctx = this.ctx;
    const v = this.view;
    ctx.setTransform(v.pxScale, 0, 0, v.pxScale, 0, 0);
    if (this.shake > 0) ctx.translate((Math.random() - 0.5) * this.shake * 8, (Math.random() - 0.5) * this.shake * 8);
    this.world.draw(ctx);
    if (v.fieldX0 > 1) {
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(-40, -40, v.fieldX0 + 40, v.viewH + 80);
      ctx.fillRect(v.fieldX1, -40, v.viewW - v.fieldX1 + 40, v.viewH + 80);
    }
    const theme = this.look.world;
    ctx.fillStyle = theme.line;
    ctx.globalAlpha = 0.14;
    ctx.fillRect(v.fieldX0 - 1, 0, 1, v.viewH);
    ctx.fillRect(v.fieldX1, 0, 1, v.viewH);
    ctx.globalAlpha = 0.45;
    ctx.fillRect(v.fieldX0, this.ceil - 3, v.fieldX1 - v.fieldX0, 3);
    ctx.globalAlpha = 1;
    const palette = isAnimated(this.look) ? paletteFor(this.basePalette, this.look, this.time) : this.palette;
    for (const k of this.bricks) drawBrick(ctx, palette, k);
    for (const d of this.drops) drawPowerup(ctx, d, this.time);
    this.particles.draw(ctx);
    if (this.state !== 'over') {
      const wide = this.power.wide > 0;
      drawPaddle(ctx, palette, { x: this.paddle.x, y: this.paddleY, w: this.paddle.w, glow: wide ? 0.8 : 0 });
      for (const b of this.balls) drawBall(ctx, palette, { x: b.x, y: b.y, r: BALL_R, trail: b.trail, time: this.time });
    }
    if (this.banner > 0 && this.state !== 'over') {
      ctx.save();
      ctx.globalAlpha = Math.min(1, this.banner * 2) * 0.9;
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 28px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`Level ${this.level}`, (v.fieldX0 + v.fieldX1) / 2, v.viewH * 0.56);
      ctx.restore();
    }
    if (this.flash > 0) {
      ctx.globalAlpha = this.flash * 0.35;
      ctx.fillStyle = '#ff4d4d';
      ctx.fillRect(-30, -30, v.viewW + 60, v.viewH + 60);
      ctx.globalAlpha = 1;
    }
  }
}