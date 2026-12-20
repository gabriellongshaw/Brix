const board = (id, name, price, top, bottom, glow, line) => ({ id: `world:${id}`, name, price, top, bottom, glow, line });

export const WORLDS = [
  board('arcade', 'Arcade', 0, '#1a0f2e', '#0a0614', ['#7c3aed', '#ec4899', '#06b6d4'], '#c4b5fd'),
  board('neon', 'Neon grid', 80, '#0a1633', '#04091a', ['#06b6d4', '#3b82f6', '#8b5cf6'], '#67e8f9'),
  board('supernova', 'Supernova', 80, '#391b13', '#180a07', ['#e0296f', '#e04e29', '#e0b929'], '#f6d4cb'),
  board('forest', 'Forest', 100, '#0b2a1c', '#04120b', ['#16a34a', '#65a30d', '#0d9488'], '#bbf7d0'),
  board('ionstorm', 'Ion storm', 105, '#133339', '#071518', ['#29e094', '#29c2e0', '#2957e0'], '#cbeff6'),
  board('sunset', 'Sunset', 120, '#3b1233', '#13060f', ['#f97316', '#ec4899', '#facc15'], '#fed7aa'),
  board('ocean', 'Deep sea', 120, '#06223d', '#020b17', ['#0ea5e9', '#14b8a6', '#6366f1'], '#bae6fd'),
  board('emeraldrift', 'Emerald rift', 135, '#133926', '#07180f', ['#38e029', '#29e085', '#29d1e0'], '#cbf6e0'),
  board('ember', 'Ember', 140, '#3a100c', '#130504', ['#ef4444', '#f97316', '#b91c1c'], '#fecaca'),
  board('mono', 'Monochrome', 140, '#1b1b21', '#050507', ['#52525b', '#71717a', '#3f3f46'], '#d4d4d8'),
  board('cobaltreach', 'Cobalt reach', 175, '#131f39', '#070c18', ['#29cbe0', '#2960e0', '#5d29e0'], '#cbd8f6'),
  board('candy', 'Candy', 200, '#3d1245', '#12051a', ['#f472b6', '#a78bfa', '#38bdf8'], '#fbcfe8'),
  board('amberbelt', 'Amber belt', 230, '#392b13', '#181207', ['#e03229', '#e09d29', '#b9e029'], '#f6e6cb'),
  board('violetgate', 'Violet gate', 300, '#261339', '#0f0718', ['#2938e0', '#8529e0', '#e029d1'], '#e0cbf6')
];