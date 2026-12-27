import { profile } from '../core/profile.js';
import { SKINS, BALLS, BRICKS, WORLDS, DEFAULT_EQUIPPED, findItem, kindOf, paletteFor, resolveLook } from '../core/cosmetics.js';
import { World } from '../components/world.js';
import { drawPaddle, drawBall } from '../components/paddle.js';
import { drawRows } from '../components/preview.js';
import { BRICK_W, BRICK_H, GAP } from '../components/level.js';
import { mountAccount, signInFlow, showToast } from '../components/account.js';
import { mountSound } from '../components/sound.js';
import { readPalette, onThemeChange, detectTouch } from '../core/theme.js';
import { initGraphics } from '../core/graphics.js';
import { initPageFadeIn, navigateTo } from '../core/transition.js';
import { initAudio, audio } from '../core/audio.js';
import { bump, setShown } from '../core/motion.js';
import { mountVersion } from '../components/version.js';
import { initGamepadNav } from '../core/controls.js';
import { scrollTabs } from '../core/scrolltabs.js';

const $ = id => document.getElementById(id);

const ITEMS = { skin: SKINS, ball: BALLS, brick: BRICKS, world: WORLDS };
const PREVIEW_W = 320;
const PREVIEW_H = 210;

document.addEventListener('DOMContentLoaded', () => {
  detectTouch();
  initGraphics();
  initPageFadeIn();
  initGamepadNav();
  profile.init();
  scrollTabs($('tabs'));
  initAudio(1);
  mountSound(document.querySelector('.shop-bar-right'), { first: true });
  mountAccount($('account'));
  mountVersion(document.querySelector('.shop-inner'), { href: '../announcements/' });

  let kind = 'skin';
  let base = readPalette();
  const sel = { ...profile.state.equipped };
  const thumbs = new Map();

  const lookOf = () => resolveLook(sel);
  const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

  function fitCanvas(canvas, w, h) {
    const d = dpr();
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(d, 0, 0, d, 0, 0);
    return ctx;
  }

  function drawThumb(canvas, item) {
    const size = 88;
    const ctx = fitCanvas(canvas, size, size);
    const own = kindOf(item.id);
    const neutral = resolveLook(DEFAULT_EQUIPPED);
    ctx.clearRect(0, 0, size, size);
    if (own === 'skin') {
      drawPaddle(ctx, paletteFor(base, { ...neutral, skin: item }), { x: size / 2, y: size / 2, w: 62 });
    } else if (own === 'ball') {
      const palette = paletteFor(base, { ...neutral, ball: item }, 1);
      drawBall(ctx, palette, { x: size / 2 + 6, y: size / 2 - 2, r: 11, time: 0.4, trail: [{ x: size * 0.2, y: size * 0.8 }, { x: size * 0.3, y: size * 0.7 }, { x: size * 0.38, y: size * 0.62 }, { x: size * 0.46, y: size * 0.54 }] });
    } else if (own === 'brick') {
      const palette = paletteFor(base, { ...neutral, brick: item }, 1);
      const scale = 0.95;
      drawRows(ctx, palette, { x: (size - (2 * (BRICK_W + GAP) - GAP) * scale) / 2, y: (size - (4 * (BRICK_H + GAP) - GAP) * scale) / 2, cols: 2, rows: 4, scale });
    } else {
      const world = new World(item);
      world.resize(size, size);
      world.update(0, 0);
      world.draw(ctx);
    }
  }

  const preview = $('preview');
  let pctx = null;
  let pw = PREVIEW_W;
  const world = new World(lookOf().world);
  world.bindSky(mode => {
    preview.parentElement.dataset.sky = mode;
  });
  let time = 0;
  let last = performance.now();
  let paddleX = 0;

  function sizePreview() {
    pw = Math.max(240, preview.clientWidth || PREVIEW_W);
    pctx = fitCanvas(preview, pw, PREVIEW_H);
    world.resize(pw, PREVIEW_H);
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    if (pctx) {
      const look = lookOf();
      world.update(dt, 1);
      world.draw(pctx);
      const palette = paletteFor(base, look, time);
      const cols = Math.max(3, Math.min(7, Math.floor((pw - 24) / 38)));
      const gridW = cols * (BRICK_W + GAP) - GAP;
      const scale = 0.9;
      const left = (pw - gridW * scale) / 2;
      drawRows(pctx, palette, { x: left, y: 40, cols, rows: 3, scale });
      const paddleY = PREVIEW_H - 22;
      const span = Math.max(40, gridW * scale * 0.5 - 12);
      const bx = pw / 2 + Math.sin(time * 1.5) * span;
      const phase = Math.abs(Math.sin(time * 2.1));
      const top = 40 + 3 * (BRICK_H + GAP) * scale + 8;
      const by = top + phase * (paddleY - 16 - top);
      paddleX += (bx - paddleX) * Math.min(1, dt * 6);
      const trail = [];
      for (let i = 4; i >= 1; i--) {
        const t = time - i * 0.018;
        trail.push({ x: pw / 2 + Math.sin(t * 1.5) * span, y: top + Math.abs(Math.sin(t * 2.1)) * (paddleY - 16 - top) });
      }
      drawPaddle(pctx, palette, { x: paddleX || pw / 2, y: paddleY, w: 64 });
      drawBall(pctx, palette, { x: bx, y: by, r: 6, trail, time });
    }
    requestAnimationFrame(frame);
  }

  function renderGrid() {
    const grid = $('grid');
    grid.replaceChildren();
    thumbs.clear();
    ITEMS[kind].forEach((item, i) => {
      const card = document.createElement('button');
      card.className = 'item-card';
      card.style.setProperty('--n', i);
      card.dataset.id = item.id;
      const canvas = document.createElement('canvas');
      canvas.className = 'item-thumb';
      const name = document.createElement('span');
      name.className = 'item-name';
      name.textContent = item.name;
      const price = document.createElement('span');
      price.className = 'item-price';
      card.append(canvas, name, price);
      card.addEventListener('click', () => {
        card.blur();
        if (sel[kind] === item.id) return;
        sel[kind] = item.id;
        audio.sfx('click');
        if (kind === 'world') world.setTheme(findItem(item.id));
        renderState();
      });
      grid.appendChild(card);
      thumbs.set(item.id, { card, canvas, price, item });
      drawThumb(canvas, item);
    });
    renderState();
  }

  function renderState() {
    const owned = profile.state.owned;
    const equipped = profile.state.equipped;
    for (const { card, price, item } of thumbs.values()) {
      card.classList.toggle('selected', sel[kind] === item.id);
      const has = owned.includes(item.id);
      card.querySelector('.item-tag')?.remove();
      if (equipped[kind] === item.id) {
        const tag = document.createElement('span');
        tag.className = 'item-tag';
        tag.textContent = 'On';
        card.appendChild(tag);
      }
      price.replaceChildren();
      if (has) price.textContent = 'Owned';
      else {
        const dot = document.createElement('span');
        dot.className = 'coin-dot';
        price.append(dot, String(item.price));
      }
    }
    const item = findItem(sel[kind]);
    $('item-name').textContent = kind === 'world' ? findItem(sel.skin).name : item.name;
    $('item-world').textContent = findItem(sel.world).name;
    const btn = $('action-btn');
    const has = owned.includes(item.id);
    if (!profile.ready) {
      btn.textContent = has ? 'Equip' : `Buy · ${item.price}`;
      btn.disabled = true;
    } else if (equipped[kind] === item.id) {
      btn.textContent = 'Equipped';
      btn.disabled = true;
    } else if (has) {
      btn.textContent = 'Equip';
      btn.disabled = false;
    } else {
      btn.textContent = `Buy · ${item.price}`;
      btn.disabled = false;
    }
  }

  function renderChrome() {
    $('wallet').textContent = profile.state.coins;
    const { status } = profile.session;
    const note = $('note');
    let text = '';
    if (status === 'loading') text = '';
    else if (!profile.ready && !profile.session.syncing && (profile.session.error || status === 'unavailable')) text = 'Could not reach the shop. Check your connection.';
    else if (status === 'out') text = 'Playing as a guest. Sign in to keep your coins on any device.';
    setShown(note, !!text);
    if (text) $('note-text').textContent = text;
    $('note-signin').classList.toggle('hidden', !(profile.ready && status === 'out'));
    renderState();
  }

  $('action-btn').addEventListener('click', async e => {
    const btn = e.currentTarget;
    btn.blur();
    const item = findItem(sel[kind]);
    if (!item) return;
    if (!profile.state.owned.includes(item.id)) {
      btn.disabled = true;
      const result = await profile.buy(item.id);
      if (!result.ok) {
        showToast(result.reason === 'coins' ? 'Not enough coins yet.' : 'Could not buy that. Try again.');
        renderState();
        return;
      }
      audio.sfx('best');
      bump($('wallet').parentElement);
    }
    profile.equip(item.id);
    renderState();
  });

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      if (kind === tab.dataset.kind) return;
      kind = tab.dataset.kind;
      const index = ['skin', 'ball', 'brick', 'world'].indexOf(kind);
      $('tabs').style.setProperty('--i', index);
      document.querySelectorAll('.tab').forEach(t => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab);
      });
      renderGrid();
    });
  });

  $('note-signin').addEventListener('click', () => signInFlow());
  $('back-btn').addEventListener('click', () => navigateTo('../'));

  let equippedKey = JSON.stringify(profile.state.equipped);
  profile.subscribe(() => {
    const next = JSON.stringify(profile.state.equipped);
    if (next !== equippedKey) {
      equippedKey = next;
      Object.assign(sel, profile.state.equipped);
      world.setTheme(lookOf().world);
    }
    renderChrome();
  });

  onThemeChange(() => {
    base = readPalette();
        renderGrid();
  });
  window.addEventListener('resize', sizePreview);

  document.querySelectorAll('.leave-button').forEach(el => {
    el.addEventListener('touchstart', () => el.classList.add('hover'), { passive: true });
    const remove = () => el.classList.remove('hover');
    el.addEventListener('touchend', remove, { passive: true });
    el.addEventListener('touchcancel', remove, { passive: true });
  });

  sizePreview();
  renderGrid();
  renderChrome();
  requestAnimationFrame(frame);
});