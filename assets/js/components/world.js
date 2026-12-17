import { WORLDS } from '../core/worlds.js';
import { seeded } from '../core/utils.js';

const GRID = 36;

export class World {
  constructor(theme = WORLDS[0]) {
    this.theme = theme;
    this.w = 360;
    this.h = 560;
    this.blobs = [];
    this.motes = [];
    this.offset = 0;
    this.time = 0;
    this.build();
  }

  setTheme(theme) {
    this.theme = theme;
  }

  setDark() {}

  bindSky(callback) {
    callback('dark');
  }

  resize(w, h) {
    this.w = w;
    this.h = h;
    this.build();
  }

  build() {
    const rnd = seeded(11);
    this.blobs = Array.from({ length: 3 }, (_, i) => ({
      x: (0.15 + rnd() * 0.7) * this.w,
      y: (0.1 + rnd() * 0.8) * this.h,
      r: (0.5 + rnd() * 0.3) * Math.max(this.w, this.h * 0.7),
      speed: 4 + rnd() * 5,
      phase: rnd() * Math.PI * 2,
      c: i
    }));
    this.motes = Array.from({ length: 26 }, () => ({ x: rnd() * this.w, y: rnd() * this.h, s: 6 + rnd() * 16, z: 1 + rnd() * 1.5, tw: rnd() * Math.PI * 2 }));
    this.time = 0;
  }

  update(dt, speed = 1) {
    this.time += dt;
    this.offset += dt * speed;
  }

  draw(ctx) {
    const { w, h, theme } = this;
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, theme.top);
    g.addColorStop(1, theme.bottom);
    ctx.fillStyle = g;
    ctx.fillRect(-40, -40, w + 80, h + 80);
    for (const b of this.blobs) {
      const x = b.x + Math.sin(this.time * 0.12 + b.phase) * 40;
      const y = b.y + Math.cos(this.time * 0.1 + b.phase) * 30;
      const color = theme.glow[b.c % theme.glow.length];
      const rg = ctx.createRadialGradient(x, y, 0, x, y, b.r);
      rg.addColorStop(0, color + '44');
      rg.addColorStop(1, color + '00');
      ctx.fillStyle = rg;
      ctx.fillRect(x - b.r, y - b.r, b.r * 2, b.r * 2);
    }
    ctx.strokeStyle = theme.line;
    ctx.globalAlpha = 0.07;
    ctx.lineWidth = 1;
    ctx.beginPath();
    const shift = (this.offset * 6) % GRID;
    for (let x = -GRID; x < w + GRID; x += GRID) {
      ctx.moveTo(Math.round(x) + 0.5, -4);
      ctx.lineTo(Math.round(x) + 0.5, h + 4);
    }
    for (let y = -GRID; y < h + GRID; y += GRID) {
      const yy = Math.round(y + shift) + 0.5;
      ctx.moveTo(-4, yy);
      ctx.lineTo(w + 4, yy);
    }
    ctx.stroke();
    ctx.fillStyle = theme.line;
    for (const m of this.motes) {
      const y = (m.y - this.offset * m.s + h * 4) % h;
      ctx.globalAlpha = 0.18 + Math.sin(this.time * 1.6 + m.tw) * 0.1;
      ctx.fillRect(m.x, y, m.z, m.z);
    }
    ctx.globalAlpha = 1;
  }
}