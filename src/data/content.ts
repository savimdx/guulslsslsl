import { OfferConfig, MindMapSlide, TestimonialItem, FaqItem } from '../types';

export const DEFAULT_CONFIG: OfferConfig = {
  checkoutUrl: 'https://pay.wiapy.com/25NBox0D7sPe',
  originalPrice: 'R$ 97,00',
  promoPrice: '19,90',
  installments: 'ou 2x de R$ 10,40 no cartão',
  savingsText: 'Você economiza R$ 77,10 hoje',
  guaranteeDays: 7,
  productTitle: '+700 Mapas Mentais de Fórmulas de Matemática para Ensino Médio e Concursos Públicos',
  heroHeadlineHighlight: '+700 Mapas Mentais',
  heroHeadlineSuffix: 'de Fórmulas de Matemática para Ensino Médio e Concursos Públicos',
  heroSubtitle:
    'Aprenda, revise e memorize as principais fórmulas de Matemática de maneira visual, simples e organizada. Tenha tudo o que precisa para estudar em um só lugar, serve para o Ensino Médio e para Concursos Públicos!',
  topBannerText: 'OFERTA DISPONÍVEL POR TEMPO LIMITADO',
  bonuses: [
    {
      id: 'b1',
      title: 'Bônus #1 — 10 Macetes para gabaritar qualquer prova de Matemática',
      description: 'Estratégias rápidas de resolução para ganhar tempo e evitar pegadinhas.',
      value: 'R$ 47,00',
    },
    {
      id: 'b2',
      title: 'Bônus #2 — 300 Dinâmicas Lúdicas de Matemática',
      description: 'Atividades práticas e interativas para aprender e fixar conteúdos de forma leve.',
      value: 'R$ 37,00',
    },
    {
      id: 'b3',
      title: 'Bônus #3 — Cruzadinhas de Matemática',
      description: 'Desafios envolventes para treinar raciocínio lógico e memorizar conceitos.',
      value: 'R$ 29,00',
    },
    {
      id: 'b4',
      title: 'Bônus #4 — Simulados de Matemática para Concursos',
      description: 'Treine no ritmo de prova com questões selecionadas no estilo das principais bancas.',
      value: 'R$ 37,00',
    },
  ],
};

export const PRODUCT_BUNDLE_IMAGE = './images/hero-bundle.webp';

export const MATH_TOPICS_TAGS = [
  'Produtos notáveis',
  'Equações de 2º grau',
  'Teorema de Pitágoras',
  'Circunferência e círculo',
  'Seno, cosseno e tangente',
  'Relações trigonométricas',
  'Função afim',
  'Função exponencial',
  'Progressão aritmética (PA)',
  'Progressão geométrica (PG)',
  'Porcentagem',
  'Regra de três composta',
  'Determinantes',
  'Sistemas lineares',
  'E muito mais...',
];

export const MINDMAP_SLIDES: MindMapSlide[] = [
  {
    id: 'areas-figuras-planas',
    title: 'Áreas das Figuras Planas',
    category: 'Geometria Plana',
    image: './images/mindmap-1-areas-planas.webp',
    description: 'Fórmulas visuais de áreas das figuras planas.',
    formulas: [],
    keyTopics: [],
  },
  {
    id: 'funcao-exponencial',
    title: 'Função Exponencial — Guia Visual Completo',
    category: 'Funções',
    image: './images/mindmap-2-exponencial.webp',
    description: 'Guia visual completo de função exponencial.',
    formulas: [],
    keyTopics: [],
  },
  {
    id: 'semelhanca-triangulos',
    title: 'Guia Colorido da Semelhança de Triângulos',
    category: 'Geometria',
    image: './images/mindmap-3-semelhanca.webp',
    description: 'Semelhança de triângulos em formato visual.',
    formulas: [],
    keyTopics: [],
  },
  {
    id: 'combinatoria-matematica',
    title: 'Guia Visual de Combinatória Matemática',
    category: 'Combinatória',
    image: './images/mindmap-4-combinatoria.webp',
    description: 'Guia visual de análise combinatória.',
    formulas: [],
    keyTopics: [],
  },
  {
    id: 'geometria-analitica',
    title: 'Guia Visual de Geometria Analítica',
    category: 'Geometria Analítica',
    image: './images/mindmap-5-analitica.webp',
    description: 'Guia visual de geometria analítica.',
    formulas: [],
    keyTopics: [],
  },
  {
    id: 'relacoes-trigonometricas',
    title: 'Guia Visual de Relações Trigonométricas',
    category: 'Trigonometria',
    image: './images/mindmap-6-relacoes-trig.webp',
    description: 'Guia visual de relações trigonométricas.',
    formulas: [],
    keyTopics: [],
  },
  {
    id: 'lei-dos-cossenos',
    title: 'Infográfico Colorido da Lei dos Cossenos',
    category: 'Trigonometria',
    image: './images/mindmap-7-lei-cossenos.webp',
    description: 'Infográfico colorido da Lei dos Cossenos.',
    formulas: [],
    keyTopics: [],
  },
  {
    id: 'lei-dos-senos',
    title: 'Infográfico Colorido da Lei dos Senos',
    category: 'Trigonometria',
    image: './images/mindmap-8-lei-senos.webp',
    description: 'Infográfico colorido da Lei dos Senos.',
    formulas: [],
    keyTopics: [],
  },
  {
    id: 'analise-combinatoria',
    title: 'Infográfico Colorido de Análise Combinatória',
    category: 'Combinatória',
    image: './images/mindmap-9-analise-comb.webp',
    description: 'Infográfico colorido de análise combinatória.',
    formulas: [],
    keyTopics: [],
  },
  {
    id: 'areas-e-volumes',
    title: 'Infográfico Colorido de Áreas e Volumes',
    category: 'Geometria Espacial',
    image: './images/mindmap-10-areas-volumes.webp',
    description: 'Infográfico colorido de áreas e volumes.',
    formulas: [],
    keyTopics: [],
  },
];

export const WHAT_YOU_RECEIVE_ITEMS = [
  { text: 'Mais de 700 Mapas Mentais de Fórmulas de Matemática', detail: 'Cobre todo o conteúdo do Ensino Médio e Concursos Públicos' },
  { text: 'Fórmulas organizadas por assunto', detail: 'Fácil localização em segundos sem perder tempo' },
  { text: 'Conteúdo do Ensino Médio e Concursos Públicos', detail: 'Foco total em provas, vestibulares (ENEM) e concursos públicos' },
  { text: 'Material de fácil consulta', detail: 'Diagramação limpa em alta definição para celular e PC' },
  { text: 'Ideal para revisão e estudos', detail: 'Acelera a fixação antes de provas e simulados' },
];

export const TRUST_FEATURES = [
  {
    title: 'Acesso Digital',
    desc: 'Receba imediatamente no seu e-mail e estude no celular, tablet ou computador.',
    icon: 'Smartphone',
  },
  {
    title: 'Material Organizado',
    desc: 'Fórmulas categorizadas por temas para encontrar o que precisa em poucos cliques.',
    icon: 'FolderTree',
  },
  {
    title: 'Fácil Consulta',
    desc: 'Linguagem visual intuitiva que facilita a memorização das equações difíceis.',
    icon: 'Eye',
  },
  {
    title: 'Estude no seu Ritmo',
    desc: 'Sem prazos ou mensalidades: o material é seu para revisar quando quiser.',
    icon: 'Clock',
  },
];

export const TESTIMONIAL_IMAGES = [
  {
    id: 'dep-1',
    alt: 'Conversa de WhatsApp com Juliana Martins',
    image: './images/dep-1.webp',
  },
  {
    id: 'dep-2',
    alt: 'Conversa no WhatsApp com Juliana',
    image: './images/dep-2.webp',
  },
  {
    id: 'dep-3',
    alt: 'Depoimento no WhatsApp em português',
    image: './images/dep-3.webp',
  },
  {
    id: 'dep-4',
    alt: 'Depoimento positivo no WhatsApp',
    image: './images/dep-4.webp',
  },
  {
    id: 'dep-5',
    alt: 'Depoimento sobre mapas mentais no WhatsApp',
    image: './images/dep-5.webp',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [];

export const FAQ_DATA: FaqItem[] = [
  {
    question: 'Como vou receber o material?',
    answer:
      'O acesso será disponibilizado digitalmente após a confirmação do pagamento. Você receberá um e-mail com os links de acesso imediato ao material digital de alta qualidade.',
  },
  {
    question: 'O material é digital?',
    answer:
      'Sim! Você terá acesso ao material completo em formato digital. Você pode visualizar diretamente no celular, tablet, computador ou, se preferir, imprimir em alta resolução para encadernar.',
  },
  {
    question: 'Para qual nível de ensino é indicado?',
    answer:
      'O conteúdo é direcionado aos estudantes do Ensino Médio (1º, 2º e 3º ano), vestibulandos (ENEM, Fuvest, Unicamp e vestibulares regionais), concurseiros e qualquer pessoa que precise revisar as fórmulas fundamentais de matemática.',
  },
  {
    question: 'Posso acessar pelo celular?',
    answer:
      'Sim! O material está em formato digital padrão universal, compatível com qualquer celular (Android ou iPhone), tablet, iPad, notebook ou computador de mesa.',
  },
  {
    question: 'Tem garantia?',
    answer:
      'Sim! Você conta com 7 dias de garantia incondicional. Se por qualquer motivo achar que o material não é para você, basta solicitar o reembolso que devolveremos 100% do seu dinheiro.',
  },
  {
    question: 'O acesso é vitalício?',
    answer:
      'Sim! O acesso e o download do material são vitalícios. Uma vez baixado para o seu dispositivo, os mapas mentais são seus para sempre, sem cobranças adicionais nem mensalidades.',
  },
];
