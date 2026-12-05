# Word Sprout 🌱

[![make.fun · build a word game](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/GuoliangCui/word-sprout/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/GuoliangCui/word-sprout/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**The word game where words grow.** Plant a tiny seed word, then add one letter at a
time — rearranging *all* the letters into a longer word, again and again, before the
sun runs out.

```
TEA → SEAT → RATES → REPAST → PLASTER → PLANTERS → TRIPLANES
```

## How to play

1. **Pick a sprout tile.** Each step offers three new letters; one of them joins your word.
2. **Rearrange every tile** into a real word and press **Enter**. The word grows by one
   letter and becomes a new leaf on your vine.
3. **Beat the sun timer.** A word that isn't in the dictionary costs 5 seconds; an empty
   timer costs a leaf. Lose 3 leaves and the vine withers — game over.
4. **Beware decoy tiles.** On longer words, one of the three tiles may grow nothing at
   all. You can return one picked tile per step (**Esc**) and choose again.
5. **Blooms.** When a word can grow no further it blooms for bonus points
   (25 × its length), and a fresh seed is planted. How big can your garden get?

Scoring: a grown word earns `length² × 5` points, plus 2 points per second left on the
clock, plus a streak bonus of 10 points per consecutive clean grow. A hint reveals a
word your tiles can spell, for 30 points (3 hints per game).

### Controls

| Keys | Action |
| --- | --- |
| `1` `2` `3` or click | pick a sprout tile |
| `A`–`Z` or click tiles / on-screen keys | arrange the word |
| `Enter` | grow (submit the word) |
| `Backspace` | take the last letter back |
| `Esc` | return the picked tile (once per step) |
| `H` | hint (−30 points) |
| `P` | pause |

Everything also works with the mouse: click tiles, letters and buttons.

## Design notes

- **The twist is the whole game.** Most word games ask you to guess or to find words in
  a soup of letters. Word Sprout is built on one mechanic — *grow a word by exactly one
  letter, using every letter you already have* — which turns each step into a small
  anagram puzzle with a guaranteed relationship to the last: you are never starting
  from a blank page, you are always one letter away from somewhere new.
- **A dictionary built for chains.** The ~5,500-word dictionary (`game/src/words.js`)
  is indexed by sorted-letter signature, so "what can this word grow into?" is a lookup,
  not a search. Seeds are only planted when their signature's longest chain is at least
  5 grows deep, so a fresh sprout always has somewhere to go. Words that dead-end are
  not failures — they bloom.
- **Fair decoys.** A decoy tile is never a trap you can't escape: the return-a-tile
  rule and the hint system (which honestly reports "no word grows from that tile")
  always leave a way out that costs time or points, never the run.
- **Pure rules, thin shell.** `game/src/game.js` is a DOM-free state machine — every
  rule (offers, decoys, timer, strikes, blooms, scoring) lives there and is driven
  headlessly in tests. Rendering (`render.js`) is a pure function of that state, input
  (`input.js`) only translates keys, and sound (`sound.js`) is synthesised WebAudio —
  no assets, no network, no build step.

## Running it

The game is plain static files under `game/` — serve that folder with any static
server and open `index.html` in a desktop browser. With Node:

```
node serve.ts          # serves game/ on http://localhost:8080
```

`main.ts` is the hand-in program: it copies `game/` and `screenshots/` to the output
directory and writes `dossier.json` (via `vendor/makefun-game.ts`), exactly as the
competition's harness expects. `shots.json` lists the deterministic screenshot scenes
the game stages under `?shot=start|play|end&seed=1` (see `game/src/shots.js`); the
images in `screenshots/` are real renders of those scenes.

## Layout

```
game/index.html        the page: all three screens and all styling
game/src/words.js      the dictionary + letter-signature machinery
game/src/game.js       the rules as a pure state machine
game/src/render.js     state -> DOM painting (HUD, tiles, vine, keyboard)
game/src/input.js      keyboard events, normalised
game/src/sound.js      tiny synthesised sound effects
game/src/shots.js      the staged screenshot scenes
game/src/random.js     seeded RNG (mulberry32) for repeatable scenes
game/src/main.js       boot, screens, the clock loop, pointer routing
main.ts / serve.ts     hand-in program / local dev server (from the kit)
vendor/makefun-game.ts the competition's dossier builder (vendored, unmodified)
```

MIT licensed — see `LICENSE`.
