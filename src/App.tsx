import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import ProjectCategories from './components/ProjectCategories';
import Capabilities from './components/Capabilities';
import JourneyAndAchievements from './components/JourneyAndAchievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CaseStudyDrawer from './components/CaseStudyDrawer';
import { PortfolioProject } from './data/portfolioData';

function App() {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  return (
    <div className="min-h-screen bg-obsidian text-ink-dark">
      <Header />
      <main>
        <Hero />
        <SelectedWork onOpenCaseStudy={setActiveProject} />
        <ProjectCategories onOpenCaseStudy={setActiveProject} />
        <Capabilities />
        <JourneyAndAchievements />
        <Contact />
      </main>
      <Footer />
      <CaseStudyDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}

export default App;
