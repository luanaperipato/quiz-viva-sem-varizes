# Emoji → SVG Icons + WhatsApp CTA Restyle Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace all six Unicode emoji currently used as text prefixes (✅ ❌ 💡 🎉 👏 🔹) with small inline SVG icons, and restyle the final WhatsApp CTA button from WhatsApp green to the quiz's primary blue with a shorter, one-line label.

**Architecture:** Purely additive/behavioral layer on the existing 5-file structure (`index.html`, `app.js`, `styles.css`, `quiz-data.js`, `quiz-logic.js`). `quiz-logic.js` and `index.html` are untouched. `app.js` gains a small icon registry (`ICONS`) and a `createIcon(name)` helper that builds a `<svg>` DOM node from Bootstrap Icons path data — the same self-contained inline-SVG pattern the existing WhatsApp icon already uses, just generated in JS instead of static HTML, since these icons appear in dynamically-rendered text. `quiz-data.js` drops emoji characters from its content strings and gains one new field (`icon`) per result band. `styles.css` gains one small rule for icon sizing/alignment plus a color change on the existing WhatsApp button rule.

**Tech Stack:** Same as the base project — vanilla HTML/CSS/JS, no build step, no icon font/library dependency. Icon path data is copied from [Bootstrap Icons](https://icons.getbootstrap.com/) (MIT licensed), verified against the upstream source at plan-writing time — embedded directly, same as the project's existing WhatsApp icon.

## Global Constraints

- No changes to `quiz-logic.js` or `tests/quiz-logic.test.js` — `node tests/quiz-logic.test.js` must still pass unmodified after this plan.
- No changes to `index.html`.
- No new build step, icon font, or external network dependency — every icon is an inline `<svg>` with a single `<path fill="currentColor">`, `viewBox="0 0 16 16"`, built the same way for every icon (via the shared `createIcon(name)` helper), never hand-duplicated per call site.
- The 🔹 on the final CTA button is removed, not replaced with another icon — the button already has the WhatsApp brand icon.
- Result-band icons use `--color-primary-dark` (matching `#result-heading`'s color, since the icon sits inside the emphasized first paragraph). The correct/incorrect feedback icons use `--color-correct`/`--color-incorrect`. The explanation lightbulb uses `--color-text-muted`.
- `.btn-whatsapp`'s background changes from `#25D366`/`#1DA851` (hover) to `var(--color-primary)`/`var(--color-primary-dark)` (hover) — exactly matching `.btn-primary`'s colors.
- `finalCta.buttonLabel` becomes `"Agende sua avaliação"` (was `"🔹 Agende sua avaliação com o Dr. Emerson Henrique"`).
- Every result band's `message` text keeps its exact existing wording and `\n\n` paragraph breaks — only the leading emoji + following space is removed from the very start of the string.

---

### Task 1: Icon registry + question-screen feedback icons

**Files:**
- Modify: `app.js` (add `ICONS` registry + `createIcon(name)` helper, update `confirmAnswer()`)
- Modify: `styles.css` (add `.icon-inline` rule)

**Interfaces:**
- Consumes: nothing new.
- Produces: `ICONS` (object keyed by icon name → `{ viewBox, path }`) and `createIcon(name)` (returns an `SVGSVGElement` with class `icon-inline`) — Task 2 adds two more entries to this same `ICONS` object and calls `createIcon` again, reusing both without changes.

- [ ] **Step 1: Add the icon registry and `createIcon` helper in `app.js`**

Insert this right after the `els` object definition (before `function showScreen(name) {`):

```js
const ICONS = {
  "check-circle": {
    viewBox: "0 0 16 16",
    path: "M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"
  },
  "x-circle": {
    viewBox: "0 0 16 16",
    path: "M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293z"
  },
  lightbulb: {
    viewBox: "0 0 16 16",
    path: "M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13h-5a.5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m3 8.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1-.5-.5"
  }
};

function createIcon(name) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", ICONS[name].viewBox);
  svg.setAttribute("class", "icon-inline");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("fill", "currentColor");
  path.setAttribute("d", ICONS[name].path);
  svg.appendChild(path);
  return svg;
}
```

- [ ] **Step 2: Use icons instead of emoji text in `confirmAnswer()`**

Replace:
```js
  els.feedbackPanel.classList.add(isCorrect ? "is-correct" : "is-incorrect");
  revealWithAnimation(els.feedbackPanel);
  els.feedbackResult.textContent = isCorrect ? "✅ Você acertou!" : "❌ Você errou.";
  els.feedbackExplanation.textContent = `💡 Porque: ${question.explanation}`;
```
With:
```js
  els.feedbackPanel.classList.add(isCorrect ? "is-correct" : "is-incorrect");
  revealWithAnimation(els.feedbackPanel);

  els.feedbackResult.innerHTML = "";
  els.feedbackResult.appendChild(createIcon(isCorrect ? "check-circle" : "x-circle"));
  els.feedbackResult.appendChild(document.createTextNode(isCorrect ? "Você acertou!" : "Você errou."));

  els.feedbackExplanation.innerHTML = "";
  els.feedbackExplanation.appendChild(createIcon("lightbulb"));
  els.feedbackExplanation.appendChild(document.createTextNode(`Porque: ${question.explanation}`));
```

- [ ] **Step 3: Add the `.icon-inline` style in `styles.css`**

Insert this new rule right after the `.feedback-explanation` rule (and before `.result-text p`):
```css
.icon-inline {
  width: 1.1em;
  height: 1.1em;
  margin-right: 6px;
  vertical-align: -0.15em;
  flex-shrink: 0;
}
```

`.feedback-result` has no color of its own (inherits `--color-text`), so its check/x icon also renders in that default text color at this point — Task 2 doesn't touch this, but note the icon's actual color comes from `currentColor` inheriting whatever color rule applies to its containing element. Since the Global Constraints call for `--color-correct`/`--color-incorrect` on these two icons specifically, add color rules scoped to the feedback state classes already applied to `.feedback-panel`:

Insert this new rule right after the `.icon-inline` rule you just added:
```css
.feedback-panel.is-correct .feedback-result .icon-inline {
  color: var(--color-correct);
}

.feedback-panel.is-incorrect .feedback-result .icon-inline {
  color: var(--color-incorrect);
}
```

- [ ] **Step 4: Manual check**

Serve the project locally (e.g. `python -m http.server` from the project root) and open it. Click "Começar", answer a question correctly: confirm a green filled checkmark-circle icon appears immediately to the left of "Você acertou!" (no ✅ character), and a gray lightbulb icon appears to the left of "Porque: ..." (no 💡 character). Answer another question incorrectly: confirm a red filled x-circle icon appears to the left of "Você errou." (no ❌ character). Confirm `node tests/quiz-logic.test.js` still prints `All quiz-logic tests passed.` (this task doesn't touch that file, it's just a regression check).

- [ ] **Step 5: Commit**

```bash
git add app.js styles.css
git commit -m "Replace question-feedback emoji with inline SVG icons"
```

---

### Task 2: Result-band icons

**Files:**
- Modify: `app.js` (add `trophy`/`thumbs-up` to `ICONS`, update `renderParagraphs`, update `finishQuiz`)
- Modify: `quiz-data.js` (strip emoji from `resultBands[*].message`, add `icon` field to each band)

**Interfaces:**
- Consumes: `ICONS`, `createIcon(name)` (Task 1) — extends the same registry, does not redefine it.
- Produces: `renderParagraphs(container, text, firstParagraphIcon)` — its third parameter is optional and used only by `finishQuiz()` in this plan; no other call site passes it.

- [ ] **Step 1: Add `trophy` and `thumbs-up` to the `ICONS` registry in `app.js`**

Replace:
```js
  lightbulb: {
    viewBox: "0 0 16 16",
    path: "M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13h-5a.5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m3 8.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1-.5-.5"
  }
};
```
With:
```js
  lightbulb: {
    viewBox: "0 0 16 16",
    path: "M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13h-5a.5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m3 8.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1-.5-.5"
  },
  trophy: {
    viewBox: "0 0 16 16",
    path: "M2.5.5A.5.5 0 0 1 3 0h10a.5.5 0 0 1 .5.5q0 .807-.034 1.536a3 3 0 1 1-1.133 5.89c-.79 1.865-1.878 2.777-2.833 3.011v2.173l1.425.356c.194.048.377.135.537.255L13.3 15.1a.5.5 0 0 1-.3.9H3a.5.5 0 0 1-.3-.9l1.838-1.379c.16-.12.343-.207.537-.255L6.5 13.11v-2.173c-.955-.234-2.043-1.146-2.833-3.012a3 3 0 1 1-1.132-5.89A33 33 0 0 1 2.5.5m.099 2.54a2 2 0 0 0 .72 3.935c-.333-1.05-.588-2.346-.72-3.935m10.083 3.935a2 2 0 0 0 .72-3.935c-.133 1.59-.388 2.885-.72 3.935"
  },
  "thumbs-up": {
    viewBox: "0 0 16 16",
    path: "M6.956 1.745C7.021.81 7.908.087 8.864.325l.261.066c.463.116.874.456 1.012.965.22.816.533 2.511.062 4.51a10 10 0 0 1 .443-.051c.713-.065 1.669-.072 2.516.21.518.173.994.681 1.2 1.273.184.532.16 1.162-.234 1.733q.086.18.138.363c.077.27.113.567.113.856s-.036.586-.113.856c-.039.135-.09.273-.16.404.169.387.107.819-.003 1.148a3.2 3.2 0 0 1-.488.901c.054.152.076.312.076.465 0 .305-.089.625-.253.912C13.1 15.522 12.437 16 11.5 16H8c-.605 0-1.07-.081-1.466-.218a4.8 4.8 0 0 1-.97-.484l-.048-.03c-.504-.307-.999-.609-2.068-.722C2.682 14.464 2 13.846 2 13V9c0-.85.685-1.432 1.357-1.615.849-.232 1.574-.787 2.132-1.41.56-.627.914-1.28 1.039-1.639.199-.575.356-1.539.428-2.59z"
  }
};
```

- [ ] **Step 2: Give `renderParagraphs` an optional icon for the first paragraph**

Replace:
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
With:
```js
function renderParagraphs(container, text, firstParagraphIcon) {
  container.innerHTML = "";
  text.split("\n\n").forEach((paragraph, index) => {
    const p = document.createElement("p");
    if (index === 0 && firstParagraphIcon) {
      p.appendChild(createIcon(firstParagraphIcon));
      p.appendChild(document.createTextNode(paragraph));
    } else {
      p.textContent = paragraph;
    }
    container.appendChild(p);
  });
}
```

- [ ] **Step 3: Pass the band's icon in `finishQuiz()`**

Replace:
```js
  els.resultHeading.textContent = `Você acertou ${state.score} de ${QUIZ_DATA.questions.length}!`;
  renderParagraphs(els.resultText, band.message);
```
With:
```js
  els.resultHeading.textContent = `Você acertou ${state.score} de ${QUIZ_DATA.questions.length}!`;
  renderParagraphs(els.resultText, band.message, band.icon);
```

- [ ] **Step 4: Strip the leading emoji and add an `icon` field to each result band in `quiz-data.js`**

Replace:
```js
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
```
With:
```js
  resultBands: [
    {
      min: 10,
      max: 10,
      icon: "trophy",
      message: "Parabéns! Você conhece muito bem os principais mitos e verdades sobre varizes.\n\nMas conhecimento não substitui uma avaliação médica. Se você tem sintomas, vasinhos ou varizes, existem tratamentos modernos que podem proporcionar mais conforto, saúde e excelentes resultados estéticos. Conheça os protocolos de tratamento do Dr. Emerson Henrique do Viva Sem Varizes."
    },
    {
      min: 7,
      max: 9,
      icon: "thumbs-up",
      message: "Você sabe bastante sobre varizes, mas ainda existem alguns mitos que podem influenciar suas decisões.\n\nCada pessoa tem um tipo de doença venosa e o tratamento ideal é sempre individualizado. Uma avaliação com o Dr. Emerson Henrique cirurgião vascular pode esclarecer todas as suas dúvidas e indicar o melhor protocolo."
    },
    {
      min: 0,
      max: 6,
      icon: "lightbulb",
      message: "Muita gente acredita nessas informações — e isso é mais comum do que parece.\n\nAs varizes ainda são cercadas por muitos mitos, o que faz muitas pessoas adiarem um tratamento que poderia melhorar sua qualidade de vida. Se você tem sintomas, vasinhos ou varizes, vale a pena conversar com Dr. Emerson Henrique que é especialista e descobrir quais tratamentos realmente fazem sentido para o seu caso."
    }
  ],
```

No new CSS rule is needed for the icon's color here: `.result-text p:first-child` already sets `color: var(--color-primary-dark)`, and `.icon-inline`'s SVG `<path fill="currentColor">` inherits that same `color` from its parent paragraph automatically (unlike Task 1's check-circle/x-circle icons, which needed an explicit rule because `.feedback-result` itself has no `color` override to inherit).

- [ ] **Step 5: Manual check**

Play through the quiz three times, answering to land in each of the three score bands (10/10, e.g. 8/10, e.g. 3/10 — the answer key is in `docs/superpowers/specs/2026-08-07-quiz-viva-sem-varizes-design.md` if needed). For each, confirm: the result screen's first paragraph starts with an icon (trophy for 10/10, thumbs-up for 7–9, lightbulb for 0–6) in the same blue as the "Você acertou X de 10!" heading, with no emoji character anywhere in the text, and every other paragraph in that band's message renders as plain text exactly as before (no icon, no missing text). Confirm `node tests/quiz-logic.test.js` still passes (this task doesn't touch score calculation, but `getResultBand` return value shape changed by adding a field — confirm nothing broke).

- [ ] **Step 6: Commit**

```bash
git add app.js quiz-data.js styles.css
git commit -m "Replace result-band emoji with inline SVG icons"
```

---

### Task 3: WhatsApp CTA button restyle

**Files:**
- Modify: `quiz-data.js` (shorten `finalCta.buttonLabel`, drop its emoji)
- Modify: `styles.css` (`.btn-whatsapp` color)

**Interfaces:**
- Consumes: nothing from Tasks 1–2.
- Produces: nothing downstream — independent, cosmetic-only task.

- [ ] **Step 1: Shorten and de-emoji the CTA button label in `quiz-data.js`**

Replace:
```js
    buttonLabel: "🔹 Agende sua avaliação com o Dr. Emerson Henrique"
```
With:
```js
    buttonLabel: "Agende sua avaliação"
```

- [ ] **Step 2: Recolor `.btn-whatsapp` to the quiz's primary blue**

Replace:
```css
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
```
With:
```css
.btn-whatsapp {
  background: var(--color-primary);
  color: #FFFFFF;
  margin-top: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-whatsapp:hover {
  background: var(--color-primary-dark);
}
```

- [ ] **Step 3: Manual check**

Reload the quiz, play through to the final CTA screen at a mobile viewport width (~375px). Confirm the button now reads "Agende sua avaliação" (no 🔹, no "com o Dr. Emerson Henrique") on a single line, in the same blue as the "Começar"/"Confirmar"/"Continuar" buttons (not WhatsApp green), with the WhatsApp brand icon still visible in white to its left. Confirm the button's link still opens WhatsApp with the score-substituted message unchanged (`node tests/quiz-logic.test.js` covers `buildWhatsAppUrl`, unaffected by this task, but re-check the live href in the browser: `document.getElementById('btn-whatsapp').href`).

- [ ] **Step 4: Commit**

```bash
git add quiz-data.js styles.css
git commit -m "Restyle final CTA button to primary blue with a shorter label"
```

---

### Task 4: End-to-end QA pass

**Files:** none (verification only — fix forward in whichever file if something's wrong, then re-run this task's checks).

- [ ] **Step 1: Regression-check the automated logic tests**

Run: `node tests/quiz-logic.test.js`
Expected: `All quiz-logic tests passed.`

- [ ] **Step 2: Grep for leftover emoji**

Run: search `app.js` and `quiz-data.js` for any of `✅ ❌ 💡 🎉 👏 🔹` (e.g. `grep -n "✅\|❌\|💡\|🎉\|👏\|🔹" app.js quiz-data.js` or equivalent). Expected: no matches — every emoji from the inventory in the design spec is gone from both files.

- [ ] **Step 3: Full playthrough at mobile width (~375px)**

Confirm every icon from the inventory renders correctly and in the right color: check-circle (green) / x-circle (red) on question feedback, lightbulb (gray) on "Porque:", trophy/thumbs-up/lightbulb (blue) on the three result bands, and the CTA button in primary blue with its one-line label. Confirm no layout regressions from Tasks 1–3 (icons don't overlap text, don't break the fixed header/footer from the prior plan, no horizontal scrollbar).

- [ ] **Step 4: Regression-check score bands and the WhatsApp link**

Using the answer key in `docs/superpowers/specs/2026-08-07-quiz-viva-sem-varizes-design.md` (all questions "Falso" except question 8 "Verdadeiro"), play through for a 10/10 score and confirm the result heading and band message (now icon-prefixed, not emoji-prefixed) are otherwise textually identical to before this plan, and that the CTA screen's WhatsApp button `href` still reads `https://wa.me/5585991018504?text=...` with the score correctly substituted.

- [ ] **Step 5: Final commit**

If Steps 1–4 all pass with no fixes needed, there's nothing to commit. If any fix was required during this task, stage and commit it with a message describing the specific bug fixed (not "QA fixes").
