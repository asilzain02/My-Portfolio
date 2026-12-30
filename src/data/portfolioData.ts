export type CategoryId = 'all' | 'saas' | 'mobile' | 'ai' | 'exploration';

export interface ExplodedLayer {
  index: string;
  name: string;
  detail: string;
  tag: string;
}

export interface PortfolioProject {
  id: number;
  slug: string;
  title: string;
  role: string;
  category: Exclude<CategoryId, 'all' | 'exploration'>;
  type: string;
  summary: string;
  highlights: string[];
  note?: string;
  tech: string[];
  demo?: string;
  github?: string;
  featured: boolean;
  isIllustrativeCover?: boolean;
  explodedView?: {
    title: string;
    layers: ExplodedLayer[];
  };
}

export const CATEGORIES: { id: CategoryId; label: string; index: string; description: string }[] = [
  {
    id: 'all',
    index: '00',
    label: 'All Work',
    description: 'Flagship products, applied AI systems, and engineering explorations.',
  },
  {
    id: 'saas',
    index: '01',
    label: 'SaaS & Platforms',
    description: 'Scalable digital platforms engineered from product concept to implementation.',
  },
  {
    id: 'mobile',
    index: '02',
    label: 'Mobile & Interactive',
    description: 'Interactive digital experiences through mobile application and 3D game development.',
  },
  {
    id: 'ai',
    index: '03',
    label: 'AI & Intelligent Systems',
    description: 'Artificial intelligence, machine learning, and computer vision applied to practical problems.',
  },
  {
    id: 'exploration',
    index: '04',
    label: 'Engineering & Exploration',
    description: 'Focused technical experiments and investigations across systems and emerging tech.',
  },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 1,
    slug: 'system-design-play',
    title: 'System Design Play',
    role: 'Founder',
    category: 'saas',
    type: 'SaaS / System Design / Full-Stack',
    summary:
      'An interactive system design learning and enterprise assessment platform helping engineers design, simulate, and evaluate software architectures.',
    highlights: [
      'Interactive drag-and-drop architecture canvas with components and connections',
      'Traffic simulation, component failure simulation, and architecture scoring',
      'Level-based progression, learning tutorials, auth, and cloud persistence',
    ],
    note: 'Founder-led product in active development. Enterprise assessment capabilities represent future product direction.',
    tech: ['Next.js', 'React', 'TypeScript', 'Supabase', 'System Design'],
    demo: 'https://systemdesignplay.vercel.app',
    featured: true,
    explodedView: {
      title: 'Platform Architecture Layers',
      layers: [
        {
          index: '01',
          name: 'Architecture Canvas',
          detail: 'Interactive drag-and-drop workspace for wiring infrastructure components and connections.',
          tag: 'Next.js · React · TS',
        },
        {
          index: '02',
          name: 'Simulation Layer',
          detail: 'Traffic load modeling and component failure scenarios to observe system behavior.',
          tag: 'Interactive Engine',
        },
        {
          index: '03',
          name: 'Evaluation Engine',
          detail: 'Structured architecture scoring and feedback across level-based learning missions.',
          tag: 'Progression & Scoring',
        },
        {
          index: '04',
          name: 'Cloud Persistence & Auth',
          detail: 'User authentication and saved learning progress backed by Supabase.',
          tag: 'Supabase',
        },
      ],
    },
  },
  {
    id: 2,
    slug: 'zungal',
    title: 'Zungal',
    role: 'Co-Founder & Technical Lead',
    category: 'saas',
    type: 'Hyperlocal Digital Platform',
    summary:
      'A hyperlocal digital platform connecting communities and users through location-based services, updates, and local experiences.',
    highlights: [
      'Co-founded the product with end-to-end technical leadership',
      'Frontend architecture, feature implementation, and performance optimization',
      'Product development, iteration, and technical problem-solving',
    ],
    tech: ['React', 'Vite', 'Frontend Architecture', 'Performance Optimization'],
    demo: 'https://zungal.com',
    featured: true,
  },
  {
    id: 3,
    slug: 'mall-smash',
    title: 'Mall Smash',
    role: 'Game Developer',
    category: 'mobile',
    type: '3D Mobile Game / Android',
    summary:
      'A semi-open-world 3D destruction and idle tycoon game for Android built around exploring shopping malls, destroying stores, upgrading equipment, and expanding progression.',
    highlights: [
      'Core loop: Explore → Destroy → Collect → Upgrade → Unlock → Automate → Expand',
      'Four-state damage system, weapon progression, currency management, and idle systems',
      'Explorable mall environment, gameplay HUD, virtual joystick, and milestone testing',
    ],
    note: 'Ongoing game development product (no commercial release claimed).',
    tech: ['Godot 4.8', 'GDScript', 'Blender', 'Android', '3D Game Dev'],
    featured: true,
    explodedView: {
      title: 'Game Systems Stack',
      layers: [
        {
          index: '01',
          name: 'World Environment',
          detail: 'Explorable semi-open-world 3D shopping mall with Blender-authored assets.',
          tag: 'Godot 4.8 · Blender',
        },
        {
          index: '02',
          name: 'Store & Destruction Systems',
          detail: 'Store progression paired with a four-state damage and destruction pipeline.',
          tag: 'GDScript',
        },
        {
          index: '03',
          name: 'Controls & HUD',
          detail: 'Mobile-first virtual joystick, asset management, and responsive gameplay HUD.',
          tag: 'Android UI',
        },
        {
          index: '04',
          name: 'Progression & Economy',
          detail: 'Weapon upgrades, currency management, idle automation, and store unlocking.',
          tag: 'Game Economy',
        },
      ],
    },
  },
  {
    id: 4,
    slug: 'drape',
    title: 'Drapé',
    role: 'AI Mobile Application Developer',
    category: 'ai',
    type: 'AI-Powered Fashion & Wardrobe Mobile App',
    summary:
      'A complete AI-powered mobile application uniting computer vision, intelligent garment processing, and personalized outfit recommendations inside one digital wardrobe experience.',
    highlights: [
      'AI-based garment detection, classification, segmentation, and clean image regeneration',
      'Personalized outfit recommendations driven by garments in the user’s digital closet',
      'End-to-end integration of multiple AI capabilities into a unified mobile product',
    ],
    note: 'Specific mobile framework, AI models, and backend stack pending repository verification.',
    tech: ['Mobile App', 'Computer Vision', 'Segmentation', 'Image Regeneration', 'Recommendations'],
    featured: true,
    explodedView: {
      title: 'Integrated AI Pipeline',
      layers: [
        {
          index: '01',
          name: 'Mobile Application & Digital Closet',
          detail: 'Unified wardrobe experience for capturing, organizing, and browsing personal garments.',
          tag: 'Mobile UI',
        },
        {
          index: '02',
          name: 'Detection & Classification',
          detail: 'Identifies garments in uploaded images and categorizes them by type and characteristics.',
          tag: 'Computer Vision',
        },
        {
          index: '03',
          name: 'Segmentation & Regeneration',
          detail: 'Separates garments from backgrounds and reconstructs clean product-style garment images.',
          tag: 'Image Generation',
        },
        {
          index: '04',
          name: 'Outfit Recommendation Engine',
          detail: 'Generates personalized outfit combinations from the user’s digital wardrobe collection.',
          tag: 'Recommendations',
        },
      ],
    },
  },
  {
    id: 5,
    slug: 'astroedge-ai',
    title: 'AstroEdge AI',
    role: 'AI Systems Developer',
    category: 'ai',
    type: 'Offline AI Assistant / Local AI',
    summary:
      'An offline AI assistant exploring resource-efficient local intelligence through language models, voice processing, and computer vision.',
    highlights: [
      'Local LLM inference with TinyLlama and llama.cpp',
      'Voice-to-text, text-to-speech, object detection, and resource monitoring',
    ],
    tech: ['Python', 'llama.cpp', 'TinyLlama', 'Vosk', 'SpeechRecognition', 'pyttsx3', 'Tkinter'],
    github: 'https://github.com/asilzain02/Astro-Edge-AI',
    featured: false,
  },
  {
    id: 6,
    slug: 'famcare',
    title: 'FamCare',
    role: 'Backend & NLP Developer',
    category: 'ai',
    type: 'Family Wellness / Backend / NLP',
    summary:
      'A family wellness and mental health support platform integrating sentiment analysis and secure backend services.',
    highlights: [
      'REST API architecture, JWT authentication, and BCrypt data security',
      'NLP sentiment analysis supporting family wellness workflows',
    ],
    note: 'Patent filing submitted in 2025 (filing only; not granted).',
    tech: ['Java', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'NLP', 'JWT', 'BCrypt'],
    featured: false,
    isIllustrativeCover: true,
  },
  {
    id: 7,
    slug: 'kidney-stone-ai',
    title: 'KidneyStoneAI',
    role: 'System & AI Developer',
    category: 'ai',
    type: 'AI Healthcare Application',
    summary:
      'An AI-powered kidney stone analysis and hospital management solution designed around practical hospital-local deployment.',
    highlights: [
      'Architecture direction: AI inference engine, backend services, database, and RBAC',
      'Doctor and administrator workflows tailored for hospital-local operation',
    ],
    note: 'Hospital-local deployment architecture represents proposed direction pending codebase audit.',
    tech: ['AI Inference', 'Backend Services', 'RBAC', 'Healthcare Workflows'],
    featured: false,
    isIllustrativeCover: true,
  },
  {
    id: 8,
    slug: 'crime-prediction',
    title: 'Crime Prediction & Hotspot Visualization',
    role: 'ML Developer',
    category: 'ai',
    type: 'Machine Learning / Data Science',
    summary:
      'A crime analysis project combining predictive modeling and spatial clustering to identify patterns and visualize geographic hotspots.',
    highlights: [
      'Random Forest modeling paired with KMeans and DBSCAN spatial clustering',
      'Evaluation metrics pending repository verification',
    ],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Random Forest', 'KMeans', 'DBSCAN', 'Matplotlib'],
    featured: false,
    isIllustrativeCover: true,
  },
  {
    id: 9,
    slug: 'pet-feeder',
    title: 'IoT-Based Automatic Pet Feeder',
    role: 'IoT & CV Developer',
    category: 'ai',
    type: 'IoT / Computer Vision',
    summary:
      'An automated pet-feeding solution integrating embedded hardware, computer vision recognition, and application-level services.',
    highlights: [
      'ESP32-CAM hardware integrated with YOLO/CNN recognition and automated feeding',
    ],
    tech: ['ESP32-CAM', 'YOLO', 'CNN', 'Python', 'Flask', 'Firebase'],
    featured: false,
    isIllustrativeCover: true,
  },
];

export const EXPLORATION_TOPICS = [
  'Local LLM Deployment',
  'CPU-Based AI Inference',
  'Computer Vision Experiments',
  'Resource-Efficient AI',
  'Cloudflare Tunnel',
  'Self-Hosted Services',
  'Backend Architecture',
  'Performance Optimization',
  'Software System Architecture',
  'AI-Powered Development Workflows',
];

export const CAPABILITIES = [
  {
    index: '01',
    title: 'Backend Engineering',
    description: 'Designing secure REST APIs, authentication pipelines, relational schemas, and reliable server-side architecture.',
    stack: 'Java · Spring Boot · Node.js · PostgreSQL · JWT',
  },
  {
    index: '02',
    title: 'Full-Stack Development',
    description: 'Shipping end-to-end SaaS platforms and hyperlocal web applications from architecture through deployment.',
    stack: 'Next.js · React · TypeScript · Vite · Supabase',
  },
  {
    index: '03',
    title: 'AI & Machine Learning',
    description: 'Integrating computer vision, NLP, offline LLMs, and recommendation pipelines directly into user-facing products.',
    stack: 'YOLO · CNN · NLP · Scikit-learn · llama.cpp',
  },
  {
    index: '04',
    title: 'System Design',
    description: 'Structuring scalable architectures, failure-mode modeling, trade-off analysis, and interactive learning simulations.',
    stack: 'Architecture · Distributed Patterns · Simulation',
  },
  {
    index: '05',
    title: 'Application Development',
    description: 'Building cross-platform mobile apps and interactive 3D experiences with structured progression systems.',
    stack: 'React Native · Expo · Godot 4.8 · GDScript',
  },
  {
    index: '06',
    title: 'Performance & Optimization',
    description: 'Focusing on responsive UI rendering, resource-efficient local AI inference, and clean deployment pipelines.',
    stack: 'Docker · GitOps · ArgoCD · CI/CD · Cloudflare',
  },
];

export const TECHNICAL_ARSENAL = [
  {
    group: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'GDScript'],
  },
  {
    group: 'Backend',
    items: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs', 'JWT', 'BCrypt'],
  },
  {
    group: 'Frontend & Mobile',
    items: ['React', 'Next.js', 'React Native', 'Expo', 'HTML', 'CSS', 'Vite'],
  },
  {
    group: 'Databases',
    items: ['PostgreSQL', 'Firebase', 'SQLite', 'Prisma', 'Supabase'],
  },
  {
    group: 'AI & ML',
    items: ['Scikit-learn', 'Pandas', 'NumPy', 'YOLO', 'CNN', 'NLP', 'Computer Vision', 'Local LLMs', 'Ollama', 'llama.cpp'],
  },
  {
    group: 'DevOps & Infrastructure',
    items: ['Git', 'GitHub', 'Docker', 'ArgoCD', 'GitOps', 'CI/CD', 'Cloudflare', 'Vercel', 'Render'],
  },
];

export const JOURNEY_MILESTONES = [
  {
    label: 'Product Leadership',
    title: 'Founder — System Design Play',
    description: 'Conceptualized and actively building an interactive system design learning and enterprise assessment platform.',
  },
  {
    label: 'Co-Founder Role',
    title: 'Co-Founder & Technical Lead — Zungal',
    description: 'Leading frontend architecture, technical decisions, and product iteration for a hyperlocal digital platform.',
  },
  {
    label: 'Applied AI & Mobile',
    title: 'Drapé & Offline AI Systems',
    description: 'Integrating multi-stage garment computer vision pipelines into a mobile wardrobe app and exploring local LLM inference with AstroEdge AI.',
  },
  {
    label: 'Research Filing · 2025',
    title: 'FamCare Patent Filing',
    description: 'Submitted a patent filing in 2025 for the FamCare family wellness and sentiment-analysis platform (filing status; not granted).',
  },
  {
    label: 'Education · VIT Vellore',
    title: 'M.Tech Software Engineering (Integrated)',
    description: 'Building a strong engineering foundation across algorithms, software architecture, databases, and applied systems.',
  },
];

export const ACHIEVEMENTS = [
  {
    tag: '2025 · Patent Filing',
    title: 'FamCare Patent Filing',
    description: 'Patent filing submitted in 2025 for the FamCare family wellness and NLP sentiment-analysis platform (not granted).',
  },
  {
    tag: 'National Hackathon',
    title: 'Smart India Hackathon',
    description: 'Participation and collaborative engineering contribution in Smart India Hackathon.',
  },
  {
    tag: 'Recognition',
    title: "Engineers' Day Recognition",
    description: "Recognized for technical project work during Engineers' Day celebrations.",
  },
  {
    tag: 'Certification',
    title: 'Programming in C',
    description: 'Verified foundational certification in Programming in C supporting systems engineering fundamentals.',
  },
];

