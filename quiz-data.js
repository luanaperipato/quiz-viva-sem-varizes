// Imagens: coloque os arquivos em assets/quiz/ com os nomes abaixo (ex.: p1-a.jpg).
// Enquanto um arquivo não existir, a imagem simplesmente não aparece.
// - Pergunta 1: a foto aparece embaixo de cada opção E na resposta escolhida.
// - Perguntas 2 e 3: a foto aparece apenas na resposta escolhida.
const QUIZ_DATA = {
  // Endereço da pasta onde as imagens estão no WordPress (Mídia), terminando em "/".
  // Ex.: "https://vivasemvarizes.com.br/wp-content/uploads/2026/12/"
  // As imagens precisam ter os mesmos nomes (p1-a.jpg, logo-viva-sem-varizes.png...).
  // Vazio = usa as imagens da pasta assets que vai junto com o quiz.
  imageBaseUrl: "https://vivasemvarizes.com.br/wp-content/uploads/2026/12/",
  title: "Quiz: O que suas pernas estão tentando lhe dizer?",
  intro: {
    heading: "Você tem varizes?",
    text: "3 perguntas que vão ajudar na decisão do seu tratamento.",
    cta: "Fazer o teste agora"
  },
  questions: [
    {
      text: "Qual caso mais se parece com o seu?",
      imagesInOptions: true,
      options: [
        {
          letter: "A",
          label: "Veias dilatadas na testa",
          image: "assets/quiz/p1-a.jpg",
          responseTitle: "Você sabia que as veias dilatadas na testa também podem ser tratadas?",
          response: "As veias dilatadas nessa região da testa não têm comunicação direta com a circulação intracraniana, mas elas comprometem a autoestima e a harmonia da estética facial.\n\nConheça as possibilidades para eliminá-las. Agende sua avaliação!"
        },
        {
          letter: "B",
          label: "Varizes nutridoras",
          image: "assets/quiz/p1-b.jpg",
          responseTitle: "Varizes nutridoras",
          response: "As varizes nutridoras alimentam uma gama de varizes superficiais e suas ramificações, além de favorecer o aparecimento de novos vasinhos. Se não forem tratadas adequadamente, podem contribuir para a evolução da doença e alterações na pele ao longo do tempo.\n\nExistem tratamentos modernos sem cirurgias para essas veias com excelentes resultados. Não espere o problema avançar. Agende seu atendimento com Dr. Emerson Henrique!"
        },
        {
          letter: "C",
          label: "Varizes grossas e salientes",
          image: "assets/quiz/p1-c.jpg",
          responseTitle: "Varizes grossas e salientes",
          response: "Varizes calibrosas merecem atenção, pois podem estar associadas a complicações, como alteração da cor e espessura da pele (dermatite ocre) até lesões na pele (úlceras) e, principalmente, o aspecto estético devastador na autoestima (aspecto estufado e muito tortuoso do vaso).\n\nHoje, os tratamentos desse tipo de varizes são realizados sem internação, cirurgias ou cortes, com resultados muito bons. Agende sua avaliação com Dr. Emerson Henrique!"
        },
        {
          letter: "D",
          label: "Não tenho varizes aparentes, mas sinto desconforto (inchaço ou sensação de pernas pesadas)",
          image: "assets/quiz/p1-d.jpg",
          responseTitle: "Sintomas sem varizes aparentes",
          response: "Nem todo problema circulatório é visível! Cansaço, peso e inchaço podem indicar alterações no funcionamento dos vasos mais profundos, inclusive nas safenas.\n\nUma avaliação vascular permite investigar a origem desses sintomas e identificar as possibilidades de tratamento, inclusive dentro da própria consulta: com a utilização de tecnologias como o ultrassom, o VeinViewer e a luz de LED, já é possível diagnosticar de imediato. Agende sua avaliação com Dr. Emerson Henrique!"
        },
        {
          letter: "E",
          label: "Vasinhos aparentes (teleangiectasias)",
          image: "assets/quiz/p1-e.jpg",
          responseTitle: "Vasinhos aparentes (teleangiectasias)",
          response: "Esses pequenos vasinhos podem estar relacionados a veias nutridoras que não são visíveis. Por isso, é importante investigar a origem do problema antes de tratar apenas o que aparece na pele. Um grande diferencial dos protocolos do Dr. Emerson é este: ter tecnologias e métodos por ele aprimorados para tratar não só o que está sendo visto a olho nu.\n\nAgende seu atendimento com Dr. Emerson Henrique!"
        }
      ]
    },
    {
      text: "Na sua opinião, qual seria o melhor tratamento para as suas varizes?",
      imagesInOptions: false,
      options: [
        {
          letter: "A",
          label: "Aplicação de vasinhos (escleroterapia).",
          image: "assets/quiz/p2-a.jpg",
          responseTitle: "Aplicação de vasinhos",
          response: "A aplicação é indicada para determinados tipos de vasinhos, mas muitas vezes não resolve o problema de forma efetiva por não atingir diretamente as veias nutridoras.\n\nA associação de diferentes tecnologias pode proporcionar um tratamento mais completo. Descubra o que é indicado para você. Agende sua avaliação!"
        },
        {
          letter: "B",
          label: "Tratamento com espuma.",
          image: "assets/quiz/p2-b.jpg",
          responseTitle: "Espuma",
          response: "A espuma é uma importante ferramenta no tratamento das varizes, mas nem sempre deve ser utilizada isoladamente ou sem precauções adequadas de acompanhamento no pós-procedimento.\n\nDependendo do caso, pode ser substituída ou associada ao laser e a outras técnicas para alcançar melhores resultados. Agende sua avaliação!"
        },
        {
          letter: "C",
          label: "Tratamento com laser.",
          image: "assets/quiz/p2-c.jpg",
          responseTitle: "Laser",
          response: "Hoje, em 80% dos casos, conseguimos resolver somente com o uso de laser, seja com o endolaser (trata o vaso diretamente por dentro), seja com o laser transdérmico (pela superfície da pele, até o vaso doente).\n\nA associação de técnicas pode ser necessária para um resultado mais completo. A escolha começa com uma avaliação médica. Agende sua consulta com o especialista Dr. Emerson Henrique!"
        },
        {
          letter: "D",
          label: "Cirurgia convencional, utilizando meu plano de saúde.",
          image: "assets/quiz/p2-d.jpg",
          responseTitle: "Cirurgia pelo convênio",
          response: "Hoje existem alternativas modernas à cirurgia convencional, que tem como maior ponto limitante, quando o assunto é varizes, um tempo bem maior de necessidade de repouso, internação e cortes.\n\nO tratamento de varizes que tem cobertura pelos planos de saúde é a cirurgia tradicional. Conheça as possibilidades de tratamento com melhores resultados e faça um orçamento personalizado. Agende seu diagnóstico e tratamento com Dr. Emerson Henrique!"
        },
        {
          letter: "E",
          label: "Nunca tratei ou não sei qual tratamento seria o mais indicado.",
          image: "assets/quiz/p2-e.jpg",
          responseTitle: "Nunca tratei",
          response: "Este é um ótimo momento para começar! As varizes são uma doença crônica e podem evoluir ao longo do tempo.\n\nUma avaliação precoce permite identificar as alterações e planejar o tratamento mais adequado, utilizando as tecnologias disponíveis. Não adie seu cuidado. Agende sua avaliação!"
        }
      ]
    },
    {
      text: "Qual o seu maior MEDO em relação ao tratamento das suas varizes?",
      imagesInOptions: false,
      options: [
        {
          letter: "A",
          label: "Delas voltarem logo.",
          responseTitle: "Medo de as varizes voltarem",
          response: "As varizes são uma doença crônica hereditária. Após um tratamento bem-sucedido, novas veias podem apresentar alterações ao longo do tempo.\n\nPor isso, o acompanhamento vascular é fundamental para minimizar o surgimento de novas varizes e preservar os resultados alcançados. No método Viva Sem Varizes, o cuidado continua após o procedimento. Agende sua avaliação!"
        },
        {
          letter: "B",
          label: "De sentir dor durante o tratamento.",
          // Foto do óxido nitroso (Rotamix): salvar como assets/quiz/p3-b.jpg
          image: "assets/quiz/p3-b.jpg",
          responseTitle: "Medo de sentir dor",
          response: "Seu conforto também faz parte do tratamento! Na Viva Sem Varizes, contamos com o Rotamix, que utiliza óxido nitroso associado ao oxigênio para proporcionar mais conforto durante os procedimentos e tornar o momento do tratamento uma experiência muito diferente do que muitas pessoas tiveram.\n\nConheça essa possibilidade. Agende sua avaliação!"
        },
        {
          letter: "C",
          label: "O plano de saúde não autorizar ou não cobrir meu tratamento.",
          responseTitle: "Medo do convênio não cobrir o tratamento",
          response: "Existem alternativas modernas à cirurgia convencional, como os tratamentos a laser e alguns tipos de injetáveis esclerosantes, com resultados muito superiores, mas essas tecnologias não têm cobertura pelos planos de saúde.\n\nEssas técnicas dispensam a internação e oferecem uma recuperação quase imediata e retorno à rotina do paciente. Conheça as possibilidades. Agende sua avaliação!"
        },
        {
          letter: "D",
          label: "Ficar com manchas na pele depois do tratamento.",
          responseTitle: "Medo de manchas na pele",
          response: "Algumas técnicas, como a espuma, podem provocar alterações de pigmentação, dependendo das características da pele de cada paciente.\n\nPor isso, avaliar o tipo de pele, as veias e a indicação do tratamento, bem como as tecnologias utilizadas no tratamento, é fundamental para planejar a melhor abordagem e, consequentemente, um resultado estético melhor. Agende sua avaliação!"
        },
        {
          letter: "E",
          label: "Ficar muitos dias afastado do trabalho e das minhas atividades de lazer.",
          responseTitle: "Medo de ficar afastado das atividades",
          response: "Dos protocolos do Dr. Emerson Henrique, 98% são executados com técnicas ambulatoriais, sem internação e com rápida recuperação.\n\nNa Viva Sem Varizes, oferecemos tratamentos que consideram também sua rotina e seu tempo de recuperação, concentrando os dias de atendimento e evitando diversas vindas ao consultório. Agende sua avaliação!"
        }
      ]
    }
  ],
  finalCta: {
    heading: "Suas pernas merecem um cuidado personalizado.",
    text: "Agora que você conhece as possibilidades, o próximo passo é uma avaliação com o Dr. Emerson Henrique. Fale agora com a equipe e agende sua consulta.",
    buttonLabel: "Agendar avaliação"
  },
  // Formulário opcional na tela final (nome + WhatsApp).
  // endpoint: URL que recebe os contatos (ex.: Web App do Google Apps Script ligado a uma planilha).
  // Enquanto estiver vazio, o formulário funciona na tela, mas os dados não são enviados a lugar nenhum.
  leadForm: {
    heading: "Quer saber mais sobre os tratamentos?",
    text: "Deixe seu nome e WhatsApp que a nossa equipe entra em contato com você.",
    buttonLabel: "Quero receber contato",
    successMessage: "Pronto! Recebemos seus dados e em breve a equipe vai falar com você.",
    errorMessage: "Não foi possível enviar agora. Tente novamente ou chame no WhatsApp.",
    endpoint: "https://script.google.com/macros/s/AKfycbyYnWuVKPVqg44_mEDvAPffpcKWVBFJSjqw3ima_DKsAErAo5o2ngV8ZIK4PYr5utNFag/exec"
  },
  whatsapp: {
    phone: "5585991018504",
    messageTemplate: "Olá! Fiz o quiz da Viva Sem Varizes e gostaria de agendar uma avaliação.\n\nMinhas respostas:\n{answers}"
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = QUIZ_DATA;
}
