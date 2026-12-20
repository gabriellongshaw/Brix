import { WORLDS } from './worlds.js';

export { WORLDS };

const skin = (id, name, price, runner, runnerDark, visor, scarf, extra = {}) => ({ id: `skin:${id}`, name, price, runner, runnerDark, visor, scarf, ...extra });

export const SKINS = [
  skin('silver', 'Silver', 0, null, null, null, null),
  skin('sky', 'Sky', 40, '#38bdf8', '#0369a1', '#e0f2fe', '#fde68a'),
  skin('violet', 'Violet', 40, '#a78bfa', '#6d28d9', '#ede9fe', '#f9a8d4'),
  skin('coral', 'Coral', 40, '#fb7185', '#be123c', '#ffe4e6', '#fde68a'),
  skin('lemon', 'Lemon', 40, '#fde047', '#ca8a04', '#fef9c3', '#f43f5e'),
  skin('ruby', 'Ruby', 40, '#e11d48', '#87112b', '#fadde4', '#fde68a'),
  skin('scarlet', 'Scarlet', 45, '#dc2626', '#841717', '#fadede', '#f9a8d4'),
  skin('mint', 'Mint', 50, '#6ee7b7', '#047857', '#d1fae5', '#fef9c3'),
  skin('orange', 'Orange', 50, '#fb923c', '#c2410c', '#ffedd5', '#fef08a'),
  skin('cherry', 'Cherry', 50, '#b91c1c', '#6f1111', '#f4dddd', '#fef9c3'),
  skin('maroon', 'Maroon', 55, '#7f1d1d', '#4c1111', '#ecdddd', '#bae6fd'),
  skin('crimson', 'Crimson', 60, '#ef4444', '#991b1b', '#fee2e2', '#fde68a'),
  skin('aqua', 'Aqua', 60, '#2dd4bf', '#0f766e', '#ccfbf1', '#fef08a'),
  skin('wine', 'Wine', 60, '#9f1239', '#5f0b22', '#f1dbe1', '#ffffff'),
  skin('raspberry', 'Raspberry', 70, '#db2777', '#831747', '#fadfeb', '#fed7aa'),
  skin('berry', 'Berry', 75, '#be185d', '#720e38', '#f5dce7', '#fde68a'),
  skin('flamingo', 'Flamingo', 85, '#fb7185', '#974450', '#feeaed', '#f9a8d4'),
  skin('blush', 'Blush', 95, '#f9a8d4', '#95657f', '#fef2f9', '#fef9c3'),
  skin('graphite', 'Graphite', 100, '#475569', '#1e293b', '#fb923c', '#fb923c'),
  skin('midnight', 'Midnight', 100, '#1e3a8a', '#172554', '#93c5fd', '#93c5fd'),
  skin('snow', 'Snow', 100, '#f8fafc', '#94a3b8', '#38bdf8', '#38bdf8'),
  skin('salmon', 'Salmon', 105, '#f87171', '#954444', '#feeaea', '#bae6fd'),
  skin('tangerine', 'Tangerine', 120, '#f97316', '#95450d', '#feeadc', '#ffffff'),
  skin('rust', 'Rust', 135, '#c2410c', '#742707', '#f6e2db', '#fed7aa'),
  skin('obsidian', 'Obsidian', 150, '#1f2937', '#0b1020', '#f472b6', '#f472b6'),
  skin('galaxy', 'Galaxy', 150, '#6366f1', '#312e81', '#e0e7ff', '#c4b5fd'),
  skin('copper', 'Copper', 150, '#b45309', '#6c3205', '#f4e5da', '#fde68a'),
  skin('amber', 'Amber', 165, '#f59e0b', '#935f07', '#fef0da', '#f9a8d4'),
  skin('honey', 'Honey', 185, '#d97706', '#824704', '#f9ebda', '#fef9c3'),
  skin('sunflower', 'Sunflower', 205, '#eab308', '#8c6b05', '#fcf4da', '#bae6fd'),
  skin('butter', 'Butter', 230, '#fde68a', '#988a53', '#fffbed', '#ffffff'),
  skin('gold', 'Gold', 250, '#facc15', '#a16207', '#fffbeb', '#ffffff'),
  skin('saffron', 'Saffron', 255, '#fbbf24', '#977316', '#fef5de', '#fed7aa'),
  skin('olive', 'Olive', 285, '#65a30d', '#3d6208', '#e8f1db', '#fde68a'),
  skin('chartreuse', 'Chartreuse', 320, '#a3e635', '#628a20', '#f1fbe1', '#f9a8d4'),
  skin('prism', 'Prism', 400, '#a78bfa', '#6d28d9', '#ffffff', '#ffffff', { rainbow: true })
];

const ball = (id, name, price, core, edge, glow, style = 'orb', extra = {}) => ({ id: `ball:${id}`, name, price, core, edge, glow, style, ...extra });

export const BALLS = [
  ball('white', 'Pearl', 0, null, null, null),
  ball('cyan', 'Cyan', 30, '#cffafe', '#06b6d4', '#22d3ee'),
  ball('lime', 'Lime', 30, '#ecfccb', '#65a30d', '#a3e635'),
  ball('sunflower', 'Sunflower', 30, '#fcf6e1', '#eab308', '#f1ce5e', 'orb'),
  ball('butter', 'Butter', 35, '#fffcf1', '#fde68a', '#feefb3', 'comet'),
  ball('pink', 'Pink', 40, '#fce7f3', '#db2777', '#f472b6'),
  ball('saffron', 'Saffron', 45, '#fff7e5', '#fbbf24', '#fcd571', 'ring'),
  ball('gold', 'Gold', 50, '#fef9c3', '#ca8a04', '#facc15'),
  ball('olive', 'Olive', 55, '#edf4e2', '#65a30d', '#9bc362', 'spark'),
  ball('fire', 'Fireball', 60, '#fef3c7', '#ea580c', '#fb923c', 'comet'),
  ball('ice', 'Ice', 60, '#f0f9ff', '#0284c7', '#7dd3fc', 'comet'),
  ball('chartreuse', 'Chartreuse', 65, '#f4fce7', '#a3e635', '#c3ef7c', 'pixel'),
  ball('ring', 'Ring', 70, '#ffffff', '#a78bfa', '#c4b5fd', 'ring'),
  ball('spark', 'Sparks', 80, '#fff7ed', '#f59e0b', '#fcd34d', 'spark'),
  ball('pixel', 'Pixel', 80, '#ffffff', '#16a34a', '#4ade80', 'pixel'),
  ball('apple', 'Apple', 80, '#f0f9e3', '#84cc16', '#afde68', 'orb'),
  ball('fern', 'Fern', 95, '#e3f4e9', '#16a34a', '#68c389', 'comet'),
  ball('plasma', 'Plasma', 100, '#f5f3ff', '#7c3aed', '#a78bfa', 'comet'),
  ball('ruby', 'Ruby', 100, '#ffe4e6', '#be123c', '#fb7185', 'spark'),
  ball('emerald', 'Emerald', 115, '#e2f7f0', '#10b981', '#64d2ad', 'ring'),
  ball('jade', 'Jade', 140, '#e1f2ed', '#059669', '#5cbb9e', 'spark'),
  ball('pine', 'Pine', 170, '#e3ede7', '#166534', '#689b7b', 'pixel'),
  ball('moss', 'Moss', 205, '#eaefe2', '#4d7c0f', '#8baa63', 'orb'),
  ball('rainbow', 'Rainbow', 250, '#ffffff', '#a78bfa', '#c4b5fd', 'comet', { rainbow: true }),
  ball('seafoam', 'Seafoam', 250, '#ecfcfa', '#5eead4', '#96f1e3', 'comet'),
  ball('teal', 'Teal', 300, '#e2f2f1', '#0d9488', '#62b9b2', 'ring')
];

const brick = (id, name, price, colors, style = 'glossy', extra = {}) => ({ id: `brick:${id}`, name, price, colors, style, ...extra });

export const BRICKS = [
  brick('classic', 'Classic', 0, ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6', '#84cc16']),
  brick('pastel', 'Pastel', 40, ['#fda4af', '#fdba74', '#fde68a', '#bbf7d0', '#bae6fd', '#ddd6fe', '#fbcfe8', '#99f6e4', '#d9f99d'], 'flat'),
  brick('cherryblossom', 'Cherry blossom', 40, ['#fecdd3', '#fdc4d3', '#fcbad4', '#fab1d4', '#f9a8d4', '#eb9fde', '#dc96e8', '#ce8df2', '#c084fc'], 'glossy'),
  brick('lavaflow', 'Lava flow', 50, ['#450a0a', '#6b1111', '#901818', '#b61f1f', '#dc2626', '#e4542e', '#ec8336', '#f5b23f', '#fde047'], 'flat'),
  brick('neon', 'Neon', 60, ['#ff3d71', '#ff9f1c', '#f5ff3d', '#2bff88', '#22d3ee', '#8b5cf6', '#ff4dd2', '#00ffd0', '#b6ff3d'], 'outline'),
  brick('sunset', 'Sunset', 60, ['#7f1d1d', '#b91c1c', '#ea580c', '#f97316', '#fbbf24', '#fde047', '#f472b6', '#c026d3', '#6d28d9']),
  brick('ocean', 'Ocean', 60, ['#082f49', '#0c4a6e', '#075985', '#0369a1', '#0284c7', '#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd']),
  brick('forest', 'Forest', 60, ['#14532d', '#166534', '#15803d', '#16a34a', '#22c55e', '#4ade80', '#86efac', '#bbf7d0', '#d9f99d']),
  brick('glacier', 'Glacier', 60, ['#082f49', '#145275', '#2076a0', '#2c9acc', '#38bdf8', '#66ccfa', '#94dbfc', '#c2eafd', '#f0f9ff'], 'outline'),
  brick('jungle', 'Jungle', 70, ['#052e16', '#094b23', '#0e6830', '#12863d', '#16a34a', '#40b750', '#6aca57', '#94de5e', '#bef264'], 'pixel'),
  brick('candy', 'Candy', 80, ['#f472b6', '#c084fc', '#60a5fa', '#34d399', '#fbbf24', '#fb7185', '#a78bfa', '#38bdf8', '#4ade80'], 'flat'),
  brick('mono', 'Mono', 80, ['#18181b', '#27272a', '#3f3f46', '#52525b', '#71717a', '#a1a1aa', '#d4d4d8', '#e4e4e7', '#f4f4f5'], 'outline'),
  brick('bubblegum', 'Bubblegum', 85, ['#f472b6', '#e178c7', '#ce7ed8', '#ba85e9', '#a78bfa', '#9592fa', '#8498fa', '#729efa', '#60a5fa'], 'glossy'),
  brick('pixel', 'Pixel', 100, ['#e52521', '#fbd000', '#43b047', '#049cd8', '#f78b00', '#9c5c00', '#ffffff', '#6b8cff', '#a000c8'], 'pixel'),
  brick('toxic', 'Toxic', 105, ['#1a2e05', '#345609', '#4f7d0e', '#6aa412', '#84cc16', '#a2d533', '#c1de50', '#e0e76d', '#fef08a'], 'flat'),
  brick('twilight', 'Twilight', 125, ['#1e1b4b', '#461a50', '#6e1a54', '#961958', '#be185d', '#cd3655', '#dc554c', '#ec7444', '#fb923c'], 'outline'),
  brick('gold', 'Gold', 150, ['#78350f', '#92400e', '#b45309', '#d97706', '#f59e0b', '#fbbf24', '#fcd34d', '#fde68a', '#fef3c7']),
  brick('glass', 'Glass', 150, ['#67e8f9', '#7dd3fc', '#93c5fd', '#a5b4fc', '#c4b5fd', '#d8b4fe', '#f0abfc', '#f9a8d4', '#fda4af'], 'outline'),
  brick('coralreef', 'Coral reef', 150, ['#0e7490', '#168c9c', '#1ea4a8', '#25bcb3', '#2dd4bf', '#61c8bb', '#95bcb7', '#c9b0b3', '#fda4af'], 'pixel'),
  brick('honeycomb', 'Honeycomb', 180, ['#78350f', '#974f0e', '#b66a0d', '#d6840c', '#f59e0b', '#f7b33a', '#fac869', '#fcde98', '#fef3c7'], 'glossy'),
  brick('mulberry', 'Mulberry', 220, ['#3b0764', '#550c77', '#6e128a', '#88179c', '#a21caf', '#b83fb8', '#ce62c2', '#e385cb', '#f9a8d4'], 'flat'),
  brick('tundra', 'Tundra', 265, ['#1e293b', '#303c4f', '#414e63', '#526177', '#64748b', '#8491a4', '#a3aebe', '#c2cbd7', '#e2e8f0'], 'outline'),
  brick('rainbow', 'Rainbow', 300, ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6', '#84cc16'], 'glossy', { rainbow: true }),
  brick('citrus', 'Citrus', 320, ['#15803d', '#4a8d30', '#809a22', '#b5a615', '#eab308', '#eea30c', '#f2930f', '#f58312', '#f97316'], 'pixel')
];

export const ITEMS = [...SKINS, ...BALLS, ...BRICKS, ...WORLDS];

const priceFor = base => Math.max(100, Math.round((base * base) / 200) * 5);

for (const item of ITEMS) if (item.price > 0) item.price = priceFor(item.price);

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