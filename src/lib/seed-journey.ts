import type { Milestone } from "./types";

/**
 * Career timeline (oldest first), from Herrmann's own account, his CVs and his
 * LinkedIn profile. Every entry is a fact stated there; the wording is the only
 * thing written for the site.
 */
type Entry = { year: string; place?: string; en: [string, string]; pt: [string, string]; es: [string, string]; zh: [string, string] };

const ENTRIES: Entry[] = [
  {
    year: "2013",
    place: "São Paulo, SP",
    en: ["First clients, at 15", "In São Paulo, where I was born, I start taking freelance work — informally, straight from home. It is the seed of Herrmann IT, the consultancy I still run today."],
    pt: ["Primeiros clientes, aos 15", "Em São Paulo, onde nasci, começo a pegar trabalhos como freelancer — de maneira informal, direto de casa. É a semente da Herrmann IT, a consultoria que toco até hoje."],
    es: ["Primeros clientes, a los 15", "En São Paulo, donde nací, empiezo a aceptar trabajos freelance — de manera informal, desde casa. Es la semilla de Herrmann IT, la consultora que dirijo hasta hoy."],
    zh: ["15 岁，第一批客户", "在我出生的城市圣保罗，我开始以自由职业的方式接活——非正式的，就在家里做。这便是我至今仍在经营的咨询公司 Herrmann IT 的起点。"],
  },
  {
    year: "2014",
    place: "São Paulo, SP",
    en: ["Fullstack, end to end", "Frontend and backend in the same hands: interfaces, APIs, integrations and databases."],
    pt: ["Fullstack, de ponta a ponta", "Frontend e backend nas mesmas mãos: interfaces, APIs, integrações e bancos de dados."],
    es: ["Fullstack, de punta a punta", "Frontend y backend en las mismas manos: interfaces, APIs, integraciones y bases de datos."],
    zh: ["全栈，端到端", "前端与后端一手包办：界面、API、系统集成与数据库。"],
  },
  {
    year: "2017",
    place: "Novo Hamburgo, RS",
    en: ["A new home in the south", "I move from São Paulo to Novo Hamburgo and get into mobile. Work is still the way it had always been: freelance, informal and remote."],
    pt: ["Casa nova no Sul", "Troco São Paulo por Novo Hamburgo e chego ao mobile. O trabalho segue como sempre foi até ali: freelance, informal e remoto."],
    es: ["Nuevo hogar en el sur", "Me mudo de São Paulo a Novo Hamburgo y llego al desarrollo móvil. El trabajo sigue como siempre había sido: freelance, informal y remoto."],
    zh: ["在南方安家", "我从圣保罗搬到新汉堡，并开始涉足移动端。工作方式一如既往：自由职业、非正式、远程。"],
  },
  {
    year: "2018",
    place: "Porto Alegre, RS",
    en: ["First on-site jobs", "My first job outside home: IT support intern at the Porto Alegre Executive Office of INSS, Brazil's social security agency. Then I join Zero-Defect Test House as a software tester — APIs, databases and interfaces, with test automation in C# — for clients such as Honda, Vivo and Banco Safra."],
    pt: ["Os primeiros presenciais", "Meu primeiro trabalho fora de casa: estagiário de informática na Gerência Executiva do INSS, em Porto Alegre. Em seguida entro na Zero-Defect Test House como testador de software — APIs, bancos de dados e interfaces, com automação de testes em C# — para clientes como Honda, Vivo e Banco Safra."],
    es: ["Los primeros presenciales", "Mi primer trabajo fuera de casa: pasante de informática en la Gerencia Ejecutiva del INSS, la seguridad social brasileña, en Porto Alegre. Después entro en Zero-Defect Test House como tester de software — APIs, bases de datos e interfaces, con automatización de pruebas en C# — para clientes como Honda, Vivo y Banco Safra."],
    zh: ["最初的线下工作", "第一份在家以外的工作：在阿雷格里港的巴西社会保障局（INSS）执行管理处担任 IT 支持实习生。随后加入 Zero-Defect Test House 担任软件测试员——测试 API、数据库与界面，并用 C# 实现自动化测试，服务 Honda、Vivo、Banco Safra 等客户。"],
  },
  {
    year: "2019",
    place: "Tecnosinos · São Leopoldo, RS",
    en: ["Teaching others to test, and back to remote", "Test analyst at Meta, a Brazilian IT consultancy in the Tecnosinos tech park: I automate web, mobile and API tests and travel between its offices training teams. Still there, for family reasons and with the company's full support, I go back to working remotely, before the pandemic, and never stop. In parallel, I keep developing."],
    pt: ["Ensinando a testar, de volta ao remoto", "Analista de testes na Meta, consultoria brasileira de TI, dentro do Tecnosinos: automatizo testes web, mobile e de API e viajo entre as sedes treinando equipes. Ainda lá, por motivos de família e com todo o suporte da empresa, volto a trabalhar remoto, antes da pandemia, e nunca mais paro. Em paralelo, sigo desenvolvendo."],
    es: ["Enseñando a probar, de vuelta al remoto", "Analista de pruebas en Meta, consultora brasileña de TI, dentro del parque Tecnosinos: automatizo pruebas web, móviles y de API y viajo entre sus sedes capacitando equipos. Todavía allí, por motivos familiares y con todo el apoyo de la empresa, vuelvo al trabajo remoto, antes de la pandemia, y nunca más paro. En paralelo, sigo desarrollando."],
    zh: ["教别人做测试，重回远程", "在 Tecnosinos 科技园内的巴西 IT 咨询公司 Meta 担任测试分析师：实现 Web、移动端与 API 自动化测试，并往返各办公室培训团队。仍在 Meta 期间，因家庭原因并在公司的全力支持下，我在疫情之前就重新开始远程工作，从此再未中断。与此同时，我一直在做开发。"],
  },
  {
    year: "2020",
    en: ["Pharma at scale, AI and Projeto Dev", "I join ECS Inovação to own Pharmalink Online, start working with AI and Web3, and found Projeto Dev to help people land their first job in tech."],
    pt: ["Pharma em escala, IA e Projeto Dev", "Entro na ECS Inovação como responsável técnico pelo Pharmalink Online, começo a trabalhar com IA e Web3 e fundo o Projeto Dev para ajudar pessoas a conseguir o primeiro emprego em tecnologia."],
    es: ["Pharma a escala, IA y Projeto Dev", "Me uno a ECS Inovação como responsable técnico de Pharmalink Online, empiezo a trabajar con IA y Web3 y fundo Projeto Dev para ayudar a personas a conseguir su primer empleo en tecnología."],
    zh: ["规模化医药、AI 与 Projeto Dev", "加入 ECS Inovação，担任 Pharmalink Online 技术负责人；开始从事 AI 与 Web3；并创立 Projeto Dev，帮助更多人找到第一份技术工作。"],
  },
  {
    year: "2023",
    en: ["A legacy platform, rebuilt", "I lead Pharmalink's full migration from AngularJS 1.8 to Angular 14, cut load times by up to 50% — then join CI&T for international banking projects."],
    pt: ["Uma plataforma legada, reconstruída", "Lidero a migração completa do Pharmalink de AngularJS 1.8 para Angular 14, reduzo em até 50% o tempo de carregamento — e entro na CI&T para projetos bancários internacionais."],
    es: ["Una plataforma heredada, reconstruida", "Lidero la migración completa de Pharmalink de AngularJS 1.8 a Angular 14, reduzco hasta un 50% el tiempo de carga — y me uno a CI&T para proyectos bancarios internacionales."],
    zh: ["重建遗留平台", "主导 Pharmalink 从 AngularJS 1.8 到 Angular 14 的完整迁移，加载时间最多缩短 50%——随后加入 CI&T，参与国际银行项目。"],
  },
  {
    year: "2024",
    en: ["Leading teams", "Tech Lead of TaqTaq's new cross-platform app (+20% project completion) and frontend reference for two banks on micro frontends at Deal."],
    pt: ["Liderando times", "Tech Lead do novo app multiplataforma da TaqTaq (+20% na conclusão de projetos) e referência frontend de dois bancos em micro frontends na Deal."],
    es: ["Liderando equipos", "Tech Lead de la nueva app multiplataforma de TaqTaq (+20% en proyectos concluidos) y referente frontend de dos bancos con micro frontends en Deal."],
    zh: ["带领团队", "担任 TaqTaq 全新跨平台应用的技术负责人（项目完成率 +20%），并在 Deal 作为两家银行微前端项目的前端技术标杆。"],
  },
  {
    year: "2025",
    en: ["A super app for millions", "At Zup Innovation, enterprise Angular for a banking super app used by millions — corporate treasury and an investment broker."],
    pt: ["Um super app para milhões", "Na Zup Innovation, Angular enterprise para um super app bancário usado por milhões — tesouraria PJ e corretora de investimentos."],
    es: ["Una super app para millones", "En Zup Innovation, Angular enterprise para una super app bancaria usada por millones — tesorería corporativa y corredora de inversiones."],
    zh: ["服务数百万用户的超级应用", "在 Zup Innovation，为数百万用户使用的银行超级应用构建企业级 Angular——企业资金管理与投资经纪平台。"],
  },
  {
    year: "Now",
    place: "Novo Hamburgo, RS",
    en: ["AI engineering", "Agent orchestration, RAG and evals, with execution limits and tests around them: twelve years of production software and a tester's eye. Available for Lead AI Engineer and Tech Lead roles."],
    pt: ["Engenharia de IA", "Orquestração de agentes, RAG e evals, com limites de execução e testes em volta: doze anos de software em produção e olhar de testador. Disponível para posições de Lead AI Engineer e Tech Lead."],
    es: ["Ingeniería de IA", "Orquestación de agentes, RAG y evals, con límites de ejecución y pruebas alrededor: doce años de software en producción y ojo de tester. Disponible para roles de Lead AI Engineer y Tech Lead."],
    zh: ["AI 工程", "智能体编排、RAG 与评测，并配以执行限制和测试：十二年生产级软件经验，加上测试员的眼光。正在寻找 Lead AI Engineer 与技术负责人职位。"],
  },
];

const NOW: Record<"pt" | "es" | "zh", string> = { pt: "Hoje", es: "Hoy", zh: "现在" };

const build = (l: "en" | "pt" | "es" | "zh"): Milestone[] =>
  ENTRIES.map((e) => ({ year: e.year === "Now" && l !== "en" ? NOW[l] : e.year, place: e.place ?? "", title: e[l][0], text: e[l][1] }));

export const JOURNEY = build("en");
export const JOURNEY_I18N = { pt: build("pt"), es: build("es"), zh: build("zh") };
