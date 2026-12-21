# Quiz "Viva Sem Varizes" — Design

## Contexto

Quiz educativo/interativo para o Dr. Emerson Henrique (CRM 6096), especialista em varizes
pela Sociedade Brasileira de Angiologia e Cirurgia Vascular, em Fortaleza-CE
(clínica "Viva Sem Varizes"). O quiz será divulgado principalmente via link na bio do
Instagram (@vivasemvarizes, ~18,6 mil seguidores).

- Site: https://vivasemvarizes.com.br/
- Instagram: https://www.instagram.com/vivasemvarizes/
- WhatsApp da clínica: 5585991018504
- Endereço: Av. Pontes Vieira, 2340, 8º andar, sala 801 - Dionísio Torres, Fortaleza-CE

## Objetivo

Quiz de mitos-e-verdades ("Você realmente entende de varizes?") com 10 perguntas de
Verdadeiro/Falso. Não é uma ferramenta de triagem médica formal nem um formulário de
captação de lead — o foco é engajar e educar. Cada pergunta tem uma única resposta
correta; o **score é o número de acertos (0–10)**. Ao final, o usuário cai numa faixa
de resultado com mensagem personalizada, seguida de um card final com chamada
curiosa (não uma CTA genérica) que leva ao WhatsApp.

## Fora de escopo

- Sem backend, banco de dados ou armazenamento de leads.
- Sem formulário de nome/telefone/e-mail.
- Sem cálculo médico validado — o score é educativo/motivacional, não diagnóstico.

## Arquitetura

Página única estática (HTML/CSS/JS puro, sem framework/build step), rodável como
arquivo local ou em qualquer hospedagem estática. Todo o estado (pergunta atual,
respostas do usuário, score acumulado) vive em memória no JS durante a sessão —
nada é persistido.

## Fluxo de telas

1. **Intro** — título de impacto ("Você pode estar ignorando sinais importantes… ou
   acreditando em mitos que já foram superados."), texto curto, botão "Começar".
2. **Perguntas** — uma pergunta Verdadeiro/Falso por vez, com barra de progresso
   ("Pergunta X de 10"), duas alternativas em botões grandes (mobile-first).
3. **Feedback imediato** — ao responder, revela na hora se acertou/errou e exibe o
   texto "💡 Porque: …" daquela pergunta antes de avançar (botão "Próxima"). Isso é
   parte do valor educativo do quiz — não pular direto para a pergunta seguinte sem
   mostrar a explicação.
4. **Resultado** — ao final das 10 perguntas, mostra o número de acertos e a
   mensagem da faixa correspondente (ver "Conteúdo do quiz" abaixo), com tom
   educativo e acolhedor (sem alarmismo).
5. **Card final de CTA** — não é uma CTA genérica de "agende sua consulta": usa a
   chamada de curiosidade fornecida ("Quantas respostas te surpreenderam?" + texto),
   terminando no botão que abre `https://wa.me/5585991018504` com mensagem
   pré-preenchida (ex.: "Olá! Fiz o quiz sobre varizes e acertei [N] de 10.
   Gostaria de agendar uma avaliação.").

## Dados: perguntas e pontuação

As 10 perguntas, respostas corretas, explicações, faixas de resultado e o texto do
card final ficam isolados num objeto de configuração no topo do arquivo JS, separado
da lógica de navegação/renderização do quiz (ver "Conteúdo do quiz" abaixo para o
conteúdo definitivo). Pontuação: 1 ponto por resposta correta, 0 por incorreta;
score final = soma (0 a 10).

## Identidade visual (v1 — implementada)

Segue a linguagem visual do site e do Instagram atuais:
- Azul royal como cor primária (tom similar ao usado nos botões/seções do site).
- Coral/vermelho como cor de destaque (usado em textos de chamada no site).
- Fundo branco / cinza-claro.
- Tipografia sans-serif arredondada, botões grandes e arredondados.
- Ícone do WhatsApp no botão de CTA final, replicando o padrão já usado no site
  ("Agende sua Consulta!", "Quero ser cuidado!").

Não há logo/fotos/cores de marca fornecidas separadamente — o design é replicado
a partir da observação do site e do perfil do Instagram.

## Identidade visual v2 — Redesign "Clean e médico-premium" (adendo)

Após a v1 estar funcional, foi solicitado um refinamento visual com animações,
inspirado na referência https://www.manual.com.br/queda-de-cabelo/quiz (tela de
perguntas: label de categoria acima da pergunta, alternativas como cards
alinhados à esquerda com indicador circular, fundo off-white, barra de progresso
fina no topo). Este adendo **substitui** a seção de identidade visual v1 acima
como fonte da verdade para a aparência — a estrutura de HTML/IDs/dados
permanece a mesma, apenas `styles.css` e a orquestração de transição de telas
em `app.js` mudam.

**Paleta e fundo**
- Fundo off-white/creme (`#FAF8F4`) em vez do cinza-azulado da v1.
- Mantém azul royal como cor primária de texto/destaque e coral como cor de
  apoio, mas aplicados com mais moderação (menos "blocos" de cor sólida, mais
  uso em texto/ícones/bordas).
- Verde do WhatsApp mantido no botão final (já validado na v1).

**Tipografia**
- Fonte **Plus Jakarta Sans** via Google Fonts (`<link>` no `<head>` de
  `index.html`), substituindo a pilha de fontes de sistema da v1. Pesos 400
  (corpo) e 600/700 (títulos/perguntas).

**Layout geral**
- Sem o "card branco flutuante" centralizado da v1 — o conteúdo flui com
  margens generosas na página, com barra de progresso fina fixa no topo,
  ocupando toda a largura da viewport (não mais dentro de um cartão).

**Tela de pergunta**
- Label "eyebrow" acima da pergunta (ex.: "PERGUNTA 3 DE 10", caixa alta,
  cinza, letter-spacing) — substitui/complementa o texto da barra de progresso.
- Pergunta em destaque tipográfico maior.
- Alternativas "Verdadeiro"/"Falso" viram cards alinhados à esquerda com
  indicador circular (radio-style) + texto, fundo branco, borda sutil, sombra
  leve — substituem os botões grandes centralizados da v1. Estado selecionado:
  círculo preenche com a cor primária e a borda do card destaca.

**Feedback (acerto/erro)**
- Aparece com animação de entrada (fade + slide de baixo), em vez de aparecer
  abruptamente.
- Ícone de certo/errado com mais destaque visual.
- Texto "💡 Porque: …" mantido como está (conteúdo inalterado).

**Resultado e CTA**
- Mesmo conteúdo/lógica da v1 (score, faixas, WhatsApp), com tratamento visual
  renovado: emoji da faixa em destaque maior, tipografia consistente com o
  resto do redesign.

**Animações**
- Transição suave (fade + leve slide) entre as 5 telas do quiz, substituindo o
  toggle instantâneo do atributo `hidden` por uma transição CSS orquestrada via
  classes, adicionada em `app.js`.
- Barra de progresso anima suavemente ao avançar entre perguntas.
- Cards de resposta com micro-interação de hover/tap (leve scale/lift).

**Fora de escopo do redesign**
- Nenhuma mudança em `quiz-data.js` (conteúdo) ou `quiz-logic.js` (pontuação).
- Nenhuma mudança nos IDs de elementos existentes em `index.html` — apenas
  classes/atributos novos podem ser adicionados onde necessário.

## Responsividade

Mobile-first, já que a maior parte do tráfego virá do link na bio do Instagram.
Breakpoints adicionais para desktop.

## Tracking

Nenhum pixel/analytics é ativado inicialmente. Um placeholder comentado é deixado
no `<head>` do HTML para Meta Pixel / GA4, pronto para ativação futura caso a
clínica decida rodar anúncios pagos direcionando para o quiz.

## Conteúdo do quiz (conteúdo definitivo)

**Título:** Quiz: Você realmente entende de varizes?
**Intro:** "Você pode estar ignorando sinais importantes… ou acreditando em mitos que
já foram superados. Responda às 10 perguntas e descubra o quanto você realmente sabe
sobre a saúde das suas pernas."

### Perguntas (Verdadeiro/Falso)

1. Varizes são apenas um problema estético. — **Falso**
   💡 Porque: Varizes são uma doença e podem evoluir quando não tratadas.
2. Cruzar as pernas causa varizes. — **Falso**
   💡 Porque: A principal causa é a predisposição genética, associada a outros
   fatores de risco.
3. Apenas as aplicações de glicose são suficientes para tratar as varizes. — **Falso**
   💡 Porque: Em muitos casos, as aplicações tratam os vasinhos visíveis, mas não as
   veias que os alimentam. Para um resultado mais duradouro, é importante identificar
   e tratar a causa da doença venosa, quando ela está presente.
4. Se eu não vejo varizes nas minhas pernas, significa que eu não tenho a doença. — **Falso**
   💡 Porque: Existem varizes que não são visíveis e podem causar sintomas como dor,
   peso, inchaço e cansaço nas pernas.
5. Inchaço e cansaço nas pernas sempre são sinais de varizes. — **Falso**
   💡 Porque: Inchaço e cansaço podem ter diversas causas, e nem sempre estão
   relacionados às varizes. Quando esses sintomas vêm acompanhados de veias
   dilatadas, tortuosas ou vasinhos, a doença venosa passa a ser uma possibilidade
   que merece investigação.
6. Quem tem varizes grossas obrigatoriamente precisa fazer cirurgia. — **Falso**
   💡 Porque: Hoje existem tratamentos modernos, como o endolaser, que permitem
   tratar muitas varizes sem a cirurgia tradicional.
7. Tratar varizes não dói. — **Falso**
   💡 Porque: Alguns tratamentos utilizam agulhas ou energia térmica e podem causar
   desconforto. A boa notícia é que hoje existem recursos, como a sedação consciente
   com óxido nitroso, que tornam o procedimento muito mais confortável.
8. Homens também têm varizes. — **Verdadeiro**
   💡 Porque: Embora sejam mais frequentes nas mulheres, os homens também podem
   desenvolver a doença venosa.
9. Não vale a pena tratar as varizes, porque elas sempre voltam. — **Falso**
   💡 Porque: O tratamento elimina as veias doentes que existem hoje. Se novas
   varizes surgirem ao longo da vida, elas podem ser acompanhadas e tratadas
   precocemente. O importante não é esperar que a doença piore, mas mantê-la sob
   controle.
10. Varizes são um problema apenas de pessoas com mais de 40 anos. — **Falso**
    💡 Porque: A predisposição genética pode fazer com que a doença apareça ainda
    na juventude. Quanto mais cedo o diagnóstico e o tratamento, maiores as chances
    de controlar a evolução e preservar a saúde das pernas.

### Faixas de resultado (por número de acertos, 0–10)

**10 de 10**
🎉 Parabéns! Você conhece muito bem os principais mitos e verdades sobre varizes.
Mas conhecimento não substitui uma avaliação médica. Se você tem sintomas, vasinhos
ou varizes, existem tratamentos modernos que podem proporcionar mais conforto, saúde
e excelentes resultados estéticos. Conheça os protocolos de tratamento do Dr. Emerson
Henrique do Viva Sem Varizes.

**Entre 7 e 9**
👏 Você sabe bastante sobre varizes, mas ainda existem alguns mitos que podem
influenciar suas decisões. Cada pessoa tem um tipo de doença venosa e o tratamento
ideal é sempre individualizado. Uma avaliação com o Dr. Emerson Henrique cirurgião
vascular pode esclarecer todas as suas dúvidas e indicar o melhor protocolo.

**Até 6**
💡 Muita gente acredita nessas informações — e isso é mais comum do que parece. As
varizes ainda são cercadas por muitos mitos, o que faz muitas pessoas adiarem um
tratamento que poderia melhorar sua qualidade de vida. Se você tem sintomas, vasinhos
ou varizes, vale a pena conversar com Dr. Emerson Henrique que é especialista e
descobrir quais tratamentos realmente fazem sentido para o seu caso.

### Card final de CTA (todas as faixas)

**Título:** Quantas respostas te surpreenderam?
**Texto:** Se você descobriu que acreditava em alguns mitos sobre varizes, imagine o
que uma avaliação completa pode revelar sobre a saúde das suas pernas.
**Botão:** 🔹 Agende sua avaliação com o Dr. Emerson Henrique → abre WhatsApp
(`https://wa.me/5585991018504`) com mensagem pré-preenchida contendo o score.

## Testes

Projeto sem framework de testes automatizados (página estática simples). Validação
manual: percorrer o quiz do início ao fim em mobile e desktop, conferir cálculo do
score para diferentes combinações de resposta, e conferir que o link do WhatsApp
final abre com a mensagem correta.
