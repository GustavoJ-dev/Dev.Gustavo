export interface Project {

  title: string;
  stack: string;
  image: string;
  intro: string;
  more: string[];
  code: string;
  demo: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'JavaStudies-Hub',
    stack: 'Java · POO · Collections · Streams · JDBC',
    image: 'img/projetos/javastudies-hub.webp',
    intro:
      'O JavaStudies-Hub é um repositório criado para reunir e documentar minha evolução no ecossistema Java. Ele funciona como um espaço de aprendizado contínuo, com materiais de estudo, anotações, exercícios e desafios práticos.',
    more: [
      'O projeto aborda desde os fundamentos da linguagem até conceitos mais avançados, como Programação Orientada a Objetos, Collections, Streams API, JDBC e Multithreading. Também reúne aplicações desenvolvidas para colocar os conhecimentos em prática.',
    ],
    code: 'https://github.com/GustavoJ-dev/JavaStudies-Hub',
    demo: '',
  },
  {
    title: 'PowerManagerAPI',
    stack: 'Java · Spring Boot · API REST',
    image: 'img/projetos/powermanager-api.webp',
    intro:
      'O PowerManagerAPI é um projeto de back-end voltado ao gerenciamento de informações relacionadas ao consumo de energia elétrica. A proposta é desenvolver uma API REST capaz de organizar dados de clientes, unidades consumidoras, medidores, leituras e faturas.',
    more: [
      'Desenvolvido com Java e Spring Boot, o projeto utiliza uma arquitetura em camadas e integração com banco de dados. Seu objetivo é estruturar as regras de negócio e centralizar o gerenciamento das informações em uma aplicação organizada e preparada para evoluir.',
    ],
    code: 'https://github.com/GustavoJ-dev/PowerManagerAPI',
    demo: '#projetos',
  },
  {
    title: 'CalculadoraCientífica',
    stack: 'Java · JavaFX · FXML · CSS',
    image: 'img/projetos/calculadora-cientifica.webp',
    intro:
      'A Calculadora Científica é uma aplicação desktop desenvolvida para realizar operações matemáticas básicas e científicas por meio de uma interface gráfica. O usuário pode alternar entre os modos simples e científico, mantendo o estado atual dos cálculos.',
    more: [
      'A aplicação oferece funcionalidades como operações aritméticas, potenciação, raízes, funções trigonométricas e logaritmos. Desenvolvida com JavaFX, FXML e CSS, também trabalha com tratamento de operações inválidas e organização entre interface e lógica da aplicação.',
    ],
    code: 'https://github.com/GustavoJ-dev/CalculadoraCientifica',
    demo: '',
  },
];
