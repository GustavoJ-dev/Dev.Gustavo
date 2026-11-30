
export interface Certificate {
  title: string;
  short: string;
  platform: string;
  instructors: string;
  date: string;
  hours: string;
  image: string;
  /** Código de verificação do certificado na Udemy */
  code: string;
  color: string;
  intro: string;
  learned: string[];
  journey: string[];
}

export const CERTIFICATES: Certificate[] = [
  {
    title: 'Java Masterclass 2025: 130+ Hours of Expert Lessons',
    short: 'Java Masterclass',
    platform: 'Udemy',
    instructors: 'Tim Buchalka, Edwin Einsen Vásquez Velásquez e Igor Popovic',
    date: '24 de agosto de 2026',
    hours: '135,5 horas',
    image: 'img/certificados/java-masterclass.webp',
    code: 'UC-d86da829-a052-44de-8b05-30c69855aa91',
    color: '#f89820',
    intro: 'Minha base sólida em Java: da sintaxe até os recursos mais avançados da linguagem.',
    learned: [
      'Programação Orientada a Objetos',
      'Collections e Generics',
      'Streams e Lambdas',
      'Concorrência e Multithreading',
      'JDBC e acesso a dados'
    ],
    journey: [
      'Foi o curso que organizou meu aprendizado em Java. Com mais de 130 horas, ele me fez sair do "sei fazer funcionar" para o "entendo por que funciona", passando por <span class="o">orientação a objetos, Collections, Generics, Streams e concorrência</span>.',
      'Cada módulo virou prática: os exercícios e anotações do curso alimentam o meu <span class="o">JavaStudies-Hub</span>, onde registro minha evolução e transformo o que estudo em material de revisão.',
      'Esse conhecimento é a fundação de tudo o que vem depois: Spring Boot, banco de dados e os projetos que mostro aqui no portfólio.',
    ],
  },
  {
    title: 'Curso MySQL Developer Expert - Básico ao Avançado',
    short: 'MySQL Developer Expert',
    platform: 'Udemy',
    instructors: 'André Rosa',
    date: '16 de setembro de 2026',
    hours: '16 horas',
    image: 'img/certificados/mysql-developer-expert.webp',
    code: 'UC-4c61ab42-ff1b-4864-adfd-d4bb7177590b',
    color: '#67e8f9',
    intro: 'Modelagem e consultas SQL do básico ao avançado, a base de dados por trás das minhas APIs.',
    learned: [
      'Modelagem de dados',
      'Consultas SQL e JOINs',
      'Funções e agrupamentos',
      'Índices e desempenho',
      'Procedures, views e triggers'
    ],
    journey: [
      'Todo back-end depende de dados bem organizados, então fui fundo em <span class="o">modelagem, consultas, JOINs, índices e rotinas no MySQL</span>.',
      'Esse estudo mudou a forma como escrevo a camada de persistência: hoje penso na estrutura das tabelas e nas consultas antes de escrever o código Java que vai usá-las.',
      'Aplico isso diretamente em projetos como o <span class="o">PowerManagerAPI</span>, que organiza clientes, medidores, leituras e faturas.',
    ],
  },
  {
    title: 'Spring Boot Expert: JPA, REST, JWT, OAuth2 com Docker e AWS',
    short: 'Spring Boot Expert',
    platform: 'Udemy',
    instructors: 'Dougllas Sousa',
    date: '5 de outubro de 2026',
    hours: '58 horas',
    image: 'img/certificados/spring-boot-expert.webp',
    code: 'UC-a7199360-cc63-45e1-ad5c-40c161a8b3ff',
    color: '#6db33f',
    intro: 'Do CRUD à API pronta para produção: segurança, containers e deploy na nuvem.',
    learned: [
      'APIs REST com Spring Boot',
      'Spring Data JPA',
      'Autenticação com JWT',
      'OAuth2 e Spring Security',
      'Docker e deploy na AWS'
    ],
    journey: [
      'Neste curso juntei o que já sabia de Java e bancos de dados para construir APIs completas com <span class="o">Spring Boot, JPA e REST</span>.',
      'A parte que mais me desafiou foi a segurança: implementar <span class="o">autenticação com JWT e OAuth2</span> me fez entender como proteger uma API de verdade, e não só expor endpoints.',
      'Fechei o ciclo com <span class="o">Docker e AWS</span>, vendo uma aplicação sair da minha máquina e rodar na nuvem. É o caminho que quero seguir nos próximos projetos, rumo a microsserviços e DevOps.',
    ],
  },
];
