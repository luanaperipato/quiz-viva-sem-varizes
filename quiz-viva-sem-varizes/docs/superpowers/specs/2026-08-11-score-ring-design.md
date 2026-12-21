# Anel de pontuação circular na tela de resultado — Design

Adendo a [`2026-08-07-quiz-viva-sem-varizes-design.md`](2026-08-07-quiz-viva-sem-varizes-design.md).
Não muda perguntas, faixas de mensagem de resultado, cálculo de score
(`quiz-logic.js` fica intocado) nem o fluxo de telas — acrescenta um elemento
visual novo à tela de resultado (`index.html`, `app.js`, `styles.css`).

## Contexto e objetivo

A tela de resultado hoje mostra só o texto "Você acertou X de 10!" como
heading. A pedido do usuário, esse heading ganha ao lado um anel circular
(estilo "gráfico de progresso") preenchido proporcionalmente ao score, com a
fração "X/10" escrita no centro, mudando de cor conforme a faixa de
pontuação: vermelho, laranja, amarelo ou verde.

## Layout (`index.html`)

O `<h2 id="result-heading">` passa a ser filho de um wrapper flex novo, ao
lado do SVG do anel:

```html
<section id="screen-result" class="screen" hidden aria-labelledby="result-heading" tabindex="-1">
  <div class="result-score">
    <h2 id="result-heading"></h2>
    <svg class="score-ring" viewBox="0 0 80 80" aria-hidden="true" focusable="false">
      <circle class="score-ring-track" cx="40" cy="40" r="34" />
      <circle id="score-ring-fg" class="score-ring-fg" cx="40" cy="40" r="34" transform="rotate(-90 40 40)" />
      <text id="score-ring-label" class="score-ring-label" x="40" y="40">0/10</text>
    </svg>
  </div>
  <div id="result-text" class="result-text"></div>
  <button id="btn-continue" class="btn btn-primary btn-fixed-bottom" type="button">Continuar</button>
</section>
```

- O heading vem antes do anel na marcação, então em telas largas o anel fica
  à direita do texto (revertido do desenho original, a pedido do usuário).
- `.result-score` é `display: flex; align-items: center; gap: 16px;
  flex-wrap: wrap`. Em viewports abaixo de ~420px — ou seja, a maioria dos
  celulares, não um caso de borda raro — o texto do heading não cabe ao lado
  do anel na mesma linha, e o `flex-wrap` deixa o heading empilhar acima do
  anel, alinhado à esquerda (não centralizado), casando com todo o resto do
  layout da tela de resultado, que também é alinhado à esquerda. Esse é o
  comportamento pretendido e correto, não um bug a corrigir depois.
- O `<svg>` inteiro é `aria-hidden="true"`: o número já é lido pelo texto do
  heading ao lado ("Você acertou X de 10!"), então o anel é puramente
  decorativo/redundante para leitor de tela.
- O círculo de preenchimento (`#score-ring-fg`) já nasce com
  `transform="rotate(-90 40 40)"` (atributo SVG, não CSS) para que seu ponto
  de início do traço fique às 12h em vez de 3h — só ele precisa dessa
  rotação; a trilha de fundo é um círculo completo (rotação não muda sua
  aparência) e o `<text>` central fica de fora da rotação, então não precisa
  de nenhuma contra-rotação para ficar na horizontal.

## Preenchimento e cor (`app.js`)

Novo bloco de constantes e função, próximos a `ICONS`:

```js
const SCORE_RING_RADIUS = 34;
const SCORE_RING_CIRCUMFERENCE = 2 * Math.PI * SCORE_RING_RADIUS;

function getScoreRingColor(score) {
  if (score <= 2) return "var(--color-incorrect)";
  if (score <= 5) return "var(--color-orange)";
  if (score <= 8) return "var(--color-yellow)";
  return "var(--color-correct)";
}

function renderScoreRing(score, total) {
  const fraction = score / total;
  const offset = SCORE_RING_CIRCUMFERENCE * (1 - fraction);
  els.scoreRingFg.style.strokeDasharray = `${SCORE_RING_CIRCUMFERENCE}`;
  els.scoreRingFg.style.strokeDashoffset = `${offset}`;
  els.scoreRingFg.style.stroke = getScoreRingColor(score);
  els.scoreRingLabel.textContent = `${score}/${total}`;
}
```

- `els.scoreRingFg` (`#score-ring-fg`) e `els.scoreRingLabel`
  (`#score-ring-label`) entram no registro `els` existente.
- `finishQuiz()` chama `renderScoreRing(state.score,
  QUIZ_DATA.questions.length)` junto das outras atualizações da tela de
  resultado (antes de `showScreen("result")`), então o anel já nasce
  preenchido/colorido corretamente quando a tela aparece.
- Faixas de cor são por pontuação absoluta (0–2 vermelho, 3–5 laranja, 6–8
  amarelo, 9–10 verde), do mesmo jeito que `resultBands` em `quiz-data.js`
  já usa `min`/`max` absolutos assumindo 10 perguntas — consistente com o
  padrão já existente no projeto, não fração genérica.

## Estilo (`styles.css`)

Duas variáveis de cor novas em `:root`, ao lado de `--color-correct`/
`--color-incorrect`:

```css
--color-orange: #F2994A;
--color-yellow: #F2C94C;
```

Regras novas:

```css
.result-score {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.score-ring {
  width: 64px;
  height: 64px;
  flex-shrink: 0;
}

.score-ring-track {
  fill: none;
  stroke: var(--color-border);
  stroke-width: 8;
}

.score-ring-fg {
  fill: none;
  stroke-width: 8;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.6s ease, stroke 0.3s ease;
}

.score-ring-label {
  text-anchor: middle;
  dominant-baseline: central;
  font: 700 15px var(--font-body);
  fill: var(--color-primary-dark);
}
```

- `.score-ring-track` usa `--color-border`, a mesma cor cinza-clara já usada
  na trilha da barra de progresso do topo (`.quiz-progress-track`) —
  reaproveita a linguagem visual já estabelecida para "trilha vazia".
  `--color-primary-dark` no texto central casa com a cor do heading
  (`.screen h1, .screen h2`) logo ao lado.
- No breakpoint já existente `@media (min-width: 640px)`, `.score-ring` ganha
  `width: 72px; height: 72px;` (mesmo breakpoint que já aumenta a fonte dos
  headings e o espaçamento do botão fixo — sem novo breakpoint).
- `.score-ring-fg` entra na lista de seletores dentro do bloco
  `@media (prefers-reduced-motion: reduce)` já existente (que hoje desliga
  transição de `.screen`, `.feedback-panel`, `.quiz-progress-bar`, `.btn`),
  para não animar o preenchimento para quem pediu movimento reduzido.

## Fora de escopo

- Nenhuma mudança em `quiz-logic.js`, `tests/quiz-logic.test.js`, conteúdo
  das perguntas, faixas de mensagem de resultado ou template do WhatsApp.
- O ícone (troféu/joinha/lâmpada) que já aparece no primeiro parágrafo de
  `#result-text` não muda — é um elemento separado do anel novo.
- Anel só aparece na tela de resultado; não há versão dele na barra de
  progresso do topo (que continua mostrando progresso de perguntas
  respondidas, não de pontuação).
- Faixas de cor fixas assumem quiz de 10 perguntas (mesma suposição que
  `resultBands` já faz hoje) — não generalizado por fração para um total
  variável.

## Testes

Sem framework de testes de UI neste projeto (ver spec base). Validação
manual: terminar o quiz com pontuação em cada uma das 4 faixas de cor (ex.:
2, 4, 7 e 10 acertos) e conferir que o anel preenche a fração correta, mostra
"X/10" legível no centro e usa a cor certa (vermelho/laranja/amarelo/verde).
Conferir em largura de tela mobile (~375px) que o anel e o texto do heading
não se sobrepõem nem estouram a tela, e que o layout continua correto no
breakpoint desktop (≥640px). Confirmar que `prefers-reduced-motion: reduce`
faz o anel aparecer já preenchido, sem animação de entrada. `node
tests/quiz-logic.test.js` continua passando sem alterações.
