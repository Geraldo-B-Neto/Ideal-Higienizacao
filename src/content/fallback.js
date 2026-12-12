// Conteúdo local: usado enquanto o Sanity está vazio, fora do ar ou sem configuração.
// Os campos têm o mesmo formato que as queries de src/content/queries.js devolvem.
// Fonte: levantamento do Instagram @ideal_hig (11/12/2026).
// Fotos: topo e cards de serviço vêm de public/assets/ideal img (versões otimizadas em /assets).
// Antes/depois, passos e galeria ainda são capturas do Instagram, em baixa resolução.

const ORCAMENTO = {
  question: "Como faço um orçamento?",
  answer: "Mande uma foto da peça pelo WhatsApp (34) 98838-5543 ou pelo Instagram @ideal_hig. O orçamento é grátis.",
};
const FREQUENCIA = {
  question: "De quanto em quanto tempo devo higienizar?",
  answer: "O indicado é a cada 6 meses ou, no mínimo, uma vez por ano.",
};
const ODOR = {
  question: "Tem solução para mau cheiro?",
  answer: "Sim. Trabalhamos com produtos bactericidas e fungicidas que eliminam odores, e temos produtos específicos para xixi, mofo e manchas.",
};

export const fallbackContent = {
  settings: {
    whatsapp: "5534988385543",
    phoneDisplay: "(34) 98838-5543",
    address: "Patrocínio (MG) e região",
    hours: "", // não informado no Instagram
    instagram: "https://instagram.com/ideal_hig",
    heroImage: "/assets/hero.jpg",
    ctaImage: "/assets/processo-depois.jpg",
    aboutImage: "/assets/equipe.jpg",
    stats: [
      { value: 9, prefix: "", decimals: 0, label: "tipos de serviço" },
      { value: 3000, prefix: "+", decimals: 0, label: "seguidores no Instagram" },
      { value: 0, prefix: "R$ ", decimals: 0, label: "para fazer o orçamento" },
    ],
    processSteps: [
      { title: "Orçamento pela foto", description: "Você manda uma foto da peça no WhatsApp e recebe o orçamento grátis.", image: "/assets/sofa-antes.jpg" },
      { title: "Pré-tratamento", description: "Aspiramos e aplicamos o produto certo para cada caso: manchas, xixi, mofo ou mau cheiro.", image: "/assets/sobre-3.jpg" },
      { title: "Higienização e extração", description: "A extratora puxa a sujeira, os ácaros e os fungos lá do fundo das fibras.", image: "/assets/estofados.jpg" },
      { title: "Secagem", description: "O sofá seca em 8 a 12 horas e volta para a rotina limpo e cheiroso.", image: "/assets/cadeiras.jpg" },
    ],
  },

  services: [
    {
      slug: "estofados",
      number: "01",
      name: "Estofados",
      shortDescription: "Sofás, poltronas e cadeiras",
      lead: "Higienização profissional contra ácaros, fungos, mofo e mau cheiro, com remoção de manchas. O seu sofá volta a ter cara e cheiro de novo.",
      image: "/assets/estofados.jpg",
      beforeImage: "/assets/processo-antes.jpg",
      afterImage: "/assets/processo-depois.jpg",
      compareFocus: "70% 40%",
      types: [
        { title: "Sofás", description: "Higienização completa, do assento ao encosto." },
        { title: "Poltronas", description: "Peças de leitura, decorativas e de recepção." },
        { title: "Cadeiras", description: "Assentos e encostos estofados, em casa ou na empresa." },
        { title: "Manchas e odores", description: "Produtos específicos para xixi, mofo e até rabisco de caneta." },
      ],
      benefits: ["Sem ácaros, fungos e mofo", "Fim do mau cheiro", "Pronto para usar em 8 a 12 horas"],
      faq: [
        { question: "Quanto tempo o sofá leva para secar?", answer: "De 8 a 12 horas após a limpeza." },
        FREQUENCIA,
        ODOR,
        ORCAMENTO,
      ],
    },
    {
      slug: "tapetes",
      number: "02",
      name: "Tapetes",
      shortDescription: "Buscamos e entregamos embalado",
      lead: "Buscamos o seu tapete, higienizamos e devolvemos limpo e embalado, sem os ácaros, a poeira fina e os odores presos nas fibras.",
      image: "/assets/tapetes.jpg",
      resultImage: "/assets/tapetes-resultado.jpg",
      resultCaption: "Tapete persa: à esquerda, antes; à direita, depois.",
      types: [
        { title: "Sala e passadeiras", description: "Os do dia a dia, que mais acumulam poeira." },
        { title: "Persa e oriental", description: "Cuidado com fibras e cores delicadas." },
        { title: "Shaggy e pelo alto", description: "Lavagem com máquina e extração entre os fios longos." },
        { title: "Busca e entrega", description: "Você recebe o tapete de volta limpo e embalado." },
      ],
      benefits: ["Menos crises de alergia e rinite", "Cores mais vivas", "Você não precisa carregar nada"],
      faq: [
        { question: "Vocês buscam o tapete?", answer: "Sim. Buscamos, higienizamos e entregamos limpo e embalado." },
        { question: "Como o tapete seca?", answer: "Em suporte próprio de secagem, antes de voltar embalado para você." },
        FREQUENCIA,
        ORCAMENTO,
      ],
    },
    {
      slug: "cortinas",
      number: "03",
      name: "Cortinas",
      shortDescription: "Com retirada e reinstalação",
      lead: "Cortinas acumulam poeira o ano todo. Retiramos, higienizamos e reinstalamos, e o ambiente volta a ter ar limpo e leveza.",
      image: "/assets/cortinas.jpg",
      types: [
        { title: "Voil e tecidos leves", description: "Cuidado com tramas finas e transparentes." },
        { title: "Tecido e linho", description: "Peças pesadas e de caimento estruturado." },
        { title: "Blackout", description: "Limpeza que preserva a camada de bloqueio." },
        { title: "Retirada e reinstalação", description: "A gente tira do trilho e coloca de volta." },
      ],
      benefits: ["Menos poeira no ar", "Mais luz e cor no ambiente", "Sem trabalho de tirar e recolocar"],
      faq: [
        { question: "Preciso tirar a cortina do trilho?", answer: "Não. Nós retiramos, higienizamos e reinstalamos." },
        FREQUENCIA,
        ORCAMENTO,
      ],
    },
    {
      slug: "colchoes",
      number: "04",
      name: "Colchões",
      shortDescription: "Contra ácaros, bactérias e fungos",
      lead: "Você passa um terço da vida na cama. Higienizamos o colchão contra ácaros, bactérias e fungos, com extratora profissional.",
      image: "/assets/colchoes.jpg",
      resultImage: "/assets/colchoes-resultado.jpg",
      resultCaption: "À esquerda, antes; à direita, depois.",
      types: [
        { title: "Solteiro e casal", description: "Tampo e laterais higienizados." },
        { title: "Queen e king", description: "Os tamanhos maiores, com o mesmo cuidado." },
        { title: "Manchas", description: "Tratamento com o produto indicado para cada mancha." },
        { title: "Odores", description: "Produtos específicos para xixi e mofo." },
      ],
      benefits: ["Noites com menos alergia", "Sem ácaros, bactérias e fungos", "Colchão com cheiro de limpo"],
      faq: [
        ODOR,
        FREQUENCIA,
        ORCAMENTO,
      ],
    },
    {
      slug: "veiculos",
      number: "05",
      name: "Veículos",
      shortDescription: "Bancos de carro e vans",
      lead: "Bancos e interior do carro ou da van higienizados, sem cheiro de mofo, sem sujeira acumulada e sem as manchas do dia a dia.",
      image: "/assets/veiculos.jpg",
      resultImage: "/assets/veiculos-resultado.jpg",
      resultCaption: "Banco de carro: à esquerda, antes; à direita, depois.",
      types: [
        { title: "Bancos de carro", description: "Assentos e encostos de tecido." },
        { title: "Vans", description: "Todas as fileiras de bancos." },
        { title: "Higienização interna", description: "O interior do veículo, além dos bancos." },
        { title: "Manchas e odores", description: "Produtos bactericidas e fungicidas." },
      ],
      benefits: ["Interior sem mau cheiro", "Bancos com cara de novos", "Mais conforto nas viagens"],
      faq: [
        { question: "Vocês atendem vans?", answer: "Sim. Fazemos bancos e higienização interna, inclusive de vans." },
        ODOR,
        ORCAMENTO,
      ],
    },
    {
      slug: "couro",
      number: "06",
      name: "Couro",
      shortDescription: "Limpeza e hidratação",
      lead: "Sofá de couro pede cuidado próprio: limpamos sem agredir o material e hidratamos para manter o toque macio.",
      image: "/assets/couro.jpg",
      resultImage: "/assets/couro-resultado.jpg",
      resultCaption: "No mesmo assento: à esquerda, depois; à direita, antes.",
      resultReversed: true,
      types: [
        { title: "Sofás de couro", description: "Assento, encosto e braços." },
        { title: "Poltronas de couro", description: "Peças de sala e de escritório." },
        { title: "Limpeza", description: "Remove a sujeira acumulada e devolve a cor." },
        { title: "Hidratação", description: "Ajuda a manter o couro macio." },
      ],
      benefits: ["Couro limpo e com cor uniforme", "Toque macio", "Mais vida para o móvel"],
      faq: [
        { question: "Por que hidratar o couro?", answer: "A hidratação ajuda a manter o couro macio e a evitar que ele resseque." },
        FREQUENCIA,
        ORCAMENTO,
      ],
    },
    {
      slug: "impermeabilizacao",
      number: "07",
      name: "Impermeabilização",
      shortDescription: "Proteção contra líquidos",
      // sem foto nova em "ideal img": continua a captura do Instagram
      lead: "Depois da higienização, a impermeabilização protege o tecido: o líquido derramado fica em gotas na superfície e dá tempo de limpar antes de manchar.",
      image: "/assets/impermeabilizacao.jpg",
      resultImage: "/assets/impermeabilizacao-resultado.jpg",
      resultCaption: "Teste: o líquido derramado fica em gotas sobre o tecido.",
      types: [
        { title: "Sofás", description: "Proteção para a peça mais usada da casa." },
        { title: "Poltronas e cadeiras", description: "Inclusive as de jantar, campeãs de respingo." },
        { title: "Casa com crianças", description: "Suco e café derramados ficam na superfície." },
        { title: "Casa com pets", description: "Mais tempo para limpar antes de manchar." },
      ],
      benefits: ["Menos manchas no dia a dia", "Mais tranquilidade com crianças e pets", "Limpeza mais fácil"],
      faq: [
        { question: "Como funciona?", answer: "Aplicamos a proteção no tecido limpo. O líquido derramado fica em gotas na superfície, em vez de penetrar." },
        { question: "Serve para qualquer tecido?", answer: "Avaliamos o tecido no orçamento antes de indicar a impermeabilização." },
        ORCAMENTO,
      ],
    },
  ],

  testimonials: [
    {
      name: "Elisa Dias",
      source: "Avaliação 5 estrelas no Google",
      quote: "Serviço excelente, profissionalismo, pontualidade… Super recomendo. Nota 10.",
      avatar: "",
      before: "/assets/processo-antes.jpg",
      after: "/assets/processo-depois.jpg",
      compareFocus: "70% 40%",
    },
    {
      name: "Cliente", // nome cortado na captura ("Marilen…"): confirme antes de publicar
      source: "Depoimento por mensagem",
      quote: "Estou encantada com o seu serviço, meu sofá está parecendo novo… nem parece ser o mesmo sofá, sem falar do cheiro delicioso.",
      avatar: "",
      before: "/assets/cliente-2-antes.jpg",
      after: "/assets/cliente-2-depois.jpg",
    },
  ],

  tips: [
    { text: "Higienize o sofá a cada 6 meses ou, no mínimo, uma vez por ano.", image: "/assets/dica-1.jpg" },
    { text: "Agende cedo: depois da limpeza, o sofá leva de 8 a 12 horas para secar.", image: "/assets/sobre-4.jpg" },
    { text: "Xixi, mofo ou rabisco de caneta? Existe um produto certo para cada caso.", image: "/assets/sofa-antes.jpg" },
    { text: "Orçamento grátis: mande uma foto do estofado pelo WhatsApp.", image: "/assets/dica-4.jpg" },
  ],

  about: {
    summary: "Somos especialistas em higienização de estofados, tapetes, cortinas, colchões e bancos de veículos. Atendemos Patrocínio (MG) e região, em casas e empresas, com equipe uniformizada e equipamento profissional.",
    checks: ["Equipe uniformizada", "Atendemos casas e empresas", "Orçamento grátis pelo WhatsApp"],
    lead: "Levamos saúde e conforto para o seu lar: higienização profissional de estofados, tapetes e cortinas em Patrocínio (MG) e região.",
    timeline: [
      { year: "Passo 1", title: "Você manda uma foto", text: "Pelo WhatsApp (34) 98838-5543 ou pelo Instagram @ideal_hig." },
      { year: "Passo 2", title: "Orçamento grátis", text: "Avaliamos a peça pela foto e respondemos com o valor." },
      { year: "Passo 3", title: "Mãos à obra", text: "Higienizamos sofás e cadeiras no local. Tapetes, buscamos e devolvemos limpos e embalados; cortinas, retiramos e reinstalamos." },
      { year: "Passo 4", title: "Pronto para usar", text: "O sofá seca em 8 a 12 horas. Para manter, o indicado é repetir a cada 6 meses." },
    ],
    values: [
      { title: "Cuidado", text: "Tratamos cada peça como se fosse da nossa casa." },
      { title: "Transparência", text: "Orçamento grátis e claro, feito a partir da foto da peça." },
      { title: "Pontualidade", text: "Chegamos no horário combinado e respeitamos a sua rotina." },
    ],
    gallery: [
      { image: "/assets/sobre-1.jpg", caption: "Atendimento em empresa" },
      { image: "/assets/sobre-2.jpg", caption: "Lavagem de tapete" },
      { image: "/assets/sobre-3.jpg", caption: "Tratamento de manchas" },
      { image: "/assets/sobre-4.jpg", caption: "Secagem de tapetes" },
    ],
  },
};
