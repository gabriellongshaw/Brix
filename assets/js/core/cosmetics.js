import { WORLDS } from './worlds.js';

export { WORLDS };

const skin = (id, name, price, runner, runnerDark, visor, scarf, extra = {}) => ({ id: `skin:${id}`, name, price, runner, runnerDark, visor, scarf, ...extra });

export const SKINS = [
  skin('silver', 'Silver', 0, null, null, null, null),
  skin('sky', 'Sky', 40, '#38bdf8', '#0369a1', '#e0f2fe', '#fde68a'),
  skin('violet', 'Violet', 40, '#a78bfa', '#6d28d9', '#ede9fe', '#f9a8d4'),
  skin('coral', 'Coral', 40, '#fb7185', '#be123c', '#ffe4e6', '#fde68a'),
  skin('lemon', 'Lemon', 40, '#fde047', '#ca8a04', '#fef9c3', '#f43f5e'),
  skin('mint', 'Mint', 50, '#6ee7b7', '#047857', '#d1fae5', '#fef9c3'),
  skin('orange', 'Orange', 50, '#fb923c', '#c2410c', '#ffedd5', '#fef08a'),
  skin('crimson', 'Crimson', 60, '#ef4444', '#991b1b', '#fee2e2', '#fde68a'),
  skin('aqua', 'Aqua', 60, '#2dd4bf', '#0f766e', '#ccfbf1', '#fef08a'),
  skin('graphite', 'Graphite', 100, '#475569', '#1e293b', '#fb923c', '#fb923c'),
  skin('midnight', 'Midnight', 100, '#1e3a8a', '#172554', '#93c5fd', '#93c5fd'),
  skin('snow', 'Snow', 100, '#f8fafc', '#94a3b8', '#38bdf8', '#38bdf8'),
  skin('obsidian', 'Obsidian', 150, '#1f2937', '#0b1020', '#f472b6', '#f472b6'),
  skin('galaxy', 'Galaxy', 150, '#6366f1', '#312e81', '#e0e7ff', '#c4b5fd'),
  skin('gold', 'Gold', 250, '#facc15', '#a16207', '#fffbeb', '#ffffff'),
  skin('prism', 'Prism', 400, '#a78bfa', '#6d28d9', '#ffffff', '#ffffff', { rainbow: true })
];

const ball = (id, name, price, core, edge, glow, style = 'orb', extra = {}) => ({ id: `ball:${id}`, name, price, core, edge, glow, style, ...extra });

export const BALLS = [
  ball('white', 'Pearl', 0, null, null, null),
  ball('cyan', 'Cyan', 30, '#cffafe', '#06b6d4', '#22d3ee'),
  ball('lime', 'Lime', 30, '#ecfccb', '#65a30d', '#a3e635'),
  ball('pink', 'Pink', 40, '#fce7f3', '#db2777', '#f472b6'),
  ball('gold', 'Gold', 50, '#fef9c3', '#ca8a04', '#facc15'),
  ball('fire', 'Fireball', 60, '#fef3c7', '#ea580c', '#fb923c', 'comet'),
  ball('ice', 'Ice', 60, '#f0f9ff', '#0284c7', '#7dd3fc', 'comet'),
  ball('ring', 'Ring', 70, '#ffffff', '#a78bfa', '#c4b5fd', 'ring'),
  ball('spark', 'Sparks', 80, '#fff7ed', '#f59e0b', '#fcd34d', 'spark'),
  ball('pixel', 'Pixel', 80, '#ffffff', '#16a34a', '#4ade80', 'pixel'),
  ball('plasma', 'Plasma', 100, '#f5f3ff', '#7c3aed', '#a78bfa', 'comet'),
  ball('ruby', 'Ruby', 100, '#ffe4e6', '#be123c', '#fb7185', 'spark'),
  ball('rainbow', 'Rainbow', 250, '#ffffff', '#a78bfa', '#c4b5fd', 'comet', { rainbow: true })
];

const brick = (id, name, price, colors, style = 'glossy', extra = {}) => ({ id: `brick:${id}`, name, price, colors, style, ...extra });

export const BRICKS = [
  brick('classic', 'Classic', 0, ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6', '#84cc16']),
  brick('pastel', 'Pastel', 40, ['#fda4af', '#fdba74', '#fde68a', '#bbf7d0', '#bae6fd', '#ddd6fe', '#fbcfe8', '#99f6e4', '#d9f99d'], 'flat'),
  brick('neon', 'Neon', 60, ['#ff3d71', '#ff9f1c', '#f5ff3d', '#2bff88', '#22d3ee', '#8b5cf6', '#ff4dd2', '#00ffd0', '#b6ff3d'], 'outline'),
  brick('sunset', 'Sunset', 60, ['#7f1d1d', '#b91c1c', '#ea580c', '#f97316', '#fbbf24', '#fde047', '#f472b6', '#c026d3', '#6d28d9']),
  brick('ocean', 'Ocean', 60, ['#082f49', '#0c4a6e', '#075985', '#0369a1', '#0284c7', '#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd']),
  brick('forest', 'Forest', 60, ['#14532d', '#166534', '#15803d', '#16a34a', '#22c55e', '#4ade80', '#86efac', '#bbf7d0', '#d9f99d']),
  brick('candy', 'Candy', 80, ['#f472b6', '#c084fc', '#60a5fa', '#34d399', '#fbbf24', '#fb7185', '#a78bfa', '#38bdf8', '#4ade80'], 'flat'),
  brick('mono', 'Mono', 80, ['#18181b', '#27272a', '#3f3f46', '#52525b', '#71717a', '#a1a1aa', '#d4d4d8', '#e4e4e7', '#f4f4f5'], 'outline'),
  brick('pixel', 'Pixel', 100, ['#e52521', '#fbd000', '#43b047', '#049cd8', '#f78b00', '#9c5c00', '#ffffff', '#6b8cff', '#a000c8'], 'pixel'),
  brick('gold', 'Gold', 150, ['#78350f', '#92400e', '#b45309', '#d97706', '#f59e0b', '#fbbf24', '#fcd34d', '#fde68a', '#fef3c7']),
  brick('glass', 'Glass', 150, ['#67e8f9', '#7dd3fc', '#93c5fd', '#a5b4fc', '#c4b5fd', '#d8b4fe', '#f0abfc', '#f9a8d4', '#fda4af'], 'outline'),
  brick('rainbow', 'Rainbow', 300, ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6', '#84cc16'], 'glossy', { rainbow: true })
];

export const ITEMS = [...SKINS, ...BALLS, ...BRICKS, ...WORLDS];

export const GIFT_GROUPS = [
  ['Paddles', SKINS],
  ['Balls', BALLS],
  ['Bricks', BRICKS],
  ['Boards', WORLDS]
];

export const KINDS = ['skin', 'ball', 'brick', 'world'];

export const DEFAULT_EQUIPPED = { skin: 'skin:silver', ball: 'ball:white', brick: 'brick:classic', world: 'world:arcade' };

export const DEFAULT_OWNED = Object.values(DEFAULT_EQUIPPED);

const ALL = ITEMS;
const BY_ID = new Map(ALL.map(item => [item.id, item]));

export const findItem = id => (typeof id === 'string' ? BY_ID.get(id) || null : null);

export const kindOf = id => (typeof id === 'string' ? id.split(':')[0] : '');

export function resolveLook(equipped) {
  const pick = kind => findItem(equipped[kind]) || findItem(DEFAULT_EQUIPPED[kind]);
  return { skin: pick('skin'), ball: pick('ball'), brick: pick('brick'), world: pick('world') };
}

export const isAnimated = look => Boolean(look.skin.rainbow || look.ball.rainbow || look.brick.rainbow);

export function paletteFor(base, look, time = 0) {
  const palette = { ...base };
  const s = look.skin;
  if (s.rainbow) {
    const hue = (time * 70) % 360;
    palette.runner = `hsl(${hue}, 85%, 62%)`;
    palette.runnerDark = `hsl(${(hue + 20) % 360}, 70%, 40%)`;
    palette.visor = '#ffffff';
    palette.scarf = '#ffffff';
  } else if (s.runner) {
    palette.runner = s.runner;
    palette.runnerDark = s.runnerDark;
    palette.visor = s.visor;
    palette.scarf = s.scarf;
  }
  const b = look.ball;
  palette.ballStyle = b.style;
  palette.ballCore = b.core || '#ffffff';
  palette.ballEdge = b.edge || '#94a3b8';
  palette.ballGlow = b.glow || '#e2e8f0';
  if (b.rainbow) {
    const hue = (time * 120) % 360;
    palette.ballCore = '#ffffff';
    palette.ballEdge = `hsl(${hue}, 85%, 55%)`;
    palette.ballGlow = `hsl(${(hue + 30) % 360}, 90%, 65%)`;
  }
  const k = look.brick;
  palette.brickStyle = k.style;
  palette.bricks = k.rainbow ? k.colors.map((_, i) => `hsl(${(time * 60 + i * 40) % 360}, 80%, 58%)`) : k.colors;
  return palette;
}