const state = {
  currentQuestionIndex: 0,
  answers: [],
  selectedOption: null,
  sessionId: null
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
  btnWhatsappLabel: document.getElementById("btn-whatsapp-label"),
  leadForm: document.getElementById("lead-form"),
  leadHeading: document.getElementById("lead-heading"),
  leadText: document.getElementById("lead-text"),
  leadName: document.getElementById("lead-name"),
  leadPhone: document.getElementById("lead-phone"),
  leadMessage: document.getElementById("lead-message"),
  btnLead: document.getElementById("btn-lead")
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

  renderLeadForm();
  setProgress(QUIZ_DATA.questions.length * 2);
  showScreen("cta");

  // Registra as respostas na planilha mesmo que a pessoa não deixe o contato.
  state.sessionId = createSessionId();
  sendToSheet(quizSheetFields()).catch(() => {});
}

function createSessionId() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

// Data + uma coluna por pergunta: pergunta1, pergunta2, pergunta3
function quizSheetFields() {
  const fields = { data: new Date().toLocaleString("pt-BR") };
  QUIZ_DATA.questions.forEach((question, index) => {
    const option = question.options[state.answers[index]];
    fields[`pergunta${index + 1}`] = option ? `${option.letter}. ${option.label}` : "";
  });
  return fields;
}

// Envia para a planilha. Todos os envios da mesma pessoa usam o mesmo id,
// e o script da planilha atualiza a mesma linha em vez de criar outra.
function sendToSheet(fields) {
  const endpoint = QUIZ_DATA.leadForm.endpoint;
  const body = new URLSearchParams({ id: state.sessionId, ...fields });
  if (!endpoint) {
    console.warn("leadForm.endpoint não configurado em quiz-data.js; nada enviado.", Object.fromEntries(body));
    return Promise.resolve();
  }
  // no-cors: permite enviar para o Google Apps Script sem configuração extra de CORS.
  // keepalive: o envio continua mesmo se a pessoa sair da página (ex.: ao abrir o WhatsApp).
  return fetch(endpoint, { method: "POST", mode: "no-cors", keepalive: true, body });
}

function trackWhatsappClick() {
  sendToSheet({ clicouWhatsapp: "Sim" }).catch(() => {});
}

function renderLeadForm() {
  const config = QUIZ_DATA.leadForm;
  els.leadHeading.textContent = config.heading;
  els.leadText.textContent = config.text;
  els.btnLead.textContent = config.buttonLabel;
}

function setLeadMessage(text, type) {
  els.leadMessage.textContent = text;
  els.leadMessage.className = `lead-message${type ? ` is-${type}` : ""}`;
}

async function submitLead(event) {
  event.preventDefault();
  const config = QUIZ_DATA.leadForm;
  const name = els.leadName.value.trim();
  const phone = els.leadPhone.value;

  if (!name) {
    setLeadMessage("Por favor, preencha seu nome.", "error");
    els.leadName.focus();
    return;
  }
  if (!isValidPhone(phone)) {
    setLeadMessage("Confira o número de WhatsApp com DDD.", "error");
    els.leadPhone.focus();
    return;
  }

  els.btnLead.disabled = true;
  setLeadMessage("Enviando...", "");

  try {
    // Reenvia também as respostas: se a linha do quiz não tiver chegado, ela é criada completa.
    await sendToSheet({ ...quizSheetFields(), nome: name, whatsapp: normalizePhone(phone) });
    els.leadForm.classList.add("is-sent");
    setLeadMessage(config.successMessage, "success");
  } catch (error) {
    els.btnLead.disabled = false;
    setLeadMessage(config.errorMessage, "error");
  }
}

function init() {
  renderIntro();
  showScreen("intro");

  els.btnStart.addEventListener("click", startQuiz);
  els.btnConfirm.addEventListener("click", confirmAnswer);
  els.btnNext.addEventListener("click", goToNext);
  els.leadForm.addEventListener("submit", submitLead);
  els.btnWhatsapp.addEventListener("click", trackWhatsappClick);
  els.leadPhone.addEventListener("input", () => {
    els.leadPhone.value = formatPhone(els.leadPhone.value);
  });
}

init();
