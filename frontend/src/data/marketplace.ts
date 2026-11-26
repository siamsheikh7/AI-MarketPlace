export type Pricing = "Free" | "Freemium" | "Paid";

export type Tool = {
  slug: string;
  name: string;
  provider: string;
  description: string;
  category: string;
  pricing: Pricing;
  rating: number;
  reviews: number;
  popularity: number;
  trending: boolean;
  isNew: boolean;
  icon: string;
  color: string;
  website: string;
  features: string[];
  pros: string[];
  cons: string[];
  useCases: string[];
};

export type Agent = {
  slug: string;
  name: string;
  provider: string;
  description: string;
  category: string;
  pricing: Pricing;
  rating: number;
  icon: string;
  color: string;
  capabilities: string[];
};

export const categories = [
  { slug: "writing", name: "AI Writing", icon: "PenLine", description: "Create, edit, and refine exceptional content.", count: 18 },
  { slug: "image", name: "AI Image Generation", icon: "Image", description: "Turn ideas into polished visual concepts.", count: 24 },
  { slug: "video", name: "AI Video Generation", icon: "Video", description: "Generate and edit compelling video content.", count: 12 },
  { slug: "coding", name: "AI Coding", icon: "Code2", description: "Build software faster with intelligent assistants.", count: 16 },
  { slug: "productivity", name: "AI Productivity", icon: "Zap", description: "Automate everyday work and reclaim your time.", count: 21 },
  { slug: "marketing", name: "AI Marketing", icon: "Megaphone", description: "Plan campaigns and personalize customer journeys.", count: 14 },
  { slug: "research", name: "AI Research", icon: "Search", description: "Discover, synthesize, and understand information.", count: 11 },
  { slug: "chatbots", name: "AI Chatbots", icon: "MessagesSquare", description: "Build thoughtful conversational experiences.", count: 19 },
  { slug: "audio", name: "AI Audio", icon: "AudioLines", description: "Generate, edit, and enhance sound.", count: 9 },
  { slug: "automation", name: "AI Automation", icon: "Workflow", description: "Connect systems and orchestrate repeatable work.", count: 13 },
  { slug: "design", name: "AI Design", icon: "Palette", description: "Explore interfaces and create distinctive visuals.", count: 15 },
  { slug: "business", name: "AI Business", icon: "BriefcaseBusiness", description: "Accelerate decisions and business operations.", count: 17 },
];

export const tools: Tool[] = [
  { slug: "chatgpt", name: "ChatGPT", provider: "OpenAI", description: "A versatile conversational AI for ideas, writing, coding, research, and everyday work.", category: "AI Chatbots", pricing: "Freemium", rating: 4.9, reviews: 24810, popularity: 100, trending: true, isNew: false, icon: "C", color: "#10a37f", website: "https://chatgpt.com", features: ["Natural conversations", "Advanced reasoning", "File analysis", "Custom GPTs"], pros: ["Exceptionally versatile", "Strong coding support", "Large ecosystem"], cons: ["Usage limits on free plans", "Can need fact-checking"], useCases: ["Writing", "Research", "Coding", "Customer support"] },
  { slug: "claude", name: "Claude", provider: "Anthropic", description: "A thoughtful AI assistant for deep reasoning, long documents, analysis, and creative work.", category: "AI Chatbots", pricing: "Freemium", rating: 4.8, reviews: 12640, popularity: 96, trending: true, isNew: false, icon: "A", color: "#d97757", website: "https://claude.ai", features: ["Long-context analysis", "Artifact workspace", "Document understanding", "Project memory"], pros: ["Excellent writing quality", "Strong document handling", "Clear explanations"], cons: ["Regional availability", "Limited integrations"], useCases: ["Document analysis", "Writing", "Research", "Brainstorming"] },
  { slug: "midjourney", name: "Midjourney", provider: "Midjourney", description: "A leading generative image platform for expressive, art-directed visual creation.", category: "AI Image Generation", pricing: "Paid", rating: 4.8, reviews: 18320, popularity: 94, trending: true, isNew: false, icon: "M", color: "#7c8cff", website: "https://midjourney.com", features: ["High-quality generation", "Style controls", "Image variations", "Upscaling"], pros: ["Distinctive visual quality", "Fast iteration", "Active community"], cons: ["Primarily Discord workflow", "Paid subscription"], useCases: ["Concept art", "Marketing visuals", "Mood boards", "Illustration"] },
  { slug: "cursor", name: "Cursor", provider: "Anysphere", description: "An AI-native code editor that understands your codebase and accelerates development.", category: "AI Coding", pricing: "Freemium", rating: 4.9, reviews: 9874, popularity: 93, trending: true, isNew: true, icon: ">", color: "#f4f4f5", website: "https://cursor.com", features: ["Codebase chat", "Inline edits", "Agent mode", "Composer"], pros: ["Excellent code context", "Fast editing workflow", "Strong IDE experience"], cons: ["Subscription for heavy use", "Based on VS Code"], useCases: ["Software engineering", "Debugging", "Code review", "Prototyping"] },
  { slug: "perplexity", name: "Perplexity", provider: "Perplexity AI", description: "An answer engine that searches the web and summarizes verified information with sources.", category: "AI Research", pricing: "Freemium", rating: 4.7, reviews: 8412, popularity: 91, trending: true, isNew: false, icon: "P", color: "#22b8a7", website: "https://perplexity.ai", features: ["Source citations", "Deep research", "File uploads", "Follow-up questions"], pros: ["Fast research", "Useful citations", "Clean interface"], cons: ["Search depth varies", "Subscription for advanced features"], useCases: ["Research", "Fact checking", "Market analysis", "Learning"] },
  { slug: "runway", name: "Runway", provider: "Runway", description: "AI-powered creative tools for generating and editing professional video content.", category: "AI Video Generation", pricing: "Freemium", rating: 4.6, reviews: 6248, popularity: 89, trending: true, isNew: false, icon: "R", color: "#a3e635", website: "https://runwayml.com", features: ["Text-to-video", "Motion brush", "Video editing", "Custom styles"], pros: ["Creative control", "Production-ready tools", "Frequent releases"], cons: ["Credits can run quickly", "Complex results vary"], useCases: ["Film production", "Social content", "Advertising", "Concept visualization"] },
  { slug: "jasper", name: "Jasper", provider: "Jasper AI", description: "An enterprise marketing platform for generating on-brand content across campaigns.", category: "AI Marketing", pricing: "Paid", rating: 4.5, reviews: 5231, popularity: 82, trending: false, isNew: false, icon: "J", color: "#a855f7", website: "https://jasper.ai", features: ["Brand voice", "Campaign workflows", "Team collaboration", "Content templates"], pros: ["Built for marketing teams", "Brand controls", "Template library"], cons: ["Premium pricing", "Less flexible for general work"], useCases: ["Campaign copy", "Social posts", "Email marketing", "Brand content"] },
  { slug: "gamma", name: "Gamma", provider: "Gamma", description: "Create polished presentations, documents, and web pages through natural prompts.", category: "AI Productivity", pricing: "Freemium", rating: 4.7, reviews: 7108, popularity: 86, trending: true, isNew: true, icon: "G", color: "#ec4899", website: "https://gamma.app", features: ["AI presentations", "Smart layouts", "Web documents", "Analytics"], pros: ["Fast visual polish", "Easy collaboration", "No design setup"], cons: ["Limited custom layouts", "Credits for generation"], useCases: ["Pitch decks", "Reports", "Landing pages", "Internal docs"] },
  { slug: "elevenlabs", name: "ElevenLabs", provider: "ElevenLabs", description: "Advanced AI voice generation, cloning, dubbing, and audio production tools.", category: "AI Audio", pricing: "Freemium", rating: 4.8, reviews: 6885, popularity: 88, trending: true, isNew: false, icon: "11", color: "#f4f4f5", website: "https://elevenlabs.io", features: ["Natural speech", "Voice cloning", "Dubbing", "Sound effects"], pros: ["Highly realistic voices", "Multilingual output", "Creator-friendly"], cons: ["Voice consent requirements", "Character limits"], useCases: ["Audiobooks", "Video narration", "Localization", "Podcasts"] },
  { slug: "notion-ai", name: "Notion AI", provider: "Notion", description: "AI assistance integrated across notes, docs, projects, and team knowledge.", category: "AI Productivity", pricing: "Paid", rating: 4.6, reviews: 9215, popularity: 87, trending: false, isNew: false, icon: "N", color: "#f4f4f5", website: "https://notion.so", features: ["Meeting summaries", "Writing assistant", "Search", "Knowledge answers"], pros: ["Native to Notion", "Strong workspace search", "Team friendly"], cons: ["Best with paid Notion setup", "Not a standalone model"], useCases: ["Meeting notes", "Knowledge management", "Planning", "Writing"] },
  { slug: "figma-ai", name: "Figma AI", provider: "Figma", description: "AI-assisted ideation and workflow acceleration inside Figma's design platform.", category: "AI Design", pricing: "Freemium", rating: 4.5, reviews: 5680, popularity: 84, trending: false, isNew: true, icon: "F", color: "#f24e1e", website: "https://figma.com", features: ["Visual search", "Asset creation", "Prototype assistance", "Text actions"], pros: ["Integrated design workflow", "Strong collaboration", "Practical actions"], cons: ["Feature availability varies", "Works best in Figma"], useCases: ["UI design", "Prototyping", "Design systems", "Visual exploration"] },
  { slug: "zapier-ai", name: "Zapier AI", provider: "Zapier", description: "Build intelligent automated workflows across thousands of business applications.", category: "AI Automation", pricing: "Freemium", rating: 4.6, reviews: 7740, popularity: 85, trending: true, isNew: false, icon: "Z", color: "#ff4f00", website: "https://zapier.com", features: ["Workflow automation", "AI actions", "App integrations", "Copilot builder"], pros: ["Huge integration library", "Accessible automation", "Reliable execution"], cons: ["Task limits", "Complex flows can cost more"], useCases: ["Lead automation", "Operations", "Support workflows", "Notifications"] },
];

export const agents: Agent[] = [
  { slug: "research-agent", name: "Atlas Research", provider: "AI-MarketPlace Labs", description: "Synthesizes sources, extracts insights, and prepares evidence-led research briefs.", category: "Research", pricing: "Freemium", rating: 4.8, icon: "A", color: "#6366f1", capabilities: ["Source synthesis", "Comparative analysis", "Brief generation", "Citation review"] },
  { slug: "coding-agent", name: "Forge Code", provider: "AI-MarketPlace Labs", description: "Supports planning, implementation, debugging, and code review across repositories.", category: "Coding", pricing: "Paid", rating: 4.9, icon: "</>", color: "#22c55e", capabilities: ["Code generation", "Bug investigation", "Test planning", "Refactoring"] },
  { slug: "marketing-agent", name: "Nova Marketing", provider: "AI-MarketPlace Labs", description: "Turns audience insights and brand context into coordinated campaign ideas.", category: "Marketing", pricing: "Freemium", rating: 4.7, icon: "N", color: "#ec4899", capabilities: ["Campaign planning", "Content repurposing", "Audience research", "Brand adaptation"] },
  { slug: "data-agent", name: "Vector Data", provider: "AI-MarketPlace Labs", description: "Explores datasets, identifies patterns, and produces clear analytical summaries.", category: "Data Analysis", pricing: "Paid", rating: 4.8, icon: "V", color: "#06b6d4", capabilities: ["Data exploration", "Trend analysis", "Report generation", "Visualization"] },
  { slug: "support-agent", name: "Relay Support", provider: "AI-MarketPlace Labs", description: "Drafts contextual customer responses and organizes high-volume support workflows.", category: "Customer Support", pricing: "Paid", rating: 4.6, icon: "R", color: "#f59e0b", capabilities: ["Response drafting", "Intent routing", "Knowledge lookup", "Escalation summaries"] },
  { slug: "content-agent", name: "Studio Content", provider: "AI-MarketPlace Labs", description: "Creates and adapts high-quality content for channels, audiences, and campaigns.", category: "Content Creation", pricing: "Freemium", rating: 4.7, icon: "S", color: "#a855f7", capabilities: ["Long-form writing", "Editing", "Social content", "Content strategy"] },
];
