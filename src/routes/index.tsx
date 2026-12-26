import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  Play,
  X,
  Instagram,
  MessageCircle,
  Sparkles,
  ArrowUpRight,
  ChevronDown,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Monitor,
  Smartphone,
} from "lucide-react";

import {
  FAQS_EN,
  PROJECTS_EN,
  SERVICES_EN,
  SHOWCASE_TAGS_EN,
  VARIANTS_EN,
} from "@/i18n/en-content";
import { saveLang, type Lang } from "@/i18n/lang";
import { UI } from "@/i18n/ui";

import avatarHead from "@/assets/avatar-head.png";
import iconMoon from "@/assets/icon-moon.png";
import iconCube from "@/assets/icon-cube.png";
import iconSmiley from "@/assets/icon-smiley.png";
import iconCursor from "@/assets/icon-cursor.png";
import showcaseReel from "@/assets/showcase-reel.jpg";
import showcaseMotion from "@/assets/showcase-motion.jpg";
import showcaseSaas from "@/assets/showcase-saas.jpg";
import showcaseYoutube from "@/assets/showcase-youtube.jpg";
import projectTimeline from "@/assets/project-timeline.jpg";
import projectMotion from "@/assets/project-motion.jpg";
import projectReel from "@/assets/project-reel.jpg";
import projectPodcast from "@/assets/project-podcast.jpg";
import projectSneaker from "@/assets/project-sneaker.jpg";
import projectLens from "@/assets/project-lens.jpg";
import projectChrisThumb1 from "@/assets/project-chris-thumb1.jpg";
import projectChrisThumb2 from "@/assets/project-chris-thumb2.jpg";
import projectAgenciaThumb from "@/assets/project-agencia-thumb.jpg";
import projectMercadoPago from "@/assets/project-mercadopago.jpg";
import projectDiscord from "@/assets/project-discord.jpg";
import mercadopagoThumbH from "@/assets/mercadopago-thumb-h.jpg";
import mercadopagoThumbV from "@/assets/mercadopago-thumb-v.jpg";
import xpThumbH from "@/assets/xp-thumb-h.jpg";
import xpThumbV from "@/assets/xp-thumb-v.jpg";
import discordThumbH from "@/assets/discord-thumb-h.jpg";
import discordThumbV from "@/assets/discord-thumb-v.jpg";
import googledriveThumbH from "@/assets/googledrive-thumb-h.jpg";
import googledriveThumbV from "@/assets/googledrive-thumb-v.jpg";
import organizzeThumbH from "@/assets/organizze-thumb-h.jpg";
import ummenseThumbV from "@/assets/ummense-thumb-v.jpg";
import ummenseThumbVEn from "@/assets/ummense-thumb-v-en.jpg";
import adsSuperlightThumb from "@/assets/3d-superlight-thumb.jpg";
import adsSuperlightThumbEn from "@/assets/3d-superlight-thumb-en.jpg";
import adsOpenbotThumb from "@/assets/3d-openbot-thumb.jpg";
import adsOpenbotThumbEn from "@/assets/3d-openbot-thumb-en.jpg";
import adsNomadThumb from "@/assets/3d-nomad-thumb.jpg";
import adsNomadThumbEn from "@/assets/3d-nomad-thumb-en.jpg";
import adsGmgnThumb from "@/assets/3d-gmgn-thumb.jpg";
import adsGmgnThumbEn from "@/assets/3d-gmgn-thumb-en.jpg";
import socialDraJuliana from "@/assets/social-dra-juliana.jpg";
import socialBuffetMunger from "@/assets/social-buffet-munger.jpg";
import socialChris74 from "@/assets/social-chris-74.jpg";
import socialItte from "@/assets/social-itte.jpg";
import socialRavensbury from "@/assets/social-ravensbury.jpg";
import socialCardas from "@/assets/social-cardas.jpg";
import ytMiniVslShadow from "@/assets/yt-mini-vsl-shadow.jpg";
import ytKaizenVsl from "@/assets/yt-kaizen-vsl.jpg";
import ytVslItte from "@/assets/yt-vsl-itte.jpg";
import motionDemoClouds from "@/assets/motion-demo-clouds.jpg";
import motionDemoCrt from "@/assets/motion-demo-crt.jpg";
import motionDemoUi from "@/assets/motion-demo-ui.jpg";
import motionDemoShadow from "@/assets/motion-demo-shadow.jpg";

const SITE_URL = "https://portfoliolucasuf.vercel.app/";

export const Route = createFileRoute("/")({
  head: ({ match }) => {
    const t = UI[match.context.lang];
    return {
      meta: [
        { title: t.metaTitle },
        { name: "description", content: t.metaDescription },
        { property: "og:title", content: t.metaTitle },
        { property: "og:description", content: t.ogDescription },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: t.ogLocale },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "alternate", hrefLang: "en", href: `${SITE_URL}?lang=en` },
        { rel: "alternate", hrefLang: "pt-BR", href: `${SITE_URL}?lang=pt` },
        { rel: "alternate", hrefLang: "x-default", href: SITE_URL },
      ],
    };
  },
  component: Index,
});

function useLang(): Lang {
  return Route.useRouteContext({ select: (c) => c.lang });
}

function useT() {
  return UI[useLang()];
}

/* ==========================================================================
   CONFIGURAÇÕES PESSOAIS (Edite facilmente com os seus dados reais)
   ========================================================================== */
export const PORTFOLIO_CONFIG = {
  name: "Lucas",
  role: "Editor de Vídeo & Motion Designer",
  whatsappNumber: "5549999725340",
  whatsappDisplay: "+55 (49) 9 9972-5340",
  instagramHandle: "@lucasuf_editor",
  instagramUrl: "https://instagram.com/lucasuf_editor",
};

const NAV = ["about", "services", "projects", "faq", "contact"] as const;

const TOOLS = ["Premiere Pro", "After Effects", "Remotion"];

const SERVICES = [
  {
    title: "Comerciais 3D para Produtos e Apps",
    text: "Seu produto como protagonista de um filme 3D curto. Câmera, luz e animação transformam cada recurso numa cena fácil de entender.",
  },
  {
    title: "Demonstração de Apps & Plataformas SaaS",
    text: "Vídeos modernos focados em demonstrar produtos digitais, aplicativos e plataformas SaaS com máxima clareza. Motion graphics de interface (UI/UX), animação de telas, transições fluidas e destaques visuais de funcionalidades voltados para onboarding e conversão.",
  },
  {
    title: "Edição de Talking Head e Redes Sociais",
    text: "Edição de talking head (vídeos com a pessoa falando para a câmera) e conteúdo curto para Instagram Reels, YouTube Shorts e TikTok. Cortes precisos, legendas animadas, efeitos visuais e ritmo pensado para manter a audiência engajada.",
  },
  {
    title: "VSLs e Vídeos para YouTube",
    text: "VSLs (vídeos de vendas) e vídeos mais longos para YouTube. Narrativa visual, sound design, animações e efeitos que deixam a mensagem clara e seguram a atenção.",
  },
  {
    title: "Motion Design Profissional",
    text: "Criação de animações modernas e profissionais, com elementos gráficos, transições, tipografia animada e efeitos visuais que dão mais personalidade e impacto aos vídeos.",
  },
  {
    title: "Edição de Conteúdo em Escala",
    text: "Edição de vídeos mais simples e objetivos para marcas e criadores que precisam de um grande volume de publicações. Processos ágeis no Premiere Pro, cortes precisos, legendas dinâmicas e padronização visual para manter a frequência de postagens.",
  },
];

export interface VideoVariant {
  id: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  description: string;
  horizontalVideo?: string;
  verticalVideo?: string;
  horizontalThumb?: string;
  verticalThumb?: string;
  tools: string[];
  metric: string;
}

export const ADS_3D_EXAMPLES: VideoVariant[] = [
  {
    id: "superlight-3d",
    shortLabel: "Superlight",
    title: "Logitech PRO X SUPERLIGHT: comercial 3D",
    subtitle: "Projeto próprio, 34 segundos",
    description:
      "Projeto próprio: comercial 3D do mouse Logitech PRO X SUPERLIGHT. O mouse se abre no ar, peça por peça, para mostrar o que tem dentro.",
    horizontalVideo: "/videos/3d-superlight.mp4?v=2",
    horizontalThumb: adsSuperlightThumb,
    tools: [],
    metric: "Projeto próprio em 16:9",
  },
  {
    id: "openbot-3d",
    shortLabel: "OpenBot",
    title: "OpenBot: comercial 3D",
    subtitle: "Projeto próprio, 45 segundos",
    description:
      "Projeto próprio: comercial 3D vertical do OpenBot. Personagens coloridos apresentam a ideia de ter um time de agentes de IA.",
    verticalVideo: "/videos/3d-openbot.mp4?v=2",
    verticalThumb: adsOpenbotThumb,
    tools: [],
    metric: "Projeto próprio em 9:16",
  },
  {
    id: "nomad-3d",
    shortLabel: "Nomad",
    title: "Nomad: comercial 3D",
    subtitle: "Projeto próprio, 42 segundos",
    description:
      "Projeto próprio: comercial 3D do cartão Nomad. Os cartões giram, se empilham e viram base para uma viagem em miniatura pelo mundo.",
    horizontalVideo: "/videos/3d-nomad.mp4?v=2",
    horizontalThumb: adsNomadThumb,
    tools: [],
    metric: "Projeto próprio em 16:9",
  },
  {
    id: "gmgn-3d",
    shortLabel: "GMGN",
    title: "GMGN: comercial 3D",
    subtitle: "Projeto próprio, 38 segundos",
    description:
      "Projeto próprio: comercial 3D vertical da plataforma GMGN, com personagem em blocos, moedas e telas animadas. Simulação ilustrativa, não é recomendação de investimento.",
    verticalVideo: "/videos/3d-gmgn.mp4?v=2",
    verticalThumb: adsGmgnThumb,
    tools: [],
    metric: "Projeto próprio em 9:16",
  },
];

export const SAAS_EXAMPLES: VideoVariant[] = [
  {
    id: "ummense",
    shortLabel: "Ummense",
    title: "Ummense — Gestão de Projetos & UI Motion",
    subtitle: "Projeto próprio, 9:16",
    description:
      "Projeto próprio: comercial vertical sobre a Ummense, sistema de gestão de projetos. Painel, prazos e automações explicados em 30 segundos com telas em perspectiva 3D, tipografia animada e transições rápidas, pensado para Reels e anúncios.",
    verticalVideo: "/videos/ummense-vertical.mp4",
    verticalThumb: ummenseThumbV,
    tools: ["After Effects", "Premiere Pro"],
    metric: "Projeto próprio em 9:16",
  },
  {
    id: "organizze",
    shortLabel: "Organizze",
    title: "Organizze — Gestão Financeira & UI Motion",
    subtitle: "Projeto próprio, 16:9",
    description:
      "Projeto próprio: demonstração em 16:9 da plataforma Organizze. Animação de telas do painel financeiro em perspectiva 3D, conexão bancária, gráficos dinâmicos, tipografia sincronizada e sound design fluido.",
    horizontalVideo: "/videos/organizze-horizontal.mp4",
    horizontalThumb: organizzeThumbH,
    tools: ["After Effects", "Premiere Pro"],
    metric: "Projeto próprio em 16:9",
  },
  {
    id: "mercadopago",
    shortLabel: "Mercado Pago",
    title: "Mercado Pago — Rendimento & Experiência Mobile",
    subtitle: "Fintech & App Walkthrough",
    description:
      "Vídeo comercial de alta conversão demonstrando a experiência do aplicativo do Mercado Pago. Interface animada com motion graphics de telas, transições de dados e gráficos de rendimento para onboarding e aquisição de usuários.",
    horizontalVideo: "/videos/mercadopago-horizontal.mp4",
    verticalVideo: "/videos/mercadopago-vertical.mp4",
    horizontalThumb: mercadopagoThumbH,
    verticalThumb: mercadopagoThumbV,
    tools: ["Premiere Pro", "Remotion"],
    metric: "UI/UX Motion & Alta Conversão",
  },
  {
    id: "xp",
    shortLabel: "XP Investimentos",
    title: "XP Investimentos — Cartão Visa Infinite & App",
    subtitle: "Fintech & 3D Motion",
    description:
      "Apresentação comercial com animação elegante do cartão em 3D, telas dinâmicas do app de investimentos e destaque de benefícios exclusivos com ritmo moderno e sofisticado.",
    horizontalVideo: "/videos/xp-horizontal.mp4",
    verticalVideo: "/videos/xp-vertical.mp4",
    horizontalThumb: xpThumbH,
    verticalThumb: xpThumbV,
    tools: ["Premiere Pro", "Remotion"],
    metric: "3D Motion & Sofisticação",
  },
  {
    id: "discord",
    shortLabel: "Discord",
    title: "Discord — Interface de Plataforma & Canais",
    subtitle: "Software & SaaS Walkthrough",
    description:
      "Walkthrough dinâmico de software explorando navegação entre canais, micro-interações de chat, animações tipográficas e sound design sincronizado para demonstrar recursos com clareza e dinamismo.",
    horizontalVideo: "/videos/discord-horizontal.mp4",
    verticalVideo: "/videos/discord-vertical.mp4",
    horizontalThumb: discordThumbH,
    verticalThumb: discordThumbV,
    tools: ["Premiere Pro", "Remotion"],
    metric: "Interface Fluida & Sound Design",
  },
  {
    id: "googledrive",
    shortLabel: "Google Drive",
    title: "Google Drive — Resolução de Armazenamento",
    subtitle: "Cloud SaaS & Tutorial Dinâmico",
    description:
      "Vídeo explicativo moderno com narrativa de problema e solução em plataforma de nuvem. Motion graphics de interface, animação de tela de computador e tutoriais dinâmicos de alta clareza.",
    horizontalVideo: "/videos/googledrive-horizontal.mp4",
    verticalVideo: "/videos/googledrive-vertical.mp4",
    horizontalThumb: googledriveThumbH,
    verticalThumb: googledriveThumbV,
    tools: ["Premiere Pro", "Remotion"],
    metric: "Tutorial Dinâmico & UI Explainer",
  },
];

export const SOCIAL_EXAMPLES: VideoVariant[] = [
  {
    id: "buffet-munger",
    shortLabel: "Carol Paiffer",
    title: "Carol Paiffer — Storytelling Visual & Finanças",
    subtitle: "Reels de Autoridade • Shark Tank Brasil",
    description:
      "Edição narrativa vertical com Carol Paiffer (Shark Tank Brasil) sobre a filosofia de investimentos de Warren Buffett e Charlie Munger. Efeitos de luz, sound design imersivo, tipografia em movimento e ganchos visuais poderosos de retenção.",
    verticalVideo: "/videos/social-buffet-munger.mp4",
    verticalThumb: socialBuffetMunger,
    tools: ["Premiere Pro", "After Effects"],
    metric: "Carol Paiffer (Shark Tank)",
  },
  {
    id: "chris-74",
    shortLabel: "Chris 74",
    title: "Chris — Emagrecimento & Retenção no Ritmo da Fala",
    subtitle: "Reels Dinâmico • Saúde & Fitness",
    description:
      "Edição vertical dinâmica para Instagram Reels focada em retenção e ritmo acelerado. Legendas animadas com cores de destaque e brilho, cortes no tempo exato da fala, sound design pontual e gancho inicial forte.",
    verticalVideo: "/videos/social-chris-74.mp4",
    verticalThumb: socialChris74,
    tools: ["Premiere Pro", "After Effects"],
    metric: "Ritmo Ágil & Legendas Animadas",
  },
  {
    id: "dra-juliana",
    shortLabel: "Dra. Juliana",
    title: "Dra. Juliana — Conteúdo Médico de Alta Retenção",
    subtitle: "Reels Estratégico • Saúde & Autoridade",
    description:
      "Edição dinâmica vertical para Instagram Reels focada em autoridade médica. Cortes ágeis no ritmo da fala, legendas animadas centralizadas para prender a atenção, inserções visuais e transições limpas.",
    verticalVideo: "/videos/social-dra-juliana.mp4",
    verticalThumb: socialDraJuliana,
    tools: ["Premiere Pro", "After Effects"],
    metric: "Autoridade & Legendas Dinâmicas",
  },
  {
    id: "criativo-itte",
    shortLabel: "Criativo Itté",
    title: "Criativo Itté — Anúncio Direto & Motion 3D",
    subtitle: "Tráfego Pago & Reels Criativo",
    description:
      "Criativo de alta conversão desenvolvido para anúncios em redes sociais. Elementos gráficos em 3D integrados à fala, cores vibrantes da marca, cortes dinâmicos e chamada para ação pensada para performance.",
    verticalVideo: "/videos/social-itte.mp4",
    verticalThumb: socialItte,
    tools: ["Premiere Pro", "After Effects"],
    metric: "Criativo de Alta Conversão",
  },
  {
    id: "ravensbury",
    shortLabel: "Ravensbury",
    title: "Ravensbury — Estética de Luxo & Joalheria",
    subtitle: "Reels Internacional • Luxo & Detalhes",
    description:
      "Edição vertical em inglês com estética cinematográfica voltada para joalheria fina. Foco em nitidez dos detalhes da peça, color grading refinado, ritmo elegante e legendas dinâmicas discretas.",
    verticalVideo: "/videos/social-ravensbury.mp4",
    verticalThumb: socialRavensbury,
    tools: ["Premiere Pro", "After Effects"],
    metric: "Estética de Luxo (EN)",
  },
  {
    id: "cardas-01",
    shortLabel: "Cardas",
    title: "Cardas — Conteúdo Educativo & Cartões Blur",
    subtitle: "Educação & Negócios • Reels Dinâmico",
    description:
      "Edição vertical de alta retenção com inserção de cartões translúcidos com blur, tipografia destacada em camadas, cortes precisos no ritmo da fala e legendas limpas de fácil leitura.",
    verticalVideo: "/videos/social-cardas.mp4",
    verticalThumb: socialCardas,
    tools: ["Premiere Pro", "After Effects"],
    metric: "60 FPS • Alta Retenção",
  },
];

export const YOUTUBE_EXAMPLES: VideoVariant[] = [
  {
    id: "mini-vsl-shadow",
    shortLabel: "Mini VSL Shadow",
    title: "Mini VSL Shadow — Edição Narrativa & Motion Dark",
    subtitle: "YouTube & Mini VSL • Storytelling",
    description:
      "Edição widescreen (16:9) em estética dark e envolvente, combinando ritmo narrativo acelerado, efeitos de luz neon, sound design cinematográfico e motion graphics pontuais para máxima retenção do início ao fim.",
    horizontalVideo: "/videos/yt-mini-vsl-shadow.mp4",
    horizontalThumb: ytMiniVslShadow,
    tools: ["Premiere Pro", "After Effects"],
    metric: "Storytelling & Alta Retenção",
  },
  {
    id: "kaizen-vsl",
    shortLabel: "Kaizen VSL",
    title: "Kaizen VSL — Ritmo Dinâmico & Tipografia Emocional",
    subtitle: "YouTube & VSL • Motion Design",
    description:
      "Produção de formato longo focada em clareza argumentativa. Combina tipografia animada com brilho neon, transições fluidas, fluxogramas explicativos e trilha sonora dinâmica para prender a atenção do espectador.",
    horizontalVideo: "/videos/yt-kaizen-vsl.mp4",
    horizontalThumb: ytKaizenVsl,
    tools: ["Premiere Pro", "After Effects"],
    metric: "Tipografia & Fluxo Visual",
  },
  {
    id: "vsl-itte",
    shortLabel: "VSL Itté",
    title: "VSL Itté — Vídeo Completo de Alta Conversão",
    subtitle: "YouTube & Apresentação Widescreen",
    description:
      "Edição estratégica completa em 16:9 com tratamento de cor (color grading), b-rolls dinâmicos, inserts visuais que ilustram cada ponto da fala e sound design imersivo voltado para conversão e autoridade.",
    horizontalVideo: "/videos/yt-vsl-itte.mp4",
    horizontalThumb: ytVslItte,
    tools: ["Premiere Pro", "After Effects"],
    metric: "Edição Completa 16:9",
  },
];

export const ESCALA_EXAMPLES: VideoVariant[] = [
  {
    id: "agencia-01",
    shortLabel: "Agência",
    title: "Agência — Edição Ágil & Retenção para Redes",
    subtitle: "Conteúdo em Escala • Reels & TikTok",
    description:
      "Edição vertical em escala para criadores e agências com alto volume de publicações. Cortes precisos no ritmo da fala, tipografia dinâmica com ênfase visual, sound design pontual e padronização para manter retenção e consistência.",
    verticalVideo: "/videos/agencia-conteudo-escala.mp4",
    verticalThumb: projectAgenciaThumb,
    tools: ["Premiere Pro", "After Effects"],
    metric: "Alta Retenção & Ritmo Ágil",
  },
  {
    id: "chris-escala",
    shortLabel: "Chris Escala",
    title: "Chris — Volume & Consistência em Escala",
    subtitle: "Vídeos Diários • Frequência & Retenção",
    description:
      "Edição ágil no Premiere Pro voltada para volume e consistência. Cortes limpos, legendas dinâmicas sincronizadas e fluxo de trabalho acelerado mantendo frequência diária sem perder a qualidade visual.",
    verticalVideo: "/videos/chris-conteudo-escala.mp4",
    verticalThumb: projectChrisThumb1,
    tools: ["Premiere Pro"],
    metric: "Fluxo Contínuo & Agilidade",
  },
];

export interface ProjectItem {
  id: string;
  kind: string;
  name: string;
  category: "all" | "3d" | "saas" | "social" | "youtube" | "motion" | "escala";
  aspect: "horizontal" | "vertical";
  description: string;
  tools: string[];
  metric: string;
  images: string[];
  videoUrl?: string | undefined;
  carouselItems?: VideoVariant[] | undefined;
  horizontalVideo?: string | undefined;
  verticalVideo?: string | undefined;
  horizontalThumb?: string | undefined;
  verticalThumb?: string | undefined;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "comerciais-3d",
    kind: "Serviço 01: Comerciais 3D",
    name: "Comerciais 3D para Produtos e Apps",
    category: "3d",
    aspect: "horizontal",
    description:
      "Seu produto como protagonista de um filme 3D curto. Câmera, luz e animação transformam cada recurso numa cena fácil de entender. Os quatro filmes abaixo são projetos próprios.",
    tools: [],
    metric: "4 projetos próprios",
    images: [adsSuperlightThumb],
    videoUrl: "/videos/3d-superlight.mp4?v=2",
    carouselItems: ADS_3D_EXAMPLES,
  },
  {
    id: "demo-apps-saas",
    kind: "Serviço 02: Apps & SaaS",
    name: "Demonstração de Apps & Plataformas SaaS",
    category: "saas",
    aspect: "horizontal",
    description:
      "Vídeos modernos focados em demonstrar produtos digitais, aplicativos e plataformas SaaS com máxima clareza. Motion graphics de interface (UI/UX), animação de telas, transições fluidas e destaques visuais de funcionalidades voltados para onboarding e conversão.",
    tools: ["Premiere Pro", "Remotion"],
    metric: "6 Exemplos de Apps & SaaS",
    images: [organizzeThumbH],
    videoUrl: "/videos/organizze-horizontal.mp4",
    carouselItems: SAAS_EXAMPLES,
  },
  {
    id: "edicao-redes-sociais",
    kind: "Serviço 03: Talking Head e Redes Sociais",
    name: "Edição de Talking Head e Redes Sociais",
    category: "social",
    aspect: "vertical",
    description:
      "Edição de talking head (vídeos com a pessoa falando para a câmera) e conteúdo curto para Instagram Reels, YouTube Shorts e TikTok. Cortes precisos, legendas animadas, efeitos visuais e ritmo pensado para manter a audiência engajada.",
    tools: ["Premiere Pro", "After Effects"],
    metric: "6 Exemplos em 9:16 Vertical",
    images: [socialBuffetMunger],
    videoUrl: "/videos/social-buffet-munger.mp4",
    carouselItems: SOCIAL_EXAMPLES,
  },
  {
    id: "vsls-youtube",
    kind: "Serviço 04: VSLs e YouTube",
    name: "VSLs e Vídeos para YouTube",
    category: "youtube",
    aspect: "horizontal",
    description:
      "VSLs (vídeos de vendas) e vídeos mais longos para YouTube. Narrativa visual, sound design, animações e efeitos que deixam a mensagem clara e seguram a atenção.",
    tools: ["Premiere Pro", "After Effects"],
    metric: "3 Exemplos em 16:9 Widescreen",
    images: [ytMiniVslShadow],
    videoUrl: "/videos/yt-mini-vsl-shadow.mp4",
    carouselItems: YOUTUBE_EXAMPLES,
  },
  {
    id: "motion-design-profissional",
    kind: "Serviço 05: Motion Design",
    name: "Motion Design Profissional",
    category: "motion",
    aspect: "vertical",
    description:
      "Criação de animações modernas e profissionais, com elementos gráficos, transições, tipografia animada e efeitos visuais que dão mais personalidade e impacto aos vídeos.",
    tools: ["Premiere Pro", "After Effects"],
    metric: "Design de Alto Impacto Visual",
    images: [motionDemoClouds],
    videoUrl: "/videos/motion-demonstracao-01.mp4",
  },
  {
    id: "edicao-conteudo-escala",
    kind: "Serviço 06: Conteúdo em Escala",
    name: "Edição de Conteúdo em Escala",
    category: "escala",
    aspect: "vertical",
    description:
      "Edição de vídeos mais simples e objetivos para marcas e criadores que precisam de um grande volume de publicações. Processos ágeis no Premiere Pro, cortes precisos, legendas dinâmicas e padronização visual para manter a frequência de postagens.",
    tools: ["Premiere Pro", "After Effects"],
    metric: "2 Exemplos em Escala Diária",
    images: [projectAgenciaThumb],
    videoUrl: "/videos/agencia-conteudo-escala.mp4",
    carouselItems: ESCALA_EXAMPLES,
  },
];

/** Vídeos e capas sem texto em português, usados só na versão em inglês. */
const MEDIA_EN: Record<
  string,
  Pick<VideoVariant, "horizontalVideo" | "verticalVideo" | "horizontalThumb" | "verticalThumb">
> = {
  "superlight-3d": {
    horizontalVideo: "/videos/3d-superlight-en.mp4?v=2",
    horizontalThumb: adsSuperlightThumbEn,
  },
  "openbot-3d": { verticalVideo: "/videos/3d-openbot-en.mp4?v=2", verticalThumb: adsOpenbotThumbEn },
  "nomad-3d": { horizontalVideo: "/videos/3d-nomad-en.mp4?v=2", horizontalThumb: adsNomadThumbEn },
  "gmgn-3d": { verticalVideo: "/videos/3d-gmgn-en.mp4?v=2", verticalThumb: adsGmgnThumbEn },
  ummense: { verticalThumb: ummenseThumbVEn },
};

export const PROJECTS_BY_LANG: Record<Lang, ProjectItem[]> = {
  pt: PROJECTS,
  en: PROJECTS.map((p) => ({
    ...p,
    ...PROJECTS_EN[p.id],
    carouselItems: p.carouselItems?.map((v) => ({
      ...v,
      ...VARIANTS_EN[v.id],
      ...MEDIA_EN[v.id],
    })),
  })),
};

function buildVariantProject(
  project: ProjectItem,
  variant: VideoVariant,
  preferredAspect?: "horizontal" | "vertical"
): ProjectItem {
  const hasH = Boolean(variant.horizontalVideo && variant.horizontalThumb);
  const hasV = Boolean(variant.verticalVideo && variant.verticalThumb);
  const hasBoth = hasH && hasV;
  const aspect: "horizontal" | "vertical" = hasBoth
    ? (preferredAspect ?? project.aspect ?? "horizontal")
    : hasV
      ? "vertical"
      : "horizontal";
  const thumb =
    (aspect === "vertical" ? variant.verticalThumb : variant.horizontalThumb) ??
    project.images[0] ??
    "";
  const video =
    (aspect === "vertical" ? variant.verticalVideo : variant.horizontalVideo) ?? project.videoUrl;

  return {
    id: `${project.id}-${variant.id}-${aspect}`,
    kind: project.kind,
    name: project.name,
    category: project.category,
    aspect,
    description: variant.description,
    tools: variant.tools,
    metric: hasBoth ? (aspect === "vertical" ? "9:16 Vertical" : "16:9 Horizontal") : variant.metric,
    images: [thumb],
    videoUrl: video,
    horizontalVideo: variant.horizontalVideo,
    verticalVideo: variant.verticalVideo,
    horizontalThumb: variant.horizontalThumb,
    verticalThumb: variant.verticalThumb,
  };
}

interface ShowcaseRef {
  projectId: string;
  variantId?: string | undefined;
  aspect?: "horizontal" | "vertical" | undefined;
  imageSrc?: string | undefined;
  tag: string;
}

const SHOWCASE_ROWS: ShowcaseRef[][] = [
  [
    { projectId: "comerciais-3d", variantId: "superlight-3d", aspect: "horizontal", tag: "01 • Comerciais 3D" },
    { projectId: "comerciais-3d", variantId: "openbot-3d", aspect: "vertical", tag: "01 • Comerciais 3D" },
    { projectId: "demo-apps-saas", variantId: "mercadopago", aspect: "horizontal", tag: "02 • Apps & SaaS" },
    { projectId: "motion-design-profissional", imageSrc: motionDemoClouds, tag: "05 • Motion Design" },
    { projectId: "vsls-youtube", variantId: "mini-vsl-shadow", aspect: "horizontal", tag: "04 • VSLs & YouTube" },
    { projectId: "edicao-redes-sociais", variantId: "criativo-itte", aspect: "vertical", tag: "03 • Redes Sociais" },
    { projectId: "demo-apps-saas", variantId: "discord", aspect: "horizontal", tag: "02 • Apps & SaaS" },
    { projectId: "motion-design-profissional", imageSrc: motionDemoCrt, tag: "05 • Motion Design" },
    { projectId: "edicao-redes-sociais", variantId: "dra-juliana", aspect: "vertical", tag: "03 • Redes Sociais" },
    { projectId: "edicao-redes-sociais", variantId: "buffet-munger", aspect: "vertical", tag: "03 • Redes Sociais" },
    { projectId: "edicao-redes-sociais", variantId: "chris-74", aspect: "vertical", tag: "03 • Redes Sociais" },
    { projectId: "edicao-conteudo-escala", variantId: "agencia-01", aspect: "vertical", tag: "06 • Conteúdo em Escala" },
  ],
  [
    { projectId: "comerciais-3d", variantId: "nomad-3d", aspect: "horizontal", tag: "01 • Comerciais 3D" },
    { projectId: "comerciais-3d", variantId: "gmgn-3d", aspect: "vertical", tag: "01 • Comerciais 3D" },
    { projectId: "demo-apps-saas", variantId: "googledrive", aspect: "horizontal", tag: "02 • Apps & SaaS" },
    { projectId: "motion-design-profissional", imageSrc: motionDemoUi, tag: "05 • Motion Design" },
    { projectId: "demo-apps-saas", variantId: "xp", aspect: "horizontal", tag: "02 • Apps & SaaS" },
    { projectId: "edicao-redes-sociais", variantId: "ravensbury", aspect: "vertical", tag: "03 • Redes Sociais" },
    { projectId: "demo-apps-saas", variantId: "organizze", aspect: "horizontal", tag: "02 • Apps & SaaS" },
    { projectId: "demo-apps-saas", variantId: "ummense", aspect: "vertical", tag: "02 • Apps & SaaS" },
    { projectId: "vsls-youtube", variantId: "vsl-itte", aspect: "horizontal", tag: "04 • VSLs & YouTube" },
    { projectId: "motion-design-profissional", imageSrc: motionDemoShadow, tag: "05 • Motion Design" },
    { projectId: "vsls-youtube", variantId: "kaizen-vsl", aspect: "horizontal", tag: "04 • VSLs & YouTube" },
    { projectId: "edicao-redes-sociais", variantId: "cardas-01", aspect: "vertical", tag: "03 • Redes Sociais" },
    { projectId: "edicao-conteudo-escala", variantId: "chris-escala", aspect: "vertical", tag: "06 • Conteúdo em Escala" },
  ],
];

const FAQS = [
  {
    question: "Qual é o prazo médio de entrega dos vídeos?",
    answer:
      "Para vídeos curtos (Reels, TikToks e Shorts), o prazo habitual é de 24 a 48 horas úteis por vídeo. Para vídeos em grande escala, trabalho normalmente com pacotes contínuos e entrego pelo menos 1 vídeo por dia. Já para vídeos longos de YouTube ou animações de motion complexas, o prazo varia entre 3 a 5 dias úteis, dependendo da extensão e do nível de efeitos visuais.",
  },
  {
    question: "Você inclui sound design, legendas dinâmicas e trilha sonora?",
    answer:
      "Sim! Todos os projetos já incluem sound design completo (efeitos sonoros para enfatizar ações), trilhas sonoras profissionais livres de direitos autorais (royalty-free para não dar problema de copyright) e legendas animadas estilizadas para prender a atenção.",
  },
  {
    question: "Como te envio o material bruto para edição?",
    answer:
      "Você pode enviar os arquivos gravados diretamente através de pastas compartilhadas no Google Drive, Dropbox ou WeTransfer. Se tiver dúvidas, te oriento com o método mais simples.",
  },
  {
    question: "Você trabalha com planos mensais ou apenas projetos avulsos?",
    answer:
      "Trabalho com ambos os modelos! Tenho opções para projetos avulsos e também pacotes recorrentes com volume mensal, garantindo um valor mais acessível por vídeo e prioridade na fila de edição.",
  },
];

function getWhatsAppUrl(text: string) {
  return `https://wa.me/${PORTFOLIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function ContactButton({ className = "", label }: { className?: string; label: string }) {
  const t = useT();
  return (
    <a
      href={getWhatsAppUrl(t.whatsappDefault)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-cta inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-transform hover:scale-105 sm:text-sm ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}

const LANG_OPTIONS = [
  { lang: "en", short: "EN", label: "English", htmlLang: "en" },
  { lang: "pt", short: "PT", label: "Português", htmlLang: "pt-BR" },
] as const;

/** Seletor EN/PT. No celular mostra só o outro idioma, para caber no menu. */
function LangSwitch() {
  const current = useLang();
  const t = useT();
  const router = useRouter();

  const choose = async (e: React.MouseEvent, lang: Lang) => {
    e.preventDefault();
    saveLang(lang);
    // Tira um ?lang= do endereço, senão ele venceria a escolha.
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.delete("lang");
      router.history.replace(url.pathname + url.search + url.hash);
    }
    await router.invalidate();
  };

  return (
    <div role="group" aria-label={t.langGroup} className="flex items-center sm:gap-1">
      {LANG_OPTIONS.map((o) => (
        <a
          key={o.lang}
          href={`/?lang=${o.lang}`}
          hrefLang={o.htmlLang}
          lang={o.htmlLang}
          aria-label={`${o.short}, ${o.label}`}
          aria-current={o.lang === current ? "true" : undefined}
          onClick={(e) => choose(e, o.lang)}
          className={`-my-3 px-1 py-3 transition-opacity hover:opacity-100 ${
            o.lang === current ? "hidden sm:block" : "opacity-60"
          }`}
        >
          {o.short}
        </a>
      ))}
    </div>
  );
}

/** Movimento da cabeça seguindo o cursor estritamente por posição (sem rotação/perspectiva 3D) */
function useCursorFollow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      // Normaliza a posição do cursor em relação ao centro da janela (-1 a +1)
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onLeave = () => {
      // Retorna suavemente para o centro quando o cursor sai da janela
      target.x = 0;
      target.y = 0;
    };

    const tick = () => {
      // Suavização fluida (lerp) para o movimento de translação
      const ease = 0.08;
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;

      const element = ref.current;
      if (element) {
        const { x, y } = current;
        // Move APENAS a posição (X e Y), sem qualquer rotação ou perspectiva 3D
        element.style.transform = `translate3d(${x * 45}px, ${y * 30}px, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

function Hero() {
  const headRef = useCursorFollow();
  const t = useT();

  return (
    <section className="relative flex flex-col overflow-hidden px-4 pt-6 sm:min-h-svh sm:px-10">
      <nav className="relative z-20 flex items-center justify-between text-xs font-semibold uppercase tracking-wider sm:text-base md:px-12">
        {NAV.map((id) => (
          <a key={id} href={`#${id}`} className="transition-opacity hover:opacity-70">
            {t.nav[id]}
          </a>
        ))}
        <LangSwitch />
      </nav>

      <h1 className="font-display-black text-chrome relative z-0 mt-6 text-center text-[12.6vw] whitespace-nowrap sm:mt-4">
        {t.heroTitle}
      </h1>

      <div className="pointer-events-none relative z-10 -mt-[4vw] flex justify-center sm:absolute sm:inset-x-0 sm:top-[10vw] sm:mt-0">
        <div ref={headRef} className="will-change-transform">
          <img
            src={avatarHead}
            alt={t.avatarAlt}
            width={766}
            height={900}
            className="animate-rise-in w-[72vw] max-w-[520px] drop-shadow-[0_30px_40px_oklch(0_0_0/0.6)] sm:w-[36vw]"
          />
        </div>
      </div>

      <div className="relative z-20 mt-6 flex flex-col items-start justify-between gap-6 pb-8 sm:mt-auto sm:flex-row sm:items-end">
        <p className="max-w-[20rem] text-sm uppercase leading-snug sm:text-base">
          {t.heroText}
        </p>
        <ContactButton label={t.heroCta} />
      </div>
    </section>
  );
}

function resolveShowcaseTile(ref: ShowcaseRef, lang: Lang) {
  const project = PROJECTS_BY_LANG[lang].find((p) => p.id === ref.projectId);
  if (!project) return null;
  const variant = ref.variantId
    ? project.carouselItems?.find((v) => v.id === ref.variantId)
    : undefined;
  const baseTarget = variant ? buildVariantProject(project, variant, ref.aspect) : project;
  const src = ref.imageSrc ?? baseTarget.images[0];
  if (!src) return null;
  const target = ref.imageSrc ? { ...baseTarget, images: [ref.imageSrc] } : baseTarget;
  const tag = lang === "en" ? (SHOWCASE_TAGS_EN[ref.tag] ?? ref.tag) : ref.tag;
  return { src, alt: target.name, tag, target };
}

function Showcase({ onSelectProject }: { onSelectProject: (proj: ProjectItem) => void }) {
  const anims = ["animate-marquee-left", "animate-marquee-right"] as const;
  const lang = useLang();

  return (
    <section aria-label={UI[lang].showcaseLabel} className="space-y-4 overflow-hidden py-10">
      {SHOWCASE_ROWS.map((refs, rowIdx) => {
        const tiles = refs
          .map((ref) => resolveShowcaseTile(ref, lang))
          .filter((tile): tile is NonNullable<typeof tile> => Boolean(tile));

        return (
          <div
            key={rowIdx}
            className={`flex w-max ${anims[rowIdx] ?? "animate-marquee-left"} hover:[animation-play-state:paused]`}
          >
            {[0, 1].map((dup) => (
              <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 gap-4 pr-4">
                {tiles.map((tile, i) => (
                  <div
                    key={`${rowIdx}-${dup}-${i}`}
                    onClick={() => onSelectProject(tile.target)}
                    className="group relative h-40 w-auto shrink-0 cursor-pointer overflow-hidden rounded-xl border border-outline/20 sm:h-56"
                  >
                    <img
                      src={tile.src}
                      alt={tile.alt}
                      className="h-full w-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100 p-2 text-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-md">
                        <Play className="h-5 w-5 fill-white pl-0.5" />
                      </div>
                      <span className="mt-2 px-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 leading-tight">
                        {tile.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        );
      })}
    </section>
  );
}

function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(0);
  const t = useT();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(1);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.85 - r.top) / (vh * 0.5 + r.height);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const words = t.aboutText.split(" ");
  const lit = Math.round(progress * words.length);

  return (
    <section id="about" className="relative overflow-hidden px-6 py-24 sm:py-36">
      <img src={iconMoon} alt="" loading="lazy" width={816} height={816} className="animate-float absolute left-[4%] top-12 w-24 sm:w-44" />
      <img src={iconCube} alt="" loading="lazy" width={816} height={816} className="animate-float absolute right-[4%] top-12 w-24 [animation-delay:-2s] sm:w-48" />
      <img src={iconSmiley} alt="" loading="lazy" width={816} height={816} className="animate-float absolute bottom-10 left-[8%] w-20 [--r:-12deg] [animation-delay:-3s] sm:w-40" />
      <img src={iconCursor} alt="" loading="lazy" width={816} height={816} className="animate-float absolute bottom-10 right-[8%] w-20 [animation-delay:-1s] sm:w-36" />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 className="font-display-black text-chrome text-[15vw] whitespace-nowrap sm:text-[9rem]">{t.aboutTitle}</h2>
        <p ref={ref} className="mt-12 max-w-2xl text-lg font-semibold leading-relaxed sm:text-2xl" aria-label={t.aboutText}>
          {words.map((w, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`transition-colors duration-300 ${i < lit ? "text-foreground" : "text-muted"}`}
            >
              {w}{" "}
            </span>
          ))}
        </p>
        <p className="mt-10 max-w-xl text-base text-muted-foreground sm:text-lg">{t.toolsText}</p>
        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {TOOLS.map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-outline px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] sm:text-sm"
            >
              {tool}
            </li>
          ))}
        </ul>
        <ContactButton className="mt-14" label={t.aboutCta} />
      </div>
    </section>
  );
}

function Services() {
  const lang = useLang();
  const services = lang === "en" ? SERVICES_EN : SERVICES;

  return (
    <section id="services" className="relative z-10 rounded-[2.5rem] bg-surface px-6 py-20 text-surface-foreground sm:rounded-[3.5rem] sm:py-28">
      <h2 className="font-display-black text-center text-[16vw] sm:text-[9rem]">{UI[lang].servicesTitle}</h2>
      <ol className="mx-auto mt-16 max-w-5xl">
        {services.map((s, i) => (
          <li
            key={s.title}
            className="flex items-start gap-6 border-b border-surface-border py-10 last:border-b-0 sm:gap-12"
          >
            <span className="font-display-black w-20 shrink-0 text-6xl sm:w-36 sm:text-8xl">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="pt-1">
              <h3 className="text-xl font-semibold uppercase sm:text-2xl">{s.title}</h3>
              <p className="mt-3 max-w-xl text-base text-surface-muted sm:text-lg">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Card limpo e unificado de projeto (suporta 1 vídeo ou carrossel e alternância 16:9 / 9:16) */
function ProjectCard({
  project,
  orderNumber,
  onSelectProject,
  topOffset,
}: {
  project: ProjectItem;
  orderNumber: string;
  onSelectProject: (proj: ProjectItem) => void;
  topOffset: string;
}) {
  const t = useT();
  const [activeIdx, setActiveIdx] = useState(0);
  const [aspect, setAspect] = useState<"horizontal" | "vertical">(project.aspect || "horizontal");

  const carouselItems = project.carouselItems ?? [];
  const hasCarousel = carouselItems.length > 1;
  const currentExample =
    carouselItems.length > 0 ? (carouselItems[activeIdx] ?? carouselItems[0]) : undefined;

  const hasHorizontal = Boolean(
    currentExample
      ? currentExample.horizontalVideo && currentExample.horizontalThumb
      : project.aspect === "horizontal"
  );
  const hasVertical = Boolean(
    currentExample
      ? currentExample.verticalVideo && currentExample.verticalThumb
      : project.aspect === "vertical"
  );
  const hasBothFormats = hasHorizontal && hasVertical;
  const effectiveAspect: "horizontal" | "vertical" = hasBothFormats
    ? aspect
    : hasVertical
      ? "vertical"
      : "horizontal";

  const currentThumb = currentExample
    ? (effectiveAspect === "vertical"
        ? currentExample.verticalThumb
        : currentExample.horizontalThumb) ??
      project.images[0] ??
      ""
    : project.images[0] ?? "";

  const currentVideo = currentExample
    ? (effectiveAspect === "vertical"
        ? currentExample.verticalVideo
        : currentExample.horizontalVideo) ?? project.videoUrl
    : project.videoUrl;

  const handleOpenVideo = () => {
    if (!currentExample) {
      onSelectProject(project);
      return;
    }
    onSelectProject(buildVariantProject(project, currentExample, effectiveAspect));
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === 0 ? carouselItems.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === carouselItems.length - 1 ? 0 : prev + 1));
  };

  const navBtnClass =
    "z-20 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-outline/40 bg-background/85 text-foreground backdrop-blur-md shadow-lg transition-all hover:scale-110 hover:border-foreground cursor-pointer";

  const previewImage = (
    <div
      onClick={handleOpenVideo}
      className={`group/thumb relative overflow-hidden rounded-[1.75rem] border border-outline/30 bg-black shadow-2xl cursor-pointer transition-transform duration-300 ${
        effectiveAspect === "vertical"
          ? "aspect-[9/16] w-full max-w-[260px] sm:max-w-[320px] hover:scale-[1.015]"
          : "aspect-video w-full hover:scale-[1.005]"
      }`}
    >
      <img
        key={`${project.id}-${effectiveAspect}-${activeIdx}`}
        src={currentThumb}
        alt={t.previewAlt(project.name, activeIdx + 1)}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors duration-300 group-hover/thumb:bg-black/40">
        <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md shadow-lg transition-transform duration-300 group-hover/thumb:scale-110 group-hover/thumb:bg-white/25">
          <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-white pl-0.5 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <article
      className="group sticky rounded-[2rem] sm:rounded-[2.5rem] border border-outline/50 bg-background p-6 sm:p-10 transition-all duration-300 hover:border-foreground/30 shadow-2xl"
      style={{ top: topOffset }}
    >
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-6">
        <div className="flex items-start gap-4 sm:gap-7">
          <span className="font-display-black text-5xl sm:text-7xl text-muted-foreground/35 leading-none select-none shrink-0">
            {orderNumber}
          </span>
          <div className="pt-0.5">
            <h3 className="text-xl font-bold uppercase tracking-tight sm:text-2xl text-foreground">
              {project.name}
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground leading-relaxed">
              {project.description}
            </p>
            {project.tools.length > 0 && (
              <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground/60">
                {project.tools.join(" • ")}
              </p>
            )}
          </div>
        </div>

        {hasBothFormats && (
          <div className="inline-flex shrink-0 self-start rounded-full border border-outline/40 bg-background p-1">
            <button
              type="button"
              onClick={() => setAspect("horizontal")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                aspect === "horizontal"
                  ? "bg-foreground text-background shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>16:9</span>
            </button>
            <button
              type="button"
              onClick={() => setAspect("vertical")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                aspect === "vertical"
                  ? "bg-foreground text-background shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>9:16</span>
            </button>
          </div>
        )}
      </header>

      <div
        className={`relative mt-6 sm:mt-8 flex items-center justify-center ${
          effectiveAspect === "vertical" ? "gap-2 sm:gap-6" : ""
        }`}
      >
        {hasCarousel && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label={t.prevVideo}
            className={`${navBtnClass} ${
              effectiveAspect === "horizontal" ? "absolute left-3 sm:-left-5" : ""
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        {previewImage}

        {hasCarousel && (
          <button
            type="button"
            onClick={handleNext}
            aria-label={t.nextVideo}
            className={`${navBtnClass} ${
              effectiveAspect === "horizontal" ? "absolute right-3 sm:-right-5" : ""
            }`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {hasCarousel && (
        <div className="mt-5 flex items-center justify-center gap-2">
          {carouselItems.map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              onClick={() => setActiveIdx(dotIdx)}
              aria-label={t.goToVideo(dotIdx + 1)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                activeIdx === dotIdx
                  ? "w-6 bg-foreground"
                  : "w-1.5 bg-muted-foreground/30 hover:bg-foreground/60"
              }`}
            />
          ))}
        </div>
      )}
    </article>
  );
}

function Projects({ onSelectProject }: { onSelectProject: (proj: ProjectItem) => void }) {
  const [activeTab, setActiveTab] = useState<string>("all");

  const lang = useLang();
  const t = UI[lang];
  const projects = PROJECTS_BY_LANG[lang];

  const categories = (["all", "3d", "saas", "social", "youtube", "motion", "escala"] as const).map(
    (id) => ({ id, label: t.categories[id] }),
  );

  const filteredProjects =
    activeTab === "all" ? projects : projects.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className="-mt-16 bg-background px-4 pb-24 pt-36 sm:px-10">
      <div className="text-center">
        <h2 className="font-display-black text-chrome text-[16vw] sm:text-[9rem]">{t.projectsTitle}</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
          {t.projectsText}
        </p>

        {/* Filtros de Categoria */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveTab(c.id)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === c.id
                  ? "bg-foreground text-background shadow-md scale-105"
                  : "border border-outline/40 text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl space-y-10">
        {filteredProjects.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            orderNumber={String(projects.indexOf(p) + 1).padStart(2, "0")}
            onSelectProject={onSelectProject}
            topOffset={`${5 + (i % 6) * 1.5}rem`}
          />
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lang = useLang();
  const t = UI[lang];
  const faqs = lang === "en" ? FAQS_EN : FAQS;

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="bg-background px-4 py-24 sm:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-display-black text-chrome text-center text-[13vw] sm:text-[7rem]">
          {t.faqTitle}
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-center text-sm text-muted-foreground sm:text-base">
          {t.faqText}
        </p>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-outline/30 bg-card transition-colors duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-white/[0.02] cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold uppercase tracking-wide text-foreground sm:text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-foreground" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-sm leading-relaxed text-muted-foreground sm:text-base border-t border-outline/10">
                    <p className="mt-4">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const t = useT();

  return (
    <footer id="contact" className="flex flex-col items-center px-6 pb-16 pt-16 text-center">
      <h2
        className="font-display-black text-chrome text-[14vw] sm:text-[8rem]"
        style={{ letterSpacing: "0em" }}
      >
        {t.contactTitle}
      </h2>
      <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-xl leading-relaxed">
        {t.contactText}
      </p>

      {/* Botão de Ação Direta */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href={getWhatsAppUrl(t.whatsappQuote)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta inline-flex items-center justify-center gap-3 rounded-full px-10 py-4 text-sm font-semibold uppercase tracking-[0.15em] transition-transform hover:scale-105"
        >
          <MessageCircle className="h-5 w-5" />
          <span>{t.contactCta}</span>
        </a>
      </div>

      {/* Redes Sociais & Contato Direto */}
      <div className="mt-10 flex items-center justify-center gap-6">
        <a
          href={PORTFOLIO_CONFIG.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram ${PORTFOLIO_CONFIG.instagramHandle}`}
          title={PORTFOLIO_CONFIG.instagramHandle}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-outline/30 text-muted-foreground transition-all hover:scale-110 hover:border-foreground hover:text-foreground"
        >
          <Instagram className="h-5 w-5" />
        </a>
      </div>

      <div className="mt-16 flex flex-col items-center gap-2 border-t border-outline/10 pt-8 text-xs uppercase tracking-widest text-muted-foreground">
        <p>{t.rights(new Date().getFullYear(), PORTFOLIO_CONFIG.name)}</p>
        <p className="text-[11px] text-muted-foreground/60">{t.footerRole}</p>
      </div>
    </footer>
  );
}

// A closed <video> keeps its download open and can stall the next one, so drop its source.
function releaseVideoOnClose(video: HTMLVideoElement | null) {
  if (!video) return;
  return () => {
    setTimeout(() => {
      if (video.isConnected) return;
      video.pause();
      video.removeAttribute("src");
      video.load();
    });
  };
}

/** Modal com Player de Vídeo e Detalhes do Projeto */
function VideoModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const t = useT();
  const [modalAspect, setModalAspect] = useState<"horizontal" | "vertical">(
    project?.aspect || "horizontal"
  );

  useEffect(() => {
    if (project) {
      setModalAspect(project.aspect || "horizontal");
    }
  }, [project]);

  if (!project) return null;

  const hasBothFormats = !!(project.horizontalVideo && project.verticalVideo);
  const isVertical = hasBothFormats
    ? modalAspect === "vertical"
    : project.aspect === "vertical";

  const currentVideoUrl = hasBothFormats
    ? modalAspect === "vertical"
      ? project.verticalVideo
      : project.horizontalVideo
    : project.videoUrl;

  const currentPoster = hasBothFormats
    ? modalAspect === "vertical"
      ? project.verticalThumb || project.images[0]
      : project.horizontalThumb || project.images[0]
    : project.images[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-h-[92vh] overflow-y-auto rounded-[2rem] border border-outline/40 bg-card p-6 sm:p-8 text-foreground shadow-2xl transition-all ${
          isVertical ? "max-w-2xl" : "max-w-4xl"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botão de Fechar */}
        <button
          onClick={onClose}
          type="button"
          aria-label={t.closeModal}
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-outline/40 bg-background/80 text-foreground transition-transform hover:scale-110 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Cabeçalho */}
        <div className="pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-surface/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground border border-outline/20">
              {project.kind}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3 w-3" />
              {project.metric}
            </span>
          </div>
          <h3 className="mt-3 text-2xl font-bold uppercase sm:text-3xl text-foreground">
            {project.name}
          </h3>

          {/* Seletor de Formato dentro do Modal (se disponível) */}
          {hasBothFormats && (
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                {t.switchFormat}
              </span>
              <div className="inline-flex rounded-full border border-outline/30 bg-background p-1">
                <button
                  type="button"
                  onClick={() => setModalAspect("horizontal")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold cursor-pointer transition-all ${
                    modalAspect === "horizontal"
                      ? "bg-foreground text-background shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  <span>16:9 Horizontal</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModalAspect("vertical")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold cursor-pointer transition-all ${
                    modalAspect === "vertical"
                      ? "bg-foreground text-background shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>9:16 Vertical</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Player de Vídeo */}
        <div className="mt-6 overflow-hidden rounded-2xl bg-black border border-outline/30 flex justify-center items-center">
          {currentVideoUrl ? (
            currentVideoUrl.endsWith(".mp4") || currentVideoUrl.startsWith("/videos/") ? (
              <div className={`relative w-full ${isVertical ? "max-w-xs sm:max-w-sm mx-auto" : "aspect-video"}`}>
                <video
                  key={`${currentVideoUrl}-${modalAspect}`}
                  ref={releaseVideoOnClose}
                  src={currentVideoUrl}
                  controls
                  autoPlay
                  playsInline
                  poster={currentPoster}
                  className="w-full max-h-[72vh] object-contain rounded-xl mx-auto shadow-2xl"
                />
              </div>
            ) : (
              <div className={`relative w-full ${isVertical ? "aspect-[9/16] max-w-sm mx-auto" : "aspect-video"}`}>
                <iframe
                  src={currentVideoUrl}
                  title={project.name}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center p-8 text-center bg-black/60">
              <img
                src={project.images[0]}
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-30"
              />
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
                <Play className="h-8 w-8 fill-white pl-1 text-white" />
              </div>
              <p className="relative z-10 mt-4 text-sm text-muted-foreground">
                {t.videoFallback}
              </p>
            </div>
          )}
        </div>

        {/* Detalhes do Projeto */}
        <div className="mt-6">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {t.modalAbout}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-foreground sm:text-base">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-outline/40 bg-background px-3 py-1 text-xs font-semibold text-muted-foreground"
              >
                {tool}
              </span>
            ))}
          </div>

          {/* CTA para WhatsApp */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-outline/10 pt-6">
            <p className="text-xs text-muted-foreground text-center sm:text-left">
              {t.modalText}
            </p>
            <a
              href={getWhatsAppUrl(t.whatsappSimilar(project.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-transform hover:scale-105 shrink-0"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.modalCta}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Index() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <main className="overflow-x-clip">
      <Hero />
      <Showcase onSelectProject={(p) => setSelectedProject(p)} />
      <About />
      <Services />
      <Projects onSelectProject={(p) => setSelectedProject(p)} />
      <FAQ />
      <Contact />
      <VideoModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
}
