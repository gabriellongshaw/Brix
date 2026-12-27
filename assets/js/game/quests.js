export const SUM_STATS = ['coins', 'runs', 'bricks', 'levels'];
export const MAX_STATS = ['score'];
export const CAP = 10000000;
export const COIN_RATE = 25;

export const coinsFor = score => Math.floor(score / COIN_RATE);

export const DAILY_COUNT = 4;
export const WEEKLY_COUNT = 3;
export const DAILY_REWARDS = [25, 45, 75, 110];

export const DAILY_POOL = [
  { key: 'bricks', stat: 'bricks', text: n => `Smash ${n} bricks`, tiers: [40, 90, 160, 260] },
  { key: 'score', stat: 'score', text: n => `Score ${n} in one run`, tiers: [600, 1200, 2000, 3200] },
  { key: 'runs', stat: 'runs', text: n => `Play ${n} runs`, tiers: [3, 5, 8, 12] },
  { key: 'levels', stat: 'levels', text: n => `Clear ${n} levels`, tiers: [1, 2, 3, 5] }
];

export const WEEKLY_POOL = [
  { key: 'bricks', stat: 'bricks', text: n => `Smash ${n} bricks`, target: 900, reward: 70 },
  { key: 'runs', stat: 'runs', text: n => `Play ${n} runs`, target: 30, reward: 60 },
  { key: 'levels', stat: 'levels', text: n => `Clear ${n} levels`, target: 20, reward: 60 },
  { key: 'score', stat: 'score', text: n => `Score ${n} in one run`, target: 5000, reward: 100 }
];

export const runStats = run => ({
  sum: { coins: coinsFor(run.score), runs: 1, bricks: run.bricks, levels: run.levels },
  max: { score: run.score }
});