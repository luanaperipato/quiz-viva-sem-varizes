// Monta o resumo das respostas, uma linha por pergunta: "1. Varizes nutridoras"
function summarizeAnswers(questions, answers) {
  return questions
    .map((question, index) => {
      const option = question.options[answers[index]];
      return option ? `${index + 1}. ${option.label}` : null;
    })
    .filter(Boolean)
    .join("\n");
}

function buildWhatsAppUrl(phone, messageTemplate, answersSummary) {
  const message = messageTemplate.replace("{answers}", answersSummary);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

// Deixa só os dígitos do telefone, sem o código do país (55), se houver.
function normalizePhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  return digits.length > 11 && digits.startsWith("55") ? digits.slice(2) : digits;
}

// Celular ou fixo brasileiro com DDD: 10 ou 11 dígitos.
function isValidPhone(value) {
  const digits = normalizePhone(value);
  return digits.length === 10 || digits.length === 11;
}

// Máscara enquanto a pessoa digita: (85) 99999-9999
function formatPhone(value) {
  const digits = String(value || "").replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : "";
  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);
  const split = rest.length > 8 ? 5 : 4;
  if (rest.length <= split) return `(${ddd}) ${rest}`;
  return `(${ddd}) ${rest.slice(0, split)}-${rest.slice(split)}`;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { summarizeAnswers, buildWhatsAppUrl, normalizePhone, isValidPhone, formatPhone };
}
