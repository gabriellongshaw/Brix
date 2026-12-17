export const ACTIONS = [
  { id: 'left', label: 'Left', hint: 'Move the paddle left' },
  { id: 'right', label: 'Right', hint: 'Move the paddle right' },
  { id: 'start', label: 'Start', hint: 'Start a run and restart' },
  { id: 'pause', label: 'Pause', hint: 'Pause or resume' }
];

export const TOUCH_SCHEMES = {
  play: [
    { key: 'follow', label: 'Follow finger' },
    { key: 'drag', label: 'Drag' }
  ]
};

export const DEFAULT_TOUCH = { play: 'follow' };

export const TOUCH_ROWS = [{ mode: 'play', label: 'Paddle', hint: 'How to move your paddle on a touchscreen' }];

export const TOUCH_NOTE = 'Follow finger: the paddle slides to wherever your finger is. Drag: slide a finger anywhere and the paddle moves the same amount.';

export const DEFAULT_KEYS = {
  left: ['ArrowLeft', 'KeyA', ''],
  right: ['ArrowRight', 'KeyD', ''],
  start: ['Space', '', ''],
  pause: ['KeyP', 'Escape', '']
};

export const DEFAULT_PAD = {
  left: [14, -1],
  right: [15, -1],
  start: [0, -1],
  pause: [9, -1]
};

const DEADZONE = 0.25;

export function stickActions(p) {
  const x = p.axes[0] || 0;
  if (x < -DEADZONE) return ['left'];
  if (x > DEADZONE) return ['right'];
  return [];
}

export const PAD_NOTE = 'The left stick also moves the paddle. In menus the D-pad moves, A selects and B goes back.';