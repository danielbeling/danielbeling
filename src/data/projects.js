import Yonder from "../img/yonder.png";
import Instasany from "../img/insanity.png";
import Portifolio from "../img/portifolio.png";
import Rust from "../img/rust.png";
import Calculadora from "../img/calculadora.png";
import Ferramentas from "../img/ferramentas.png";
import MDM from "../img/mdm.png";
import microapi from "../img/microap.png";
import auth from "../img/auth.png";
import tagtanamao from "../img/tagtanamao.png";
import National from "../img/national.png";
import Advogado from "../img/advogado.png";

export const PROJECT_CATEGORIES = [
  "Todos",
  "IA & Automação",
  "GovTech & Sistemas",
  "Infra & DevOps",
  "Web & Freelancer",
];

export const projects = [
  // --- IA & Automação (2026) ---
  {
    id: "pmj-chatbot",
    title: "Jaru Assistente (Chatbot IA & WhatsApp)",
    date: "2026",
    category: "IA & Automação",
    isPrivate: true,
    description:
      "Agente virtual oficial de atendimento via WhatsApp Business (SERPRO) integrado a LLMs via Groq, Redis, MySQL, Node.js e TypeScript para triagem e atendimento automatizado ao cidadão.",
    tags: ["IA / Groq", "Node.js", "TypeScript", "WhatsApp SERPRO", "Redis", "MySQL"],
  },
  {
    id: "acess-internet-n8n",
    title: "Workflows de Automação com n8n",
    date: "2026",
    category: "IA & Automação",
    isPrivate: true,
    description:
      "Fluxos automatizados desenvolvidos em n8n para integração de APIs, busca automatizada de produtos, geração de links afiliados e disparos inteligentes em grupos.",
    tags: ["n8n", "Automação", "Webhooks", "APIs REST"],
  },
  {
    id: "n8nldap",
    title: "n8n LDAP Integration API",
    date: "2026",
    category: "IA & Automação",
    isPrivate: true,
    description:
      "Serviço ponte entre fluxos n8n e Active Directory/LDAP com Prisma ORM, PostgreSQL e notificações por e-mail para automação de acessos corporativos.",
    tags: ["n8n", "LDAP", "Node.js", "TypeScript", "Prisma", "PostgreSQL"],
  },
  {
    id: "mobilidadeurbano",
    title: "Consulta Pública de Mobilidade Urbana",
    date: "2026",
    category: "IA & Automação",
    isPrivate: true,
    description:
      "Plataforma de consulta pública com recursos de Inteligência Artificial (Google GenAI) para análise de contribuições, desenvolvida com React, TypeScript, Express e MySQL.",
    tags: ["Google GenAI", "React", "TypeScript", "Express", "MySQL"],
  },

  // --- GovTech & Sistemas (2026) ---
  {
    id: "carnedigital",
    title: "Central Digital Jaru (Carnê Digital & IPTU)",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Plataforma unificada reunindo Portal de Adesão ao Carnê Digital, painel administrativo, métricas do App e Totem IPTU, notificações push, WhatsApp SERPRO e OpenTelemetry.",
    tags: ["React", "Radix UI", "Node.js", "OpenTelemetry", "MySQL", "SERPRO"],
  },
  {
    id: "pmj-totem",
    title: "Totem IPTU — Autoatendimento Desktop",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Aplicação desktop em Electron.js e React para totens de autoatendimento municipal, com consulta tributária, geração de guias em PDF, QR Code e atualização automática.",
    tags: ["Electron.js", "React", "Puppeteer", "QR Code", "Desktop"],
  },
  {
    id: "jaru-digital-ui-ux",
    title: "Jaru Digital — Portal de Serviços & IPTU",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Interface pública moderna para serviços municipais e emissão de IPTU Digital construída com React, TypeScript, Tailwind CSS e Radix UI.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Radix UI"],
  },
  {
    id: "copajaru",
    title: "Jaru Esportes & Copa Jaru",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    webapp: "https://jaruesportes.jaru.ro.gov.br",
    description:
      "Sistema completo de gerenciamento de campeonatos municipais integrado à landing page pública para divulgação de jogos, resultados, artilharia e classificação.",
    tags: ["React", "TypeScript", "Node.js", "Express", "ExcelJS"],
  },
  {
    id: "api-ubs",
    title: "API de Transparência — Fila das UBS (e-SUS)",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "API padronizada conectada ao banco PostgreSQL do e-SUS APS PEC para publicação transparente da fila de espera e agendamentos das Unidades Básicas de Saúde.",
    tags: ["Node.js", "TypeScript", "Express", "PostgreSQL", "Zod", "Docker"],
  },
  {
    id: "pmj-semusa",
    title: "PMJ SEMUSA — Carta de Serviços da Saúde",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Portal público e painel administrativo da Secretaria Municipal de Saúde com backend em NestJS, Prisma ORM, PostgreSQL e frontend em React com Radix UI.",
    tags: ["NestJS", "Prisma", "PostgreSQL", "React", "TypeScript"],
  },
  {
    id: "pmj-escala",
    title: "SISJARU — Gestão de Escalas e Plantões",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Sistema integrado para elaboração, publicação, troca e auditoria de escalas de saúde da SEMUSA, com geração de PDFs, Swagger e deploy em Docker.",
    tags: ["React", "Node.js", "Prisma", "Docker", "Swagger"],
  },
  {
    id: "pmj-dti",
    title: "Portal DTI — Diretoria de Tecnologia",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Portal institucional e central de atendimento da DTI com API REST em NestJS, Prisma e PostgreSQL, além de frontend em TanStack Start e Radix UI.",
    tags: ["NestJS", "TanStack Start", "Prisma", "PostgreSQL", "Swagger"],
  },
  {
    id: "sea",
    title: "SAE — Sistema de Governança Executiva",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Plataforma para gestão de atendimento ao cidadão, agendas de autoridades, acompanhamento de publicações oficiais e conformidade com auditoria e LGPD.",
    tags: ["TanStack Start", "Node.js", "Prisma", "Google APIs", "LGPD"],
  },
  {
    id: "pmj-app-chamada",
    title: "SIGA — Gerenciamento de Atendimento",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Monorepo modular para gerenciamento de filas e chamada de senhas presenciais com painel em React, TypeScript e API em Node.js/Express.",
    tags: ["Monorepo", "React", "TypeScript", "Node.js", "Express"],
  },
  {
    id: "cgm",
    title: "Portal CGM — Controladoria-Geral",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Portal público de transparência, painel administrativo e API backend para gestão de notícias, manuais de rotina e documentos da Controladoria-Geral.",
    tags: ["React", "Recharts", "Node.js", "Express", "MySQL"],
  },
  {
    id: "jaruprevi",
    title: "Ecossistema JARU PREVI",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Portal público, painel administrativo e API REST documentada com Swagger para o Instituto de Previdência dos Servidores Públicos de Jaru.",
    tags: ["React", "Node.js", "Express", "MySQL", "Swagger"],
  },
  {
    id: "pmj-pgm",
    title: "Ecossistema PGM — Procuradoria-Geral",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Portal institucional, painel administrativo e API backend para a Procuradoria-Geral do Município de Jaru.",
    tags: ["React", "Node.js", "Express", "MySQL"],
  },
  {
    id: "pmj-semafo",
    title: "Portal SEMAFO — Administração e Finanças",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Portal institucional, painel administrativo e API RESTful em Node.js e TypeScript para a Secretaria Municipal de Administração, Finanças e Orçamento.",
    tags: ["React", "TypeScript", "Node.js", "MySQL", "Radix UI"],
  },
  {
    id: "portal-servidor",
    title: "Portal do Servidor",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Portal institucional e administrativo para servidores públicos com autenticação integrada via LDAP, backend Express/MySQL e interface Radix UI.",
    tags: ["React", "LDAP", "Node.js", "Express", "MySQL"],
  },
  {
    id: "ead-servidores",
    title: "EAD Servidores & Portal de Notícias",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Plataforma de capacitação e notícias corporativas com editor rico TipTap, autenticação LDAP, SQLite e containerização completa com Docker.",
    tags: ["React", "TipTap", "LDAP", "SQLite", "Docker"],
  },
  {
    id: "buscaativa",
    title: "Busca Ativa Escolar",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Sistema web e API REST para acompanhamento da Busca Ativa Escolar, com geração automatizada de relatórios em PDF, TanStack Start e MySQL.",
    tags: ["TanStack Start", "Node.js", "PDF-lib", "MySQL"],
  },
  {
    id: "prematricula",
    title: "Sistema de Pré-Matrícula Escolar",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Aplicação web para realização e gestão de pré-matrículas escolares com Material UI, geração de comprovantes em PDF e integração com Google APIs.",
    tags: ["React", "Material UI", "jsPDF", "Node.js", "Google APIs"],
  },
  {
    id: "cartaosocial",
    title: "Cartão Social",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Sistema para emissão e gerenciamento de Cartão Social com geração em PDF/imagem, backend Express, Sequelize e MySQL.",
    tags: ["React", "jsPDF", "Framer Motion", "Sequelize", "MySQL"],
  },
  {
    id: "estoque",
    title: "Gestão de Estoque — SEMINSP",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Sistema de gestão de estoque com controle de entrada e saída de itens, ordens de serviço, atualizações em tempo real via Socket.io e exportação Excel.",
    tags: ["React", "Socket.io", "Recharts", "Node.js", "XLSX"],
  },
  {
    id: "control",
    title: "Control — Controle de Manutenção de TI",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Sistema web para controle de manutenções, chamados e equipamentos de Tecnologia da Informação com React, shadcn/ui, Express e MySQL.",
    tags: ["React", "TypeScript", "shadcn/ui", "Express", "MySQL"],
  },
  {
    id: "dashboard-financeiro",
    title: "Monitor Fiscal — Dashboard de Arrecadação",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Dashboard de análise e monitoramento tributário municipal em tempo real (IPTU e ISS) com integração a bancos Firebird e MySQL.",
    tags: ["React", "TypeScript", "Firebird", "MySQL", "Express"],
  },
  {
    id: "jaru-feedback",
    title: "Jaru Feedback — Pesquisa de Satisfação",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Sistema para coleta de feedback e análise de satisfação dos cidadãos com construtor de formulários drag-and-drop, React, TypeScript e MySQL.",
    tags: ["React", "TypeScript", "dnd-kit", "Express", "MySQL"],
  },
  {
    id: "licenciamento-jaru",
    title: "Licenciamento Digital Jaru",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Sistema de licenciamento municipal com validação por QR Code, React Query, Framer Motion e API REST em Express.",
    tags: ["React", "React Query", "QR Code", "Express"],
  },
  {
    id: "sisurb",
    title: "SISURB — Sistema Urbano Inteligente",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Plataforma de gestão urbana com exportação de relatórios CSV, frontend React/Radix UI, backend Express e deploy automatizado com Nginx.",
    tags: ["React", "Radix UI", "Express", "Nginx"],
  },
  {
    id: "transparencia-tercerizado",
    title: "Portal de Transparência — Terceirizados",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Portal de transparência para contratos terceirizados com integração Google APIs, exportação XLSX, PostgreSQL e frontend TanStack Start.",
    tags: ["TanStack Start", "PostgreSQL", "Google APIs", "XLSX"],
  },
  {
    id: "form-flow-pro-main",
    title: "Corrida do Trabalhador de Jaru",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Sistema oficial de inscrições online integrado ao Google Sheets e notificações automáticas por e-mail via Node.js e Express.",
    tags: ["React", "Radix UI", "Google Sheets API", "Nodemailer"],
  },
  {
    id: "mobiliza-digital",
    title: "Mobiliza Digital",
    date: "2026",
    category: "GovTech & Sistemas",
    isPrivate: true,
    description:
      "Aplicação web moderna desenvolvida com TanStack Start, TypeScript, Radix UI e deploy otimizado para Cloudflare.",
    tags: ["TanStack Start", "TypeScript", "Radix UI", "Cloudflare"],
  },

  // --- Infra & DevOps (2026) ---
  {
    id: "pmj-infra-deploy",
    title: "PMJ Infra & Deploy (CI/CD Jenkins)",
    date: "2026",
    category: "Infra & DevOps",
    isPrivate: true,
    description:
      "Plataforma centralizada de CI/CD com catálogo declarativo de implantação (pmj-deploy) e pipelines Jenkins (pmj-infra) para automação de entregas.",
    tags: ["Jenkins", "CI/CD", "Docker", "Linux VPS", "Nginx"],
  },
  {
    id: "cert-monitor",
    title: "Cert Monitor — Monitoramento de Certificados",
    date: "2026",
    category: "Infra & DevOps",
    isPrivate: true,
    description:
      "Aplicação para monitoramento e alertas de vencimento de certificados digitais com gráficos Recharts, React, Express e MySQL.",
    tags: ["React", "Recharts", "Node.js", "Express", "MySQL"],
  },
  {
    id: "backend-impressao",
    title: "API de Impressão Térmica & Etiquetas",
    date: "2026",
    category: "Infra & DevOps",
    isPrivate: true,
    description:
      "Serviço backend em Node.js/Express para geração de códigos de barras e impressão térmica direta via USB (ESC/POS).",
    tags: ["Node.js", "Express", "ESC/POS", "Códigos de Barra", "MySQL"],
  },

  // --- Web & Freelancer (Projetos Públicos) ---
  {
    id: "tagtanamao",
    title: "Tag tá na mão",
    date: "Abril 2025",
    category: "Web & Freelancer",
    description:
      "Projeto freelancer fullstack desenvolvido com React.js, Node.js, Express e MySQL em VPS Linux, criado para auxiliar na localização de pets perdidos.",
    image: tagtanamao,
    tags: ["React.js", "Node.js", "MySQL", "VPS Linux"],
    webapp: "https://tagtanamao.com.br/",
  },
  {
    id: "advogado",
    title: "Landing Page Advocacia",
    date: "Agosto 2025",
    category: "Web & Freelancer",
    description:
      "Landing page institucional para escritório de advocacia desenvolvida com React.js, foco em conversão, SEO e design responsivo.",
    image: Advogado,
    tags: ["React.js", "JavaScript", "SEO"],
    github: "https://github.com/danielbeling/website-advogado",
    webapp: "https://gilsonmarquesgomes.com.br/",
  },
  {
    id: "auth-jwt",
    title: "API de Autenticação JWT (.NET 9)",
    date: "Abril 2025",
    category: "Web & Freelancer",
    description:
      "API de autenticação com .NET 9 e ASP.NET Core Identity, JWT, SQLite com Entity Framework Core e documentação Swagger.",
    image: auth,
    tags: ["C#", ".NET 9", "JWT", "SQLite", "Swagger"],
    github: "https://github.com/danielbeling/AuthJwtDemo",
    webapp: "https://github.com/danielbeling/AuthJwtDemo",
  },
  {
    id: "micro-api",
    title: "Micro API (.NET)",
    date: "Abril 2025",
    category: "Web & Freelancer",
    description:
      "Projeto em C# e .NET simulando arquitetura de microsserviços com foco em separação de responsabilidades e boas práticas.",
    image: microapi,
    tags: ["C#", ".NET", "Arquitetura"],
    github: "https://github.com/danielbeling/MicroApi",
    webapp: "https://github.com/danielbeling/MicroApi",
  },
  {
    id: "national-pro-painting",
    title: "National Pro Painting",
    date: "Julho 2024",
    category: "Web & Freelancer",
    description:
      "Site institucional para empresa de pintura residencial e comercial nos EUA, construído com React.js, Vite e foco em performance.",
    image: National,
    tags: ["React.js", "Vite", "CSS3", "JavaScript"],
    github: "https://github.com/danielbeling/nationalpropainting",
    webapp: "https://nationalpropainting.vercel.app/",
  },
  {
    id: "ferramentas-online",
    title: "Ferramentas Online Brasil",
    date: "Maio 2024",
    category: "Web & Freelancer",
    description:
      "Plataforma web desenvolvida em React.js reunindo diversas ferramentas utilitárias online em um único lugar.",
    image: Ferramentas,
    tags: ["React.js", "JavaScript", "CSS3"],
    github: "https://github.com/danielbeling/ferramentasonlinebrasil/",
    webapp: "https://ferramentasonlinebrasil.tech/",
  },
  {
    id: "portifolio",
    title: "Portfólio Pessoal",
    date: "2024 - 2026",
    category: "Web & Freelancer",
    description:
      "Portfólio profissional desenvolvido em React.js com tema claro/escuro, SEO estruturado e catálogo completo de projetos.",
    image: Portifolio,
    tags: ["React.js", "SEO", "JavaScript", "CSS3"],
    github: "https://github.com/danielbeling",
    webapp: "https://danieldeveloper.vercel.app",
  },
  {
    id: "nostalgia-rust",
    title: "Nostalgia Rust",
    date: "Novembro 2024",
    category: "Web & Freelancer",
    description:
      "Site promocional desenvolvido para comunidade e servidor de Rust com HTML5, CSS3, Node.js e JavaScript.",
    image: Rust,
    tags: ["HTML5", "CSS3", "Node.js", "JavaScript"],
    webapp: "https://nostalgiarust.online",
  },
  {
    id: "import-mdm",
    title: "Import MDM",
    date: "Julho 2024",
    category: "Web & Freelancer",
    description:
      "Aplicação desenvolvida em React.js, JavaScript e CSS3 como desafio técnico de interface.",
    image: MDM,
    tags: ["React.js", "CSS3", "JavaScript", "ESLint"],
    github: "https://github.com/danielbeling/mdm",
    webapp: "https://importsmdm.vercel.app/",
  },
  {
    id: "yonder-group",
    title: "YonderGroup",
    date: "Junho 2024",
    category: "Web & Freelancer",
    description:
      "Site institucional desenvolvido em React.js, JavaScript e CSS3 com foco em layout responsivo.",
    image: Yonder,
    tags: ["React.js", "CSS3", "JavaScript"],
    github: "https://github.com/danielbeling/yondergroup",
    webapp: "https://yondergroup.vercel.app",
  },
  {
    id: "instasany",
    title: "Landing Page Instasany",
    date: "Fevereiro 2024",
    category: "Web & Freelancer",
    description:
      "Landing page desenvolvida com Next.js, Tailwind CSS e TypeScript.",
    image: Instasany,
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/danielbeling/Lading-Page-Instasany",
    webapp: "https://ladingpageinstasany.netlify.app",
  },
  {
    id: "whaticket-saas",
    title: "Whaticket SaaS & Automação",
    date: "Fevereiro 2024",
    category: "IA & Automação",
    description:
      "Implantação de plataforma multiatendimento WhatsApp em VPS Linux Ubuntu com Docker, Nginx, integrada ao TypeBot e n8n.",
    image: "https://http2.mlstatic.com/D_NQ_NP_877738-MLB73353854579_122023-O.webp",
    tags: ["Docker", "Nginx", "VPS Linux", "TypeBot", "n8n"],
  },
  {
    id: "calculadora",
    title: "Calculadora Web",
    date: "Março 2022",
    category: "Web & Freelancer",
    description:
      "Calculadora web desenvolvida com HTML5, CSS3 e JavaScript puro.",
    image: Calculadora,
    tags: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/danielbeling/calculadora",
    webapp: "https://danielbeling.github.io/calculadora/",
  },
];
