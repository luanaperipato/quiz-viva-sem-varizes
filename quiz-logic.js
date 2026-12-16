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

if (typeof module !== "undefined" && module.exports) {
  module.exports = { summarizeAnswers, buildWhatsAppUrl };
}
