import React from 'react';
import { Code, Server, Smartphone, Database, Brain, Cloud } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: 'Programming Languages',
      color: 'from-blue-500 to-cyan-400',
      skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'GDScript'],
    },
    {
      icon: Server,
      title: 'Backend Development',
      color: 'from-purple-500 to-pink-400',
      skills: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs', 'JWT', 'BCrypt'],
    },
    {
      icon: Smartphone,
      title: 'Frontend & Mobile Development',
      color: 'from-orange-500 to-yellow-400',
      skills: ['React', 'Next.js', 'React Native', 'Expo', 'HTML', 'CSS', 'Vite'],
    },
    {
      icon: Database,
      title: 'Databases',
      color: 'from-green-500 to-teal-400',
      skills: ['PostgreSQL', 'Firebase', 'SQLite', 'Prisma', 'Supabase'],
    },
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      color: 'from-pink-500 to-rose-400',
      skills: [
        'Scikit-learn',
        'Pandas',
        'NumPy',
        'YOLO',
        'CNN',
        'NLP',
        'Computer Vision',
        'Local LLMs',
        'Ollama',
        'llama.cpp',
      ],
    },
    {
      icon: Cloud,
      title: 'DevOps & Infrastructure',
      color: 'from-indigo-500 to-purple-400',
      skills: ['Git', 'GitHub', 'Docker', 'ArgoCD', 'GitOps', 'CI/CD', 'Cloudflare', 'Vercel', 'Render'],
    },
  ];

  const engineeringInterests = [
    'System Design',
    'Software Architecture',
    'Backend Engineering',
    'Secure System Design',
    'Performance Optimization',
    'AI Systems',
    'Offline-First Applications',
  ];

  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Technical <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Arsenal</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Core languages, frameworks, infrastructure, and AI tools used to design and ship software products.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map(({ icon: Icon, title, color, skills }) => (
              <div
                key={title}
                className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:bg-gray-800/70 hover:border-gray-600 transition-all duration-300 transform hover:scale-105"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${color} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-6">{title}</h3>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-gray-900/70 text-gray-300 text-sm px-3 py-1.5 rounded-full border border-gray-700 hover:border-blue-500 hover:text-blue-400 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-gray-700 rounded-xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">Engineering Interests</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Focused on practical system architecture, resilient backend services, and resource-efficient AI systems
                that run reliably in real-world environments.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {engineeringInterests.map((interest) => (
                  <span
                    key={interest}
                    className="bg-gray-800 text-gray-300 px-4 py-2 rounded-full border border-gray-600 hover:border-blue-500 hover:text-blue-400 transition-all duration-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
