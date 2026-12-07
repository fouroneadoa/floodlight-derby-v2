// input.js — one job: keyboard + mouse state, nothing else.
export function newInput() {
  return {
    up: false, down: false, left: false, right: false, sprint: false,
    pass: false, shoot: false, pick: null,
    mouseX: 0, mouseY: 0, click: false,
  };
}

const KEYS = {
  ArrowUp: 'up', KeyW: 'up',
  ArrowDown: 'down', KeyS: 'down',
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
  ShiftLeft: 'sprint', ShiftRight: 'sprint',
};

export function bindInput(input, canvas, onKey) {
  window.addEventListener('keydown', (e) => {
    const field = KEYS[e.code];
    if (field) { input[field] = true; e.preventDefault(); }
    if (e.code === 'Space') { input.pass = true; e.preventDefault(); }
    if (e.code === 'KeyK') { input.shoot = true; }
    if (e.code === 'Digit1' || e.code === 'Digit2' || e.code === 'Digit3') {
      input.pick = e.code.slice(-1);
    }
    if (e.code === 'KeyR') onKey('restart');
    if (e.code === 'KeyN') onKey('next');
    if (e.code === 'KeyB') onKey('playbook');
    if (e.code === 'Escape') onKey('title');
  });
  window.addEventListener('keyup', (e) => {
    const field = KEYS[e.code];
    if (field) input[field] = false;
  });
  canvas.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    input.mouseX = ((e.clientX - r.left) / r.width) * 1280;
    input.mouseY = ((e.clientY - r.top) / r.height) * 720;
  });
  canvas.addEventListener('click', () => { input.click = true; });
}
