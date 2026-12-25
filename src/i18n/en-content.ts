/**
 * Textos em inglês dos serviços, projetos e dúvidas. As chaves são os mesmos ids de src/routes/index.tsx.
 * Ummense e Organizze são projetos por conta própria: nunca descrever como clientes.
 */
const SAAS_TEXT =
  "Clear, modern videos that show what your app or SaaS does. I animate your real screens, add smooth transitions and highlight the features that matter. Made for launches, onboarding and sales pages.";
const SOCIAL_TEXT =
  "Talking-head and short-form editing for Instagram Reels, YouTube Shorts and TikTok. Tight cuts, animated captions, visual effects and a pace that keeps people watching.";
const MOTION_TEXT =
  "Custom animation for brands and products, including 3D commercials. Graphic elements, animated type, transitions and visual effects that give your video its own look.";
const YOUTUBE_TEXT =
  "Editing for longer videos. Visual storytelling, sound design, animation and effects that make the content easier to follow and better to watch.";
const SCALE_TEXT =
  "Simpler, straight-to-the-point edits for brands and creators who post a lot. A fast Premiere Pro workflow, clean cuts, animated captions and one consistent look, so you keep your posting schedule.";

export const SERVICES_EN = [
  { title: "Animated SaaS & App Demos", text: SAAS_TEXT },
  { title: "Talking-Head & Social Media Editing", text: SOCIAL_TEXT },
  { title: "Motion Design & 3D Commercials", text: MOTION_TEXT },
  { title: "YouTube & Podcast Editing", text: YOUTUBE_TEXT },
  { title: "High-Volume Content Editing", text: SCALE_TEXT },
];

export const PROJECTS_EN: Record<
  string,
  { kind: string; name: string; description: string; metric: string }
> = {
  "demo-apps-saas": {
    kind: "Service 01: Apps & SaaS",
    name: "Animated SaaS & App Demos",
    description: SAAS_TEXT,
    metric: "6 app and SaaS examples",
  },
  "edicao-redes-sociais": {
    kind: "Service 02: Social Media",
    name: "Talking-Head & Social Media Editing",
    description: SOCIAL_TEXT,
    metric: "6 vertical 9:16 examples",
  },
  "motion-design-profissional": {
    kind: "Service 03: Motion Design",
    name: "Motion Design & 3D Commercials",
    description: MOTION_TEXT,
    metric: "Motion design",
  },
  "edicao-youtube-podcasts": {
    kind: "Service 04: YouTube & Podcasts",
    name: "YouTube & Podcast Editing",
    description: YOUTUBE_TEXT,
    metric: "3 widescreen 16:9 examples",
  },
  "edicao-conteudo-escala": {
    kind: "Service 05: High-Volume Content",
    name: "High-Volume Content Editing",
    description: SCALE_TEXT,
    metric: "2 high-volume examples",
  },
};

export const VARIANTS_EN: Record<
  string,
  { shortLabel: string; title: string; subtitle: string; description: string; metric: string }
> = {
  ummense: {
    shortLabel: "Ummense",
    title: "Ummense: Project Management UI Motion",
    subtitle: "Self-initiated 9:16 SaaS ad",
    description:
      "Self-initiated vertical ad based on Ummense, a project management tool. Dashboard, deadlines and automations explained in 30 seconds with 3D screens, animated type and fast transitions. Built for Reels and paid ads.",
    metric: "Self-initiated SaaS ad",
  },
  organizze: {
    shortLabel: "Organizze",
    title: "Organizze: Personal Finance UI Motion",
    subtitle: "Self-initiated fintech demo",
    description:
      "Self-initiated 16:9 demo based on the Organizze finance app. The dashboard moves in 3D, with bank connection, animated charts, synced type and sound design.",
    metric: "Self-initiated 3D UI demo",
  },
  mercadopago: {
    shortLabel: "Mercado Pago",
    title: "Mercado Pago: Mobile App Experience",
    subtitle: "Fintech app walkthrough",
    description:
      "App commercial that walks through the Mercado Pago mobile experience. Animated screens, data transitions and earnings charts, designed for onboarding and user acquisition.",
    metric: "UI/UX motion",
  },
  xp: {
    shortLabel: "XP Investimentos",
    title: "XP Investimentos: Visa Infinite Card & App",
    subtitle: "Fintech 3D motion",
    description:
      "Commercial built around a 3D animation of the XP Visa Infinite card, with screens from the investment app and the main card benefits. Clean, modern pacing.",
    metric: "3D motion",
  },
  discord: {
    shortLabel: "Discord",
    title: "Discord: Platform Interface & Channels",
    subtitle: "Software walkthrough",
    description:
      "Software walkthrough that moves between Discord channels, with chat micro-interactions, animated type and synced sound design to make each feature easy to follow.",
    metric: "UI motion & sound design",
  },
  googledrive: {
    shortLabel: "Google Drive",
    title: "Google Drive: Fixing Full Storage",
    subtitle: "Cloud explainer",
    description:
      "Explainer video with a simple problem and solution story about full cloud storage. Animated interface, computer screen motion and clear step-by-step guidance.",
    metric: "UI explainer",
  },
  "buffet-munger": {
    shortLabel: "Carol Paiffer",
    title: "Carol Paiffer: Visual Storytelling & Finance",
    subtitle: "Reel, Shark Tank Brasil",
    description:
      "Vertical story edit with Carol Paiffer (Shark Tank Brasil) on how Warren Buffett and Charlie Munger think about investing. Light effects, immersive sound design, moving type and strong visual hooks.",
    metric: "Carol Paiffer (Shark Tank Brasil)",
  },
  "chris-74": {
    shortLabel: "Chris 74",
    title: "Chris: Weight Loss, Cut to the Voice",
    subtitle: "Health & fitness Reel",
    description:
      "Fast vertical edit for Instagram Reels. Animated captions with highlight colors and glow, cuts timed to the voice, sound design and a strong opening hook.",
    metric: "Fast pace & animated captions",
  },
  "dra-juliana": {
    shortLabel: "Dr. Juliana",
    title: "Dr. Juliana: Medical Content",
    subtitle: "Health Reel",
    description:
      "Vertical talking-head edit for a doctor's Instagram Reels. Quick cuts timed to the voice, centered animated captions, visual inserts and clean transitions.",
    metric: "Talking head & animated captions",
  },
  "criativo-itte": {
    shortLabel: "Itté ad",
    title: "Itté: Direct Ad & 3D Motion",
    subtitle: "Paid social creative",
    description:
      "Ad creative made for paid social. 3D graphics placed around the speaker, bright brand colors, quick cuts and a clear call to action.",
    metric: "Paid social ad",
  },
  ravensbury: {
    shortLabel: "Ravensbury",
    title: "Ravensbury: Luxury Jewelry",
    subtitle: "Luxury Reel in English",
    description:
      "Vertical edit in English with a cinematic look for fine jewelry. Sharp product detail, refined color grading, elegant pacing and subtle captions.",
    metric: "Luxury look, in English",
  },
  "cardas-01": {
    shortLabel: "Cardas",
    title: "Cardas: Educational Content & Blur Cards",
    subtitle: "Education & business Reel",
    description:
      "Vertical edit with translucent blur cards, layered type, cuts timed to the voice and clean captions that are easy to read.",
    metric: "60 FPS vertical edit",
  },
  "mini-vsl-shadow": {
    shortLabel: "Mini VSL Shadow",
    title: "Mini VSL Shadow: Dark Narrative Edit",
    subtitle: "Short video sales letter",
    description:
      "Widescreen 16:9 sales video with a dark look. Fast storytelling, neon light effects, cinematic sound design and motion graphics where they help the story.",
    metric: "Sales video storytelling",
  },
  "kaizen-vsl": {
    shortLabel: "Kaizen VSL",
    title: "Kaizen VSL: Kinetic Type",
    subtitle: "Video sales letter",
    description:
      "Long-form sales video built to make the argument clear. Animated type with neon glow, smooth transitions, explainer flowcharts and a driving soundtrack.",
    metric: "Animated type & flowcharts",
  },
  "vsl-itte": {
    shortLabel: "Itté VSL",
    title: "Itté VSL: Full Sales Video",
    subtitle: "Widescreen video sales letter",
    description:
      "Full 16:9 sales video edit with color grading, b-roll, visual inserts that illustrate each point and immersive sound design.",
    metric: "Full 16:9 edit",
  },
  "agencia-01": {
    shortLabel: "Agency",
    title: "Agency: Fast Social Edits",
    subtitle: "High-volume Reels & TikTok",
    description:
      "Vertical editing at volume for creators and agencies that post a lot. Cuts timed to the voice, bold animated type, sound design and a consistent look across every video.",
    metric: "Fast, consistent edits",
  },
  "chris-escala": {
    shortLabel: "Chris at volume",
    title: "Chris: Volume & Consistency",
    subtitle: "Daily videos",
    description:
      "Fast Premiere Pro editing for daily posting. Clean cuts, synced animated captions and a quick workflow that keeps the quality consistent.",
    metric: "Daily posting workflow",
  },
};

export const SHOWCASE_TAGS_EN: Record<string, string> = {
  "02 • Redes Sociais": "02 • Social Media",
  "05 • Conteúdo em Escala": "05 • High-Volume Content",
  "05 • Edições básicas para redes": "05 • Simple Social Edits",
};

export const FAQS_EN = [
  {
    question: "How long does a video take?",
    answer:
      "Short videos (Reels, TikToks and Shorts) usually take 1 to 2 business days each. For high-volume work, I use ongoing packages and deliver at least 1 video per day. Long YouTube videos and complex motion design take 3 to 5 business days, depending on length and effects.",
  },
  {
    question: "Are sound design, captions and music included?",
    answer:
      "Yes. Every project includes full sound design, royalty-free music and styled animated captions.",
  },
  {
    question: "How do I send you my footage?",
    answer:
      "Share your files through Google Drive, Dropbox or WeTransfer. If you're not sure how, I'll walk you through the easiest option.",
  },
  {
    question: "Do you offer monthly plans or only one-off projects?",
    answer:
      "Both. You can book a single project or a monthly package. Monthly packages have a lower price per video and priority in my editing queue.",
  },
];
