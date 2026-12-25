import type { Lang } from "./lang";

const pt = {
  htmlLang: "pt-BR",
  metaTitle: "Lucas — Editor de Vídeo e Motion Designer",
  metaDescription:
    "Portfólio de edição de vídeo e motion design: vídeos para redes sociais, YouTube, motion graphics e demonstrações de apps e SaaS.",
  ogDescription:
    "Vídeos dinâmicos, modernos e visualmente impactantes para Instagram, YouTube, marcas e SaaS.",
  ogLocale: "pt_BR",
  nav: {
    about: "Sobre",
    services: "Serviços",
    projects: "Projetos",
    faq: "FAQ",
    contact: "Contato",
  },
  langGroup: "Idioma",
  heroTitle: "Olá, sou Lucas",
  avatarAlt: "Avatar do Lucas",
  heroText:
    "Editor de vídeo e motion designer criando conteúdos dinâmicos que prendem a atenção e convertem",
  heroCta: "FALE NO WHATSAPP",
  showcaseLabel: "Trabalhos em destaque",
  aboutTitle: "Sobre mim",
  aboutText:
    "Sou editor de vídeo e motion designer, atuando há aproximadamente 3 anos na criação de conteúdos audiovisuais. Meu trabalho é focado em vídeos para mídias sociais, como Instagram, YouTube e outras plataformas digitais, além do desenvolvimento de motions profissionais e vídeos com o intuito de demonstrar funções de apps e SaaS. Busco transformar ideias em conteúdos dinâmicos, modernos e visualmente impactantes, combinando edição estratégica, animações, efeitos e técnicas de motion design para criar vídeos que prendam a atenção e transmitam mensagens com qualidade.",
  toolsText:
    "Trabalho com as principais ferramentas do mercado — Adobe Premiere Pro, After Effects e Remotion — para desenvolver projetos criativos, dinâmicos e de alto nível.",
  aboutCta: "INICIAR UM PROJETO",
  servicesTitle: "Serviços",
  projectsTitle: "Projetos",
  projectsText:
    "Exemplos práticos e reais dos 5 serviços prestados, com ferramentas utilizadas e prévias em vídeo.",
  categories: {
    all: "Todos os Projetos",
    saas: "01. Apps & SaaS",
    social: "02. Redes Sociais",
    motion: "03. Motion Design",
    youtube: "04. YouTube & Podcasts",
    escala: "05. Edições básicas para redes",
  },
  previewAlt: (name: string, n: number) => `${name} — prévia ${n}`,
  prevVideo: "Vídeo anterior",
  nextVideo: "Próximo vídeo",
  goToVideo: (n: number) => `Ir para vídeo ${n}`,
  faqTitle: "Dúvidas",
  faqText: "Perguntas comuns sobre prazos, envio de arquivos, pacotes e processo de trabalho.",
  contactTitle: "Vamos conversar",
  contactText:
    "Tem um projeto em mente ou precisa de edição constante para seus canais? Me chame e vamos transformar sua visão em vídeos com alto impacto e retenção.",
  contactCta: "Falar no WhatsApp",
  rights: (year: number, name: string) => `© ${year} ${name} — Todos os direitos reservados.`,
  footerRole: "Edição de Vídeo • Motion Design",
  closeModal: "Fechar modal",
  switchFormat: "Alternar Formato:",
  videoFallback: "Vídeo de demonstração em alta definição",
  modalAbout: "Sobre o Projeto & Estratégia de Edição",
  modalText: "Gostou desse resultado? Podemos aplicar o mesmo padrão aos seus vídeos.",
  modalCta: "Solicitar Vídeo Semelhante",
  whatsappDefault:
    "Olá Lucas! Acessei seu portfólio profissional e gostaria de conversar sobre um projeto de edição de vídeo.",
  whatsappQuote: "Olá Lucas! Gostaria de um orçamento para um projeto de edição de vídeo.",
  whatsappSimilar: (name: string) =>
    `Olá Lucas! Gostei muito do projeto "${name}" e gostaria de fazer algo parecido.`,
};

const en: typeof pt = {
  htmlLang: "en",
  metaTitle: "Lucas | Motion Designer & Video Editor",
  metaDescription:
    "Motion designer and video editor. 3D commercials, animated SaaS demos and talking-head editing for social media and YouTube.",
  ogDescription:
    "3D commercials, animated SaaS demos and talking-head editing. Watch the work and message me on WhatsApp.",
  ogLocale: "en_US",
  nav: {
    about: "About",
    services: "Services",
    projects: "Projects",
    faq: "FAQ",
    contact: "Contact",
  },
  langGroup: "Language",
  heroTitle: "Hi, I'm Lucas",
  avatarAlt: "Lucas's avatar",
  heroText: "Motion designer & video editor making videos that hold attention and help you sell",
  heroCta: "MESSAGE ME ON WHATSAPP",
  showcaseLabel: "Featured work",
  aboutTitle: "About me",
  aboutText:
    "I'm a motion designer and video editor with about 3 years of experience. I make 3D commercials, animated SaaS demos and talking-head edits for Instagram, YouTube and other platforms. You bring the idea or the raw footage. I handle the cut, the animation, the effects and the sound. The goal is always the same: a video people keep watching, with a message they understand.",
  toolsText: "I work in Adobe Premiere Pro, After Effects and Remotion.",
  aboutCta: "START A PROJECT",
  servicesTitle: "Services",
  projectsTitle: "Projects",
  projectsText: "Examples from each of my 5 services, with the tools I used and videos you can play.",
  categories: {
    all: "All Projects",
    saas: "01. Apps & SaaS",
    social: "02. Social Media",
    motion: "03. Motion Design",
    youtube: "04. YouTube & Podcasts",
    escala: "05. Simple social edits",
  },
  previewAlt: (name, n) => `${name}, preview ${n}`,
  prevVideo: "Previous video",
  nextVideo: "Next video",
  goToVideo: (n) => `Go to video ${n}`,
  faqTitle: "FAQ",
  faqText: "Common questions about turnaround, sending files, packages and how I work.",
  contactTitle: "Let's talk",
  contactText:
    "Have a project in mind, or need steady editing for your channels? Send me a message and tell me what you want to make.",
  contactCta: "Message me on WhatsApp",
  rights: (year, name) => `© ${year} ${name}. All rights reserved.`,
  footerRole: "Motion Design • Video Editing",
  closeModal: "Close video",
  switchFormat: "Switch format:",
  videoFallback: "HD demo video",
  modalAbout: "About this project",
  modalText: "Like this one? I can bring the same style to your videos.",
  modalCta: "Request a Similar Video",
  whatsappDefault: "Hi Lucas! I saw your portfolio and I'd like to talk about a video project.",
  whatsappQuote: "Hi Lucas! I'd like a quote for a video project.",
  whatsappSimilar: (name) =>
    `Hi Lucas! I really liked "${name}" in your portfolio and I'd like something similar.`,
};

export const UI: Record<Lang, typeof pt> = { pt, en };
