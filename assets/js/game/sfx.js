export const MIN_GAP = { bounce: 0.04, brick: 0.035, tough: 0.05, pickup: 0.08, lose: 0.2, level: 0.3, serve: 0.1 };

export function createEffects({ blip, bus, now }) {
  return {
    bounce: () => blip(bus(), { type: 'triangle', from: 300, to: 360, dur: 0.05, vol: 0.12 }),
    serve: () => blip(bus(), { type: 'triangle', from: 380, to: 560, dur: 0.08, vol: 0.1 }),
    brick: () => {
      blip(bus(), { type: 'square', from: 620, to: 540, dur: 0.06, vol: 0.06 });
      blip(bus(), { from: 880, dur: 0.07, vol: 0.09, t: now() + 0.025 });
    },
    tough: () => blip(bus(), { type: 'square', from: 240, to: 190, dur: 0.07, vol: 0.09 }),
    pickup: () => {
      blip(bus(), { from: 520, dur: 0.07, vol: 0.14 });
      blip(bus(), { from: 780, dur: 0.07, vol: 0.14, t: now() + 0.06 });
      blip(bus(), { from: 1040, dur: 0.14, vol: 0.14, t: now() + 0.12 });
    },
    level: () => {
      blip(bus(), { from: 523, dur: 0.1, vol: 0.14 });
      blip(bus(), { from: 659, dur: 0.1, vol: 0.14, t: now() + 0.1 });
      blip(bus(), { from: 784, dur: 0.1, vol: 0.14, t: now() + 0.2 });
      blip(bus(), { from: 1047, dur: 0.24, vol: 0.14, t: now() + 0.3 });
    },
    lose: () => blip(bus(), { type: 'sawtooth', from: 260, to: 80, dur: 0.35, vol: 0.16 })
  };
}