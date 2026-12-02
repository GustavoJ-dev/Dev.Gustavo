export interface Project {

  title: string;
  stack: string;
  image: string;
  intro: string;
  more: string[];
  code: string;
  demo: string;
  showDemo?: boolean;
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
    demo: '',
    showDemo: false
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
  {
    title: 'Pata Viva',
    stack: 'Java · Spring Boot · Spring Cloud · Eureka · Kafka · MySQL',
    image: 'img/projetos/pata-viva.webp',
    intro:
      'O Pata Viva é uma plataforma de gestão para petshops que integra banho e tosa, controle de estoque e frente de caixa em um único ecossistema de microsserviços.',
    more: [
      'O sistema organiza a rotina do petshop desde o cadastro de tutores e animais até o agendamento de serviços, acompanhamento dos atendimentos e controle de produtos. Também integra os serviços concluídos ao caixa, junto com a venda de produtos.',
      'A arquitetura utiliza Java, Spring Boot e Spring Cloud, com descoberta de serviços pelo Eureka e comunicação orientada a eventos com Apache Kafka. Cada serviço possui sua própria responsabilidade e banco de dados.'
    ],
    code: '',
    demo: '',
    showDemo: true
  },
  {
    title: 'ShiftFlow',
    stack: 'Java · Spring Boot · Docker · Kubernates · RabbitMQ',
    image: 'img/projetos/shiftflow.webp',
    intro:
      'O ShiftFlow é uma API para gerenciamento de turnos, pensada para organizar escalas de trabalho e a rotação entre diferentes períodos, sob a supervisão de um gerente.',
    more: [
      'A proposta é centralizar o gerenciamento das escalas, permitindo organizar os turnos dos colaboradores, acompanhar os períodos de trabalho e manter o controle das alterações realizadas.',
      'O projeto é desenvolvido com foco no ecossistema Java e na construção de APIs REST, explorando organização em camadas, regras de negócio e integração entre serviços.'
    ],
    code: '',
    demo: '',
    showDemo: true
  },
  {
    title: 'ShiftSync Core',
    stack: 'Java · Spring Boot · Spring Cloud · Eureka · Gateway · Kafka · MySQL',
    image: 'img/projetos/shiftsync-core.webp',
    intro:
      'O ShiftSync Core é uma plataforma corporativa para gestão de escalas e jornadas de trabalho, desenvolvida para organizar turnos, controlar conflitos de horários e administrar solicitações de troca entre colaboradores.',
    more: [
      'O sistema contempla o gerenciamento de colaboradores, setores e contratos, além da criação e validação de escalas. Entre suas regras estão a prevenção de sobreposição de horários, o intervalo mínimo de descanso entre jornadas, o controle da carga horária semanal e a revalidação das regras durante a aprovação de trocas.',
      'Sua arquitetura é baseada em microsserviços com Java, Spring Boot e Spring Cloud. Utiliza Eureka para descoberta de serviços, Gateway como ponto central de entrada, Apache Kafka para comunicação assíncrona e MySQL para persistência isolada por serviço. O projeto também prevê testes automatizados, Docker, Kubernetes e pipelines de CI/CD.'
    ],
    code: '',
    demo: '',
    showDemo: true
  }
];
