export const GAME = {
  id: 'brix',
  name: 'Brix',
  author: 'Gabriel Longshaw',

  title: 'Brix | Brick Breaker Game',
  description: 'A fast brick breaker. Steer the paddle, bounce the ball, smash every brick, catch power-ups, earn coins, unlock paddles, balls, bricks and boards, and climb the leaderboard.',
  manifestDescription: 'A fast brick breaker. Smash bricks, earn coins, shop for paddles, balls, bricks and boards, and climb the leaderboard.',
  keywords: 'Brix, brick breaker, breakout game, paddle and ball, web game, browser game, Gabriel Longshaw',
  tagline: "Bounce. Break. Repeat.",
  siteUrl: 'https://www.gabriellongshaw.co.uk/projects/Brix/',
  preview: { width: 1200, height: 630, alt: 'Brix: a glowing ball bouncing off a paddle into rows of colourful bricks with a Play button' },
  orientation: null,

  playPath: 'play/',
  guide: false,

  theme: { light: '#fff1f7', dark: '#190a14', accent: '#ec4899' },
  toast: {
    light: '--bg:#ffffff;--fg:#3b0a24;--meta:rgba(59,10,36,.7);--line:#fbcfe8;--soft:#fce7f3;--soft-hover:#fbcfe8;--accent:#be185d;--on-accent:#ffffff;--shadow:0 10px 30px rgba(236,72,153,.22),0 2px 8px rgba(59,10,36,.08)',
    dark: '--bg:#2a1020;--fg:#fce7f3;--meta:rgba(252,231,243,.6);--line:#4d2040;--soft:#351529;--soft-hover:#471d38;--accent:#f472b6;--on-accent:#3b0a24;--shadow:0 10px 30px rgba(0,0,0,.45),0 2px 8px rgba(0,0,0,.3)'
  },

  firestore: false,
  apiUrl: 'https://brix-lac.vercel.app/api/game',
  origins: ['https://brix-lac.vercel.app'],

  csp: { play: null },

  release: { repo: 'gabriellongshaw/Brix', tagPrefix: 'v' },

  copy: {
    players: 'players',
    lookDesc: 'Your paddle, ball, bricks and board',
    lookAria: 'Brix look',
    shopDescription: 'Customise your Brix with paddles, balls, bricks and boards.'
  },
  messages: {
    saveError: {
      anon: 'Guest saves are not enabled yet. Sign in to save your coins.',
      server: 'The server could not load your save. Try again soon.',
      offline: 'Could not reach the server. Check your connection.'
    }
  },

  overrides: []
};