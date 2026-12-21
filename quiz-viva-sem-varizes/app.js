const state = {
  currentQuestionIndex: 0,
  answers: [],
  selectedOption: null
};

const screens = {
  intro: document.getElementById("screen-intro"),
  question: document.getElementById("screen-question"),
  response: document.getElementById("screen-response"),
  cta: document.getElementById("screen-cta")
};

const els = {
  progressBar: document.getElementById("quiz-progress-bar"),
  progressLabel: document.getElementById("quiz-progress-label"),
  introHeading: document.getElementById("intro-heading"),
  introText: document.getElementById("intro-text"),
  btnStart: document.getElementById("btn-start"),
  questionEyebrow: document.getElementById("question-eyebrow"),
  questionText: document.getElementById("question-text"),
  answerOptions: document.getElementById("answer-options"),
  btnConfirm: document.getElementById("btn-confirm"),
  responseEyebrow: document.getElementById("response-eyebrow"),
  responseChoice: document.getElementById("response-choice"),
  responseHeading: document.getElementById("response-heading"),
  responseImage: document.getElementById("response-image"),
  responseText: document.getElementById("response-text"),
  btnNext: document.getElementById("btn-next"),
  ctaHeading: document.getElementById("cta-heading"),
  ctaText: document.getElementById("cta-text"),
  btnWhatsapp: document.getElementById("btn-whatsapp"),
  btnWhatsappLabel: document.getElementById("btn-whatsapp-label")
};

const HIGHLIGHT_NAME = "Dr. Emerson Henrique";

function appendWithHighlight(parent, text) {
  text.split(HIGHLIGHT_NAME).forEach((chunk, index, chunks) => {
    parent.appendChild(document.createTextNode(chunk));
    if (index < chunks.length - 1) {
      const strong = document.createElement("strong");
      strong.className = "highlight-name";
      strong.textContent = HIGHLIGHT_NAME;
      parent.appendChild(strong);
    }
  });
}

function renderParagraphs(container, text) {
  container.innerHTML = "";
  text.split("\n\n").forEach((paragraph) => {
    const p = document.createElement("p");
    appendWithHighlight(p, paragraph);
    container.appendChild(p);
  });
}

// Shows an image only once it loads; a missing file just stays hidden.
function setOptionalImage(img, src, alt) {
  img.hidden = true;
  img.onload = () => {
    img.hidden = false;
  };
  img.onerror = () => {
    img.hidden = true;
  };
  img.alt = alt;
  img.src = src;
}

function showScreen(name) {
  Object.values(screens).forEach((el) => {
    el.hidden = true;
  });
  revealWithAnimation(screens[name]);
  screens[name].focus();
  window.scrollTo(0, 0);
}

function revealWithAnimation(el) {
  el.hidden = false;
  el.classList.add("is-entering");
  void el.offsetWidth;
  el.classList.remove("is-entering");
}

function setProgress(steps) {
  // Each question has two steps (question + response).
  const total = QUIZ_DATA.questions.length * 2;
  els.progressBar.style.width = `${(steps / total) * 100}%`;
}

function renderIntro() {
  els.introHeading.textContent = QUIZ_DATA.intro.heading;
  els.introText.textContent = QUIZ_DATA.intro.text;
  els.btnStart.textContent = QUIZ_DATA.intro.cta;
  setProgress(0);
}

function startQuiz() {
  state.currentQuestionIndex = 0;
  state.answers = [];
  renderQuestion();
  showScreen("question");
}

function createOptionButton(option, index, showImage) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn btn-answer";
  btn.setAttribute("role", "radio");
  btn.setAttribute("aria-checked", "false");
  btn.dataset.index = String(index);

  const row = document.createElement("span");
  row.className = "answer-row";

  const letter = document.createElement("span");
  letter.className = "answer-letter";
  letter.setAttribute("aria-hidden", "true");
  letter.textContent = option.letter;

  const label = document.createElement("span");
  label.className = "answer-label";
  label.textContent = option.label;

  row.append(letter, label);
  btn.appendChild(row);

  if (showImage && option.image) {
    const img = document.createElement("img");
    img.className = "answer-image";
    setOptionalImage(img, option.image, "");
    btn.appendChild(img);
  }

  btn.addEventListener("click", () => selectOption(index));
  return btn;
}

function renderQuestion() {
  const question = QUIZ_DATA.questions[state.currentQuestionIndex];
  const total = QUIZ_DATA.questions.length;
  const current = state.currentQuestionIndex + 1;

  state.selectedOption = null;

  els.questionEyebrow.textContent = `Pergunta ${current} de ${total}`;
  els.questionText.textContent = question.text;
  els.answerOptions.innerHTML = "";
  question.options.forEach((option, index) => {
    els.answerOptions.appendChild(createOptionButton(option, index, question.imagesInOptions));
  });
  els.btnConfirm.disabled = true;

  setProgress(state.currentQuestionIndex * 2);
  els.progressLabel.textContent = `Pergunta ${current} de ${total}`;
}

function selectOption(index) {
  state.selectedOption = index;
  els.answerOptions.querySelectorAll(".btn-answer").forEach((btn) => {
    const isSelected = Number(btn.dataset.index) === index;
    btn.classList.toggle("is-selected", isSelected);
    btn.setAttribute("aria-checked", String(isSelected));
  });
  els.btnConfirm.disabled = false;
}

function confirmAnswer() {
  if (state.selectedOption === null) return;

  const question = QUIZ_DATA.questions[state.currentQuestionIndex];
  const option = question.options[state.selectedOption];
  state.answers[state.currentQuestionIndex] = state.selectedOption;

  const isLastQuestion = state.currentQuestionIndex === QUIZ_DATA.questions.length - 1;

  els.responseEyebrow.textContent = `Pergunta ${state.currentQuestionIndex + 1} de ${QUIZ_DATA.questions.length}`;
  els.responseChoice.textContent = `Sua resposta: ${option.letter} — ${option.label}`;
  els.responseHeading.textContent = option.responseTitle;
  setOptionalImage(els.responseImage, option.image, option.label);
  renderParagraphs(els.responseText, option.response);
  els.btnNext.textContent = isLastQuestion ? "Continuar" : "Próxima pergunta";

  setProgress(state.currentQuestionIndex * 2 + 1);
  showScreen("response");
}

function goToNext() {
  const isLastQuestion = state.currentQuestionIndex === QUIZ_DATA.questions.length - 1;

  if (isLastQuestion) {
    renderCta();
    return;
  }

  state.currentQuestionIndex += 1;
  renderQuestion();
  showScreen("question");
}

function renderCta() {
  els.ctaHeading.textContent = QUIZ_DATA.finalCta.heading;
  els.ctaText.innerHTML = "";
  appendWithHighlight(els.ctaText, QUIZ_DATA.finalCta.text);
  els.btnWhatsappLabel.textContent = QUIZ_DATA.finalCta.buttonLabel;
  els.btnWhatsapp.href = buildWhatsAppUrl(
    QUIZ_DATA.whatsapp.phone,
    QUIZ_DATA.whatsapp.messageTemplate,
    summarizeAnswers(QUIZ_DATA.questions, state.answers)
  );

  setProgress(QUIZ_DATA.questions.length * 2);
  showScreen("cta");
}

function init() {
  renderIntro();
  showScreen("intro");

  els.btnStart.addEventListener("click", startQuiz);
  els.btnConfirm.addEventListener("click", confirmAnswer);
  els.btnNext.addEventListener("click", goToNext);
}

init();
