const assert = require("assert");
const { summarizeAnswers, buildWhatsAppUrl } = require("../quiz-logic.js");
const QUIZ_DATA = require("../quiz-data.js");

// Estrutura dos dados: 3 perguntas, 5 opções (A–E) cada, todas com resposta
assert.strictEqual(QUIZ_DATA.questions.length, 3, "quiz should have 3 questions");
QUIZ_DATA.questions.forEach((question, qi) => {
  assert.strictEqual(question.options.length, 5, `question ${qi + 1} should have 5 options`);
  question.options.forEach((option, oi) => {
    assert.strictEqual(option.letter, "ABCDE"[oi], `question ${qi + 1} option ${oi} letter`);
    assert.ok(option.label && option.response, `question ${qi + 1} option ${option.letter} needs label and response`);
  });
});

// summarizeAnswers
const questions = [
  { options: [{ label: "A1" }, { label: "B1" }] },
  { options: [{ label: "A2" }, { label: "B2" }] }
];
assert.strictEqual(summarizeAnswers(questions, [1, 0]), "1. B1\n2. A2");
assert.strictEqual(summarizeAnswers(questions, [0]), "1. A1", "unanswered questions are skipped");

// buildWhatsAppUrl
const url = buildWhatsAppUrl("5585991018504", "Respostas: {answers}", "1. B1");
assert.strictEqual(
  url,
  "https://wa.me/5585991018504?text=Respostas%3A%201.%20B1",
  "URL should encode the message with the answers substituted"
);

console.log("All quiz-logic tests passed.");
