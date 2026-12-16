# Quiz Visual Redesign ("Clean e médico-premium") Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the already-functional quiz (built per `docs/superpowers/plans/2026-08-07-quiz-viva-sem-varizes.md`) a visual refresh — new typography, an off-white "editorial" layout inspired by manual.com.br's quiz, left-aligned answer cards, and smooth screen/feedback transitions — without touching content, scoring logic, or existing element IDs.

**Architecture:** Purely additive/visual layer on top of the existing 5-file structure. `quiz-data.js` and `quiz-logic.js` are untouched. `index.html` gains a Google Fonts link, a new eyebrow element, and inner markup for the answer buttons (same IDs, same click behavior). `app.js` gains a small `revealWithAnimation` helper reused for both the feedback panel and screen transitions, plus one new element reference for the eyebrow. `styles.css` is substantially reworked.

**Tech Stack:** Same as the base plan — vanilla HTML/CSS/JS, no build step. One new external dependency: Google Fonts (`fonts.googleapis.com`/`fonts.gstatic.com`), loaded via `<link>` tags — the project's first and only external network dependency, explicitly approved for this redesign.

## Global Constraints

- No changes to `quiz-data.js` or `quiz-logic.js` (content and scoring are out of scope).
- No changes to existing element IDs in `index.html` — only new elements and new inner markup inside existing buttons may be added.
- No changes to `tests/quiz-logic.test.js` — it must still pass unmodified after this plan.
- Visual direction: off-white background (`#FAF8F4`), Plus Jakarta Sans typography (Google Fonts), no more "floating white card" — content flows on the page with a fixed thin full-width progress bar at the very top of the viewport.
- Answer options ("Verdadeiro"/"Falso") become left-aligned cards with a circular radio-style indicator, replacing the centered pill buttons.
- All new transitions/animations must be wrapped so `@media (prefers-reduced-motion: reduce)` disables them.
- Score calculation, result bands, and the WhatsApp CTA link must behave identically to before this plan — this is a visual-only change, verified by regression checks in the final task.

---

### Task 1: Foundation — fonts, palette, off-white layout, fixed progress bar

**Files:**
- Modify: `index.html` (add Google Fonts links in `<head>`)
- Modify: `styles.css` (root tokens, body font, `.quiz-app`/`.quiz-header` spacing, progress bar fixed positioning, flatten `.screen` card look, update the `640px` media query)

**Interfaces:**
- Consumes: nothing new.
- Produces: updated CSS custom properties (`--color-bg: #FAF8F4`, `--font-body`, `--color-border`, `--radius-card`, `--progress-height`) that later tasks in this plan will use.

- [ ] **Step 1: Add Google Fonts links to `index.html`**

Replace:
```html
  <meta name="twitter:card" content="summary" />
  <link rel="stylesheet" href="styles.css" />
```
With:
```html
  <meta name="twitter:card" content="summary" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css" />
```

- [ ] **Step 2: Update root tokens in `styles.css`**

Replace:
```css
:root {
  --color-primary: #2554A5;
  --color-primary-dark: #1B3E80;
  --color-accent: #E85D4E;
  --color-bg: #F5F7FA;
  --color-surface: #FFFFFF;
  --color-text: #1F2937;
  --color-text-muted: #5B6472;
  --color-correct: #2E9E5B;
  --color-incorrect: #D94848;
  --radius: 16px;
  --radius-pill: 999px;
  --shadow-card: 0 8px 24px rgba(31, 41, 55, 0.08);
}
```
With:
```css
:root {
  --color-primary: #2554A5;
  --color-primary-dark: #1B3E80;
  --color-accent: #E85D4E;
  --color-bg: #FAF8F4;
  --color-surface: #FFFFFF;
  --color-text: #1F2937;
  --color-text-muted: #6B7280;
  --color-border: #E5E1D8;
  --color-correct: #2E9E5B;
  --color-incorrect: #D94848;
  --radius: 16px;
  --radius-pill: 999px;
  --radius-card: 12px;
  --shadow-card: 0 1px 3px rgba(31, 41, 55, 0.06), 0 8px 24px rgba(31, 41, 55, 0.05);
  --font-body: "Plus Jakarta Sans", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
  --progress-height: 3px;
}
```

- [ ] **Step 3: Update `body` font**

Replace:
```css
body {
  margin: 0;
  font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif;
  background: var(--color-bg);
  color: var(--color-text);
  line-height: 1.5;
}
```
With:
```css
body {
  margin: 0;
  font-family: var(--font-body);
  background: var(--color-bg);
  color: var(--color-text);
  line-height: 1.5;
}
```

- [ ] **Step 4: Update `.quiz-app` / `.quiz-header` spacing**

Replace:
```css
.quiz-app {
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  padding: 20px 20px 40px;
  display: flex;
  flex-direction: column;
}

.quiz-header {
  padding: 8px 0 20px;
}
```
With:
```css
.quiz-app {
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  padding: 32px 20px 40px;
  display: flex;
  flex-direction: column;
}

.quiz-header {
  padding: 0;
}
```

- [ ] **Step 5: Make the progress bar fixed and full-width; visually hide its text label**

Replace:
```css
.quiz-progress-track {
  background: #E2E8F0;
  border-radius: var(--radius-pill);
  height: 8px;
  overflow: hidden;
}

.quiz-progress-bar {
  background: var(--color-primary);
  height: 100%;
  width: 0%;
  transition: width 0.25s ease;
}

.quiz-progress-label {
  display: block;
  margin-top: 6px;
  font-size: 13px;
  color: var(--color-text-muted);
}
```
With:
```css
.quiz-progress-track {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--progress-height);
  background: var(--color-border);
  overflow: hidden;
  z-index: 10;
}

.quiz-progress-bar {
  background: linear-gradient(90deg, var(--color-primary), var(--color-primary-dark));
  height: 100%;
  width: 0%;
  transition: width 0.35s ease;
}

.quiz-progress-label {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

`.quiz-progress-label` is now visually hidden but still readable by screen readers (standard "sr-only" pattern) — its text is still set by `app.js` and remains the accessible progress announcement; the visual "Pergunta X de N" indicator moves to the new eyebrow element in Task 2.

- [ ] **Step 6: Flatten the `.screen` card look**

Replace:
```css
.screen {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow-card);
  padding: 28px 22px;
  flex: 1;
}
```
With:
```css
.screen {
  background: transparent;
  padding: 0;
  flex: 1;
}
```

- [ ] **Step 7: Update the desktop media query (remove now-obsolete `.screen` padding override)**

Replace:
```css
@media (min-width: 640px) {
  .quiz-app {
    padding-top: 48px;
  }

  .screen {
    padding: 40px 44px;
  }

  .screen h1,
  .screen h2 {
    font-size: 26px;
  }
}
```
With:
```css
@media (min-width: 640px) {
  .quiz-app {
    padding-top: 56px;
  }

  .screen h1,
  .screen h2 {
    font-size: 26px;
  }
}
```

- [ ] **Step 8: Manual visual check**

Serve the project over a local HTTP server (e.g. `python -m http.server` from the project root) and open `index.html`. Confirm: the page background is off-white/cream (not the old blue-gray), the intro screen's heading renders in a different, more geometric sans-serif (Plus Jakarta Sans — compare against system font by temporarily disabling the network in DevTools if unsure), there is no more white "floating card" behind the intro content, and a thin (~3px) colored bar sits fixed at the very top edge of the viewport (it will be empty/invisible on the intro screen since `#quiz-progress` still has the `hidden` attribute until the quiz starts — that's correct, unchanged from before). Click "Começar" and confirm the thin bar becomes visible at the very top and stays pinned there even if you scroll the page.

- [ ] **Step 9: Commit**

```bash
git add index.html styles.css
git commit -m "Add Google Fonts, off-white palette, and flattened fixed-progress layout"
```

---

### Task 2: Question screen — eyebrow label + left-aligned answer cards

**Files:**
- Modify: `index.html` (add `#question-eyebrow`, restructure answer button inner markup)
- Modify: `app.js` (add `els.questionEyebrow`, set its text in `renderQuestion`, remove the now-duplicated `total`/`current` computation)
- Modify: `styles.css` (add `.eyebrow`, restyle `.btn-answer` as a left-aligned card, add `.answer-radio`/`.answer-label`)

**Interfaces:**
- Consumes: `--color-border`, `--radius-card`, `--shadow-card`, `--font-body` (Task 1).
- Produces: `#question-eyebrow` element and `.eyebrow`/`.answer-radio`/`.answer-label` classes — nothing later depends on these beyond this task's own rendering.

- [ ] **Step 1: Add the eyebrow element in `index.html`**

Replace:
```html
    <section id="screen-question" class="screen" hidden aria-live="polite" aria-labelledby="question-text" tabindex="-1">
      <h2 id="question-text"></h2>
```
With:
```html
    <section id="screen-question" class="screen" hidden aria-live="polite" aria-labelledby="question-text" tabindex="-1">
      <p id="question-eyebrow" class="eyebrow"></p>
      <h2 id="question-text"></h2>
```

- [ ] **Step 2: Restructure the answer buttons' inner markup in `index.html`**

Replace:
```html
      <div class="answer-options">
        <button id="btn-answer-true" class="btn btn-answer" type="button">Verdadeiro</button>
        <button id="btn-answer-false" class="btn btn-answer" type="button">Falso</button>
      </div>
```
With:
```html
      <div class="answer-options">
        <button id="btn-answer-true" class="btn btn-answer" type="button">
          <span class="answer-radio" aria-hidden="true"></span>
          <span class="answer-label">Verdadeiro</span>
        </button>
        <button id="btn-answer-false" class="btn btn-answer" type="button">
          <span class="answer-radio" aria-hidden="true"></span>
          <span class="answer-label">Falso</span>
        </button>
      </div>
```

The buttons' IDs and their accessible names (still "Verdadeiro"/"Falso", since `aria-hidden="true"` removes only the decorative circle from the accessibility tree) are unchanged, so no click-handler logic in `app.js` needs to change.

- [ ] **Step 3: Add `els.questionEyebrow` in `app.js`**

Replace:
```js
  questionText: document.getElementById("question-text"),
```
With:
```js
  questionEyebrow: document.getElementById("question-eyebrow"),
  questionText: document.getElementById("question-text"),
```

- [ ] **Step 4: Set the eyebrow text and de-duplicate `total`/`current` in `renderQuestion`**

Replace the whole `renderQuestion` function:
```js
function renderQuestion() {
  const question = QUIZ_DATA.questions[state.currentQuestionIndex];

  els.questionText.textContent = question.text;
  els.feedbackPanel.hidden = true;
  els.feedbackPanel.classList.remove("is-correct", "is-incorrect");
  els.btnAnswerTrue.classList.remove("is-selected");
  els.btnAnswerFalse.classList.remove("is-selected");
  els.btnAnswerTrue.disabled = false;
  els.btnAnswerFalse.disabled = false;

  const total = QUIZ_DATA.questions.length;
  const current = state.currentQuestionIndex + 1;
  els.progressBar.style.width = `${(current / total) * 100}%`;
  els.progressLabel.textContent = `Pergunta ${current} de ${total}`;
}
```
With:
```js
function renderQuestion() {
  const question = QUIZ_DATA.questions[state.currentQuestionIndex];
  const total = QUIZ_DATA.questions.length;
  const current = state.currentQuestionIndex + 1;

  els.questionEyebrow.textContent = `Pergunta ${current} de ${total}`;
  els.questionText.textContent = question.text;
  els.feedbackPanel.hidden = true;
  els.feedbackPanel.classList.remove("is-correct", "is-incorrect");
  els.btnAnswerTrue.classList.remove("is-selected");
  els.btnAnswerFalse.classList.remove("is-selected");
  els.btnAnswerTrue.disabled = false;
  els.btnAnswerFalse.disabled = false;

  els.progressBar.style.width = `${(current / total) * 100}%`;
  els.progressLabel.textContent = `Pergunta ${current} de ${total}`;
}
```

Note the `const total`/`const current` declarations moved to the top of the function and are now computed once and reused — the old code computed them a second time further down; keeping two separate `const total = ...` declarations in the same function would be a duplicate-declaration syntax error, so this consolidation is required, not optional style.

- [ ] **Step 5: Add the eyebrow style in `styles.css`**

Insert this new rule right after the `.quiz-progress-label` rule (added in Task 1) and before `.screen`:
```css
.eyebrow {
  margin: 0 0 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}
```

- [ ] **Step 6: Restyle `.btn-answer` as a left-aligned card with a radio indicator**

Replace:
```css
.btn-answer {
  background: var(--color-bg);
  color: var(--color-primary-dark);
  border: 2px solid #DCE3EC;
}

.btn-answer:hover {
  border-color: var(--color-primary);
}

.btn-answer.is-selected {
  border-color: var(--color-primary);
  background: #E9F0FB;
}
```
With:
```css
.btn-answer {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 18px;
  background: var(--color-surface);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  text-align: left;
  box-shadow: var(--shadow-card);
}

.btn-answer:hover:not(:disabled) {
  border-color: var(--color-primary);
}

.btn-answer.is-selected {
  border-color: var(--color-primary);
}

.answer-radio {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid var(--color-border);
}

.btn-answer.is-selected .answer-radio {
  border-color: var(--color-primary);
  background: radial-gradient(circle, var(--color-primary) 0 40%, transparent 44%);
}

.answer-label {
  flex: 1;
}
```

`.btn-answer`'s own `border-radius` and `text-align` here override the generic `.btn` rule's `border-radius: var(--radius-pill)` and `text-align: center` — both rules have equal class-selector specificity, so the later one in the file (`.btn-answer`, which appears after `.btn` in the stylesheet) wins. Do not reorder these rules.

- [ ] **Step 7: Manual visual check**

Open the quiz, click "Começar". Confirm: an uppercase gray "PERGUNTA 1 DE 10" label appears above the question text, and the two answer options render as white, left-aligned, rounded-corner cards with a circular outline on the left and the "Verdadeiro"/"Falso" text next to it (not centered pill buttons). Click one: confirm the circle fills with the primary blue color and the card's border highlights, and both cards become unclickable (existing disabled behavior, unchanged). Click "Próxima" and confirm question 2 shows "PERGUNTA 2 DE 10" and both cards reset to their unselected state.

- [ ] **Step 8: Commit**

```bash
git add index.html app.js styles.css
git commit -m "Add question eyebrow label and redesign answer options as left-aligned cards"
```

---

### Task 3: Shared entrance-animation helper + feedback panel animation + button micro-interactions

**Files:**
- Modify: `app.js` (add `revealWithAnimation` helper, use it in `handleAnswer`)
- Modify: `styles.css` (feedback panel entrance transition, `.btn` press/active micro-interaction)

**Interfaces:**
- Consumes: nothing new from earlier tasks.
- Produces: `revealWithAnimation(el)` — a function that un-hides `el`, forces a style recalculation, then removes an `is-entering` class so a CSS transition on that class animates the element in. Task 4 reuses this exact function for screen transitions.

- [ ] **Step 1: Add the `revealWithAnimation` helper in `app.js`**

Insert this function right after `renderParagraphs`:
```js
function revealWithAnimation(el) {
  el.hidden = false;
  el.classList.add("is-entering");
  void el.offsetWidth;
  el.classList.remove("is-entering");
}
```

The `void el.offsetWidth` line forces the browser to compute layout before the `is-entering` class is removed, so the transition from the "entering" state (transparent, offset) to the default state is actually animated instead of the two class changes collapsing into a single, invisible layout update.

- [ ] **Step 2: Use it in `handleAnswer`**

Replace:
```js
  els.feedbackPanel.hidden = false;
  els.feedbackPanel.classList.add(isCorrect ? "is-correct" : "is-incorrect");
```
With:
```js
  els.feedbackPanel.classList.add(isCorrect ? "is-correct" : "is-incorrect");
  revealWithAnimation(els.feedbackPanel);
```

- [ ] **Step 3: Add the feedback panel's entrance transition in `styles.css`**

Replace:
```css
.feedback-panel {
  margin-top: 20px;
  padding: 16px;
  border-radius: var(--radius);
  border-left: 4px solid var(--color-text-muted);
  background: var(--color-bg);
}
```
With:
```css
.feedback-panel {
  margin-top: 20px;
  padding: 16px;
  border-radius: var(--radius);
  border-left: 4px solid var(--color-text-muted);
  background: var(--color-bg);
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.feedback-panel.is-entering {
  opacity: 0;
  transform: translateY(10px);
}
```

(`.feedback-panel[hidden] { display: none; }` does not need to be added — the browser's built-in UA stylesheet already applies `display: none` to any element with the `hidden` attribute, and nothing in this file overrides that for `.feedback-panel`.)

- [ ] **Step 4: Add button press micro-interaction in `styles.css`**

Replace:
```css
.btn {
  display: inline-block;
  width: 100%;
  padding: 14px 20px;
  border: none;
  border-radius: var(--radius-pill);
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  text-align: center;
  text-decoration: none;
  box-sizing: border-box;
}
```
With:
```css
.btn {
  display: inline-block;
  width: 100%;
  padding: 14px 20px;
  border: none;
  border-radius: var(--radius-pill);
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  text-align: center;
  text-decoration: none;
  box-sizing: border-box;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.15s ease;
}

.btn:disabled {
  cursor: default;
}

.btn:active:not(:disabled) {
  transform: scale(0.98);
}
```

- [ ] **Step 5: Manual check**

Answer a question and confirm the feedback panel now fades and slides up into place instead of appearing instantly. Click any button (with a mouse, hold the click briefly) and confirm it visibly compresses slightly (the `scale(0.98)` press effect) while held. Click the disabled (already-answered) "Verdadeiro"/"Falso" card and confirm the cursor no longer shows a pointer/hand icon over it.

- [ ] **Step 6: Commit**

```bash
git add app.js styles.css
git commit -m "Animate feedback panel entrance and add button press micro-interaction"
```

---

### Task 4: Screen transition animation + reduced-motion support

**Files:**
- Modify: `app.js` (`showScreen` uses `revealWithAnimation`)
- Modify: `styles.css` (`.screen` entrance transition, consolidated `prefers-reduced-motion` block)

**Interfaces:**
- Consumes: `revealWithAnimation` (Task 3).
- Produces: nothing further downstream — this is the last visual-behavior task; Task 5 is CSS-only.

- [ ] **Step 1: Update `showScreen` in `app.js`**

Replace:
```js
function showScreen(name) {
  Object.values(screens).forEach((el) => {
    el.hidden = true;
  });
  screens[name].hidden = false;
  screens[name].focus();
}
```
With:
```js
function showScreen(name) {
  Object.values(screens).forEach((el) => {
    el.hidden = true;
  });
  revealWithAnimation(screens[name]);
  screens[name].focus();
}
```

- [ ] **Step 2: Add the `.screen` entrance transition in `styles.css`**

Replace:
```css
.screen {
  background: transparent;
  padding: 0;
  flex: 1;
}
```
With:
```css
.screen {
  background: transparent;
  padding: 0;
  flex: 1;
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.screen.is-entering {
  opacity: 0;
  transform: translateY(12px);
}
```

- [ ] **Step 3: Add a consolidated `prefers-reduced-motion` override**

Append this block at the end of `styles.css` (after the existing `@media (min-width: 640px)` block):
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

- [ ] **Step 4: Manual check**

Play through the full quiz (intro → 10 questions → result → CTA) and confirm every screen transition now fades and slides in smoothly instead of switching instantly — including the very first "Começar" click and the "Continuar" click into the CTA screen. In Chrome DevTools, open the Rendering tab (Cmd/Ctrl+Shift+P → "Show Rendering") and set "Emulate CSS media feature prefers-reduced-motion" to "reduce", then reload and play through again: confirm all transitions (screen changes, feedback panel, progress bar fill, button press) now happen instantly with no animation.

- [ ] **Step 5: Commit**

```bash
git add app.js styles.css
git commit -m "Animate screen transitions and respect prefers-reduced-motion"
```

---

### Task 5: Result and CTA visual polish

**Files:**
- Modify: `styles.css` only

**Interfaces:**
- Consumes: nothing new.
- Produces: nothing downstream — purely cosmetic, last content-adjacent task.

- [ ] **Step 1: Emphasize the result screen's first paragraph and both terminal headings**

Replace:
```css
.result-text p {
  color: var(--color-text);
}
```
With:
```css
.result-text p {
  color: var(--color-text);
}

.result-text p:first-child {
  font-size: 19px;
  font-weight: 600;
  color: var(--color-primary-dark);
}

#result-heading,
#cta-heading {
  font-size: 28px;
}
```

Each result band's message (see `docs/superpowers/specs/2026-08-07-quiz-viva-sem-varizes-design.md`) starts with its emoji plus the headline sentence in its first `\n\n`-delimited paragraph (e.g. "🎉 Parabéns! Você conhece muito bem..."), so enlarging `.result-text p:first-child` visually emphasizes exactly the emoji + headline without needing to parse or wrap the emoji character separately — no `app.js` or `quiz-data.js` change is needed for this.

- [ ] **Step 2: Manual check**

Play through the quiz to the result screen for a 10/10 score. Confirm the "Você acertou 10 de 10!" heading and the "🎉 Parabéns! ..." first line both render larger/bolder than the rest of the result text. Click "Continuar" and confirm the CTA screen's "Quantas respostas te surpreenderam?" heading is similarly enlarged.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "Emphasize result and CTA headings and the result's headline paragraph"
```

---

### Task 6: End-to-end QA pass

**Files:** none (verification only — fix forward in whichever file if something's wrong, then re-run this task's checks).

- [ ] **Step 1: Regression-check the automated logic tests**

Run: `node tests/quiz-logic.test.js`
Expected: `All quiz-logic tests passed.` (this plan touches no file the test suite covers, but confirm nothing was accidentally broken).

- [ ] **Step 2: Full playthrough at mobile width (~375px)**

Confirm: Plus Jakarta Sans font is visibly applied (check the Network tab for successful requests to `fonts.googleapis.com`/`fonts.gstatic.com`, and the Elements/Computed panel shows `font-family` resolving to it), the off-white background and fixed thin progress bar are present, the question screen shows the eyebrow label and left-aligned answer cards, selecting an answer fills the radio circle, the feedback panel fades in with the correct explanation text, "Próxima" transitions smoothly to the next question, and there is no horizontal scrollbar on any screen.

- [ ] **Step 3: Full playthrough at desktop width (~1280px)**

Confirm the layout still reads well at the wider `640px+` breakpoint (larger headings, comfortable margins, fixed progress bar still spans the full viewport width, not just the content column).

- [ ] **Step 4: Regression-check score bands and the WhatsApp link**

Using the answer key in `docs/superpowers/specs/2026-08-07-quiz-viva-sem-varizes-design.md` (all questions "Falso" except question 8 "Verdadeiro"), play through three times (10/10, 8/10, 3/10 or similar) and confirm the result heading and band message are still exactly correct for each score, and that the CTA screen's WhatsApp button `href` still reads `https://wa.me/5585991018504?text=...` with the score correctly substituted — this plan must not have changed any of that behavior.

- [ ] **Step 5: `prefers-reduced-motion` check**

Repeat the Task 4 reduced-motion check (Chrome DevTools Rendering tab) once more against the fully assembled result of all 5 tasks, to confirm no later task's CSS reintroduced an un-guarded transition.

- [ ] **Step 6: Final commit**

If Steps 1–5 all pass with no fixes needed, there's nothing to commit. If any fix was required during this task, stage and commit it with a message describing the specific bug fixed (not "QA fixes").
