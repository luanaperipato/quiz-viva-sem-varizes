# Answer Confirmation, Fixed Header & Fixed Footer Buttons Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Change the question screen so selecting "Verdadeiro"/"Falso" only marks a choice, and a separate button confirms it (revealing feedback) then turns into "Próximo" — and pin that button, plus the other three primary CTA buttons (Começar, Continuar, Entrar em contato) and a new brand logo header, to fixed positions at the top/bottom of the viewport.

**Architecture:** Purely additive/behavioral layer on the existing 5-file structure (`index.html`, `app.js`, `styles.css`, `quiz-data.js`, `quiz-logic.js`). `quiz-data.js` and `quiz-logic.js` are untouched. `app.js` gains a two-step answer state machine (`selectAnswer` / `confirmAnswer`) replacing the old single-step `handleAnswer`. `index.html` moves the confirm/next button out of `#feedback-panel`, renames it, adds the `btn-fixed-bottom` class to the four primary CTA controls, and adds a logo `<img>` inside `.quiz-header`. `styles.css` adds fixed-positioning rules for the header and for `.btn-fixed-bottom`, plus bottom padding on `.screen` so content never sits under the floating button.

**Tech Stack:** Same as the base project — vanilla HTML/CSS/JS, no build step, no UI test framework (manual browser verification, per existing project convention). One new local asset: `assets/logo-viva-sem-varizes.png` (already added to the repo).

## Global Constraints

- No changes to `quiz-data.js` or `quiz-logic.js` (content and scoring stay out of scope).
- No changes to `tests/quiz-logic.test.js` — it must still pass unmodified after this plan (run via `node tests/quiz-logic.test.js`).
- `#btn-next` is renamed to `#btn-confirm` and moves out of `#feedback-panel`; no other existing element ID changes.
- Selecting an answer only marks it (`state.selectedAnswer`); it does not score or reveal feedback until "Confirmar" is clicked. The user can freely switch between "Verdadeiro"/"Falso" before confirming.
- The confirm/next control is one `<button>` whose label and behavior change with state — never two separate button elements.
- `.btn-fixed-bottom` applies to `#btn-start`, `#btn-confirm`, `#btn-continue`, and `#btn-whatsapp` — fixed, centered, width `min(440px, calc(100vw - 40px))`, ~20px from the viewport bottom, always visible regardless of scroll.
- The logo header (`assets/logo-viva-sem-varizes.png`) is fixed at the top of the viewport and visible on all four screens (intro, question, result, cta); it is not a link.
- `.quiz-app` padding accounts for the fixed header height on every screen, including intro.
- Score calculation, result bands, and the WhatsApp CTA link must behave identically to before this plan.

---

### Task 1: Two-step answer confirmation flow

**Files:**
- Modify: `index.html` (move `#btn-next` out of `#feedback-panel`, rename to `#btn-confirm`)
- Modify: `app.js` (replace `handleAnswer` with `selectAnswer` + `confirmAnswer`, add `state.selectedAnswer`, update `renderQuestion` reset, update `init` listeners)

**Interfaces:**
- Consumes: nothing new from elsewhere.
- Produces: `state.selectedAnswer` (boolean or `null`), `selectAnswer(userAnswer)`, `confirmAnswer()`, `handleConfirmOrNext()`, `els.btnConfirm` — Task 2 attaches `.btn-fixed-bottom` styling to `#btn-confirm` and does not change any of this task's logic.

- [ ] **Step 1: Move and rename the confirm button in `index.html`**

Replace:
```html
      <div id="feedback-panel" class="feedback-panel" hidden>
        <p id="feedback-result" class="feedback-result"></p>
        <p id="feedback-explanation" class="feedback-explanation"></p>
        <button id="btn-next" class="btn btn-primary" type="button">Próxima</button>
      </div>
    </section>
```
With:
```html
      <div id="feedback-panel" class="feedback-panel" hidden>
        <p id="feedback-result" class="feedback-result"></p>
        <p id="feedback-explanation" class="feedback-explanation"></p>
      </div>
      <button id="btn-confirm" class="btn btn-primary" type="button" disabled>Confirmar</button>
    </section>
```

- [ ] **Step 2: Add `state.selectedAnswer` in `app.js`**

Replace:
```js
const state = {
  currentQuestionIndex: 0,
  answers: []
};
```
With:
```js
const state = {
  currentQuestionIndex: 0,
  answers: [],
  selectedAnswer: null
};
```

- [ ] **Step 3: Rename `els.btnNext` to `els.btnConfirm` in `app.js`**

Replace:
```js
  btnNext: document.getElementById("btn-next"),
```
With:
```js
  btnConfirm: document.getElementById("btn-confirm"),
```

- [ ] **Step 4: Reset the confirm button and selection in `renderQuestion`**

Replace:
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
With:
```js
function renderQuestion() {
  const question = QUIZ_DATA.questions[state.currentQuestionIndex];
  const total = QUIZ_DATA.questions.length;
  const current = state.currentQuestionIndex + 1;

  state.selectedAnswer = null;

  els.questionEyebrow.textContent = `Pergunta ${current} de ${total}`;
  els.questionText.textContent = question.text;
  els.feedbackPanel.hidden = true;
  els.feedbackPanel.classList.remove("is-correct", "is-incorrect");
  els.btnAnswerTrue.classList.remove("is-selected");
  els.btnAnswerFalse.classList.remove("is-selected");
  els.btnAnswerTrue.disabled = false;
  els.btnAnswerFalse.disabled = false;
  els.btnConfirm.textContent = "Confirmar";
  els.btnConfirm.disabled = true;

  els.progressBar.style.width = `${(current / total) * 100}%`;
  els.progressLabel.textContent = `Pergunta ${current} de ${total}`;
}
```

- [ ] **Step 5: Replace `handleAnswer` with `selectAnswer`, `confirmAnswer`, and `handleConfirmOrNext`**

Replace:
```js
function handleAnswer(userAnswer) {
  const question = QUIZ_DATA.questions[state.currentQuestionIndex];
  state.answers[state.currentQuestionIndex] = userAnswer;

  const isCorrect = userAnswer === question.correctAnswer;
  const selectedBtn = userAnswer ? els.btnAnswerTrue : els.btnAnswerFalse;
  selectedBtn.classList.add("is-selected");
  els.btnAnswerTrue.disabled = true;
  els.btnAnswerFalse.disabled = true;

  els.feedbackPanel.classList.add(isCorrect ? "is-correct" : "is-incorrect");
  revealWithAnimation(els.feedbackPanel);
  els.feedbackResult.textContent = isCorrect ? "✅ Você acertou!" : "❌ Você errou.";
  els.feedbackExplanation.textContent = `💡 Porque: ${question.explanation}`;
}
```
With:
```js
function selectAnswer(userAnswer) {
  state.selectedAnswer = userAnswer;
  els.btnAnswerTrue.classList.toggle("is-selected", userAnswer === true);
  els.btnAnswerFalse.classList.toggle("is-selected", userAnswer === false);
  els.btnConfirm.disabled = false;
}

function confirmAnswer() {
  const question = QUIZ_DATA.questions[state.currentQuestionIndex];
  const userAnswer = state.selectedAnswer;
  state.answers[state.currentQuestionIndex] = userAnswer;

  const isCorrect = userAnswer === question.correctAnswer;
  els.btnAnswerTrue.disabled = true;
  els.btnAnswerFalse.disabled = true;

  els.feedbackPanel.classList.add(isCorrect ? "is-correct" : "is-incorrect");
  revealWithAnimation(els.feedbackPanel);
  els.feedbackResult.textContent = isCorrect ? "✅ Você acertou!" : "❌ Você errou.";
  els.feedbackExplanation.textContent = `💡 Porque: ${question.explanation}`;

  els.btnConfirm.textContent = "Próximo";
}

function handleConfirmOrNext() {
  if (els.feedbackPanel.hidden) {
    confirmAnswer();
  } else {
    goToNextQuestion();
  }
}
```

`#btn-confirm` stays `disabled` until `selectAnswer` runs, so `handleConfirmOrNext` can never fire while `state.selectedAnswer` is `null` — no extra guard needed. `els.feedbackPanel.hidden` doubles as the "already confirmed this question?" flag: `renderQuestion` sets it back to `true` for every new question, `confirmAnswer` sets it to `false` via `revealWithAnimation`.

- [ ] **Step 6: Update event listeners in `init`**

Replace:
```js
  els.btnStart.addEventListener("click", startQuiz);
  els.btnAnswerTrue.addEventListener("click", () => handleAnswer(true));
  els.btnAnswerFalse.addEventListener("click", () => handleAnswer(false));
  els.btnNext.addEventListener("click", goToNextQuestion);
  els.btnContinue.addEventListener("click", renderCta);
```
With:
```js
  els.btnStart.addEventListener("click", startQuiz);
  els.btnAnswerTrue.addEventListener("click", () => selectAnswer(true));
  els.btnAnswerFalse.addEventListener("click", () => selectAnswer(false));
  els.btnConfirm.addEventListener("click", handleConfirmOrNext);
  els.btnContinue.addEventListener("click", renderCta);
```

- [ ] **Step 7: Manual check**

Serve the project locally (e.g. `python -m http.server` from the project root) and open `index.html`. Click "Começar", then click "Verdadeiro": confirm the card highlights but no feedback appears yet, and a "Confirmar" button below is now enabled. Click "Falso" instead (before confirming): confirm the selection moves to "Falso" and "Verdadeiro" un-highlights. Click "Confirmar": confirm the feedback panel (✅/❌ + explanation) appears, both answer cards become disabled, and the button now reads "Próximo". Click "Próximo": confirm it advances to question 2 with "Confirmar" disabled again and no card pre-selected. Play through all 10 questions to the result screen and confirm the score is correct for a known sequence of answers.

- [ ] **Step 8: Commit**

```bash
git add index.html app.js
git commit -m "Add two-step answer confirmation flow before revealing feedback"
```

---

### Task 2: Fixed bottom action buttons

**Files:**
- Modify: `index.html` (add `btn-fixed-bottom` class to `#btn-start`, `#btn-confirm`, `#btn-continue`, `#btn-whatsapp`)
- Modify: `styles.css` (new `.btn-fixed-bottom` rule, `.screen` bottom padding, disabled-button opacity)

**Interfaces:**
- Consumes: `#btn-confirm` (Task 1).
- Produces: `.btn-fixed-bottom` CSS class — Task 3 does not use it but must not break it (the header's own fixed positioning is independent, at the opposite edge of the viewport).

- [ ] **Step 1: Add the class to the four buttons in `index.html`**

Replace:
```html
      <button id="btn-start" class="btn btn-primary" type="button"></button>
```
With:
```html
      <button id="btn-start" class="btn btn-primary btn-fixed-bottom" type="button"></button>
```

Replace:
```html
      <button id="btn-confirm" class="btn btn-primary" type="button" disabled>Confirmar</button>
```
With:
```html
      <button id="btn-confirm" class="btn btn-primary btn-fixed-bottom" type="button" disabled>Confirmar</button>
```

Replace:
```html
      <button id="btn-continue" class="btn btn-primary" type="button">Continuar</button>
```
With:
```html
      <button id="btn-continue" class="btn btn-primary btn-fixed-bottom" type="button">Continuar</button>
```

Replace:
```html
      <a id="btn-whatsapp" class="btn btn-whatsapp" href="#" target="_blank" rel="noopener">
```
With:
```html
      <a id="btn-whatsapp" class="btn btn-whatsapp btn-fixed-bottom" href="#" target="_blank" rel="noopener">
```

- [ ] **Step 2: Reserve bottom space on `.screen` so content never sits under the floating button**

Replace:
```css
.screen {
  background: transparent;
  padding: 0;
  flex: 1;
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
```
With:
```css
.screen {
  background: transparent;
  padding: 0 0 96px;
  flex: 1;
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.3s ease, transform 0.3s ease;
}
```

- [ ] **Step 3: Add visible dimming for disabled buttons**

Replace:
```css
.btn:disabled {
  cursor: default;
}
```
With:
```css
.btn:disabled {
  cursor: default;
  opacity: 0.5;
}
```

- [ ] **Step 4: Add the `.btn-fixed-bottom` rule**

Insert this new rule right after the `.btn-whatsapp:hover` rule (and before `.icon-whatsapp`):
```css
.btn-fixed-bottom {
  position: fixed;
  left: 50%;
  bottom: 20px;
  transform: translateX(-50%);
  width: min(440px, calc(100vw - 40px));
  margin: 0;
  z-index: 20;
}
```

`.screen[hidden] { display: none; }` already hides everything inside an inactive screen, including its `.btn-fixed-bottom` button — fixed positioning does not escape a `display: none` ancestor, so no extra show/hide logic is needed for the four buttons.

- [ ] **Step 5: Manual check**

Reload the quiz. On the intro screen, confirm "Começar" sits near the bottom of the viewport (not right under the intro text) and stays there if you resize the window narrower/wider. Start the quiz and confirm "Confirmar"/"Próximo" behaves the same way, and that it visibly dims (per Step 3) while disabled before an answer is selected. Reach the result screen and confirm "Continuar" is fixed at the bottom; reach the CTA screen and confirm the WhatsApp button is fixed at the bottom too. On the question screen, confirm the question text and answer cards are never covered by the floating button.

- [ ] **Step 6: Commit**

```bash
git add index.html styles.css
git commit -m "Pin primary action buttons to a fixed bottom bar"
```

---

### Task 3: Fixed logo header

**Files:**
- Modify: `index.html` (add the logo `<img>` inside `.quiz-header`)
- Modify: `styles.css` (`.quiz-header` fixed positioning, new `.quiz-brand`/`.quiz-logo`/`.quiz-progress` rules, rework `.quiz-progress-track`, update `.quiz-app` padding-top, drop the now-redundant desktop `padding-top` override)

**Interfaces:**
- Consumes: nothing new from Tasks 1–2.
- Produces: nothing further downstream — last visual task before QA.

- [ ] **Step 1: Add the logo markup in `index.html`**

Replace:
```html
    <header class="quiz-header">
      <div id="quiz-progress" class="quiz-progress" hidden>
```
With:
```html
    <header class="quiz-header">
      <div class="quiz-brand">
        <img class="quiz-logo" src="assets/logo-viva-sem-varizes.png" alt="Viva Sem Varizes" />
      </div>
      <div id="quiz-progress" class="quiz-progress" hidden>
```

- [ ] **Step 2: Make `.quiz-header` a fixed, full-width bar**

Replace:
```css
.quiz-header {
  padding: 0;
}
```
With:
```css
.quiz-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  padding: 12px 20px;
  background: var(--color-bg);
}

.quiz-brand {
  display: flex;
  align-items: center;
}

.quiz-logo {
  display: block;
  height: 28px;
  width: auto;
}

.quiz-progress {
  margin-top: 12px;
}
```

- [ ] **Step 3: Make the progress track span the full viewport width from inside the padded header**

Replace:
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
```
With:
```css
.quiz-progress-track {
  position: relative;
  left: -20px;
  width: calc(100% + 40px);
  height: var(--progress-height);
  background: var(--color-border);
  overflow: hidden;
}
```

The track no longer needs its own `position: fixed`/`z-index` — it now sits inside `.quiz-header`, which is already fixed with `z-index: 10`. `left: -20px` plus `width: calc(100% + 40px)` cancels out `.quiz-header`'s `20px` side padding on both edges, so the thin bar still bleeds edge-to-edge across the full viewport width exactly as it did before.

- [ ] **Step 4: Give `.quiz-app` enough top padding to clear the fixed header on every screen**

Replace:
```css
.quiz-app {
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  padding: 32px 20px 40px;
  display: flex;
  flex-direction: column;
}
```
With:
```css
.quiz-app {
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  padding: 80px 20px 40px;
  display: flex;
  flex-direction: column;
}
```

80px clears the header's tallest state (logo row + progress bar, both visible together during questions: `12px` top padding + `28px` logo + `12px` progress margin + `3px` track + `12px` bottom padding ≈ `67px`), with headroom to spare for the shorter intro/result/cta header state.

- [ ] **Step 5: Remove the now-redundant desktop `padding-top` override**

Replace:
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
With:
```css
@media (min-width: 640px) {
  .screen h1,
  .screen h2 {
    font-size: 26px;
  }
}
```

`.quiz-app`'s `padding-top: 80px` (Step 4) now applies at every viewport width, since the fixed header is present on every screen regardless of breakpoint — the old rule only bumped it further on desktop when the header wasn't fixed and content could scroll under a taller top margin; that's no longer how the layout works.

- [ ] **Step 6: Manual check**

Reload the quiz. Confirm the "Viva Sem Varizes" logo is fixed at the top-left of the viewport on the intro screen, and that the intro heading/text/button are not covered by it. Scroll (resize the window very short, or zoom in, to force scrolling) and confirm the logo stays pinned. Click "Começar" and confirm the thin progress bar now appears directly under the logo, still spanning the full viewport width edge-to-edge, and the question text is not covered. Advance through a few questions and confirm the progress bar still fills correctly. Reach the result and CTA screens and confirm the logo is still visible and fixed, with no progress bar (since `#quiz-progress` is hidden again after `finishQuiz`), and no heading is covered by the header.

- [ ] **Step 7: Commit**

```bash
git add index.html styles.css
git commit -m "Add fixed logo header above the progress bar"
```

---

### Task 4: End-to-end QA pass

**Files:** none (verification only — fix forward in whichever file if something's wrong, then re-run this task's checks).

- [ ] **Step 1: Regression-check the automated logic tests**

Run: `node tests/quiz-logic.test.js`
Expected: `All quiz-logic tests passed.` (this plan touches no file the test suite covers, but confirm nothing was accidentally broken).

- [ ] **Step 2: Full playthrough at mobile width (~375px)**

Confirm: logo header fixed at top, thin progress bar fixed directly under it once the quiz starts, "Começar"/"Confirmar"/"Próximo"/"Continuar"/WhatsApp buttons all fixed near the bottom of the viewport, no content on any screen is ever covered by either fixed bar, and there is no horizontal scrollbar on any screen.

- [ ] **Step 3: Full playthrough at desktop width (~1280px)**

Repeat the same checks at a wide viewport — logo header and progress bar still span the full viewport width (not just the 480px content column), and the fixed bottom button stays centered under the content column rather than drifting to a page edge.

- [ ] **Step 4: Re-verify the confirm/next state machine end to end**

For at least 2 questions: select an answer, switch to the other answer before confirming, confirm, and check the recorded answer (visible via the final score) matches the *last* selection, not the first. Confirm "Confirmar" is disabled and reads "Confirmar" at the start of every question, and switches to "Próximo" only after that question's confirmation.

- [ ] **Step 5: Regression-check score bands and the WhatsApp link**

Using the answer key in `docs/superpowers/specs/2026-08-07-quiz-viva-sem-varizes-design.md` (all questions "Falso" except question 8 "Verdadeiro"), play through for a 10/10 score and confirm the result heading/band message are exactly correct, and that the CTA screen's WhatsApp button `href` reads `https://wa.me/5585991018504?text=...` with the score correctly substituted.

- [ ] **Step 6: `prefers-reduced-motion` check**

In Chrome DevTools, open the Rendering tab (Cmd/Ctrl+Shift+P → "Show Rendering"), set "Emulate CSS media feature prefers-reduced-motion" to "reduce", reload, and play through the quiz again. Confirm screen/feedback-panel transitions happen instantly (no fade/slide) while the fixed header and fixed buttons still render and function correctly — this plan adds no new transitions, so this is a pure regression check against the existing `prefers-reduced-motion` block.

- [ ] **Step 7: Final commit**

If Steps 1–6 all pass with no fixes needed, there's nothing to commit. If any fix was required during this task, stage and commit it with a message describing the specific bug fixed (not "QA fixes").
