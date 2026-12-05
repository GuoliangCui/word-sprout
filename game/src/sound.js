// Tiny WebAudio bleeps, synthesised in code (no sound files, so the game stays fully offline).
// Everything is guarded: no audio context, no sound, and the game never notices.

let context = null;

function tone(freq, at, dur, type = 'sine', gain = 0.05) {
  if (!context) return;
  const osc = context.createOscillator();
  const amp = context.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, context.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + at + dur);
  osc.connect(amp).connect(context.destination);
  osc.start(context.currentTime + at);
  osc.stop(context.currentTime + at + dur);
}

/** Call from a user gesture; safe to call again and again. */
export function unlockAudio() {
  try {
    if (!context) context = new (window.AudioContext || window.webkitAudioContext)();
    if (context.state === 'suspended') context.resume();
  } catch {
    context = null;
  }
}

/** Play the little jingle for a game event name (from game.js). */
export function playEvent(event) {
  if (!context) return;
  try {
    if (event === 'pick') tone(660, 0, 0.08, 'triangle');
    else if (event === 'place') tone(520, 0, 0.05, 'triangle', 0.03);
    else if (event === 'grow') {
      tone(523, 0, 0.09, 'triangle');
      tone(659, 0.07, 0.09, 'triangle');
      tone(784, 0.14, 0.14, 'triangle');
    } else if (event === 'bloom') {
      tone(523, 0, 0.1, 'triangle');
      tone(659, 0.08, 0.1, 'triangle');
      tone(784, 0.16, 0.1, 'triangle');
      tone(1046, 0.24, 0.2, 'triangle');
    } else if (event === 'wrong') tone(160, 0, 0.18, 'sawtooth', 0.04);
    else if (event === 'timeout') {
      tone(392, 0, 0.12, 'triangle');
      tone(330, 0.12, 0.2, 'triangle');
    } else if (event === 'gameover') {
      tone(392, 0, 0.15, 'triangle');
      tone(330, 0.15, 0.15, 'triangle');
      tone(262, 0.3, 0.3, 'triangle');
    } else if (event === 'hint') tone(880, 0, 0.1, 'sine', 0.04);
  } catch {
    // Sound is decoration; a failure here must never break the game.
  }
}
