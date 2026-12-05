// Boot and the one loop: screens (title, play, paused, game over), the sun timer driven by
// tick(), and every input routed into the pure game machine in game.js.
//
// ?seed=N fixes the random pattern. ?shot=start|play|end (with &seed=N) stages that scene
// instead of running the loop, paints it twice and sets window.__shotReady for a screenshot.

import { createRandom } from './random.js';
import {
  PHASE_OVER, backspace, createGame, pickOffer, placeTileById, returnTile, submit, tick,
  typeLetter, unplaceTile, useHint,
} from './game.js';
import { createInput } from './input.js';
import { initRenderer, notePlaced, renderOver, renderPlay, renderTimer } from './render.js';
import { playEvent, unlockAudio } from './sound.js';
import { endScene, playScene } from './shots.js';

const BEST_KEY = 'word-sprout.best';
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);
const rng = createRandom(seed);

const stage = document.getElementById('stage');
const status = document.getElementById('status');
const screens = {
  title: document.getElementById('screen-title'),
  play: document.getElementById('screen-play'),
  over: document.getElementById('screen-over'),
  paused: document.getElementById('screen-paused'),
};

let screen = 'title';
let paused = false;
let game = null;
let best = readBest();

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest() {
  try {
    window.localStorage.setItem(BEST_KEY, String(best));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function show(name) {
  screen = name;
  for (const [key, el] of Object.entries(screens)) el.classList.toggle('hidden', key !== name);
}

function announce(message) {
  status.textContent = message;
}

function fitStage() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  stage.style.transform = `scale(${scale})`;
}
window.addEventListener('resize', fitStage);

/** Run one batch of game events: sounds, announcements, repaint, and the game-over turn. */
function act(events) {
  if (!events || events.length === 0) return;
  for (const event of events) playEvent(event);
  if (events.includes('wrong')) {
    const tray = document.getElementById('tray');
    tray.classList.remove('shake');
    void tray.offsetWidth; // restart the animation
    tray.classList.add('shake');
  }
  notePlaced(game.placed.length > 0 ? game.placed[game.placed.length - 1] : -1);
  renderPlay(game);
  announce(game.message);
  if (events.includes('gameover')) endGame();
}

function startGame() {
  unlockAudio();
  game = createGame(rng);
  paused = false;
  show('play');
  renderPlay(game);
  announce(`Word Sprout. Grow the seed word ${game.current} one letter at a time.`);
}

function endGame() {
  if (game.score > best) {
    best = game.score;
    saveBest();
  }
  renderOver(game, best);
  show('over');
  announce(`Game over. Score ${game.score}. Best ${best}.`);
}

function setPaused(value) {
  if (screen !== 'play' && screen !== 'paused') return;
  paused = value;
  show(paused ? 'paused' : 'play');
  if (!paused && game) renderPlay(game);
  announce(paused ? 'Paused.' : 'Playing.');
}

function doAction(events) {
  act(events);
}

function onKey(event) {
  if (screen === 'title' || screen === 'over') {
    if (event.kind === 'enter' || event.kind === 'space') startGame();
    return;
  }
  if (screen === 'paused') {
    if (event.kind === 'pause' || event.kind === 'escape' || event.kind === 'enter') setPaused(false);
    return;
  }
  // screen === 'play'
  if (event.kind === 'pause') { setPaused(true); return; }
  if (!game || game.phase === PHASE_OVER) return;
  if (event.kind === 'digit') doAction(pickOffer(game, event.index));
  else if (event.kind === 'letter') doAction(typeLetter(game, event.ch));
  else if (event.kind === 'enter') doAction(submit(game, rng));
  else if (event.kind === 'backspace') doAction(backspace(game));
  else if (event.kind === 'escape') doAction(returnTile(game));
  else if (event.kind === 'hint') doAction(useHint(game));
}

function onClick(event) {
  const target = event.target.closest('[data-cmd],[data-pick],[data-tile-id],[data-placed-id],[data-key]');
  if (!target) return;
  unlockAudio();
  if (target.dataset.cmd === 'start') { startGame(); return; }
  if (target.dataset.cmd === 'pause') { setPaused(screen !== 'paused'); return; }
  if (screen !== 'play' || !game || game.phase === PHASE_OVER) return;
  if (target.dataset.pick !== undefined) doAction(pickOffer(game, Number(target.dataset.pick)));
  else if (target.dataset.tileId !== undefined) doAction(placeTileById(game, Number(target.dataset.tileId)));
  else if (target.dataset.placedId !== undefined) doAction(unplaceTile(game, Number(target.dataset.placedId)));
  else if (target.dataset.key !== undefined) doAction(typeLetter(game, target.dataset.key));
  else if (target.dataset.cmd === 'submit') doAction(submit(game, rng));
  else if (target.dataset.cmd === 'backspace') doAction(backspace(game));
  else if (target.dataset.cmd === 'return') doAction(returnTile(game));
  else if (target.dataset.cmd === 'hint') doAction(useHint(game));
}

function runGame() {
  initRenderer();
  document.getElementById('title-best').textContent = String(best);
  createInput(onKey);
  stage.addEventListener('click', onClick);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === 'play') setPaused(true);
  });
  show('title');
  fitStage();
  announce('Word Sprout. Grow a word one letter at a time. Press Enter to start.');

  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    if (screen === 'play' && !paused && game && game.phase !== PHASE_OVER) {
      const events = tick(game, dt, rng);
      if (events.length > 0) act(events);
      else renderTimer(game);
    }
  }
  requestAnimationFrame(frame);
}

function runShot(name) {
  document.body.classList.add('shot-mode');
  initRenderer();
  if (name === 'play') {
    game = playScene();
    show('play');
    renderPlay(game);
  } else if (name === 'end') {
    game = endScene();
    renderOver(game, Math.max(best, game.score));
    show('over');
  } else {
    document.getElementById('title-best').textContent = '4310';
    show('title');
  }
  fitStage();
  let painted = 0;
  function paint() {
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

if (shot) runShot(shot);
else runGame();
