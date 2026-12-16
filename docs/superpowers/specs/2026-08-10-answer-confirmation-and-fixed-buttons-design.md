# Confirmação de resposta, botões fixos no rodapé e cabeçalho com logo — Design

Adendo a [`2026-08-07-quiz-viva-sem-varizes-design.md`](2026-08-07-quiz-viva-sem-varizes-design.md).
Estrutura de dados (`quiz-data.js`) e pontuação (`quiz-logic.js`) não mudam — esta é
uma mudança de interação (`app.js`) e layout (`styles.css`/`index.html`), mais a
adição de um asset de imagem novo (`assets/`).

## Contexto e objetivo

Hoje, clicar em "Verdadeiro"/"Falso" já responde a pergunta na hora: mostra o
feedback (certo/errado + explicação) e desabilita as alternativas, sem chance de o
usuário revisar a escolha antes de confirmar. O botão "Próxima" fica dentro do painel
de feedback.

Mudança pedida:
1. Selecionar uma alternativa não responde mais na hora — só marca a seleção.
   Um botão "Confirmar" separado é que efetivamente registra a resposta e revela o
   feedback. Depois de confirmado, esse mesmo botão vira "Próximo".
2. O botão de confirmar/próximo sai de dentro do painel de feedback.
3. Os botões de ação principais de cada tela — Começar (intro), Confirmar/Próximo
   (pergunta), Continuar (resultado) e Entrar em contato (CTA final) — ficam fixos
   na parte inferior da viewport, sempre visíveis, em vez de dentro do fluxo normal
   do conteúdo.
4. Um cabeçalho com a logo "Viva Sem Varizes" passa a ficar fixo no topo da
   viewport, visível em todas as telas do quiz.

## Fluxo de resposta (tela de pergunta)

Estados do botão de ação da tela de pergunta (`#btn-confirm`):

1. **Pergunta recém-renderizada, nada selecionado** — texto "Confirmar", `disabled`.
2. **Uma alternativa selecionada, ainda não confirmada** — texto "Confirmar",
   habilitado. Selecionar a outra alternativa antes de confirmar simplesmente troca
   qual fica marcada (`is-selected`) — sem limite de trocas.
3. **Confirmado** — `state.answers[index]` é gravado, `#feedback-panel` aparece
   (certo/errado + explicação), as duas alternativas ficam `disabled`, e o botão
   passa a exibir "Próximo".
4. **Clique em "Próximo"** — avança para a próxima pergunta (ou finaliza o quiz, se
   for a última), e a nova pergunta volta ao estado 1.

É o mesmo elemento `<button>` mudando de rótulo e de ação conforme o estado — não
dois botões diferentes. Um único handler decide a ação olhando se a resposta atual
já foi confirmada (`#feedback-panel` visível ou não / uma flag de estado).

`state.selectedAnswer` guarda a alternativa marcada mas ainda não confirmada; é
resetado a cada `renderQuestion()`.

## Estrutura HTML (`index.html`)

- `#btn-next` é renomeado para `#btn-confirm` e sai de dentro de `#feedback-panel`,
  passando a ser o último filho de `#screen-question` (irmão de `.answer-options` e
  de `#feedback-panel`, não mais filho deste último).
- `#btn-start`, `#btn-confirm`, `#btn-continue` e `#btn-whatsapp` recebem a classe
  adicional `btn-fixed-bottom`.
- Nenhum outro ID muda.

## Botões fixos no rodapé (`styles.css`)

- Nova classe `.btn-fixed-bottom`: `position: fixed`, centralizada horizontalmente,
  mesma largura útil do card (`min(440px, 100vw - 40px)`), ancorada a uma distância
  fixa do rodapé da viewport (ex.: 20px).
- Como as telas (`.screen[hidden]`) usam `display: none` quando inativas, o botão
  fixo de uma tela escondida também fica escondido — não é preciso lógica extra de
  show/hide além da já existente por tela.
- Cada `.screen` ganha `padding-bottom` suficiente para o conteúdo não ficar coberto
  pelo botão flutuante (rede de segurança para telas pequenas ou fonte ampliada,
  ainda que o quiz normalmente caiba sem rolagem).
- `#btn-confirm` desabilitado (estado 1 acima) ganha estilo visualmente apagado
  (opacidade reduzida) além do `cursor: default` que `.btn:disabled` já aplica, para
  deixar claro que a ação não está disponível ainda.

## Lógica (`app.js`)

- `selectAnswer(userAnswer)`: substitui a chamada direta a `handleAnswer` no clique
  das alternativas. Marca `state.selectedAnswer`, atualiza `is-selected` nos dois
  botões (permitindo re-seleção), habilita `#btn-confirm`.
- `confirmAnswer()`: lógica que hoje está em `handleAnswer` (gravar resposta,
  calcular acerto/erro, mostrar `feedback-panel`, desabilitar alternativas) — passa
  a rodar a partir de `state.selectedAnswer` em vez de receber o valor direto do
  clique. Ao final, muda o texto de `#btn-confirm` para "Próximo".
- `renderQuestion()`: além do reset já existente, volta `#btn-confirm` para texto
  "Confirmar" e `disabled = true`, e limpa `state.selectedAnswer`.
- Handler único em `#btn-confirm`: se a pergunta atual ainda não foi confirmada,
  chama `confirmAnswer()`; se já foi, chama `goToNextQuestion()` (função existente,
  sem mudanças).

## Cabeçalho com logo (`index.html`, `styles.css`, novo asset)

- Logo copiada do arquivo de marca (`marca-viva-sem-varizes_alternativa-em-linha.png`,
  fora do repositório) para `assets/logo-viva-sem-varizes.png`, dentro do projeto,
  e referenciada por caminho relativo — nenhuma dependência de pasta externa.
- `.quiz-header` (hoje só um wrapper vazio em volta da barra de progresso) passa a
  conter também a logo, numa linha acima da barra de progresso fina:
  ```html
  <header class="quiz-header">
    <div class="quiz-brand">
      <img class="quiz-logo" src="assets/logo-viva-sem-varizes.png" alt="Viva Sem Varizes" />
    </div>
    <div id="quiz-progress" class="quiz-progress" hidden>...</div>
  </header>
  ```
- `.quiz-header` inteiro passa a ser `position: fixed; top: 0; left: 0; right: 0`
  (a barra de progresso deixa de ter seu próprio `position: fixed` isolado — herda o
  posicionamento do header pai) — visível em todas as telas, já que fica fora dos
  elementos `.screen` que trocam de visibilidade.
- Logo alinhada à esquerda, altura enxuta (comparável a um header de site, não um
  banner), fundo igual a `--color-bg` para não parecer um bloco branco destacado
  sobre o fundo off-white do quiz.
- `.quiz-app` ganha `padding-top` igual à altura do cabeçalho (logo + barra de
  progresso), para nenhum conteúdo — incluindo a tela de intro — ficar coberto por
  ele. Substitui o `padding-top` específico do breakpoint `min-width: 640px` que
  existe hoje só para desktop.

## Fora de escopo

- Conteúdo das perguntas, faixas de resultado e CTA final (`quiz-data.js`) — sem
  mudanças.
- Cálculo de score (`quiz-logic.js`) — sem mudanças.
- Nenhuma pergunta passa a ter mais de duas alternativas nem barra a re-seleção
  antes de confirmar.
- Sem link/clique na logo (não navega para lugar nenhum) — é só identidade visual.

## Testes

Sem framework de testes de UI neste projeto (ver spec base). Validação manual:
- Selecionar uma alternativa, trocar para a outra antes de confirmar, confirmar, e
  checar que a resposta gravada é a última selecionada.
- Confirmar que o botão de ação de cada tela permanece visível e clicável rolando a
  página (em telas onde o conteúdo force rolagem) e sem rolar (caso comum).
- Confirmar que o cabeçalho com a logo permanece visível e fixo em todas as 4 telas,
  e que nenhum título/texto fica coberto por ele logo ao carregar cada tela.
- Percorrer o quiz do início ao fim (10 perguntas) e conferir que o score final e o
  link do WhatsApp continuam corretos.
