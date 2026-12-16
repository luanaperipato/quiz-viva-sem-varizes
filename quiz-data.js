// Imagens: coloque os arquivos em assets/quiz/ com os nomes abaixo (ex.: p1-a.jpg).
// Enquanto um arquivo não existir, a imagem simplesmente não aparece.
// - Pergunta 1: a foto aparece embaixo de cada opção E na resposta escolhida.
// - Perguntas 2 e 3: a foto aparece apenas na resposta escolhida.
const QUIZ_DATA = {
  title: "Quiz: O que suas pernas estão tentando lhe dizer?",
  intro: {
    heading: "Descubra o que suas pernas estão tentando lhe dizer e conheça as possibilidades de tratamento.",
    text: "Faça o teste de apenas 3 perguntas e saiba informações personalizadas sobre suas varizes.",
    cta: "Fazer o teste agora"
  },
  questions: [
    {
      text: "Qual destas situações mais se parece com o que você observa nas suas pernas ou no seu rosto?",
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
          response: "Nem todo problema circulatório é visível! Cansaço, peso e inchaço podem indicar alterações no funcionamento dos vasos mais profundos, inclusive nas safenas.\n\nUma avaliação vascular permite investigar a origem desses sintomas e identificar as possibilidades de tratamento. Inclusive, dentro da própria consulta, com a utilização de tecnologias como o ultrassom, o VeinViewer e a luz de LED, já é possível diagnosticar de imediato. Agende sua avaliação com Dr. Emerson Henrique!"
        },
        {
          letter: "E",
          label: "Vasinhos aparentes (telangiectasias)",
          image: "assets/quiz/p1-e.jpg",
          responseTitle: "Vasinhos aparentes (telangiectasias)",
          response: "Esses pequenos vasinhos podem estar relacionados a veias nutridoras que não são visíveis. Por isso, é importante investigar a origem do problema antes de tratar apenas o que aparece na pele.\n\nUm grande diferencial dos protocolos do Dr. Emerson Henrique é este: ter tecnologias e métodos por ele aprimorados para tratar não só o que está sendo visto a olho nu."
        }
      ]
    },
    {
      text: "Na sua opinião, qual seria a melhor forma de tratar as suas varizes?",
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
          response: "O laser revolucionou o tratamento das varizes, mas nem todos os casos podem ser resolvidos exclusivamente com essa tecnologia.\n\nA associação de técnicas pode ser necessária para um resultado mais completo, bem como a escolha dos parâmetros adequados para cada tipo de varizes. A escolha começa com uma avaliação médica. Agende sua consulta com o especialista Dr. Emerson Henrique!"
        },
        {
          letter: "D",
          label: "Cirurgia convencional, utilizando meu plano de saúde.",
          image: "assets/quiz/p2-d.jpg",
          responseTitle: "Cirurgia pelo convênio",
          response: "Hoje existem alternativas modernas à cirurgia convencional, que tem como maior ponto limitante, quando o assunto é varizes, um tempo bem maior de repouso, internação e cortes.\n\nO tratamento de varizes que tem cobertura pelos planos de saúde é a cirurgia tradicional. Conheça as possibilidades de tratamentos mais modernos e de planejamento financeiro. Agende seu diagnóstico e tratamento com Dr. Emerson Henrique!"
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
      text: "O que mais preocupa você quando pensa em tratar suas varizes?",
      imagesInOptions: false,
      options: [
        {
          letter: "A",
          label: "Tenho medo de tratar e as varizes voltarem logo.",
          image: "assets/quiz/p3-a.jpg",
          responseTitle: "Medo de as varizes voltarem",
          response: "As varizes são uma doença crônica hereditária. Após um tratamento bem-sucedido, novas veias podem apresentar alterações ao longo do tempo.\n\nPor isso, o acompanhamento vascular é fundamental para minimizar o surgimento de novas varizes e preservar os resultados alcançados. No método Viva Sem Varizes, o cuidado continua após o procedimento. Agende sua avaliação!"
        },
        {
          letter: "B",
          label: "Tenho medo de sentir dor durante o tratamento.",
          image: "assets/quiz/p3-b.jpg",
          responseTitle: "Medo de sentir dor",
          response: "Seu conforto também faz parte do tratamento! Na Viva Sem Varizes, contamos com o Rotamix, que utiliza óxido nitroso associado ao oxigênio para proporcionar mais conforto durante os procedimentos e tornar o momento do tratamento uma experiência muito diferente do que muitas pessoas tiveram.\n\nConheça essa possibilidade. Agende sua avaliação!"
        },
        {
          letter: "C",
          label: "Tenho medo de o plano de saúde não autorizar ou não cobrir meu tratamento.",
          image: "assets/quiz/p3-c.jpg",
          responseTitle: "Medo do convênio não cobrir o tratamento",
          response: "Existem alternativas modernas à cirurgia convencional, como os tratamentos a laser e alguns tipos de injetáveis esclerosantes. Essas tecnologias não têm cobertura pelos planos de saúde.\n\nEssas técnicas podem dispensar internação e oferecer uma recuperação quase imediata e retorno à rotina do paciente. Conheça as possibilidades. Agende sua avaliação!"
        },
        {
          letter: "D",
          label: "Tenho medo de ficar com manchas na pele depois do tratamento.",
          image: "assets/quiz/p3-d.jpg",
          responseTitle: "Medo de manchas na pele",
          response: "Algumas técnicas, como a espuma, podem provocar alterações de pigmentação, dependendo das características da pele de cada paciente.\n\nPor isso, avaliar o tipo de pele, as veias e a indicação do tratamento, bem como as tecnologias utilizadas, é fundamental para planejar a melhor abordagem e, consequentemente, um resultado estético melhor. Agende sua avaliação!"
        },
        {
          letter: "E",
          label: "Tenho medo de precisar ficar muitos dias afastado do trabalho e das minhas atividades.",
          image: "assets/quiz/p3-e.jpg",
          responseTitle: "Medo de ficar afastado das atividades",
          response: "Hoje, muitas varizes podem ser tratadas com técnicas ambulatoriais, sem internação e com recuperação mais rápida que a cirurgia convencional.\n\nNa Viva Sem Varizes, oferecemos tratamentos que consideram também sua rotina e seu tempo de recuperação. Cuidar das pernas não precisa significar parar sua vida. Agende sua avaliação!"
        }
      ]
    }
  ],
  finalCta: {
    heading: "Suas pernas merecem um cuidado personalizado.",
    text: "Agora que você conhece as possibilidades, o próximo passo é uma avaliação com o Dr. Emerson Henrique. Fale agora com a equipe e agende sua consulta.",
    buttonLabel: "Agendar avaliação"
  },
  whatsapp: {
    phone: "5585991018504",
    messageTemplate: "Olá! Fiz o quiz da Viva Sem Varizes e gostaria de agendar uma avaliação.\n\nMinhas respostas:\n{answers}"
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = QUIZ_DATA;
}
