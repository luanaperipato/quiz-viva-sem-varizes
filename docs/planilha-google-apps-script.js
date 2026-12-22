// Script da planilha que recebe as respostas e os contatos do quiz.
//
// Como instalar / atualizar:
// 1. Na planilha: Extensões → Apps Script, apague o que estiver lá e cole este arquivo inteiro. Salve.
// 2. Primeira vez: Implantar → Nova implantação → tipo "App da Web"
//      - Executar como: Eu
//      - Quem pode acessar: Qualquer pessoa
//    Copie a URL (termina em /exec) e cole em quiz-data.js → leadForm.endpoint.
//    Atualização: Implantar → Gerenciar implantações → ✏️ → Versão: "Nova versão" → Implantar
//    (a URL continua a mesma).
//
// Como funciona:
// - Quem termina o quiz vira uma linha, com as respostas (mesmo sem deixar contato).
// - Se a pessoa deixar nome e WhatsApp ou clicar no botão do WhatsApp, a MESMA linha é
//   atualizada (o quiz manda um ID igual em todos os envios da mesma pessoa).
// - O cabeçalho é criado sozinho se a planilha estiver vazia.

// Ordem das colunas: [campo enviado pelo quiz, título na planilha]
const COLUNAS = [
  ["data", "Data"],
  ["nome", "Nome"],
  ["whatsapp", "WhatsApp"],
  ["pergunta1", "Pergunta 1 – Caso"],
  ["pergunta2", "Pergunta 2"],
  ["pergunta3", "Pergunta 3"],
  ["clicouWhatsapp", "Clicou no WhatsApp"],
  ["id", "ID"]
];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (!p.id) return ContentService.createTextOutput("sem id");

  // Evita que dois envios ao mesmo tempo da mesma pessoa criem linhas duplicadas.
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(COLUNAS.map((c) => c[1]));
      sheet.setFrozenRows(1);
    }

    const campos = COLUNAS.map((c) => c[0]);
    const colId = campos.indexOf("id") + 1;
    const ultima = sheet.getLastRow();

    // Procura a linha dessa pessoa pelo ID.
    let linha = -1;
    if (ultima > 1) {
      const ids = sheet.getRange(2, colId, ultima - 1, 1).getValues();
      for (let i = ids.length - 1; i >= 0; i--) {
        if (String(ids[i][0]) === p.id) {
          linha = i + 2;
          break;
        }
      }
    }

    // O "'" mantém o número como texto (sem virar notação científica).
    const valor = (campo) => (campo === "whatsapp" ? "'" + p[campo] : p[campo]);

    if (linha === -1) {
      // Pessoa nova: cria a linha inteira.
      const valores = campos.map((campo) => (p[campo] ? valor(campo) : ""));
      if (!p.clicouWhatsapp) valores[campos.indexOf("clicouWhatsapp")] = "Não";
      sheet.getRange(ultima + 1, 1, 1, campos.length).setValues([valores]);
    } else {
      // Pessoa já registrada: atualiza só as células que chegaram agora
      // (a data do primeiro envio é mantida).
      campos.forEach((campo, i) => {
        if (!p[campo] || campo === "data" || campo === "id") return;
        sheet.getRange(linha, i + 1).setValue(valor(campo));
      });
    }
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}
