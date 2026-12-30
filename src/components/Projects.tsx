import React, { useState } from 'react';
import { ExternalLink, Github, Globe, Smartphone, Brain, Compass } from 'lucide-react';
import { PROJECT_ASSETS } from '../data/projectAssets';

interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  role?: string;
  type: string;
  description: string;
  highlights?: string[];
  note?: string;
  category: 'saas' | 'mobile' | 'ai';
  tech: string[];
  github?: string;
  demo?: string;
  featured: boolean;
}

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Projects', description: 'Featured products and applied engineering systems across all four focus areas.' },
    { id: 'saas', label: 'SaaS & Platforms', description: 'Building scalable digital platforms and solving real-world problems through software.' },
    { id: 'mobile', label: 'Mobile & Interactive Experiences', description: 'Creating interactive digital experiences through mobile application and game development.' },
    { id: 'ai', label: 'AI & Intelligent Systems', description: 'Applying artificial intelligence, machine learning, and computer vision to practical real-world applications.' },
    { id: 'exploration', label: 'Engineering & Exploration', description: 'Technical experiments, engineering investigations, and exploration of emerging technologies.' },
  ];

  const projects: ProjectItem[] = [
    {
      id: 1,
      slug: 'system-design-play',
      title: 'System Design Play',
      role: 'Founder',
      type: 'SaaS / System Design / Full-Stack Development',
      description:
        'An interactive system design learning and enterprise assessment platform designed to help users understand, build, simulate, and evaluate software architectures.',
      highlights: [
        'Interactive drag-and-drop architecture canvas with components and connections',
        'Traffic simulation, component failure simulation, and architecture scoring',
        'Level-based learning progression, tutorials, user auth, and cloud persistence',
      ],
      note: 'Founder-led product in active development. Enterprise assessment capabilities represent future product direction.',
      category: 'saas',
      tech: ['Next.js', 'React', 'TypeScript', 'Supabase', 'System Design', 'Interactive Visualization'],
      demo: 'https://systemdesignplay.vercel.app',
      featured: true,
    },
    {
      id: 2,
      slug: 'zungal',
      title: 'Zungal',
      role: 'Co-Founder & Technical Lead',
      type: 'Hyperlocal Digital Platform / Product Engineering',
      description:
        'A hyperlocal digital platform focused on connecting users through location-based services and experiences.',
      highlights: [
        'Co-founded the product with end-to-end technical leadership',
        'Frontend architecture, feature implementation, and performance optimization',
        'Product development, iteration, and technical problem-solving',
      ],
      category: 'saas',
      tech: ['React', 'Vite', 'Frontend Architecture', 'Performance Optimization'],
      demo: 'https://zungal.com',
      featured: true,
    },
    {
      id: 3,
      slug: 'mall-smash',
      title: 'Mall Smash',
      type: '3D Mobile Game / Game Development',
      description:
        'A semi-open-world 3D destruction and idle tycoon game for Android where players explore shopping malls, destroy stores, collect resources, upgrade equipment, and expand their progression.',
      highlights: [
        'Loop: Explore → Destroy → Collect → Upgrade → Unlock → Automate → Expand',
        'Four-state damage system, weapon progression, game economy, and idle systems',
        'Explorable mall environment, HUD, virtual joystick, and milestone-based testing',
      ],
      note: 'Ongoing game development product (no commercial release claimed).',
      category: 'mobile',
      tech: ['Godot 4.8', 'GDScript', 'Blender', 'Android', '3D Game Development'],
      featured: true,
    },
    {
      id: 4,
      slug: 'drape',
      title: 'Drapé',
      type: 'AI-Powered Fashion & Wardrobe Management Mobile Application',
      description:
        'A complete AI-powered mobile application integrating computer vision, intelligent garment processing, and personalized outfit recommendations to help users manage a digital wardrobe and explore outfit combinations.',
      highlights: [
        'AI-based garment detection, classification, segmentation, and clean image regeneration',
        'AI-powered outfit recommendations based on the user’s digital closet',
        'Unified mobile wardrobe management experience combining multiple AI capabilities',
      ],
      note: 'Specific mobile framework, AI models, and backend stack pending repository verification.',
      category: 'ai',
      tech: ['Mobile Application', 'Computer Vision', 'Garment Segmentation', 'Image Regeneration', 'Outfit Recommendations'],
      featured: true,
    },
    {
      id: 5,
      slug: 'astroedge-ai',
      title: 'AstroEdge AI',
      type: 'Offline AI Assistant / Local AI Systems',
      description:
        'An offline AI assistant exploring resource-efficient local intelligence through language models, voice processing, and computer vision.',
      highlights: [
        'Local LLM integration with voice-to-text, text-to-speech, and object detection',
        'System resource monitoring, chat history, and fully local processing',
      ],
      category: 'ai',
      tech: ['Python', 'llama.cpp', 'TinyLlama', 'Vosk', 'SpeechRecognition', 'pyttsx3', 'Tkinter'],
      github: 'https://github.com/asilzain02/Astro-Edge-AI',
      featured: false,
    },
    {
      id: 6,
      slug: 'famcare',
      title: 'FamCare',
      type: 'Family Wellness / Backend / NLP',
      description:
        'A family wellness and mental health support platform integrating sentiment analysis and secure backend services.',
      highlights: [
        'Backend architecture, REST API development, authentication, and data security',
        'Sentiment analysis integration for family wellness support',
      ],
      note: 'Patent filing submitted in 2025 (filing only; not granted).',
      category: 'ai',
      tech: ['Java', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'NLP', 'JWT', 'BCrypt'],
      featured: false,
    },
    {
      id: 7,
      slug: 'kidney-stone-ai',
      title: 'KidneyStoneAI',
      type: 'AI Healthcare Application',
      description:
        'An AI-powered kidney stone analysis and hospital management solution designed with a focus on practical hospital deployment.',
      highlights: [
        'Architecture direction: AI inference engine, backend services, database, and RBAC',
        'Doctor and administrator workflows tailored for hospital-local deployment',
      ],
      note: 'Hospital-local deployment architecture represents proposed direction, pending codebase audit.',
      category: 'ai',
      tech: ['AI Inference', 'Backend Services', 'RBAC', 'Healthcare Workflows'],
      featured: false,
    },
    {
      id: 8,
      slug: 'crime-prediction',
      title: 'Crime Prediction & Hotspot Visualization',
      type: 'Machine Learning / Data Science',
      description:
        'A machine learning-based crime analysis project combining predictive modelling and clustering to identify crime patterns and visualize geographic hotspots.',
      highlights: [
        'Predictive modelling paired with spatial clustering for hotspot discovery',
        'Evaluation metrics pending repository verification',
      ],
      category: 'ai',
      tech: ['Python', 'Pandas', 'Scikit-learn', 'Random Forest', 'KMeans', 'DBSCAN', 'Matplotlib'],
      featured: false,
    },
    {
      id: 9,
      slug: 'pet-feeder',
      title: 'IoT-Based Automatic Pet Feeder',
      type: 'IoT / Computer Vision',
      description:
        'An automated pet-feeding solution integrating embedded hardware, computer vision, and application-level services.',
      highlights: [
        'Hardware-software integration combining ESP32-CAM image recognition and automated feeding',
      ],
      category: 'ai',
      tech: ['ESP32-CAM', 'YOLO', 'CNN', 'Python', 'Flask', 'Firebase'],
      featured: false,
    },
  ];

  const explorationTopics = [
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

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : selectedCategory === 'exploration'
      ? []
      : projects.filter(project => project.category === selectedCategory);

  const activeCategoryMeta = categories.find(category => category.id === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'saas': return Globe;
      case 'mobile': return Smartphone;
      case 'ai': return Brain;
      case 'exploration': return Compass;
      default: return Globe;
    }
  };

  return (
    <section id="projects" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Selected <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Work</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              {activeCategoryMeta?.description}
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(({ id, label }) => {
              const Icon = getCategoryIcon(id);
              return (
                <button
                  key={id}
                  onClick={() => setSelectedCategory(id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 ${
                    selectedCategory === id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                  }`}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          {selectedCategory !== 'exploration' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map(project => {
                const CategoryIcon = getCategoryIcon(project.category);
                const coverImage = PROJECT_ASSETS[project.slug]?.coverImage;
                return (
                  <div
                    key={project.id}
                    className={`group bg-gray-900/50 backdrop-blur-sm border rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 ${
                      project.featured
                        ? 'border-blue-500/50 shadow-lg shadow-blue-500/10'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <div className="relative overflow-hidden h-48 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800">
                      {coverImage ? (
                        <img
                          src={coverImage.src}
                          alt={coverImage.alt}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                          <CategoryIcon size={36} className="text-blue-400/70 mb-3" />
                          <span className="text-xs uppercase tracking-wider text-gray-400">{project.type}</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent"></div>
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        {project.featured && (
                          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
                            Featured
                          </div>
                        )}
                        {project.role && (
                          <div className="bg-gray-900/90 text-blue-300 border border-blue-500/40 text-xs px-3 py-1 rounded-full font-semibold">
                            {project.role}
                          </div>
                        )}
                      </div>
                      {(project.github || project.demo) && (
                        <div className="absolute bottom-4 right-4 flex space-x-2">
                          {project.github && (
                            <a
                              href={project.github}
                              aria-label={`${project.title} GitHub repository`}
                              className="bg-gray-800/80 backdrop-blur-sm text-white p-2 rounded-full hover:bg-gray-700 transition-colors duration-300"
                            >
                              <Github size={18} />
                            </a>
                          )}
                          {project.demo && (
                            <a
                              href={project.demo}
                              aria-label={`${project.title} live demo`}
                              className="bg-blue-500/80 backdrop-blur-sm text-white p-2 rounded-full hover:bg-blue-600 transition-colors duration-300"
                            >
                              <ExternalLink size={18} />
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-xs text-blue-400 mb-3">{project.type}</p>
                      <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>
                      {project.highlights && (
                        <ul className="text-sm text-gray-300 space-y-1.5 mb-4 list-disc list-inside">
                          {project.highlights.map(item => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                      {project.note && (
                        <p className="text-xs text-gray-500 italic mb-4">{project.note}</p>
                      )}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map(tech => (
                          <span
                            key={tech}
                            className="bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full border border-gray-600 hover:border-blue-500 hover:text-blue-400 transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Category 04: Engineering & Exploration */}
          {(selectedCategory === 'all' || selectedCategory === 'exploration') && (
            <div className={`${selectedCategory === 'all' ? 'mt-16' : ''} bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-gray-700 rounded-xl p-8`}>
              <div className="flex items-center space-x-3 mb-4">
                <Compass size={24} className="text-blue-400" />
                <h3 className="text-2xl font-bold text-white">Engineering &amp; Exploration</h3>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Technical experiments, engineering investigations, and exploration of emerging technologies—kept distinct from flagship products.
              </p>
              <div className="flex flex-wrap gap-3">
                {explorationTopics.map(topic => (
                  <span
                    key={topic}
                    className="bg-gray-900/70 text-gray-300 text-sm px-4 py-2 rounded-full border border-gray-600 hover:border-blue-500 hover:text-blue-400 transition-all duration-300"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="text-center mt-12">
            <a
              href="https://github.com/asilzain02?tab=repositories"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-gray-700 to-gray-800 text-white px-8 py-4 rounded-full hover:from-gray-600 hover:to-gray-700 transition-all duration-300 transform hover:scale-105"
            >
              <Github size={20} />
              <span>View Repositories on GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
