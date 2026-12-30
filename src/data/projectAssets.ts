export interface ProjectGalleryImage {
  src: string;
  alt: string;
  description: string;
  comparisonGroup?: string;
}

export interface ProjectAssetEntry {
  slug: string;
  projectName: string;
  folder: string;
  coverImage: ProjectGalleryImage | null;
  galleryImages: ProjectGalleryImage[];
  demoVideo?: {
    src: string;
    description: string;
  };
  architectureDiagram?: ProjectGalleryImage;
  missingAssets: string[];
}

const withBase = (relativePath: string) =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export const PROJECT_ASSETS: Record<string, ProjectAssetEntry> = {
  'system-design-play': {
    slug: 'system-design-play',
    projectName: 'System Design Play',
    folder: 'public/images/projects/system-design-play/',
    coverImage: {
      src: withBase('images/projects/system-design-play/system-design-homepage.webp'),
      alt: 'System Design Play homepage screenshot',
      description: 'Live homepage screenshot captured from https://systemdesignplay.vercel.app.',
    },
    galleryImages: [
      {
        src: withBase('images/projects/system-design-play/system-design-homepage.webp'),
        alt: 'System Design Play homepage screenshot',
        description: 'Live homepage screenshot captured from https://systemdesignplay.vercel.app.',
      },
    ],
    missingAssets: [
      'system-design-canvas.webp (Interactive system design canvas)',
      'system-design-components.webp (Drag-and-drop architecture components)',
      'system-design-simulation.webp (Traffic/failure simulation interface)',
      'system-design-evaluation.webp (Architecture evaluation & scoring interface)',
      'system-design-learning.webp (Learning progression & tutorial screens)',
    ],
  },
  zungal: {
    slug: 'zungal',
    projectName: 'Zungal',
    folder: 'public/images/projects/zungal/',
    coverImage: {
      src: withBase('images/projects/zungal/zungal-homepage.webp'),
      alt: 'Zungal hyperlocal community platform homepage screenshot',
      description: 'Live homepage screenshot captured from https://zungal.com.',
    },
    galleryImages: [
      {
        src: withBase('images/projects/zungal/zungal-homepage.webp'),
        alt: 'Zungal hyperlocal community platform homepage screenshot',
        description: 'Live homepage screenshot captured from https://zungal.com.',
      },
    ],
    missingAssets: [
      'zungal-interface.webp (Main application interface)',
      'zungal-features.webp (Key feature screens)',
      'zungal-interactions.webp (Product interactions / UX flows)',
    ],
  },
  'mall-smash': {
    slug: 'mall-smash',
    projectName: 'Mall Smash',
    folder: 'public/images/projects/mall-smash/',
    coverImage: {
      src: withBase('images/projects/mall-smash/mall-smash-icon.png'),
      alt: 'Mall Smash 3D mobile game app icon',
      description: 'Official Mall Smash app icon (from play_store_kit).',
    },
    galleryImages: [
      {
        src: withBase('images/projects/mall-smash/mall-smash-icon.png'),
        alt: 'Mall Smash 3D mobile game app icon',
        description: 'Official Mall Smash app icon.',
      },
    ],
    missingAssets: [
      'mall-smash-menu.webp (Main menu)',
      'mall-smash-environment.webp (3D mall environment)',
      'mall-smash-store-interior.webp (Store interiors)',
      'mall-smash-gameplay.webp (Gameplay screenshot with HUD & joystick)',
      'mall-smash-destruction.webp (Destruction mechanics / 4-state damage)',
      'mall-smash-upgrades.webp (Weapon and upgrade interfaces)',
      'mall-smash-gameplay.mp4 (Optional actual gameplay video)',
    ],
  },
  drape: {
    slug: 'drape',
    projectName: 'Drapé',
    folder: 'public/images/projects/drape/',
    coverImage: {
      src: withBase('images/projects/drape/drape-app-screenshot.png'),
      alt: 'Drapé AI-powered fashion and wardrobe mobile application screenshot',
      description: 'Real Drapé mobile application screenshot.',
    },
    galleryImages: [
      {
        src: withBase('images/projects/drape/drape-app-screenshot.png'),
        alt: 'Drapé AI-powered fashion and wardrobe mobile application screenshot',
        description: 'Primary Drapé mobile app screenshot.',
      },
    ],
    missingAssets: [
      'drape-wardrobe.webp (Digital wardrobe interface)',
      'drape-detection.webp (Garment detection results)',
      'drape-classification.webp (Garment classification results)',
      'drape-segmentation-before.webp (Garment segmentation — before)',
      'drape-segmentation-after.webp (Garment segmentation — after)',
      'drape-regeneration.webp (AI garment regeneration results)',
      'drape-outfit-recommendations.webp (AI outfit recommendation interface)',
    ],
  },
  'astroedge-ai': {
    slug: 'astroedge-ai',
    projectName: 'AstroEdge AI',
    folder: 'public/images/projects/astroedge-ai/',
    coverImage: {
      src: withBase('images/projects/astroedge-ai/astroedge-ai-interface.png'),
      alt: 'AstroEdge AI desktop assistant interface',
      description: 'Existing AstroEdge AI application visual from repository (consider optimizing to WebP in Phase 2).',
    },
    galleryImages: [
      {
        src: withBase('images/projects/astroedge-ai/astroedge-ai-interface.png'),
        alt: 'AstroEdge AI desktop assistant interface',
        description: 'Main AstroEdge AI assistant interface.',
      },
    ],
    missingAssets: [
      'astroedge-voice-interaction.webp (Voice interaction interface)',
      'astroedge-local-processing.webp (Local LLM / offline AI processing demo)',
      'astroedge-system-monitor.webp (System resource monitoring interface)',
    ],
  },
  famcare: {
    slug: 'famcare',
    projectName: 'FamCare',
    folder: 'public/images/projects/famcare/',
    coverImage: {
      src: withBase('images/projects/famcare/famcare-cover.jpg'),
      alt: 'FamCare illustrative editorial cover artwork',
      description: 'Generated illustrative cover artwork (not an application screenshot).',
    },
    galleryImages: [],
    missingAssets: [
      'famcare-dashboard.webp (Application dashboard)',
      'famcare-wellness.webp (Wellness interface)',
      'famcare-sentiment-analysis.webp (Sentiment analysis demonstration)',
      'famcare-app-screens.webp (Additional application screenshots)',
    ],
  },
  'kidney-stone-ai': {
    slug: 'kidney-stone-ai',
    projectName: 'KidneyStoneAI',
    folder: 'public/images/projects/kidney-stone-ai/',
    coverImage: {
      src: withBase('images/projects/kidney-stone-ai/kidneystone-ai-cover.jpg'),
      alt: 'KidneyStoneAI illustrative medical-AI cover artwork',
      description: 'Generated illustrative cover artwork (not a real hospital/UI screenshot).',
    },
    galleryImages: [],
    missingAssets: [
      'kidneystone-interface.webp (Real application interface)',
      'kidneystone-workflow.webp (Analysis workflow screenshot)',
      'kidneystone-dashboard.webp (Dashboard screenshot)',
      'kidneystone-output.webp (AI output demonstration — real implementation only)',
    ],
  },
  'crime-prediction': {
    slug: 'crime-prediction',
    projectName: 'Crime Prediction & Hotspot Visualization',
    folder: 'public/images/projects/crime-prediction/',
    coverImage: {
      src: withBase('images/projects/crime-prediction/crime-prediction-cover.jpg'),
      alt: 'Crime Prediction & Hotspot Visualization illustrative spatial heatmap artwork',
      description: 'Generated illustrative cover artwork (not actual model output plots).',
    },
    galleryImages: [],
    missingAssets: [
      'crime-distribution.webp (Crime distribution visualizations)',
      'crime-hotspots.webp (Geographic hotspot maps)',
      'crime-predictions.webp (Prediction results)',
      'crime-model-evaluation.webp (Actual model evaluation charts)',
    ],
  },
  'pet-feeder': {
    slug: 'pet-feeder',
    projectName: 'IoT-Based Automatic Pet Feeder',
    folder: 'public/images/projects/pet-feeder/',
    coverImage: {
      src: withBase('images/projects/pet-feeder/pet-feeder-cover.jpg'),
      alt: 'IoT-Based Automatic Pet Feeder illustrative concept artwork',
      description: 'Generated illustrative cover artwork (not a hardware photograph).',
    },
    galleryImages: [],
    missingAssets: [
      'pet-feeder-hardware.webp (Hardware photographs)',
      'pet-feeder-esp32cam.webp (ESP32-CAM setup photo)',
      'pet-feeder-interface.webp (Application interface)',
      'pet-feeder-detection.webp (YOLO/CNN object detection demo)',
      'pet-feeder-mechanism.webp (Feeding mechanism photo/video)',
    ],
  },
};

export const SHARED_ASSETS = {
  profilePhoto: withBase('images/shared/profile.jpg'),
};

