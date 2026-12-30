import type { Locale } from "./i18n/config";
import type { StudioData } from "./summary";

/**
 * The video presentation is a commercial: a narrator tells Herrmann's story
 * and makes the case for hiring him. Copy is written per language (not
 * machine-generated from the CV) — every claim maps to a fact in the content.
 *
 * Scenes in remotion/Commercial.tsx react to each *sentence* of a beat, so
 * every language must keep the same number of sentences per beat.
 */

export type BeatId = "hook" | "origin" | "move" | "quality" | "scale" | "apps" | "range" | "ai" | "people" | "reveal" | "cta";

type Copy = {
  /** What the narrator says, one entry per beat */
  voice: Record<BeatId, string>;
  /** Big on-screen lines */
  hook: string;
  age: string;
  /** Road from São Paulo to Novo Hamburgo, straight line */
  distance: string;
  /** First on-site jobs, in order */
  jobs: Array<{ name: string; role: string; place: string }>;
  parallel: string;
  /** Remote since before the pandemic */
  remote: string;
  merged: string;
  appsTitle: string;
  rangeTitle: string;
  ai: { title: string; since: string; input: string; orchestrator: string; agents: [string, string, string]; gates: [string, string, string]; out: string; punch: string };
  peopleTitle: string;
  cta: string;
  /** Labels for the two headline numbers (1M+, −50%) */
  proof: [string, string];
};

const COPY: Record<Locale, Copy> = {
  en: {
    voice: {
      hook: "Behind every product people trust, there's someone who refuses to settle for good enough.",
      origin: "São Paulo, 2013. At fifteen, a kid starts taking his first freelance jobs. On his own, straight from home.",
      move: "In 2017, he trades the biggest city in Brazil for Novo Hamburgo, in the far south.",
      quality: "In Porto Alegre, his first on-site job: an internship at INSS, Brazil's social security agency. Then, software quality: Zero-Defect, and Meta, at the Tecnosinos tech park. And in parallel, he never stopped coding. Before the pandemic, he was already back to working remotely — for good.",
      scale: "A banking super app used by millions. A pharma marketplace, rebuilt — with load times cut by up to 50%.",
      apps: "Apps people open every day — for restaurants, retail chains and gyms.",
      range: "Angular at enterprise scale, micro frontends, Python, .NET, Node and Flutter.",
      ai: "And since 2020, artificial intelligence: LLMs, RAG and agents. With execution limits, tests and audit trails. Because someone who came from QA doesn't trust: he verifies.",
      people: "Colleagues describe him as committed, creative — and always ready to teach.",
      reveal: "This is Herrmann. Gabriel Herrmann Grecchi. Lead AI Engineer.",
      cta: "Your next product deserves the same care. Let's build it together.",
    },
    hook: "Good enough is never enough.",
    age: "15 years old",
    distance: "in a straight line",
    jobs: [
      { name: "INSS", role: "IT Support Intern", place: "2018 · Porto Alegre" },
      { name: "Zero-Defect", role: "Software Tester", place: "2018–2019 · Porto Alegre" },
      { name: "Meta · Tecnosinos", role: "Test Analyst", place: "2019–2020 · São Leopoldo" },
    ],
    parallel: "freelance · software · AI",
    remote: "Remote since before the pandemic",
    merged: "QA + development",
    appsTitle: "Apps people use every day",
    rangeTitle: "Full stack. Full range.",
    ai: { title: "AI engineering", since: "since 2020", input: "Request", orchestrator: "Orchestrator", agents: ["LLM", "RAG", "Agents"], gates: ["Execution limits", "Tests", "Audit trail"], out: "Production", punch: "Don't trust. Verify." },
    peopleTitle: "In their words",
    cta: "Let's build it together.",
    proof: ["users on a banking super app", "load time on a pharma marketplace, at its best"],
  },
  pt: {
    voice: {
      hook: "Por trás de todo produto em que as pessoas confiam, existe alguém que não aceita o bom o suficiente.",
      origin: "São Paulo, 2013. Aos quinze anos, um garoto começa a pegar seus primeiros trabalhos como freelancer. Por conta própria, direto de casa.",
      move: "Em 2017, ele troca a maior cidade do Brasil por Novo Hamburgo, no Rio Grande do Sul.",
      quality: "Em Porto Alegre, a primeira oportunidade presencial: estagiário no INSS. Depois, a qualidade de software: Zero-Defect, e Meta, dentro do Tecnosinos. E, em paralelo, ele nunca parou de programar. Antes mesmo da pandemia, já estava de volta ao trabalho remoto — e nunca mais parou.",
      scale: "Um super app bancário usado por milhões. Um marketplace farmacêutico reconstruído — com o tempo de carregamento até 50% menor.",
      apps: "Apps que as pessoas abrem todos os dias — de restaurantes, redes de varejo e academias.",
      range: "Angular em escala enterprise, micro frontends, Python, .NET, Node e Flutter.",
      ai: "E, desde 2020, inteligência artificial: LLMs, RAG e agentes. Com limites de execução, testes e auditoria. Porque quem veio do QA não confia: verifica.",
      people: "Os colegas o descrevem como comprometido, criativo — e sempre disposto a ensinar.",
      reveal: "Este é o Herrmann. Gabriel Herrmann Grecchi. Lead AI Engineer.",
      cta: "Seu próximo produto merece o mesmo cuidado. Vamos construir juntos.",
    },
    hook: "Bom o suficiente nunca basta.",
    age: "15 anos",
    distance: "em linha reta",
    jobs: [
      { name: "INSS", role: "Estagiário de Informática", place: "2018 · Porto Alegre" },
      { name: "Zero-Defect", role: "Testador de Software", place: "2018–2019 · Porto Alegre" },
      { name: "Meta · Tecnosinos", role: "Analista de Testes", place: "2019–2020 · São Leopoldo" },
    ],
    parallel: "freelance · software · IA",
    remote: "Remoto desde antes da pandemia",
    merged: "QA + desenvolvimento",
    appsTitle: "Apps do dia a dia",
    rangeTitle: "Stack completa. Visão completa.",
    ai: { title: "Engenharia de IA", since: "desde 2020", input: "Pedido", orchestrator: "Orquestrador", agents: ["LLM", "RAG", "Agentes"], gates: ["Limites de execução", "Testes", "Auditoria"], out: "Produção", punch: "Não confia. Verifica." },
    peopleTitle: "Nas palavras deles",
    cta: "Vamos construir juntos.",
    proof: ["usuários em um super app bancário", "no tempo de carregamento de um marketplace farmacêutico, no melhor caso"],
  },
  es: {
    voice: {
      hook: "Detrás de cada producto en el que la gente confía, hay alguien que no se conforma con lo suficientemente bueno.",
      origin: "São Paulo, 2013. A los quince años, un chico empieza a tomar sus primeros trabajos como freelance. Por su cuenta, desde casa.",
      move: "En 2017, cambia la ciudad más grande de Brasil por Novo Hamburgo, en el extremo sur.",
      quality: "En Porto Alegre, su primer trabajo presencial: una pasantía en el INSS, la seguridad social brasileña. Después, la calidad de software: Zero-Defect, y Meta, dentro del parque Tecnosinos. Y, en paralelo, nunca dejó de programar. Antes de la pandemia, ya había vuelto al trabajo remoto — y nunca más paró.",
      scale: "Una super app bancaria usada por millones. Un marketplace farmacéutico reconstruido — con el tiempo de carga hasta un 50% menor.",
      apps: "Apps que la gente abre todos los días — de restaurantes, cadenas de retail y gimnasios.",
      range: "Angular a escala empresarial, micro frontends, Python, .NET, Node y Flutter.",
      ai: "Y, desde 2020, inteligencia artificial: LLMs, RAG y agentes. Con límites de ejecución, pruebas y auditoría. Porque quien viene de QA no confía: verifica.",
      people: "Sus colegas lo describen como comprometido, creativo — y siempre dispuesto a enseñar.",
      reveal: "Este es Herrmann. Gabriel Herrmann Grecchi. Lead AI Engineer.",
      cta: "Tu próximo producto merece el mismo cuidado. Construyámoslo juntos.",
    },
    hook: "Suficiente nunca es suficiente.",
    age: "15 años",
    distance: "en línea recta",
    jobs: [
      { name: "INSS", role: "Pasante de Informática", place: "2018 · Porto Alegre" },
      { name: "Zero-Defect", role: "Tester de Software", place: "2018–2019 · Porto Alegre" },
      { name: "Meta · Tecnosinos", role: "Analista de Pruebas", place: "2019–2020 · São Leopoldo" },
    ],
    parallel: "freelance · software · IA",
    remote: "Remoto desde antes de la pandemia",
    merged: "QA + desarrollo",
    appsTitle: "Apps de todos los días",
    rangeTitle: "Stack completo. Visión completa.",
    ai: { title: "Ingeniería de IA", since: "desde 2020", input: "Solicitud", orchestrator: "Orquestador", agents: ["LLM", "RAG", "Agentes"], gates: ["Límites de ejecución", "Pruebas", "Auditoría"], out: "Producción", punch: "No confía. Verifica." },
    peopleTitle: "En sus palabras",
    cta: "Construyámoslo juntos.",
    proof: ["usuarios en una super app bancaria", "en el tiempo de carga de un marketplace farmacéutico, en el mejor caso"],
  },
  zh: {
    voice: {
      hook: "每一个值得信赖的产品背后，都有一个不满足于“还不错”的人。",
      origin: "2013年，圣保罗。一个十五岁的少年，开始接下人生第一批自由职业项目。独自一人，就在家里。",
      move: "2017年，他离开巴西最大的城市，搬到了南方的新汉堡。",
      quality: "在阿雷格里港，他得到第一份线下工作：在巴西社会保障局实习。随后是软件质量：先在 Zero-Defect，再到科技园里的 Meta 公司。与此同时，他从未停止写代码。早在疫情之前，他就回到了远程工作，直到今天。",
      scale: "一款数百万人使用的银行超级应用。一个重建的医药交易平台——加载时间最多缩短50%。",
      apps: "人们每天都在打开的应用——餐厅、零售连锁和健身房。",
      range: "企业级 Angular，微前端，Python、.NET、Node 和 Flutter。",
      ai: "自2020年起，还有人工智能：大语言模型、RAG 和智能体。配有执行限制、测试和审计。因为做过测试的人，从不轻信，只会验证。",
      people: "同事们说他投入、有创造力，而且总是乐于分享。",
      reveal: "他就是 Herrmann。Gabriel Herrmann Grecchi。首席 AI 工程师。",
      cta: "你的下一个产品，值得同样的用心。让我们一起打造。",
    },
    hook: "“还不错”远远不够。",
    age: "15 岁",
    distance: "直线距离",
    jobs: [
      { name: "INSS", role: "IT 支持实习生", place: "2018 · 阿雷格里港" },
      { name: "Zero-Defect", role: "软件测试员", place: "2018–2019 · 阿雷格里港" },
      { name: "Meta · Tecnosinos", role: "测试分析师", place: "2019–2020 · 圣莱奥波尔杜" },
    ],
    parallel: "自由职业 · 软件 · AI",
    remote: "早在疫情之前就已远程",
    merged: "测试 + 开发",
    appsTitle: "每天都在用的应用",
    rangeTitle: "全栈，全面。",
    ai: { title: "AI 工程", since: "自 2020 年", input: "请求", orchestrator: "编排器", agents: ["LLM", "RAG", "智能体"], gates: ["执行限制", "测试", "审计"], out: "生产环境", punch: "不轻信，只验证。" },
    peopleTitle: "他们这样说",
    cta: "让我们一起打造。",
    proof: ["银行超级应用的用户", "医药交易平台加载时间的最大降幅"],
  },
};

export const BEATS: BeatId[] = ["hook", "origin", "move", "quality", "scale", "apps", "range", "ai", "people", "reveal", "cta"];

/** Everything the Remotion "Commercial" composition draws, already localized. */
export type CommercialData = {
  locale: Locale;
  copy: Omit<Copy, "voice">;
  lines: Array<{ id: BeatId; text: string }>;
  displayName: string;
  fullName: string;
  role: string;
  location: string;
  email: string;
  availability: string;
  photoSrc?: string;
  /** Headline numbers for the "scale" beat */
  proof: Array<{ value: string; label: string; logo?: string; cover?: string }>;
  /** App screenshots + icons for the "apps" beat */
  apps: Array<{ name: string; icon?: string; shots: string[] }>;
  /** Covers and screens for the hook's wall of work */
  wall: string[];
  tech: string[];
  quotes: Array<{ text: string; name: string }>;
  /** `icon` marks opaque square app icons, which keep their colors */
  logos: Array<{ src: string; icon: boolean }>;
};

type CommercialWork = {
  slug: string;
  company: string;
  logo?: string;
  logoIsIcon?: boolean;
  cover?: string;
  images: string[];
  apps: Array<{ name: string; icon?: string; shots: string[] }>;
};

export function buildCommercial(d: StudioData, works: CommercialWork[]): CommercialData {
  const { voice, ...copy } = COPY[d.locale];
  const bySlug = new Map(works.map((w) => [w.slug, w]));
  // Store apps in production, Madero first (best known), then the rest in work order
  const storeApps = works.flatMap((w) => w.apps).sort((a, b) => Number(b.name === "Grupo Madero") - Number(a.name === "Grupo Madero"));
  const quotes = d.recommendations
    .filter((r) => r.text.length <= (d.locale === "zh" ? 60 : 150))
    .slice(0, 4);

  return {
    locale: d.locale,
    copy,
    lines: BEATS.map((id) => ({ id, text: voice[id] })),
    displayName: d.displayName,
    fullName: d.fullName,
    role: d.roles[0] ?? d.headline,
    location: d.location,
    email: d.email,
    availability: d.availability,
    photoSrc: d.photoSrc,
    proof: [
      { value: "1M+", label: copy.proof[0], logo: bySlug.get("zup-innovation")?.logo, cover: bySlug.get("zup-innovation")?.cover },
      { value: "−50%", label: copy.proof[1], logo: bySlug.get("pharmalink-ecs")?.logo, cover: bySlug.get("pharmalink-ecs")?.cover },
    ],
    apps: storeApps.slice(0, 4).map((a) => ({ name: a.name, icon: a.icon, shots: a.shots.slice(0, 3) })),
    // Product screens only — galleries are curated in the seed (no stock photos of people)
    wall: [...works.flatMap((w) => w.apps.flatMap((a) => a.shots.slice(0, 2))), ...works.flatMap((w) => w.images)]
      .filter((s) => !/logo|icon/.test(s))
      .filter((s, i, all) => all.indexOf(s) === i)
      .slice(0, 21),
    // AI has its own scene right after this one, and testing had its own before it
    tech: d.skills.slice(1, 5).flatMap((g) => g.items).slice(0, 30),
    quotes,
    logos: works.flatMap((w) => (w.logo ? [{ src: w.logo, icon: Boolean(w.logoIsIcon) }] : [])),
  };
}
