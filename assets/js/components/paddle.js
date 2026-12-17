export const PADDLE_H = 14;

export function withAlpha(color, alpha) {
  if (color.startsWith('hsl(')) return color.replace('hsl(', 'hsla(').replace(')', `, ${alpha})`);
  return color + Math.round(alpha * 255).toString(16).padStart(2, '0');
}

export const POWERUPS = {
  wide: { color: '#38bdf8', dark: '#0369a1', label: 'W' },
  multi: { color: '#f472b6', dark: '#be185d', label: '3' },
  slow: { color: '#a78bfa', dark: '#6d28d9', label: 'S' },
  heart: { color: '#fb7185', dark: '#be123c', label: '' }
};

export function drawPaddle(ctx, palette, { x = 0, y = 0, w = 64, alpha = 1, glow = 0 } = {}) {
  const h = PADDLE_H;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  if (glow > 0) {
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.7);
    g.addColorStop(0, withAlpha(palette.runner, 0.4));
    g.addColorStop(1, withAlpha(palette.runner, 0));
    ctx.globalAlpha = alpha * glow;
    ctx.fillStyle = g;
    ctx.fillRect(-w, -w * 0.6, w * 2, w * 1.2);
    ctx.globalAlpha = alpha;
  }
  ctx.fillStyle = palette.runnerDark;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, h / 2);
  ctx.fill();
  ctx.fillStyle = palette.runner;
  ctx.beginPath();
  ctx.roundRect(-w / 2 + 1.5, -h / 2 + 1.5, w - 3, h - 4, (h - 3) / 2);
  ctx.fill();
  ctx.globalAlpha = alpha * 0.35;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-w / 2 + 6, -h / 2 + 2.5, w - 12, 2.5, 1.25);
  ctx.fill();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = palette.scarf;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(side * (w / 2 - h / 2), 0, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = palette.visor;
  ctx.globalAlpha = alpha * 0.9;
  ctx.beginPath();
  ctx.roundRect(-6, -1.5, 12, 3, 1.5);
  ctx.fill();
  ctx.restore();
}

export function drawBall(ctx, palette, { x = 0, y = 0, r = 6, trail = [], time = 0, alpha = 1 } = {}) {
  const style = palette.ballStyle || 'orb';
  ctx.save();
  ctx.globalAlpha = alpha;
  if (style === 'comet' && trail.length > 1) {
    for (let i = 0; i < trail.length; i++) {
      const t = trail[i];
      const k = (i + 1) / trail.length;
      ctx.globalAlpha = alpha * k * 0.5;
      ctx.fillStyle = palette.ballGlow;
      ctx.beginPath();
      ctx.arc(t.x, t.y, r * (0.35 + k * 0.6), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = alpha;
  }
  const halo = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  halo.addColorStop(0, withAlpha(palette.ballGlow, 0.53));
  halo.addColorStop(1, withAlpha(palette.ballGlow, 0));
  ctx.fillStyle = halo;
  ctx.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  if (style === 'pixel') {
    ctx.fillStyle = palette.ballEdge;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.fillStyle = palette.ballCore;
    ctx.fillRect(x - r + 2, y - r + 2, r * 2 - 4, r * 2 - 4);
  } else if (style === 'ring') {
    ctx.strokeStyle = palette.ballEdge;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, r - 1, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = palette.ballCore;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.35, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    g.addColorStop(0, palette.ballCore);
    g.addColorStop(1, palette.ballEdge);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  if (style === 'spark') {
    ctx.fillStyle = palette.ballCore;
    for (let i = 0; i < 4; i++) {
      const a = time * 4 + (i * Math.PI) / 2;
      const d = r * (1.5 + Math.sin(time * 9 + i) * 0.4);
      ctx.globalAlpha = alpha * 0.8;
      ctx.fillRect(x + Math.cos(a) * d - 1, y + Math.sin(a) * d - 1, 2, 2);
    }
  }
  ctx.restore();
}

export function drawBrick(ctx, palette, brick) {
  const colors = palette.bricks;
  const color = colors[brick.row % colors.length];
  const { x, y, w, h } = brick;
  const style = palette.brickStyle || 'glossy';
  ctx.save();
  if (style === 'outline') {
    ctx.fillStyle = withAlpha(color, 0.18);
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 3);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x + 1, y + 1, w - 2, h - 2, 2.5);
    ctx.stroke();
  } else if (style === 'pixel') {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillRect(x, y, w, 2);
    ctx.fillRect(x, y, 2, h);
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.fillRect(x, y + h - 2, w, 2);
    ctx.fillRect(x + w - 2, y, 2, h);
  } else if (style === 'flat') {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 4);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.beginPath();
    ctx.roundRect(x, y + h - 3, w, 3, [0, 0, 4, 4]);
    ctx.fill();
  } else {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 3);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.beginPath();
    ctx.roundRect(x + 2, y + 2, w - 4, 4, 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.roundRect(x, y + h - 4, w, 4, [0, 0, 3, 3]);
    ctx.fill();
  }
  if (brick.max > 1) {
    ctx.strokeStyle = brick.hp >= 3 ? '#fde047' : '#e5e7eb';
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.roundRect(x + 0.75, y + 0.75, w - 1.5, h - 1.5, 3);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = brick.hp >= 3 ? '#fde047' : '#e5e7eb';
    for (let i = 0; i < brick.hp; i++) ctx.fillRect(x + w / 2 - brick.hp * 3 + i * 6 + 0.5, y + h / 2 - 1, 3, 2);
  }
  if (brick.hp < brick.max) {
    ctx.strokeStyle = 'rgba(0,0,0,0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.3, y + 1);
    ctx.lineTo(x + w * 0.42, y + h * 0.5);
    ctx.lineTo(x + w * 0.34, y + h - 1);
    ctx.stroke();
  }
  if (brick.flash > 0) {
    ctx.globalAlpha = Math.min(1, brick.flash * 8) * 0.7;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 3);
    ctx.fill();
  }
  ctx.restore();
}

export function drawPowerup(ctx, p, time = 0) {
  const spec = POWERUPS[p.type];
  const w = 30;
  const h = 16;
  ctx.save();
  ctx.translate(p.x, p.y + Math.sin(time * 6 + p.x) * 1.2);
  ctx.fillStyle = spec.dark;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, h / 2);
  ctx.fill();
  ctx.fillStyle = spec.color;
  ctx.beginPath();
  ctx.roundRect(-w / 2 + 1.5, -h / 2 + 1.5, w - 3, h - 4, (h - 3) / 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  if (p.type === 'heart') {
    ctx.beginPath();
    ctx.moveTo(0, 4.2);
    ctx.bezierCurveTo(-7, -0.5, -4, -5.4, 0, -2);
    ctx.bezierCurveTo(4, -5.4, 7, -0.5, 0, 4.2);
    ctx.fill();
  } else {
    ctx.font = '700 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(spec.label, 0, 0.5);
  }
  ctx.restore();
}