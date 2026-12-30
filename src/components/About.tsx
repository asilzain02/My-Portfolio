import React from 'react';
import { Code2, Rocket, Users, Award } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Award,
      title: 'FamCare Patent Filing (2025)',
      description: 'Patent filing submitted in 2025 for the FamCare family wellness and sentiment-analysis platform (filing status; not granted).',
    },
    {
      icon: Users,
      title: 'Smart India Hackathon',
      description: 'Participation and collaborative engineering contribution in Smart India Hackathon (specific ranking pending documentation).',
    },
    {
      icon: Rocket,
      title: "Engineers' Day Recognition",
      description: "Recognized for technical project work during Engineers' Day celebrations.",
    },
    {
      icon: Code2,
      title: 'Programming in C Certification',
      description: 'Verified foundational certification in Programming in C, supporting systems and software engineering fundamentals.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I’m a Software Engineer passionate about building intelligent applications, scalable software platforms,
                and technology-driven products.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                My work spans SaaS development, backend engineering, artificial intelligence, and interactive applications.
                I enjoy taking ideas from concept to implementation, designing systems, solving engineering challenges,
                and building products that address real-world problems.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Alongside hands-on engineering, I hold product and technical leadership roles as Founder of System Design
                Play and Co-Founder &amp; Technical Lead of Zungal.
              </p>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl p-8 backdrop-blur-sm border border-gray-700">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Name:</span>
                    <span className="text-white font-semibold">Asil Zain T A</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Location:</span>
                    <span className="text-white font-semibold">VIT Vellore</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Roles:</span>
                    <span className="text-white font-semibold text-right">Founder (System Design Play) · Co-Founder &amp; Tech Lead (Zungal)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Email:</span>
                    <span className="text-blue-400 font-semibold">asilzain02@gmail.com</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Focus:</span>
                    <span className="text-green-400 font-semibold flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                      Software Engineering &amp; Product Building
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white">Achievements &amp; Recognition</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                className="group bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:bg-gray-900/70 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  {title}
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;