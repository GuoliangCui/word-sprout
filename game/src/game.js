// Word Sprout's rules, as a pure state machine: no DOM, no timers of its own, every random
// choice through the injected rng, so the whole game can be driven headlessly in a test.
//
// The loop: a seed word is planted. Each step offers three sprout tiles; the player picks one,
// and must then spell a dictionary word that uses the current word's letters plus that tile --
// the word grows by one letter. A wrong word costs time, an empty clock costs a leaf (a life),
// and three lost leaves end the game. When a word cannot grow any further it blooms: a bonus,
// and a fresh seed is planted.

import { extensionsOf, isWord, seedGroups, signature, wordsForLetters } from './words.js';

export const PHASE_CHOOSE = 'choose';
export const PHASE_ARRANGE = 'arrange';
export const PHASE_OVER = 'over';

export const START_LIVES = 3;
export const START_HINTS = 3;
export const HINT_COST = 30;
export const WRONG_PENALTY_SECONDS = 5;
export const BLOOM_BONUS_PER_LETTER = 25;

/** Seconds on the clock for a step that grows a word to `targetLength` letters. */
export function stepSeconds(targetLength) {
  return Math.max(20, 48 - 3 * (targetLength - 4));
}

let nextTileId = 1;

function makeTiles(letters) {
  return letters.split('').map((ch) => ({ id: nextTileId++, ch, used: false }));
}

function shuffled(items, rng) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** A fresh game: plant the first seed and offer its first sprout tiles. */
export function createGame(rng) {
  const state = {
    vines: [],
    current: '',
    offers: [],
    picked: -1,
    rack: [],
    placed: [],
    phase: PHASE_CHOOSE,
    lives: START_LIVES,
    score: 0,
    streak: 0,
    bestStreak: 0,
    hintsLeft: START_HINTS,
    hintWord: '',
    canReturn: true,
    timeTotal: 1,
    timeLeft: 1,
    seedsPlanted: 0,
    wordsGrown: 0,
    lastGain: 0,
    shakeCount: 0,
    message: '',
    messageKind: 'info',
  };
  plantSeed(state, rng);
  return state;
}

function plantSeed(state, rng) {
  const length = state.seedsPlanted === 0 ? 3 : 3 + Math.floor(rng() * 2);
  const groups = seedGroups(length, 5).length > 0 ? seedGroups(length, 5) : seedGroups(3, 3);
  const group = groups[Math.floor(rng() * groups.length)];
  const seed = group[Math.floor(rng() * group.length)];
  state.vines.push([seed]);
  state.current = seed;
  state.seedsPlanted += 1;
  state.message = `A new seed sprouts: ${seed}. Grow it one letter at a time!`;
  state.messageKind = 'good';
  offerTiles(state, rng);
}

/** (Re)build the three sprout-tile offers for the current word. */
export function offerTiles(state, rng) {
  const real = [...extensionsOf(state.current).keys()];
  const offers = shuffled(real, rng).slice(0, 3).map((letter) => ({ letter, real: true }));
  // Fill the row to three with decoy tiles: letters that grow nothing. From six letters up,
  // a decoy can also replace a real tile, so reading the offers starts to matter.
  const decoysWanted = state.current.length >= 6 && offers.length === 3 ? 1 : 0;
  if (decoysWanted > 0) offers[2] = { letter: decoyLetter(state, offers, rng), real: false };
  while (offers.length < 3) offers.push({ letter: decoyLetter(state, offers, rng), real: false });
  state.offers = shuffled(offers, rng);
  state.picked = -1;
  state.rack = [];
  state.placed = [];
  state.hintWord = '';
  state.canReturn = true;
  state.phase = PHASE_CHOOSE;
  state.timeTotal = stepSeconds(state.current.length + 1);
  state.timeLeft = state.timeTotal;
}

function decoyLetter(state, offers, rng) {
  const real = extensionsOf(state.current);
  const taken = new Set(offers.map((offer) => offer.letter));
  const pool = [];
  for (let code = 65; code <= 90; code += 1) {
    const letter = String.fromCharCode(code);
    if (!real.has(letter) && !taken.has(letter)) pool.push(letter);
  }
  return pool[Math.floor(rng() * pool.length)];
}

/** Pick sprout tile `index` (0-2): its letter joins the rack and arranging begins. */
export function pickOffer(state, index) {
  if (state.phase !== PHASE_CHOOSE || index < 0 || index >= state.offers.length) return [];
  state.picked = index;
  state.rack = makeTiles(state.current + state.offers[index].letter);
  state.placed = [];
  state.phase = PHASE_ARRANGE;
  state.message = 'Spell a word that uses every tile, then press Enter.';
  state.messageKind = 'info';
  return ['pick'];
}

/** Put the picked tile back and choose again. Allowed once per step. */
export function returnTile(state) {
  if (state.phase !== PHASE_ARRANGE || !state.canReturn) return [];
  state.canReturn = false;
  state.picked = -1;
  state.rack = [];
  state.placed = [];
  state.hintWord = '';
  state.phase = PHASE_CHOOSE;
  state.message = 'Tile returned. Pick another sprout tile.';
  state.messageKind = 'info';
  return ['return'];
}

function placeTile(state, tile) {
  tile.used = true;
  state.placed.push(tile.id);
}

/** Place the rack tile with this id (a click on a rack tile). */
export function placeTileById(state, id) {
  if (state.phase !== PHASE_ARRANGE) return [];
  const tile = state.rack.find((t) => t.id === id && !t.used);
  if (!tile) return [];
  placeTile(state, tile);
  return ['place'];
}

/** Place the first free rack tile showing `letter` (a key press or keyboard click). */
export function typeLetter(state, letter) {
  if (state.phase !== PHASE_ARRANGE) return [];
  const tile = state.rack.find((t) => !t.used && t.ch === letter.toUpperCase());
  if (!tile) return [];
  placeTile(state, tile);
  return ['place'];
}

/** Send a placed tile back to the rack (a click on a placed tile). */
export function unplaceTile(state, id) {
  if (state.phase !== PHASE_ARRANGE) return [];
  const at = state.placed.indexOf(id);
  if (at === -1) return [];
  state.placed.splice(at, 1);
  const tile = state.rack.find((t) => t.id === id);
  if (tile) tile.used = false;
  return ['place'];
}

/** Remove the last placed tile (Backspace). */
export function backspace(state) {
  if (state.phase !== PHASE_ARRANGE || state.placed.length === 0) return [];
  return unplaceTile(state, state.placed[state.placed.length - 1]);
}

/** The word the placed tiles currently spell, in order. */
export function placedWord(state) {
  return state.placed.map((id) => state.rack.find((t) => t.id === id).ch).join('');
}

/** Try to grow: the placed tiles must use the whole rack and spell a dictionary word. */
export function submit(state, rng) {
  if (state.phase !== PHASE_ARRANGE) return [];
  if (state.placed.length < state.rack.length) {
    state.message = `Use every tile: ${state.rack.length - state.placed.length} still in the rack.`;
    state.messageKind = 'info';
    return ['nudge'];
  }
  const word = placedWord(state);
  if (!isWord(word)) {
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_PENALTY_SECONDS);
    state.shakeCount += 1;
    state.message = `${word} is not in the garden dictionary. -${WRONG_PENALTY_SECONDS} seconds.`;
    state.messageKind = 'bad';
    return state.timeLeft <= 0 ? ['wrong', ...loseLeaf(state, rng)] : ['wrong'];
  }
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  const timeBonus = Math.ceil(state.timeLeft) * 2;
  const streakBonus = (state.streak - 1) * 10;
  const gain = word.length * word.length * 5 + timeBonus + streakBonus;
  state.score += gain;
  state.lastGain = gain;
  state.wordsGrown += 1;
  state.vines[state.vines.length - 1].push(word);
  state.current = word;
  state.message = `${word}! +${gain} points.`;
  state.messageKind = 'good';
  if (extensionsOf(word).size === 0) {
    const bonus = word.length * BLOOM_BONUS_PER_LETTER;
    state.score += bonus;
    plantSeed(state, rng);
    state.message = `${word} bloomed, fully grown! +${gain + bonus} points. A new seed sprouts below.`;
    state.messageKind = 'good';
    return ['grow', 'bloom'];
  }
  offerTiles(state, rng);
  state.message = `${word}! +${gain} points. Grow it again!`;
  return ['grow'];
}

/** Reveal a word the current rack can spell. Costs points and one hint. */
export function useHint(state) {
  if (state.phase !== PHASE_ARRANGE || state.hintsLeft <= 0 || state.hintWord) return [];
  const letters = state.rack.map((t) => t.ch).join('');
  const options = wordsForLetters(letters);
  if (options.length === 0) {
    state.message = 'No word grows from that tile. Return it (Esc) and pick another.';
    state.messageKind = 'bad';
    return ['nudge'];
  }
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - HINT_COST);
  state.hintWord = options[0];
  state.message = `Hint: ${state.hintWord} uses every tile.`;
  state.messageKind = 'info';
  return ['hint'];
}

function loseLeaf(state, rng) {
  state.lives -= 1;
  state.streak = 0;
  if (state.lives <= 0) {
    state.phase = PHASE_OVER;
    state.message = 'The vine has withered. Game over.';
    state.messageKind = 'bad';
    return ['gameover'];
  }
  state.message = `Time! A leaf falls. ${state.lives} ${state.lives === 1 ? 'leaf' : 'leaves'} left.`;
  state.messageKind = 'bad';
  offerTiles(state, rng);
  return ['timeout'];
}

/** Advance the step clock; the only way time passes in the machine. */
export function tick(state, dt, rng) {
  if (state.phase !== PHASE_CHOOSE && state.phase !== PHASE_ARRANGE) return [];
  state.timeLeft -= dt;
  if (state.timeLeft > 0) return [];
  state.timeLeft = 0;
  return loseLeaf(state, rng);
}

/** The longest word anywhere on the vine, for the summary screen. */
export function longestWord(state) {
  let best = '';
  for (const vine of state.vines) {
    for (const word of vine) if (word.length > best.length) best = word;
  }
  return best;
}

/** The rack's letter signature, exposed for tests and the hint check. */
export function rackSignature(state) {
  return signature(state.rack.map((t) => t.ch).join(''));
}
