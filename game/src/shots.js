// The screenshot scenes behind ?shot=start|play|end. Each is a real state of the game, built
// from the showcase chain TEA -> SEAT -> RATES -> REPAST -> PLASTER -> PLANTERS -> TRIPLANES,
// and painted by the ordinary renderer, so a screenshot shows exactly what a player sees.

import { PHASE_ARRANGE, PHASE_OVER } from './game.js';

let nextId = 5000;

function makeRack(letters, usedLetters) {
  const used = [...usedLetters];
  return letters.split('').map((ch) => {
    const at = used.indexOf(ch);
    if (at >= 0) used.splice(at, 1);
    return { id: nextId++, ch, used: at >= 0 };
  });
}

function baseState() {
  return {
    vines: [], current: '', offers: [], picked: -1, rack: [], placed: [],
    phase: PHASE_ARRANGE, lives: 3, score: 0, streak: 0, bestStreak: 0,
    hintsLeft: 3, hintWord: '', canReturn: true, timeTotal: 30, timeLeft: 30,
    seedsPlanted: 1, wordsGrown: 0, lastGain: 0, shakeCount: 0,
    message: '', messageKind: 'info',
  };
}

/** Mid-game: REPAST on the vine, the L tile picked, P-L-A already placed toward PLASTER. */
export function playScene() {
  const state = baseState();
  state.vines = [['TEA', 'SEAT', 'RATES', 'REPAST']];
  state.current = 'REPAST';
  state.offers = [
    { letter: 'L', real: true },
    { letter: 'C', real: true },
    { letter: 'S', real: true },
  ];
  state.picked = 0;
  state.rack = makeRack('REPASTL', 'PLA');
  const byLetter = (ch) => state.rack.find((t) => t.ch === ch && t.used);
  state.placed = [byLetter('P').id, byLetter('L').id, byLetter('A').id];
  state.score = 1240;
  state.streak = 4;
  state.bestStreak = 4;
  state.hintsLeft = 2;
  state.wordsGrown = 3;
  state.timeTotal = 39;
  state.timeLeft = 26;
  state.message = 'Spell a word that uses every tile, then press Enter.';
  return state;
}

/** The end: one long vine, fully grown to TRIPLANES, then withered on the next seed. */
export function endScene() {
  const state = baseState();
  state.vines = [['TEA', 'SEAT', 'RATES', 'REPAST', 'PLASTER', 'PLANTERS', 'TRIPLANES']];
  state.current = 'TRIPLANES';
  state.phase = PHASE_OVER;
  state.offers = [];
  state.lives = 0;
  state.score = 4310;
  state.bestStreak = 6;
  state.hintsLeft = 1;
  state.wordsGrown = 6;
  state.timeLeft = 0;
  return state;
}
