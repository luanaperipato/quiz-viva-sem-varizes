# Emoji → SVG Icons + WhatsApp CTA Button Restyle — Design

Adendo a [`2026-08-07-quiz-viva-sem-varizes-design.md`](2026-08-07-quiz-viva-sem-varizes-design.md).
Não muda perguntas, faixas de pontuação, cálculo de score (`quiz-logic.js`
fica intocado) nem o fluxo de telas — só a forma como certos textos são
exibidos (`app.js`, `quiz-data.js`, `styles.css`) e a aparência/copy do
botão final de CTA.

## Contexto e objetivo

O quiz usa emojis Unicode (✅ ❌ 💡 🎉 👏 🔹) como prefixo de texto em seis
lugares. Emojis renderizam de forma inconsistente entre plataformas/fontes
do sistema. Trocar todos por pequenos ícones SVG inline, preenchidos,
seguindo o mesmo padrão já usado no ícone do WhatsApp (`<svg><path
fill="currentColor">`, embutido no HTML/gerado no JS, sem biblioteca
externa nem requisição de rede).

Além disso, o botão final de CTA ("Agende sua avaliação...") muda de cor
(verde da marca WhatsApp → azul primário do quiz) e o texto é encurtado
pra caber numa linha só.

## Inventário emoji → ícone

| Local | Emoji atual | Ícone | Cor |
|---|---|---|---|
| `app.js` feedback "Você acertou!" | ✅ | `check-circle` (preenchido) | `--color-correct` |
| `app.js` feedback "Você errou." | ❌ | `x-circle` (preenchido) | `--color-incorrect` |
| `app.js` "Porque: ..." | 💡 | `lightbulb` (preenchido) | `--color-text-muted` |
| `quiz-data.js` faixa 10/10 | 🎉 | `trophy` (preenchido) | `--color-primary-dark` |
| `quiz-data.js` faixa 7–9 | 👏 | `thumbs-up` (preenchido) | `--color-primary-dark` |
| `quiz-data.js` faixa 0–6 | 💡 | `lightbulb` (mesmo ícone da explicação) | `--color-primary-dark` |
| `quiz-data.js` `finalCta.buttonLabel` | 🔹 | *(nenhum — removido, não substituído)* | — |

O 🔹 do botão final é puramente decorativo (separador sem significado
próprio) e o botão já tem o ícone de marca do WhatsApp ao lado do texto —
adicionar um segundo ícone ali poluiria visualmente. É removido, não
trocado por outro ícone.

Os ícones das faixas de resultado usam a cor de texto do heading
(`--color-primary-dark`, igual ao `#result-heading`) por estarem dentro do
parágrafo já emphasizado (`.result-text p:first-child`), não a cor
primária de fundo dos botões.

## Origem dos ícones

Ícones vêm do conjunto [Bootstrap Icons](https://icons.getbootstrap.com/)
(licença MIT, uso livre embutindo o `<path>` diretamente no HTML/JS, sem
adicionar dependência nem requisição externa — mesmo padrão do ícone do
WhatsApp já existente): `check-circle-fill`, `x-circle-fill`,
`lightbulb-fill`, `trophy-fill`, `hand-thumbs-up-fill`. Todos `viewBox="0
0 16 16"`, um único `<path fill="currentColor">` cada, exatamente no
formato do ícone do WhatsApp atual (só que com um `viewBox` menor, 16×16
em vez de 32×32, por serem ícones de UI pequenos em vez de um ícone de
marca).

## Renderização (`app.js`)

Como os mesmos ícones aparecem em múltiplos lugares dinâmicos (o
`lightbulb` aparece duas vezes: na explicação de cada pergunta e na faixa
de resultado 0–6), os ícones são centralizados num pequeno registro no
topo de `app.js`:

```js
const ICONS = {
  "check-circle": { viewBox: "0 0 16 16", path: "<path data>" },
  "x-circle": { viewBox: "0 0 16 16", path: "<path data>" },
  lightbulb: { viewBox: "0 0 16 16", path: "<path data>" },
  trophy: { viewBox: "0 0 16 16", path: "<path data>" },
  "thumbs-up": { viewBox: "0 0 16 16", path: "<path data>" }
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

(`<path data>` placeholders above are filled in with the real Bootstrap
Icons path strings named in "Origem dos ícones" when this is implemented
— this design doc fixes the *icon names, structure, and integration
points*, not the literal path geometry.)

Three call sites change from plain `textContent` assignment to
icon-then-text DOM construction:

- **`confirmAnswer()`**: `els.feedbackResult` gets `createIcon("check-circle"
  | "x-circle")` followed by a text node `"Você acertou!"` / `"Você
  errou."` (emoji prefix dropped from the string).
- **`confirmAnswer()`**: `els.feedbackExplanation` gets
  `createIcon("lightbulb")` followed by a text node `"Porque: " +
  question.explanation` (emoji prefix dropped).
- **`renderParagraphs(container, text, firstParagraphIcon)`**: gains a
  third parameter. Only the first `\n\n`-delimited paragraph gets an icon
  prepended (matching the existing `.result-text p:first-child` emphasis
  styling) — every other paragraph renders as plain text exactly as
  today. `finishQuiz()` calls it as `renderParagraphs(els.resultText,
  band.message, band.icon)`, reading the new `icon` field off the matched
  result band (see below).

## Dados (`quiz-data.js`)

- Each entry in `resultBands` gains an `icon` field (`"trophy"` for the
  10/10 band, `"thumbs-up"` for 7–9, `"lightbulb"` for 0–6) and its
  `message` string's leading emoji + space is removed — the message text
  itself is otherwise unchanged (same wording, same `\n\n` paragraph
  breaks).
- `finalCta.buttonLabel` changes from `"🔹 Agende sua avaliação com o Dr.
  Emerson Henrique"` to `"Agende sua avaliação"`.

## Estilo (`styles.css`)

- New `.icon-inline` rule sizes and aligns every generated icon consistently
  wherever it appears inside a `<p>` (feedback result/explanation, result
  paragraph) — sized relative to the surrounding text (`em`-based) and
  vertically centered against the text baseline, with a small right margin
  separating it from the following text. This is a plain inline SVG inside
  a text-flow paragraph (not a flex row), so alignment is handled via
  `vertical-align`, not `display: flex`.
- `.btn-whatsapp`'s background color changes from `#25D366` (WhatsApp
  green) to `var(--color-primary)`, and its `:hover` background from
  `#1DA851` to `var(--color-primary-dark)` — matching `.btn-primary`'s
  colors exactly, so the final CTA button reads as visually consistent
  with Começar/Confirmar/Continuar rather than standing out in WhatsApp's
  brand green. The WhatsApp brand SVG icon inside the button (already
  present, unchanged) keeps using `currentColor`, so it automatically
  switches from white-on-green to white-on-blue.

## Fora de escopo

- No change to `quiz-logic.js`, `tests/quiz-logic.test.js`, question
  content, result-band score thresholds, or the WhatsApp message template.
- No change to the WhatsApp brand icon itself (the 32×32 icon already
  inside `#btn-whatsapp`) — only the button's background color.
- No icon added to the CTA button beyond the WhatsApp brand icon already
  there (the 🔹 is removed, not replaced).
- No new build step or icon font/library dependency — icons stay inline
  SVG, hand-copied from Bootstrap Icons' MIT-licensed path data, same as
  the existing WhatsApp icon.

## Testes

Sem framework de testes de UI neste projeto (ver spec base). Validação
manual: responder uma pergunta certa e uma errada e confirmar que o ícone
(não mais o emoji) aparece ao lado de "Você acertou!"/"Você errou." e de
"Porque: ...", com a cor certa. Terminar o quiz com pontuação em cada uma
das 3 faixas (10, entre 7–9, até 6) e confirmar que o ícone certo
(troféu/joinha/lâmpada) aparece só no primeiro parágrafo de cada mensagem
de resultado, sem emoji sobrando no texto. Confirmar que o botão final
("Agende sua avaliação") aparece azul (não mais verde), numa linha só, em
largura de tela mobile (~375px). `node tests/quiz-logic.test.js` continua
passando sem alterações.
