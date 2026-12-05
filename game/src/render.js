// Everything the player sees, painted from the game state: the HUD, the sun timer, the current
// word, the sprout-tile offers, the tile tray, the on-screen keyboard and the growing vine.
// Rendering is a pure function of state (plus the keyboard, built once), so the screenshot
// scenes in shots.js can paint exact frames with the same code.

import { PHASE_ARRANGE, PHASE_CHOOSE, longestWord } from './game.js';

const $ = (id) => document.getElementById(id);

const els = {};
let keyboardBuilt = false;
let lastPlacedId = -1;

function tileHTML(letter, extra = '') {
  return `<span class="tile ${extra}">${letter}</span>`;
}

/** Paint every part of the play screen that depends on the game state. */
export function renderPlay(state) {
  els.score.textContent = String(state.score);
  els.streak.textContent = `🔥 ×${state.streak}`;
  els.lives.textContent = '🌱'.repeat(state.lives) + '🍂'.repeat(Math.max(0, 3 - state.lives));
  els.hints.textContent = `💡 ${state.hintsLeft}`;
  els.seed.textContent = `#${state.seedsPlanted}`;

  // The word being grown, as small tiles, with its target length.
  els.current.innerHTML =
    `Now growing <span class="cur-word">${state.current.split('').map((ch) => tileHTML(ch)).join('')}</span>` +
    `<span class="grow-to">→ grow to ${state.current.length + 1} letters</span>`;

  els.offersLabel.innerHTML = state.phase === PHASE_CHOOSE
    ? '<b>Step 1</b> · pick a sprout tile — one letter joins your word'
    : '<b>Step 2</b> · spell a word that uses <b>every</b> tile';

  els.offers.innerHTML = state.offers.map((offer, index) => {
    const cls = state.picked === index ? 'picked' : state.picked >= 0 ? 'dim' : '';
    const disabled = state.phase === PHASE_ARRANGE ? 'disabled' : '';
    return `<div class="offer-wrap ${cls}">
      <button class="tile" data-pick="${index}" ${disabled}>${offer.letter}</button>
      <span class="offer-key">key ${index + 1}</span></div>`;
  }).join('');

  renderTray(state);
  renderVines(state);
  renderKeyboard(state);
  renderTimer(state);

  els.message.textContent = state.message;
  els.message.className = state.messageKind === 'info' ? '' : state.messageKind;
  els.message.id = 'message';
}

function renderTray(state) {
  if (state.phase === PHASE_CHOOSE) {
    els.placed.innerHTML = '<span style="color:var(--muted);font-size:15.5px">Pick a sprout tile above — then spell the longer word here.</span>';
    els.rack.innerHTML = '<span class="rack-label">Tiles</span>' +
      state.current.split('').map((ch) => tileHTML(ch)).join('');
    return;
  }
  const placedTiles = state.placed.map((id) => state.rack.find((t) => t.id === id));
  let slots = '';
  for (let i = 0; i < state.rack.length; i += 1) {
    if (i < placedTiles.length) {
      const tile = placedTiles[i];
      const pop = tile.id === lastPlacedId ? 'pop' : '';
      slots += `<span class="slot"><button class="tile ${pop}" data-placed-id="${tile.id}">${tile.ch}</button></span>`;
    } else {
      slots += '<span class="slot"></span>';
    }
  }
  els.placed.innerHTML = slots;
  els.rack.innerHTML = '<span class="rack-label">Tiles</span>' + state.rack.map((tile) =>
    `<button class="tile ${tile.used ? 'used' : ''}" data-tile-id="${tile.id}">${tile.ch}</button>`).join('');
}

/** The vine panel: one column per seed, seed at the pot, latest word on top. */
function renderVines(state) {
  els.vines.innerHTML = state.vines.map((vine) => {
    const chips = [];
    chips.push('<span class="pot">🪴</span>');
    const shown = vine.length <= 8 ? vine : [vine[0], `+${vine.length - 7} more`, ...vine.slice(-6)];
    shown.forEach((word, index) => {
      const isSeed = index === 0;
      const isMore = typeof word === 'string' && word.startsWith('+');
      const isLatest = vine === state.vines[state.vines.length - 1] && index === shown.length - 1 && !isSeed;
      chips.push(`<span class="leaf-chip ${isSeed ? 'seed' : ''} ${isMore ? 'more' : ''}" ${isLatest ? 'style="outline:3px solid var(--sun)"' : ''}>${word}</span>`);
    });
    return `<div class="vine">${chips.join('')}</div>`;
  }).join('');
}

const KB_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

function buildKeyboard() {
  els.keyboard.innerHTML = KB_ROWS.map((row, rowIndex) => {
    let keys = row.split('').map((ch) => `<button class="kb-key" data-key="${ch}">${ch}</button>`).join('');
    if (rowIndex === 2) keys = `<button class="kb-key wide" data-cmd="submit">⏎ Grow</button>` + keys +
      `<button class="kb-key wide" data-cmd="backspace">⌫ Back</button>`;
    return `<div class="kb-row">${keys}</div>`;
  }).join('');
  keyboardBuilt = true;
}

function renderKeyboard(state) {
  if (!keyboardBuilt) buildKeyboard();
  const free = new Set();
  if (state.phase === PHASE_ARRANGE) {
    for (const tile of state.rack) if (!tile.used) free.add(tile.ch);
  }
  for (const key of els.keyboard.querySelectorAll('[data-key]')) {
    key.classList.toggle('off', !free.has(key.dataset.key));
  }
}

/** Just the sun: called every frame so the bar drains smoothly. */
export function renderTimer(state) {
  const pct = Math.max(0, Math.min(100, (state.timeLeft / state.timeTotal) * 100));
  els.fill.style.width = `${pct}%`;
  els.fill.classList.toggle('low', pct < 30);
  els.clock.textContent = state.phase === 'over' ? '' : `☀ ${Math.ceil(state.timeLeft)}s`;
}

/** Fill the game-over card from a finished game. */
export function renderOver(state, best) {
  els.statScore.textContent = String(state.score);
  els.statGrown.textContent = String(state.wordsGrown);
  els.statLongest.textContent = longestWord(state) || '—';
  els.statStreak.textContent = `×${state.bestStreak}`;
  els.statBest.textContent = String(best);
  els.overSub.textContent =
    `Your garden, grown one letter at a time — ${state.wordsGrown} words grown across ${state.seedsPlanted} ${state.seedsPlanted === 1 ? 'seed' : 'seeds'}.`;
  els.recap.innerHTML = state.vines.map((vine) =>
    vine.map((word) => `<span class="w">${word}</span>`).join('<span class="arr"> → </span>')
  ).join('<span class="vine-sep">🪴</span>');
}

/** Remember which tile was placed last, so only it plays the pop animation. */
export function notePlaced(id) {
  lastPlacedId = id;
}

/** Grab every element handle once, at boot. */
export function initRenderer() {
  els.score = $('hud-score');
  els.streak = $('hud-streak');
  els.lives = $('hud-lives');
  els.hints = $('hud-hints');
  els.seed = $('hud-seed');
  els.fill = $('timerfill');
  els.clock = $('clock');
  els.current = $('current-line');
  els.offersLabel = $('offers-label');
  els.offers = $('offers');
  els.placed = $('placed-row');
  els.rack = $('rack-row');
  els.vines = $('vines');
  els.message = $('message');
  els.keyboard = $('keyboard');
  els.statScore = $('stat-score');
  els.statGrown = $('stat-grown');
  els.statLongest = $('stat-longest');
  els.statStreak = $('stat-streak');
  els.statBest = $('stat-best');
  els.overSub = $('over-sub');
  els.recap = $('garden-recap');
}
