
export interface Tech {
  name: string;
  desc: string;
  hot: boolean;
  image: string;
  color: string;
  paragraphs: string[];
}

export const TECHS: Tech[] = [
  {
    name: "Java",
    desc: "Minha linguagem principal, base de tudo que construo.",
    hot: false,
    image: "img/tech/java.webp",
    color: "#67e8f9",
    paragraphs: [
      "Minha experiência com Java vai além dos fundamentos da linguagem. Tenho conhecimentos em <span class='o'>Programação Orientada a Objetos</span> e no ecossistema Java, utilizando recursos como <span class='o'>Collections Framework, Streams API e Interfaces Funcionais</span> para trabalhar com manipulação, organização e processamento de dados. Também exploro diferentes recursos e bibliotecas da plataforma para desenvolver aplicações com objetivos distintos.",
      "Aplico esses conhecimentos em <span class='o'>projetos práticos</span>, nos quais trabalho com desenvolvimento de aplicações, integração com bancos de dados, manipulação de arquivos e construção de funcionalidades. Projetos como PowerManager, JavaStudiesHub e ScientificCalculator fazem parte dessa experiência, permitindo colocar em prática o que estudo e ampliar meu domínio sobre o ecossistema Java."
    ]
  },
  {
    name: "Spring Boot / Maven",
    desc: "APIs REST rápidas e organizadas, com dependências sob controle.",
    hot: false,
    image: "img/tech/spring-boot-maven.webp",
    color: "#86ef3c",
    paragraphs: [
      "Utilizo o ecossistema <span class='o'>Spring Framework</span>, com foco em <span class='o'>Spring Boot</span>, para desenvolver aplicações back-end e APIs REST. Trabalho com injeção de dependências, arquitetura em camadas e separação de responsabilidades, organizando aplicações em controllers, services e repositories. Também utilizo <span class='o'>Spring Data JPA e Hibernate</span> para integração e persistência de dados, conectando as regras de negócio aos bancos de dados.",
      "Nos meus projetos práticos, aplico esses recursos para estruturar aplicações, implementar funcionalidades e organizar o acesso aos dados. Utilizo o <span class='o'>Apache Maven</span> para gerenciar dependências, configurar bibliotecas e automatizar etapas do desenvolvimento, como compilação, build e execução de testes. Essa combinação permite desenvolver projetos Java com uma estrutura organizada, facilitando a manutenção e a evolução das aplicações."
    ]
  },
  {
    name: "Docker / Kubernetes",
    desc: "Containers e orquestração para rodar em qualquer ambiente.",
    hot: false,
    image: "img/tech/docker-kubernetes.webp",
    color: "#4aa8ff",
    paragraphs: [
      "Utilizo <span class='o'>Docker</span> para criar e executar ambientes de desenvolvimento isolados por meio de containers, facilitando a configuração e a utilização de serviços necessários às aplicações. Tenho contato com <span class='o'>Docker Compose</span> para organizar serviços e configurações, especialmente na execução de bancos de dados junto aos projetos Java.",
      "Nos meus projetos práticos, utilizo containers para executar ambientes com MySQL, simplificando a integração entre aplicação e banco de dados. Também estou aprofundando meus conhecimentos em <span class='o'>Kubernetes</span>, estudando conceitos de orquestração, gerenciamento e comunicação entre containers para compreender melhor a execução de aplicações distribuídas."
    ]
  },
  {
    name: "Banco de Dados",
    desc: "Modelagem, consultas e persistência dos dados.",
    hot: false,
    image: "img/tech/banco-de-dados.webp",
    color: "#d17bff",
    paragraphs: [
      "Trabalho com <span class='o'>SQL e MySQL</span> na construção e manipulação de bancos de dados relacionais. Tenho conhecimentos em modelagem de dados, criação de tabelas, relacionamentos, consultas e operações CRUD, buscando estruturar informações de maneira organizada e consistente. Também utilizo conceitos de persistência e mapeamento objeto-relacional para conectar aplicações Java aos bancos de dados.",
      "Aplico esses conhecimentos em projetos como o <span class='o'>PowerManager</span>, trabalhando com entidades, relacionamentos e operações de persistência utilizando JDBC, Spring Data JPA e Hibernate. Também exploro bancos de dados em ambientes Docker e H2 para testes, compreendendo diferentes formas de integração e gerenciamento de dados durante o desenvolvimento."
    ]
  },
  {
    name: "JUnit5 / Mockito",
    desc: "Testes para evoluir o código com segurança.",
    hot: false,
    image: "img/tech/junit5-mockito.webp",
    color: "#ffa534",
    paragraphs: [
      "Utilizo <span class='o'>JUnit 5</span> para desenvolver testes automatizados e verificar se as funcionalidades das aplicações apresentam os resultados esperados. Também trabalho com <span class='o'>Mockito</span> para criar objetos simulados e isolar dependências, permitindo testar componentes individualmente sem depender diretamente de outros serviços ou recursos externos.",
      "No projeto <span class='o'>PowerManager</span>, aplico essas ferramentas principalmente nos testes unitários da camada de serviços, validando regras de negócio, comportamentos e possíveis cenários de erro. Também utilizo recursos como AssertJ, H2 e JaCoCo nos estudos de testes, buscando melhorar a confiabilidade e a cobertura das aplicações."
    ]
  },
  {
    name: "Postman / Swagger",
    desc: "Testar e documentar as APIs.",
    hot: false,
    image: "img/tech/postman-swagger.webp",
    color: "#2de6c8",
    paragraphs: [
      "Utilizo <span class='o'>Postman</span> para realizar requisições HTTP e validar o funcionamento de APIs REST. Por meio dele, verifico endpoints, métodos HTTP, parâmetros, códigos de status e respostas em JSON, simulando diferentes situações de comunicação entre clientes e aplicações back-end.",
      "Também estudo <span class='o'>OpenAPI e Swagger</span> para documentar APIs e facilitar a visualização de seus recursos, parâmetros e respostas. Meu objetivo é construir serviços mais fáceis de compreender, testar e integrar, mantendo a documentação alinhada ao funcionamento das aplicações."
    ]
  },
  {
    name: "Git / GitHub",
    desc: "Versionamento e colaboração em equipe.",
    hot: false,
    image: "img/tech/git-github.webp",
    color: "#eef24a",
    paragraphs: [
      "Utilizo <span class='o'>Git</span> para versionar meus projetos, acompanhar alterações no código e manter um histórico organizado do desenvolvimento. Trabalho com commits, branches e operações de sincronização, utilizando o controle de versão para organizar implementações e acompanhar a evolução das aplicações.",
      "No <span class='o'>GitHub</span>, mantenho meus repositórios e projetos documentados, compartilhando implementações práticas e registrando minha evolução como desenvolvedor. Também utilizo a plataforma para organizar meus estudos, acompanhar alterações e manter meus projetos acessíveis para consulta e colaboração."
    ]
  },
  {
    name: "Microsserviços",
    desc: "Sistemas divididos em serviços pequenos e independentes.",
    hot: false,
    image: "img/tech/microsservicos.webp",
    color: "#ff5ea8",
    paragraphs: [
      "Estou aprofundando meus conhecimentos em <span class='o'>arquitetura de microsserviços</span>, explorando como dividir aplicações em serviços menores e independentes, cada um responsável por determinadas funcionalidades do sistema. Estudo conceitos de comunicação entre serviços, integração por APIs REST e organização de aplicações distribuídas.",
      "Meus estudos envolvem o ecossistema <span class='o'>Spring Cloud</span> e seus recursos para integração e gerenciamento de serviços. Também estou explorando conceitos de comunicação assíncrona e mensageria, buscando compreender como tecnologias como Kafka e RabbitMQ podem contribuir para a comunicação e a integração entre diferentes componentes."
    ]
  },
  {
    name: "DevOps",
    desc: "Automação de build, testes e entrega.",
    hot: false,
    image: "img/tech/devops.webp",
    color: "#a78bfa",
    paragraphs: [
      "Estou desenvolvendo conhecimentos em <span class='o'>práticas DevOps</span>, buscando compreender como aproximar desenvolvimento e operações por meio da automação, padronização de ambientes e melhoria do processo de entrega de software. Tenho direcionado meus estudos para conceitos de integração contínua e entrega contínua (CI/CD), além da utilização de containers no desenvolvimento de aplicações.",
      "Atualmente, estou explorando ferramentas como <span class='o'>Docker e GitHub Actions</span> para automatizar etapas do fluxo de desenvolvimento, como execução de testes, validação de código e processos de build. Também estudo conceitos de infraestrutura em nuvem e automação de pipelines para compreender melhor o ciclo de desenvolvimento e publicação de aplicações."
    ]
  }
];
