import { World } from '../components/world.js';
import { drawPaddle, drawBall, drawBrick } from '../components/paddle.js';
import { buildLevel, BRICK_W, GAP } from '../components/level.js';
import { fitStage, FIELD_W } from '../components/stage.js';
import { mountSound } from '../components/sound.js';
import { mountVersion } from '../components/version.js';
import { readPalette, onThemeChange, detectTouch } from '../core/theme.js';
import { initGraphics } from '../core/graphics.js';
import { initPageFadeIn, navigateTo } from '../core/transition.js';
import { initAudio } from '../core/audio.js';
import { paletteFor, isAnimated } from '../core/cosmetics.js';
import { profile } from '../core/profile.js';
import { mountAccount } from '../components/account.js';
import { mountGameMenu } from '../components/game-menu.js';
import { currentLook } from '../components/look.js';
import { initGamepadNav } from '../core/controls.js';

document.addEventListener('DOMContentLoaded', () => {
  detectTouch();
  initGraphics();
  initPageFadeIn();
  initGamepadNav();
  initAudio(1);
  profile.init();
  mountAccount(document.getElementById('account'), './');
  mountGameMenu(document.querySelector('.home-nav'));
  mountSound(document.querySelector('.home-tools'), { first: true });
  mountVersion(document.querySelector('.credits-container'), { href: 'announcements/', inline: true });

  const bestEl = document.getElementById('home-best');
  const showStats = () => {
    const best = profile.bestScore;
    const { coins } = profile.state;
    bestEl.textContent = best > 0 || coins > 0 ? `Best ${best} · ${coins} coins` : '';
  };
  const badge = document.getElementById('quests-badge');
  const showBadge = () => {
    const ready = profile.readyQuests();
    badge.textContent = ready;
    badge.classList.toggle('hidden', ready === 0);
  };
  const friendsBadge = document.getElementById('friends-badge');
  let socialFetched = false;
  const showFriendsBadge = async () => {
    const { status, syncing } = profile.session;
    if (status !== 'in') {
      socialFetched = false;
      friendsBadge.classList.add('hidden');
      return;
    }
    if (syncing || socialFetched || !profile.social) return;
    socialFetched = true;
    try {
      const out = await profile.api('social');
      const waiting = out.incoming.length + out.gifts.length;
      friendsBadge.textContent = waiting;
      friendsBadge.classList.toggle('hidden', waiting === 0);
    } catch {
      socialFetched = false;
    }
  };
  profile.subscribe(showFriendsBadge);
  profile.subscribe(showStats);
  profile.subscribe(showBadge);
  profile.refreshQuests();
  showStats();
  showBadge();

  const canvas = document.getElementById('home-canvas');
  const ctx = canvas.getContext('2d');
  let look = currentLook();
  const world = new World(look.world);
  world.bindSky(mode => {
    document.documentElement.dataset.sky = mode;
  });
  let basePalette = readPalette();
  let palette = paletteFor(basePalette, look);
  let view;
  let time = 0;
  let last = performance.now();
  let bricks = [];
  let ball = { x: 0, y: 0, dx: 0.5, dy: -0.86, trail: [] };
  let paddleX = 0;

  const refill = () => {
    const left = view.fieldX0 + (FIELD_W - (8 * BRICK_W + 7 * GAP)) / 2;
    bricks = buildLevel(2, left, Math.max(view.viewH * 0.6, 420)).filter(k => k.row < 3);
  };

  const resize = () => {
    view = fitStage(canvas);
    world.resize(view.viewW, view.viewH);
    refill();
    ball.x = view.viewW / 2;
    ball.y = view.viewH * 0.6;
    paddleX = ball.x;
  };

  function simulate(dt) {
    const r = 6;
    const floor = Math.max(view.viewH * 0.8, view.viewH - 120);
    const steps = Math.max(1, Math.ceil((230 * dt) / 3));
    for (let i = 0; i < steps; i++) {
      ball.x += (ball.dx * 230 * dt) / steps;
      ball.y += (ball.dy * 230 * dt) / steps;
      if (ball.x < view.fieldX0 + r) ball.dx = Math.abs(ball.dx);
      if (ball.x > view.fieldX1 - r) ball.dx = -Math.abs(ball.dx);
      if (ball.y < 40) ball.dy = Math.abs(ball.dy);
      if (ball.dy > 0 && ball.y > floor - 10 - r && Math.abs(ball.x - paddleX) < 40) {
        ball.dy = -Math.abs(ball.dy);
        ball.dx = Math.max(-0.8, Math.min(0.8, (ball.x - paddleX) / 40));
        const len = Math.hypot(ball.dx, ball.dy);
        ball.dx /= len;
        ball.dy /= len;
      }
      for (const k of bricks) {
        if (k.hp <= 0) continue;
        if (ball.x + r < k.x || ball.x - r > k.x + k.w || ball.y + r < k.y || ball.y - r > k.y + k.h) continue;
        const fromSide = Math.min(ball.x + r - k.x, k.x + k.w - (ball.x - r)) < Math.min(ball.y + r - k.y, k.y + k.h - (ball.y - r));
        if (fromSide) ball.dx = -ball.dx;
        else ball.dy = -ball.dy;
        k.hp = 0;
        break;
      }
      if (ball.y > view.viewH + 20) {
        ball.x = view.viewW / 2;
        ball.y = floor - 60;
        ball.dy = -Math.abs(ball.dy);
      }
    }
    bricks = bricks.filter(k => k.hp > 0);
    if (!bricks.length) refill();
    paddleX += (ball.x - paddleX) * Math.min(1, dt * 3.2);
    paddleX = Math.max(view.fieldX0 + 32, Math.min(view.fieldX1 - 32, paddleX));
    ball.trail.push({ x: ball.x, y: ball.y });
    if (ball.trail.length > 9) ball.trail.shift();
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    world.update(dt, 1);
    simulate(dt);
    const p = isAnimated(look) ? paletteFor(basePalette, look, time) : palette;
    const floor = Math.max(view.viewH * 0.8, view.viewH - 120);
    ctx.setTransform(view.pxScale, 0, 0, view.pxScale, 0, 0);
    world.draw(ctx);
    if (view.fieldX0 > 1) {
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(-40, -40, view.fieldX0 + 40, view.viewH + 80);
      ctx.fillRect(view.fieldX1, -40, view.viewW - view.fieldX1 + 40, view.viewH + 80);
    }
    for (const k of bricks) drawBrick(ctx, p, k);
    drawPaddle(ctx, p, { x: paddleX, y: floor, w: 64 });
    drawBall(ctx, p, { x: ball.x, y: ball.y, r: 6, trail: ball.trail, time });
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  profile.subscribe(() => {
    const next = currentLook();
    if (JSON.stringify(next) === JSON.stringify(look)) return;
    look = next;
    world.setTheme(look.world);
    basePalette = readPalette();
    palette = paletteFor(basePalette, look);
  });
  onThemeChange(() => {
    basePalette = readPalette();
    palette = paletteFor(basePalette, look);
  });
  requestAnimationFrame(frame);

  for (const link of document.querySelectorAll('#play-btn, #shop-btn, #quests-btn, #board-btn, #friends-btn, #polls-btn, #announcements-btn')) {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(link.getAttribute('href'));
    });
    link.addEventListener('touchstart', () => link.classList.add('hover'), { passive: true });
    link.addEventListener('touchend', () => link.classList.remove('hover'), { passive: true });
    link.addEventListener('touchcancel', () => link.classList.remove('hover'), { passive: true });
  }
});