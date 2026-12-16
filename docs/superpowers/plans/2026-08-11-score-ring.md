# Anel de Pontuação Circular Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a circular "progress ring" next to the result screen's heading, filled proportionally to the quiz score (X/10) and colored red/orange/yellow/green depending on the score band.

**Architecture:** Purely additive to the existing 5-file structure. `index.html` gains a static SVG shell (two `<circle>`s + a `<text>`) wrapped with the existing `#result-heading` in a new flex row. `styles.css` gains the ring's static geometry/typography rules plus two new color variables. `app.js` gains the only dynamic piece: a small pure function that maps score → color, and a render function that sets the SVG's `stroke-dasharray`/`stroke-dashoffset`/`stroke`/text content, called once from `finishQuiz()`. No changes to `quiz-logic.js`, `quiz-data.js`, or the score calculation itself.

**Tech Stack:** Same as the base project — vanilla HTML/CSS/JS, no build step, no charting library. Progress ring is a standard two-circle SVG `stroke-dasharray` technique, no dependency.

## Global Constraints

- No changes to `quiz-logic.js` or `tests/quiz-logic.test.js` — `node tests/quiz-logic.test.js` must still pass unmodified after this plan.
- No changes to `quiz-data.js`, result-band messages, or score calculation.
- Color bands are by absolute score (quiz is always 10 questions): 0–2 → `var(--color-incorrect)`, 3–5 → `var(--color-orange)` (new var `#F2994A`), 6–8 → `var(--color-yellow)` (new var `#F2C94C`), 9–10 → `var(--color-correct)`.
- The ring's SVG is `aria-hidden="true"` — the score is already announced via the adjacent `#result-heading` text, so the ring must not be independently exposed to assistive tech.
- Ring diameter is 64px on mobile, 72px at the existing `min-width: 640px` breakpoint (no new breakpoint).
- The fill animates via `transition` on `stroke-dashoffset`/`stroke`, and must be silenced under the existing `@media (prefers-reduced-motion: reduce)` block alongside `.screen`, `.feedback-panel`, `.quiz-progress-bar`, `.btn`.
- Existing `#result-heading` id, its text content logic (`Você acertou X de 10!`), and `.result-text`/`band.icon` rendering are unchanged — only its wrapper markup changes.

---

### Task 1: Ring markup and static styling

**Files:**
- Modify: `index.html:66-70`
- Modify: `styles.css:1-18` (new color variables), `styles.css` (new rules near `.result-text`/media queries)

**Interfaces:**
- Consumes: nothing.
- Produces: DOM elements `#score-ring-fg` (the `<circle>` Task 2 animates) and `#score-ring-label` (the `<text>` Task 2 fills with `"X/10"`) — Task 2 looks these up by id and relies on no other markup shape.

- [ ] **Step 1: Wrap `#result-heading` with the ring SVG in `index.html`**

Replace:
```html
    <section id="screen-result" class="screen" hidden aria-labelledby="result-heading" tabindex="-1">
      <h2 id="result-heading"></h2>
      <div id="result-text" class="result-text"></div>
      <button id="btn-continue" class="btn btn-primary btn-fixed-bottom" type="button">Continuar</button>
    </section>
```
With:
```html
    <section id="screen-result" class="screen" hidden aria-labelledby="result-heading" tabindex="-1">
      <div class="result-score">
        <svg class="score-ring" viewBox="0 0 80 80" aria-hidden="true" focusable="false">
          <circle class="score-ring-track" cx="40" cy="40" r="34" />
          <circle id="score-ring-fg" class="score-ring-fg" cx="40" cy="40" r="34" transform="rotate(-90 40 40)" />
          <text id="score-ring-label" class="score-ring-label" x="40" y="40">0/10</text>
        </svg>
        <h2 id="result-heading"></h2>
      </div>
      <div id="result-text" class="result-text"></div>
      <button id="btn-continue" class="btn btn-primary btn-fixed-bottom" type="button">Continuar</button>
    </section>
```

- [ ] **Step 2: Add the two new color variables in `styles.css`**

Replace:
```css
  --color-correct: #2E9E5B;
  --color-incorrect: #D94848;
```
With:
```css
  --color-correct: #2E9E5B;
  --color-incorrect: #D94848;
  --color-orange: #F2994A;
  --color-yellow: #F2C94C;
```

- [ ] **Step 3: Add the ring layout/geometry rules in `styles.css`**

Insert this new block right after the `.result-text p` rule (`color: var(--color-text);`) and before `.highlight-name`:
```css
.result-score {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.score-ring {
  width: 64px;
  height: 64px;
  flex-shrink: 0;
}

.score-ring-track {
  fill: none;
  stroke: var(--color-border);
  stroke-width: 8;
}

.score-ring-fg {
  fill: none;
  stroke-width: 8;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.6s ease, stroke 0.3s ease;
}

.score-ring-label {
  text-anchor: middle;
  dominant-baseline: central;
  font: 700 15px var(--font-body);
  fill: var(--color-primary-dark);
}
```

`#result-heading` keeps rendering through the existing `.screen h1, .screen h2` rule (unchanged) — it's now just nested one level deeper, inside `.result-score` instead of directly inside `.screen`.

- [ ] **Step 4: Bump ring size at the existing desktop breakpoint**

Replace:
```css
@media (min-width: 640px) {
  .screen h1,
  .screen h2 {
    font-size: 26px;
  }

  .btn-fixed-bottom {
    bottom: 48px;
  }
}
```
With:
```css
@media (min-width: 640px) {
  .screen h1,
  .screen h2 {
    font-size: 26px;
  }

  .btn-fixed-bottom {
    bottom: 48px;
  }

  .score-ring {
    width: 72px;
    height: 72px;
  }
}
```

- [ ] **Step 5: Silence the ring's fill animation under reduced motion**

Replace:
```css
@media (prefers-reduced-motion: reduce) {
  .screen,
  .feedback-panel,
  .quiz-progress-bar,
  .btn {
    transition: none !important;
  }
}
```
With:
```css
@media (prefers-reduced-motion: reduce) {
  .screen,
  .feedback-panel,
  .quiz-progress-bar,
  .btn,
  .score-ring-fg {
    transition: none !important;
  }
}
```

- [ ] **Step 6: Manual check — verify the ring shell renders and rotates correctly before wiring JS**

Open `index.html` in a browser (e.g. `python -m http.server` from the project root, then visit it). Open devtools console and run:
```js
document.getElementById("screen-result").hidden = false;
const fg = document.getElementById("score-ring-fg");
fg.style.stroke = "red";
fg.style.strokeDasharray = "213.63";
fg.style.strokeDashoffset = "53.4";
```
Expected: a circle appears next to the (currently empty) `#result-heading`, with a light-gray full-circle track and a red arc covering roughly the top three-quarters of the ring, starting at 12 o'clock and going clockwise, with rounded ends. Confirm the layout doesn't overlap or clip at a ~375px mobile viewport width. Then reload the page (this resets the manual devtools state — nothing was persisted, since Task 2 hasn't wired real logic yet).

- [ ] **Step 7: Commit**

```bash
git add index.html styles.css
git commit -m "Add score ring markup and styling to result screen"
```

---

### Task 2: Wire score → ring fill/color/label in `app.js`

**Files:**
- Modify: `app.js` (add `els.scoreRingFg`/`els.scoreRingLabel`, add `SCORE_RING_RADIUS`/`SCORE_RING_CIRCUMFERENCE`/`getScoreRingColor`/`renderScoreRing`, update `finishQuiz()`)

**Interfaces:**
- Consumes: `#score-ring-fg`, `#score-ring-label` (Task 1).
- Produces: `getScoreRingColor(score)` (returns a `var(--color-*)` string) and `renderScoreRing(score, total)` (sets the ring's dasharray/dashoffset/stroke/label) — no other task calls these; `finishQuiz()` is the only caller, in this same task.

- [ ] **Step 1: Register the two new elements in `els`**

Replace:
```js
  resultHeading: document.getElementById("result-heading"),
  resultText: document.getElementById("result-text"),
```
With:
```js
  resultHeading: document.getElementById("result-heading"),
  resultText: document.getElementById("result-text"),
  scoreRingFg: document.getElementById("score-ring-fg"),
  scoreRingLabel: document.getElementById("score-ring-label"),
```

- [ ] **Step 2: Add the ring constants and helper functions**

Insert this right after the `ICONS` object's closing `};` (before `function createIcon(name) {`):
```js
const SCORE_RING_RADIUS = 34;
const SCORE_RING_CIRCUMFERENCE = 2 * Math.PI * SCORE_RING_RADIUS;

function getScoreRingColor(score) {
  if (score <= 2) return "var(--color-incorrect)";
  if (score <= 5) return "var(--color-orange)";
  if (score <= 8) return "var(--color-yellow)";
  return "var(--color-correct)";
}

function renderScoreRing(score, total) {
  const fraction = score / total;
  const offset = SCORE_RING_CIRCUMFERENCE * (1 - fraction);
  els.scoreRingFg.style.strokeDasharray = `${SCORE_RING_CIRCUMFERENCE}`;
  els.scoreRingFg.style.strokeDashoffset = `${offset}`;
  els.scoreRingFg.style.stroke = getScoreRingColor(score);
  els.scoreRingLabel.textContent = `${score}/${total}`;
}
```

- [ ] **Step 3: Call `renderScoreRing` from `finishQuiz()`**

Replace:
```js
  els.resultHeading.textContent = `Você acertou ${state.score} de ${QUIZ_DATA.questions.length}!`;
  renderParagraphs(els.resultText, band.message, band.icon);
```
With:
```js
  els.resultHeading.textContent = `Você acertou ${state.score} de ${QUIZ_DATA.questions.length}!`;
  renderScoreRing(state.score, QUIZ_DATA.questions.length);
  renderParagraphs(els.resultText, band.message, band.icon);
```

- [ ] **Step 4: Manual check — all four color bands**

Serve the project locally and play through the quiz four times, landing on each color band (answer key: all questions "Falso" except question 8 "Verdadeiro" gives 10/10 — see `docs/superpowers/specs/2026-08-07-quiz-viva-sem-varizes-design.md` for adjusting individual answers to hit other scores):

| Target score | Expected ring color | Expected label |
|---|---|---|
| 2 | red (`--color-incorrect`) | `2/10` |
| 5 | orange (`--color-orange`) | `5/10` |
| 8 | yellow (`--color-yellow`) | `8/10` |
| 10 | green (`--color-correct`) | `10/10` |

For each: confirm the ring visibly fills to the matching fraction (e.g. 8/10 fills 80% of the circle), the label inside the ring matches the table, and the fill animates in smoothly (not a hard jump) when the result screen appears. Confirm the ring and heading text sit side by side without overlapping at a ~375px mobile viewport, and that toggling `prefers-reduced-motion: reduce` in devtools (Rendering tab → Emulate CSS media feature) makes the ring appear already filled with no animation.

- [ ] **Step 5: Regression-check the automated logic tests**

Run: `node tests/quiz-logic.test.js`
Expected: `All quiz-logic tests passed.` (this task doesn't touch `quiz-logic.js`, this is a regression check).

- [ ] **Step 6: Commit**

```bash
git add app.js
git commit -m "Fill and color the score ring based on quiz results"
```

---

### Task 3: End-to-end QA pass

**Files:** none (verification only — fix forward in whichever file if something's wrong, then re-run this task's checks).

- [ ] **Step 1: Regression-check the automated logic tests**

Run: `node tests/quiz-logic.test.js`
Expected: `All quiz-logic tests passed.`

- [ ] **Step 2: Full playthrough at mobile width (~375px)**

Play the quiz once end to end. Confirm: the ring appears only on the result screen (not on intro/question/CTA screens), fills to the correct fraction and color for the final score, the "X/10" label is legible against the ring's fill color, `#result-heading` text still reads "Você acertou X de 10!" unchanged, and the existing band icon (trophy/thumbs-up/lightbulb) in `#result-text`'s first paragraph is still present and unaffected.

- [ ] **Step 3: Desktop breakpoint check**

Resize the browser to ≥640px width and reload the result screen (replay the quiz or re-run `renderScoreRing` via devtools console: `renderScoreRing(8, 10)`). Confirm the ring renders at 72px instead of 64px, still aligned with the heading text, no layout break.

- [ ] **Step 4: Final commit**

If Steps 1–3 all pass with no fixes needed, there's nothing to commit. If any fix was required during this task, stage and commit it with a message describing the specific bug fixed (not "QA fixes").
