// Keyboard input, normalised into semantic events the main loop routes by screen:
// digits pick sprout tiles, letters type, and Enter / Backspace / Escape / H / P do their
// named jobs. Pointer input is handled by delegation in main.js (data-* attributes).

const DIGITS = { Digit1: 0, Digit2: 1, Digit3: 2, Numpad1: 0, Numpad2: 1, Numpad3: 2 };

/**
 * Listen for keys and call `handler(event)` with one of:
 * {kind:'digit', index} {kind:'letter', ch} {kind:'enter'} {kind:'space'}
 * {kind:'backspace'} {kind:'escape'} {kind:'hint'} {kind:'pause'}
 */
export function createInput(handler) {
  window.addEventListener('keydown', (event) => {
    let semantic = null;
    if (event.code in DIGITS) semantic = { kind: 'digit', index: DIGITS[event.code] };
    else if (/^Key[A-Z]$/.test(event.code) && event.code !== 'KeyH' && event.code !== 'KeyP') {
      semantic = { kind: 'letter', ch: event.code.slice(3) };
    } else if (event.code === 'KeyH') semantic = { kind: 'hint' };
    else if (event.code === 'KeyP') semantic = { kind: 'pause' };
    else if (event.code === 'Enter' || event.code === 'NumpadEnter') semantic = { kind: 'enter' };
    else if (event.code === 'Space') semantic = { kind: 'space' };
    else if (event.code === 'Backspace') semantic = { kind: 'backspace' };
    else if (event.code === 'Escape') semantic = { kind: 'escape' };
    if (!semantic) return;
    if (semantic.kind === 'letter' && event.repeat) return; // holding a letter types it once
    event.preventDefault();
    handler(semantic);
  });
}
