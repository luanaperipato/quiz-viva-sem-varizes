// Onde o quiz está: a página inteira (index.html) ou a área isolada da versão WordPress,
// que define QUIZ_ROOT antes de carregar este arquivo (ver tools/gerar-wordpress.ps1).
const quizRoot = typeof QUIZ_ROOT !== "undefined" ? QUIZ_ROOT : document;

const state = {
  currentQuestionIndex: 0,
  answers: [],
  selectedOption: null,
  sessionId: null
};

const screens = {
  intro: quizRoot.getElementById("screen-intro"),
  question: quizRoot.getElementById("screen-question"),
  response: quizRoot.getElementById("screen-response"),
  cta: quizRoot.getElementById("screen-cta")
};

const els = {
  progressBar: quizRoot.getElementById("quiz-progress-bar"),
  progressLabel: quizRoot.getElementById("quiz-progress-label"),
  introHeading: quizRoot.getElementById("intro-heading"),
  introText: quizRoot.getElementById("intro-text"),
  btnStart: quizRoot.getElementById("btn-start"),
  questionEyebrow: quizRoot.getElementById("question-eyebrow"),
  questionText: quizRoot.getElementById("question-text"),
  answerOptions: quizRoot.getElementById("answer-options"),
  btnConfirm: quizRoot.getElementById("btn-confirm"),
  responseEyebrow: quizRoot.getElementById("response-eyebrow"),
  responseChoice: quizRoot.getElementById("response-choice"),
  responseHeading: quizRoot.getElementById("response-heading"),
  responseImage: quizRoot.getElementById("response-image"),
  responseText: quizRoot.getElementById("response-text"),
  btnNext: quizRoot.getElementById("btn-next"),
  ctaHeading: quizRoot.getElementById("cta-heading"),
  ctaText: quizRoot.getElementById("cta-text"),
  btnWhatsapp: quizRoot.getElementById("btn-whatsapp"),
  btnWhatsappLabel: quizRoot.getElementById("btn-whatsapp-label"),
  leadForm: quizRoot.getElementById("lead-form"),
  leadHeading: quizRoot.getElementById("lead-heading"),
  leadText: quizRoot.getElementById("lead-text"),
  leadName: quizRoot.getElementById("lead-name"),
  leadPhone: quizRoot.getElementById("lead-phone"),
  leadMessage: quizRoot.getElementById("lead-message"),
  btnLead: quizRoot.getElementById("btn-lead")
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

// Com imageBaseUrl preenchido, troca "assets/quiz/p1-a.jpg" por "<imageBaseUrl>p1-a.jpg",
// mas só quando o quiz está no mesmo domínio das imagens: a hospedagem do WordPress
// bloqueia imagens pedidas por outros sites (hotlink). Fora dele (GitHub, computador),
// usa a pasta assets.
function imageUrl(path) {
  const base = QUIZ_DATA.imageBaseUrl;
  if (!path || !base) return path;
  const imageHost = new URL(base).hostname.replace(/^www\./, "");
  if (location.hostname.replace(/^www\./, "") !== imageHost) return path;
  return base + path.split("/").pop();
}

// Shows an image only once it loads; a missing file just stays hidden.
function setOptionalImage(img, src, alt) {
  src = imageUrl(src);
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
  if (quizRoot.host) {
    quizRoot.host.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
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
  const logo = quizRoot.querySelector(".quiz-logo");
  logo.src = imageUrl(logo.dataset.src);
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
