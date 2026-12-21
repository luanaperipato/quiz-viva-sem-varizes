# Quiz "Viva Sem Varizes" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static, mobile-first HTML/CSS/JS quiz ("Você realmente entende de varizes?") that walks a visitor through 10 true/false questions with instant explanations, shows a score-based result, and ends on a curiosity-driven card with a WhatsApp CTA to the clinic.

**Architecture:** Single-page app with no build step and no backend. A pure data module (`quiz-data.js`) holds all copy/content. A pure logic module (`quiz-logic.js`) holds score/band/URL calculations with no DOM access, so it can be unit-tested with plain Node `assert` (no test framework). `app.js` wires the DOM to the data/logic modules and drives screen transitions. All three JS files are loaded as plain `<script>` tags (no bundler), and also export via `module.exports` when `require`d from Node so the logic module is testable.

**Tech Stack:** Vanilla HTML5, CSS3, ES6 JavaScript. Node.js (already installed, v24) used only to run the logic unit tests via `node tests/quiz-logic.test.js` — not a runtime dependency of the page itself.

## Global Constraints

- No backend, no database, no lead-capture form (spec: "Fora de escopo").
- No build tooling / no npm dependencies — plain `<script>` tags only.
- Score = number of correct answers out of 10 (1 point per correct V/F answer).
- WhatsApp number: `5585991018504` (exact, no `+` or spaces) → links use `https://wa.me/5585991018504?text=...`.
- All question text, explanations, result-band copy, and the final CTA copy must match `docs/superpowers/specs/2026-08-07-quiz-viva-sem-varizes-design.md` verbatim — do not paraphrase.
- Mobile-first CSS; must remain usable at ~360px width and scale up to desktop.
- Visual style: navy blue primary (`#2554A5`), coral accent (`#E85D4E`), light background (`#F5F7FA`), rounded buttons — matching vivasemvarizes.com.br.
- Tracking (Meta Pixel/GA4): placeholder only, commented out, no active script.

---

### Task 1: Quiz data module

**Files:**
- Create: `quiz-data.js`

**Interfaces:**
- Consumes: nothing.
- Produces: global `QUIZ_DATA` object (browser) / `module.exports` (Node) with shape:
  - `QUIZ_DATA.title: string`
  - `QUIZ_DATA.intro: { heading: string, text: string, cta: string }`
  - `QUIZ_DATA.questions: Array<{ text: string, correctAnswer: boolean, explanation: string }>` (length 10)
  - `QUIZ_DATA.resultBands: Array<{ min: number, max: number, message: string }>` (length 3, covering 0–10 with no gaps)
  - `QUIZ_DATA.finalCta: { heading: string, text: string, buttonLabel: string }`
  - `QUIZ_DATA.whatsapp: { phone: string, messageTemplate: string }` where `messageTemplate` contains a literal `{score}` placeholder.

- [ ] **Step 1: Write `quiz-data.js`**

```js
const QUIZ_DATA = {
  title: "Quiz: Você realmente entende de varizes?",
  intro: {
    heading: "Você pode estar ignorando sinais importantes… ou acreditando em mitos que já foram superados.",
    text: "Responda às 10 perguntas e descubra o quanto você realmente sabe sobre a saúde das suas pernas.",
    cta: "Começar"
  },
  questions: [
    {
      text: "Varizes são apenas um problema estético.",
      correctAnswer: false,
      explanation: "Varizes são uma doença e podem evoluir quando não tratadas."
    },
    {
      text: "Cruzar as pernas causa varizes.",
      correctAnswer: false,
      explanation: "A principal causa é a predisposição genética, associada a outros fatores de risco."
    },
    {
      text: "Apenas as aplicações de glicose são suficientes para tratar as varizes.",
      correctAnswer: false,
      explanation: "Em muitos casos, as aplicações tratam os vasinhos visíveis, mas não as veias que os alimentam. Para um resultado mais duradouro, é importante identificar e tratar a causa da doença venosa, quando ela está presente."
    },
    {
      text: "Se eu não vejo varizes nas minhas pernas, significa que eu não tenho a doença.",
      correctAnswer: false,
      explanation: "Existem varizes que não são visíveis e podem causar sintomas como dor, peso, inchaço e cansaço nas pernas."
    },
    {
      text: "Inchaço e cansaço nas pernas sempre são sinais de varizes.",
      correctAnswer: false,
      explanation: "Inchaço e cansaço podem ter diversas causas, e nem sempre estão relacionados às varizes. Quando esses sintomas vêm acompanhados de veias dilatadas, tortuosas ou vasinhos, a doença venosa passa a ser uma possibilidade que merece investigação."
    },
    {
      text: "Quem tem varizes grossas obrigatoriamente precisa fazer cirurgia.",
      correctAnswer: false,
      explanation: "Hoje existem tratamentos modernos, como o endolaser, que permitem tratar muitas varizes sem a cirurgia tradicional."
    },
    {
      text: "Tratar varizes não dói.",
      correctAnswer: false,
      explanation: "Alguns tratamentos utilizam agulhas ou energia térmica e podem causar desconforto. A boa notícia é que hoje existem recursos, como a sedação consciente com óxido nitroso, que tornam o procedimento muito mais confortável."
    },
    {
      text: "Homens também têm varizes.",
      correctAnswer: true,
      explanation: "Embora sejam mais frequentes nas mulheres, os homens também podem desenvolver a doença venosa."
    },
    {
      text: "Não vale a pena tratar as varizes, porque elas sempre voltam.",
      correctAnswer: false,
      explanation: "O tratamento elimina as veias doentes que existem hoje. Se novas varizes surgirem ao longo da vida, elas podem ser acompanhadas e tratadas precocemente. O importante não é esperar que a doença piore, mas mantê-la sob controle."
    },
    {
      text: "Varizes são um problema apenas de pessoas com mais de 40 anos.",
      correctAnswer: false,
      explanation: "A predisposição genética pode fazer com que a doença apareça ainda na juventude. Quanto mais cedo o diagnóstico e o tratamento, maiores as chances de controlar a evolução e preservar a saúde das pernas."
    }
  ],
  resultBands: [
    {
      min: 10,
      max: 10,
      message: "🎉 Parabéns! Você conhece muito bem os principais mitos e verdades sobre varizes.\n\nMas conhecimento não substitui uma avaliação médica. Se você tem sintomas, vasinhos ou varizes, existem tratamentos modernos que podem proporcionar mais conforto, saúde e excelentes resultados estéticos. Conheça os protocolos de tratamento do Dr. Emerson Henrique do Viva Sem Varizes."
    },
    {
      min: 7,
      max: 9,
      message: "👏 Você sabe bastante sobre varizes, mas ainda existem alguns mitos que podem influenciar suas decisões.\n\nCada pessoa tem um tipo de doença venosa e o tratamento ideal é sempre individualizado. Uma avaliação com o Dr. Emerson Henrique cirurgião vascular pode esclarecer todas as suas dúvidas e indicar o melhor protocolo."
    },
    {
      min: 0,
      max: 6,
      message: "💡 Muita gente acredita nessas informações — e isso é mais comum do que parece.\n\nAs varizes ainda são cercadas por muitos mitos, o que faz muitas pessoas adiarem um tratamento que poderia melhorar sua qualidade de vida. Se você tem sintomas, vasinhos ou varizes, vale a pena conversar com Dr. Emerson Henrique que é especialista e descobrir quais tratamentos realmente fazem sentido para o seu caso."
    }
  ],
  finalCta: {
    heading: "Quantas respostas te surpreenderam?",
    text: "Se você descobriu que acreditava em alguns mitos sobre varizes, imagine o que uma avaliação completa pode revelar sobre a saúde das suas pernas.",
    buttonLabel: "🔹 Agende sua avaliação com o Dr. Emerson Henrique"
  },
  whatsapp: {
    phone: "5585991018504",
    messageTemplate: "Olá! Fiz o quiz sobre varizes e acertei {score} de 10. Gostaria de agendar uma avaliação."
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = QUIZ_DATA;
}
```

- [ ] **Step 2: Sanity-check the data with a throwaway Node check**

Run:
```bash
node -e "const d = require('./quiz-data.js'); console.assert(d.questions.length === 10, 'expected 10 questions'); console.assert(d.resultBands.length === 3, 'expected 3 bands'); console.log('quiz-data.js OK');"
```
Expected output: `quiz-data.js OK` with no assertion failures printed above it.

- [ ] **Step 3: Commit**

```bash
git add quiz-data.js
git commit -m "Add quiz content data module"
```

---

### Task 2: Quiz logic module (score, result band, WhatsApp URL) with unit tests

**Files:**
- Create: `quiz-logic.js`
- Create: `tests/quiz-logic.test.js`

**Interfaces:**
- Consumes: nothing (pure functions; the real `QUIZ_DATA` shape from Task 1 is *compatible* with these functions but the tests use small inline fixtures, not `quiz-data.js`, to stay isolated).
- Produces:
  - `calculateScore(questions, answers)` → `number` — `questions: Array<{correctAnswer: boolean}>`, `answers: Array<boolean>` (same length/order), returns count of matches.
  - `getResultBand(score, resultBands)` → the matching band object `{min, max, message}` from `resultBands` where `min <= score <= max`.
  - `buildWhatsAppUrl(phone, messageTemplate, score)` → `string`, replaces the literal `{score}` in `messageTemplate` with `score`, then returns `` `https://wa.me/${phone}?text=${encodeURIComponent(message)}` ``.

- [ ] **Step 1: Write the failing tests**

Create `tests/quiz-logic.test.js`:

```js
const assert = require("assert");
const { calculateScore, getResultBand, buildWhatsAppUrl } = require("../quiz-logic.js");

// calculateScore
const questions = [
  { correctAnswer: false },
  { correctAnswer: false },
  { correctAnswer: true }
];

assert.strictEqual(
  calculateScore(questions, [false, false, true]),
  3,
  "all answers matching correctAnswer should score 3"
);
assert.strictEqual(
  calculateScore(questions, [true, false, true]),
  2,
  "one mismatched answer should score 2"
);
assert.strictEqual(
  calculateScore(questions, [true, true, false]),
  0,
  "all mismatched answers should score 0"
);

// getResultBand
const bands = [
  { min: 10, max: 10, message: "perfect" },
  { min: 7, max: 9, message: "good" },
  { min: 0, max: 6, message: "needs-review" }
];

assert.strictEqual(getResultBand(10, bands).message, "perfect");
assert.strictEqual(getResultBand(9, bands).message, "good");
assert.strictEqual(getResultBand(7, bands).message, "good");
assert.strictEqual(getResultBand(6, bands).message, "needs-review");
assert.strictEqual(getResultBand(0, bands).message, "needs-review");

// buildWhatsAppUrl
const url = buildWhatsAppUrl("5585991018504", "Acertei {score} de 10.", 8);
assert.strictEqual(
  url,
  "https://wa.me/5585991018504?text=Acertei%208%20de%2010.",
  "URL should encode the message with the score substituted"
);

console.log("All quiz-logic tests passed.");
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node tests/quiz-logic.test.js`
Expected: `Error: Cannot find module '../quiz-logic.js'` (file doesn't exist yet).

- [ ] **Step 3: Write `quiz-logic.js`**

```js
function calculateScore(questions, answers) {
  return questions.reduce((score, question, index) => {
    return score + (answers[index] === question.correctAnswer ? 1 : 0);
  }, 0);
}

function getResultBand(score, resultBands) {
  return resultBands.find((band) => score >= band.min && score <= band.max);
}

function buildWhatsAppUrl(phone, messageTemplate, score) {
  const message = messageTemplate.replace("{score}", score);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateScore, getResultBand, buildWhatsAppUrl };
}
```

- [ ] **Step 4: Run the tests to verify they pass**

Run: `node tests/quiz-logic.test.js`
Expected: `All quiz-logic tests passed.` with no assertion errors.

- [ ] **Step 5: Commit**

```bash
git add quiz-logic.js tests/quiz-logic.test.js
git commit -m "Add quiz scoring/result/WhatsApp-URL logic with unit tests"
```

---

### Task 3: HTML skeleton with tracking placeholder

**Files:**
- Create: `index.html`

**Interfaces:**
- Consumes: `quiz-data.js`, `quiz-logic.js`, `app.js` via `<script>` tags (in that order, `app.js` loaded last since it depends on the other two as globals); `styles.css` via `<link>`.
- Produces: DOM elements that Task 5–7's `app.js` will look up by these exact IDs:
  - Screens: `#screen-intro`, `#screen-question`, `#screen-result`, `#screen-cta` (each with class `screen`, and all but `#screen-intro` start with the `hidden` attribute).
  - Progress: `#quiz-progress` (starts `hidden`), `#quiz-progress-bar`, `#quiz-progress-label`.
  - Intro: `#intro-heading`, `#intro-text`, `#btn-start`.
  - Question: `#question-text`, `#btn-answer-true`, `#btn-answer-false`, `#feedback-panel` (starts `hidden`), `#feedback-result`, `#feedback-explanation`, `#btn-next`.
  - Result: `#result-heading`, `#result-text`, `#btn-continue`.
  - CTA: `#cta-heading`, `#cta-text`, `#btn-whatsapp` (an `<a>` tag containing a fixed inline SVG icon plus a `#btn-whatsapp-label` span for the dynamic label text — Task 7 sets the span's text and the anchor's `href`, never the anchor's `textContent`, so the icon isn't wiped out).

- [ ] **Step 1: Write `index.html`**

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Quiz: Você realmente entende de varizes? | Viva Sem Varizes</title>
  <link rel="stylesheet" href="styles.css" />
  <!--
    Placeholder para pixel de rastreamento (Meta Pixel / GA4).
    Ativar apenas quando houver campanha de anúncios direcionando para este quiz.

    <script>
      // Meta Pixel / GA4 snippet vai aqui
    </script>
  -->
</head>
<body>
  <main class="quiz-app">
    <header class="quiz-header">
      <div id="quiz-progress" class="quiz-progress" hidden>
        <div class="quiz-progress-track">
          <div id="quiz-progress-bar" class="quiz-progress-bar"></div>
        </div>
        <span id="quiz-progress-label" class="quiz-progress-label"></span>
      </div>
    </header>

    <section id="screen-intro" class="screen" aria-labelledby="intro-heading">
      <h1 id="intro-heading"></h1>
      <p id="intro-text"></p>
      <button id="btn-start" class="btn btn-primary" type="button"></button>
    </section>

    <section id="screen-question" class="screen" hidden aria-live="polite">
      <h2 id="question-text"></h2>
      <div class="answer-options">
        <button id="btn-answer-true" class="btn btn-answer" type="button">Verdadeiro</button>
        <button id="btn-answer-false" class="btn btn-answer" type="button">Falso</button>
      </div>
      <div id="feedback-panel" class="feedback-panel" hidden>
        <p id="feedback-result" class="feedback-result"></p>
        <p id="feedback-explanation" class="feedback-explanation"></p>
        <button id="btn-next" class="btn btn-primary" type="button">Próxima</button>
      </div>
    </section>

    <section id="screen-result" class="screen" hidden aria-labelledby="result-heading">
      <h2 id="result-heading"></h2>
      <div id="result-text" class="result-text"></div>
      <button id="btn-continue" class="btn btn-primary" type="button">Continuar</button>
    </section>

    <section id="screen-cta" class="screen" hidden aria-labelledby="cta-heading">
      <h2 id="cta-heading"></h2>
      <p id="cta-text"></p>
      <a id="btn-whatsapp" class="btn btn-whatsapp" href="#" target="_blank" rel="noopener">
        <svg class="icon-whatsapp" viewBox="0 0 32 32" width="20" height="20" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M16.004 3C9.376 3 4 8.373 4 15c0 2.29.638 4.43 1.744 6.256L4 29l7.938-1.703A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm6.98 16.63c-.297.836-1.47 1.55-2.404 1.75-.64.137-1.475.246-4.287-.92-3.598-1.49-5.914-5.14-6.095-5.38-.174-.24-1.458-1.94-1.458-3.7 0-1.76.902-2.62 1.222-2.98.32-.36.7-.45.933-.45.233 0 .467.002.67.012.215.01.502-.082.786.6.297.71.998 2.45 1.084 2.63.088.18.146.39.03.63-.117.24-.176.39-.35.6-.174.21-.366.47-.523.63-.174.18-.356.375-.153.735.203.36.905 1.49 1.943 2.412 1.335 1.19 2.462 1.56 2.822 1.735.36.174.57.146.78-.088.21-.234.9-1.05 1.14-1.41.24-.36.48-.3.81-.18.33.12 2.1.99 2.46 1.17.36.18.6.27.687.42.087.15.087.87-.21 1.705Z"/>
        </svg>
        <span id="btn-whatsapp-label"></span>
      </a>
    </section>
  </main>

  <script src="quiz-data.js"></script>
  <script src="quiz-logic.js"></script>
  <script src="app.js"></script>
</body>
</html>
```

- [ ] **Step 2: Manual smoke test**

Open `index.html` directly in a browser (double-click or drag into the browser window). Expected: a blank-ish white page with no visible crash (there's no `app.js` content yet, so nothing renders text — that's expected at this step). Open DevTools console: expected no red errors other than a 404 for `app.js` (doesn't exist yet) — that 404 is expected and resolved in Task 5.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "Add HTML skeleton for quiz screens with tracking placeholder"
```

---

### Task 4: Base visual design (styles.css)

**Files:**
- Create: `styles.css`

**Interfaces:**
- Consumes: the element IDs/classes produced in Task 3 (`.screen`, `.btn`, `.btn-primary`, `.btn-answer`, `.btn-whatsapp`, `.quiz-progress`, `.quiz-progress-track`, `.quiz-progress-bar`, `.quiz-progress-label`, `.feedback-panel`, `.feedback-result`, `.feedback-explanation`, `.result-text`).
- Produces: two state classes that Task 5/6's `app.js` will toggle at runtime and that must be styled here: `.is-correct` and `.is-incorrect` (applied to `#feedback-panel`), and `.is-selected` (applied to whichever answer button was clicked).

- [ ] **Step 1: Write `styles.css`**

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

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif;
  background: var(--color-bg);
  color: var(--color-text);
  line-height: 1.5;
}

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

.screen {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow-card);
  padding: 28px 22px;
  flex: 1;
}

.screen[hidden] {
  display: none;
}

.screen h1,
.screen h2 {
  margin-top: 0;
  color: var(--color-primary-dark);
  font-size: 22px;
  line-height: 1.3;
}

.screen p {
  color: var(--color-text);
  font-size: 16px;
}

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

.btn-primary {
  background: var(--color-primary);
  color: #FFFFFF;
  margin-top: 16px;
}

.btn-primary:hover {
  background: var(--color-primary-dark);
}

.answer-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 20px;
}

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

.feedback-panel {
  margin-top: 20px;
  padding: 16px;
  border-radius: var(--radius);
  border-left: 4px solid var(--color-text-muted);
  background: var(--color-bg);
}

.feedback-panel.is-correct {
  border-left-color: var(--color-correct);
  background: #EAF8EF;
}

.feedback-panel.is-incorrect {
  border-left-color: var(--color-incorrect);
  background: #FBEAEA;
}

.feedback-result {
  font-weight: 700;
  margin: 0 0 8px;
}

.feedback-explanation {
  margin: 0;
  color: var(--color-text-muted);
}

.result-text p {
  color: var(--color-text);
}

.btn-whatsapp {
  background: #25D366;
  color: #FFFFFF;
  margin-top: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-whatsapp:hover {
  background: #1DA851;
}

.icon-whatsapp {
  flex-shrink: 0;
}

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

- [ ] **Step 2: Manual visual check**

Open `index.html` in a browser at a mobile width (~375px, e.g. Chrome DevTools device toolbar) and at desktop width (~1200px). Expected: the intro card (still text-less at this point) renders as a white rounded card centered on a light background with a blue "Começar" button spanning its width, no horizontal scrollbar at either width.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "Add mobile-first visual design matching Viva Sem Varizes branding"
```

---

### Task 5: App core — intro, question flow, and feedback

**Files:**
- Create: `app.js`

**Interfaces:**
- Consumes: `QUIZ_DATA` (Task 1), `calculateScore` (Task 2), the DOM IDs from Task 3, the `.is-correct`/`.is-incorrect`/`.is-selected` classes from Task 4.
- Produces (for Task 6 to call): `state.answers: boolean[]` (filled with one entry per answered question, in order), `state.currentQuestionIndex: number`, and a `finishQuiz()` function that Task 6 will extend — for this task, `finishQuiz()` only needs to exist and show the result screen (Task 6 fills in its real content).

- [ ] **Step 1: Write `app.js`**

```js
const state = {
  currentQuestionIndex: 0,
  answers: []
};

const screens = {
  intro: document.getElementById("screen-intro"),
  question: document.getElementById("screen-question"),
  result: document.getElementById("screen-result"),
  cta: document.getElementById("screen-cta")
};

const els = {
  progress: document.getElementById("quiz-progress"),
  progressBar: document.getElementById("quiz-progress-bar"),
  progressLabel: document.getElementById("quiz-progress-label"),
  introHeading: document.getElementById("intro-heading"),
  introText: document.getElementById("intro-text"),
  btnStart: document.getElementById("btn-start"),
  questionText: document.getElementById("question-text"),
  btnAnswerTrue: document.getElementById("btn-answer-true"),
  btnAnswerFalse: document.getElementById("btn-answer-false"),
  feedbackPanel: document.getElementById("feedback-panel"),
  feedbackResult: document.getElementById("feedback-result"),
  feedbackExplanation: document.getElementById("feedback-explanation"),
  btnNext: document.getElementById("btn-next")
};

function showScreen(name) {
  Object.values(screens).forEach((el) => {
    el.hidden = true;
  });
  screens[name].hidden = false;
}

function renderIntro() {
  els.introHeading.textContent = QUIZ_DATA.intro.heading;
  els.introText.textContent = QUIZ_DATA.intro.text;
  els.btnStart.textContent = QUIZ_DATA.intro.cta;
}

function startQuiz() {
  state.currentQuestionIndex = 0;
  state.answers = [];
  els.progress.hidden = false;
  showScreen("question");
  renderQuestion();
}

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

function handleAnswer(userAnswer) {
  const question = QUIZ_DATA.questions[state.currentQuestionIndex];
  state.answers[state.currentQuestionIndex] = userAnswer;

  const isCorrect = userAnswer === question.correctAnswer;
  const selectedBtn = userAnswer ? els.btnAnswerTrue : els.btnAnswerFalse;
  selectedBtn.classList.add("is-selected");
  els.btnAnswerTrue.disabled = true;
  els.btnAnswerFalse.disabled = true;

  els.feedbackPanel.hidden = false;
  els.feedbackPanel.classList.add(isCorrect ? "is-correct" : "is-incorrect");
  els.feedbackResult.textContent = isCorrect ? "✅ Você acertou!" : "❌ Você errou.";
  els.feedbackExplanation.textContent = `💡 Porque: ${question.explanation}`;
}

function goToNextQuestion() {
  const isLastQuestion = state.currentQuestionIndex === QUIZ_DATA.questions.length - 1;

  if (isLastQuestion) {
    finishQuiz();
    return;
  }

  state.currentQuestionIndex += 1;
  renderQuestion();
}

function finishQuiz() {
  els.progress.hidden = true;
  showScreen("result");
}

function init() {
  renderIntro();
  showScreen("intro");

  els.btnStart.addEventListener("click", startQuiz);
  els.btnAnswerTrue.addEventListener("click", () => handleAnswer(true));
  els.btnAnswerFalse.addEventListener("click", () => handleAnswer(false));
  els.btnNext.addEventListener("click", goToNextQuestion);
}

init();
```

- [ ] **Step 2: Manual walkthrough test**

Open `index.html` in a browser. Expected, in order:
1. Intro screen shows the real heading/text and a "Começar" button.
2. Clicking "Começar" shows the progress bar ("Pergunta 1 de 10") and question 1's text with "Verdadeiro"/"Falso" buttons.
3. Clicking either answer disables both buttons, highlights the one you clicked, and reveals the feedback panel with "✅ Você acertou!" or "❌ Você errou." plus the "💡 Porque: …" explanation text matching question 1's explanation from the spec.
4. Clicking "Próxima" advances to question 2 with the progress bar now at "Pergunta 2 de 10", and the feedback panel is hidden again.
5. Repeating through question 10: after answering the 10th question and clicking "Próxima", the result screen (still empty at this step — that's expected, Task 6 fills it in) becomes visible and the progress bar disappears.

- [ ] **Step 3: Commit**

```bash
git add app.js
git commit -m "Wire intro, question flow, and answer feedback"
```

---

### Task 6: Result screen — score and band message

**Files:**
- Modify: `app.js` (`finishQuiz` function and imports of `getResultBand`)

**Interfaces:**
- Consumes: `state.answers` and `QUIZ_DATA.questions` (Task 5), `calculateScore` and `getResultBand` (Task 2), `#result-heading`/`#result-text` (Task 3).
- Produces: `state.score: number`, set inside `finishQuiz()`, which Task 7 will read.

- [ ] **Step 1: Add DOM refs for the result screen**

In `app.js`, extend the `els` object (add these two entries alongside the existing ones):

```js
  resultHeading: document.getElementById("result-heading"),
  resultText: document.getElementById("result-text"),
```

- [ ] **Step 2: Add a paragraph-rendering helper**

Add this function near the top-level functions in `app.js` (e.g. just above `renderIntro`):

```js
function renderParagraphs(container, text) {
  container.innerHTML = "";
  text.split("\n\n").forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    container.appendChild(p);
  });
}
```

- [ ] **Step 3: Replace `finishQuiz` to compute and render the result**

Replace the existing `finishQuiz` function body:

```js
function finishQuiz() {
  state.score = calculateScore(QUIZ_DATA.questions, state.answers);
  const band = getResultBand(state.score, QUIZ_DATA.resultBands);

  els.resultHeading.textContent = `Você acertou ${state.score} de ${QUIZ_DATA.questions.length}!`;
  renderParagraphs(els.resultText, band.message);

  els.progress.hidden = true;
  showScreen("result");
}
```

- [ ] **Step 4: Manual test across all three result bands**

Open `index.html` and play through the quiz three times, using DevTools console between runs if it's faster to just click deliberately:
1. Answer every question correctly (all "Falso" except question 8's "Verdadeiro" — see the answer key in the spec) → expect heading "Você acertou 10 de 10!" and the 🎉 band message.
2. Answer 8 correctly and 2 incorrectly (any 2) → expect heading "Você acertou 8 de 10!" and the 👏 band message.
3. Answer 3 correctly and 7 incorrectly → expect heading "Você acertou 3 de 10!" and the 💡 band message, rendered as two separate `<p>` paragraphs (check DevTools Elements panel — `#result-text` should contain two `<p>` children, since the band message has a `\n\n` in it).

- [ ] **Step 5: Commit**

```bash
git add app.js
git commit -m "Render score and result-band message on the result screen"
```

---

### Task 7: Final CTA card with WhatsApp link

**Files:**
- Modify: `app.js` (add CTA rendering + wire `#btn-continue`)

**Interfaces:**
- Consumes: `state.score` (Task 6), `QUIZ_DATA.finalCta` and `QUIZ_DATA.whatsapp` (Task 1), `buildWhatsAppUrl` (Task 2), `#cta-heading`/`#cta-text`/`#btn-whatsapp`/`#btn-whatsapp-label` (Task 3).
- Produces: nothing further downstream — this is the last screen in the flow.

- [ ] **Step 1: Add DOM refs for the CTA screen**

Extend the `els` object in `app.js`:

```js
  ctaHeading: document.getElementById("cta-heading"),
  ctaText: document.getElementById("cta-text"),
  btnContinue: document.getElementById("btn-continue"),
  btnWhatsapp: document.getElementById("btn-whatsapp"),
  btnWhatsappLabel: document.getElementById("btn-whatsapp-label"),
```

- [ ] **Step 2: Add `renderCta` function**

Add near `finishQuiz`:

```js
function renderCta() {
  els.ctaHeading.textContent = QUIZ_DATA.finalCta.heading;
  els.ctaText.textContent = QUIZ_DATA.finalCta.text;
  els.btnWhatsappLabel.textContent = QUIZ_DATA.finalCta.buttonLabel;
  els.btnWhatsapp.href = buildWhatsAppUrl(
    QUIZ_DATA.whatsapp.phone,
    QUIZ_DATA.whatsapp.messageTemplate,
    state.score
  );

  showScreen("cta");
}
```

- [ ] **Step 3: Wire the "Continuar" button**

In the `init` function, add this line alongside the other `addEventListener` calls:

```js
  els.btnContinue.addEventListener("click", renderCta);
```

- [ ] **Step 4: Manual test**

Play through the quiz to the result screen, then click "Continuar". Expected:
1. The CTA screen shows heading "Quantas respostas te surpreenderam?" and the curiosity paragraph text.
2. The button shows the WhatsApp icon followed by the text "🔹 Agende sua avaliação com o Dr. Emerson Henrique".
3. Right-click the button → "Copy link" (or hover and read the status bar), and confirm the URL is `https://wa.me/5585991018504?text=Ol%C3%A1!%20Fiz%20o%20quiz...` with your actual score number substituted in place of `{score}` and the rest of the message URL-encoded. Confirm the `{score}` placeholder is NOT present literally anywhere in the URL.
4. Confirm the link has `target="_blank"` (opens in a new tab) by checking the element in DevTools.

- [ ] **Step 5: Commit**

```bash
git add app.js
git commit -m "Render final CTA card with score-aware WhatsApp link"
```

---

### Task 8: End-to-end QA pass

**Files:** none (verification only — fix forward in whichever file if something's wrong, then re-run this task's checks).

- [ ] **Step 1: Run the automated logic tests one more time**

Run: `node tests/quiz-logic.test.js`
Expected: `All quiz-logic tests passed.`

- [ ] **Step 2: Full playthrough at mobile width**

In Chrome DevTools, set device toolbar to a ~375×812 viewport (e.g. "iPhone 12 Pro"). Open `index.html` and play the quiz start to finish. Confirm: no horizontal scrollbar on any screen, all 10 questions display their exact text and explanation from the spec (spot-check questions 1, 5, 8, 10 against `docs/superpowers/specs/2026-08-07-quiz-viva-sem-varizes-design.md`), the progress bar fills smoothly from question 1 to 10, and the CTA screen's WhatsApp button is fully tappable (not clipped).

- [ ] **Step 3: Full playthrough at desktop width**

Resize the browser to ~1280px wide (or turn off device toolbar). Confirm the quiz card stays centered with comfortable margins (doesn't stretch edge-to-edge), and text sizes step up per the `@media (min-width: 640px)` rule in `styles.css`.

- [ ] **Step 4: Verify the three score bands via real answers**

Using the answer key in the spec (all questions are "Falso" except question 8, which is "Verdadeiro"):
- All correct → score 10/10 → 🎉 band.
- Answer question 8 wrong plus one other wrong (score 8) → 👏 band.
- Answer 8 of the 10 questions wrong (score 2) → 💡 band.

Confirm the heading and message shown each time match Step 4 of Task 6.

- [ ] **Step 5: Verify the tracking placeholder is inert**

Open DevTools → Network tab, reload `index.html`. Confirm no request to any analytics/tracking domain fires (the placeholder in `<head>` is a comment, not live code).

- [ ] **Step 6: Final commit**

If Steps 1–5 all pass with no fixes needed, there's nothing to commit. If any fix was required during this task, stage and commit it with a message describing the specific bug fixed (not "QA fixes").
