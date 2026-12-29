import { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import { MotionConfig } from 'motion/react';
import SmoothScrollProvider from './components/layout/SmoothScrollProvider';
import IntroCurtain from './components/layout/IntroCurtain';
import BackgroundCanvas from './components/layout/BackgroundCanvas';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import VelocityMarquee from './components/layout/VelocityMarquee';
import AboutParallax from './components/sections/AboutParallax';
import ProjectsShowcase from './components/sections/ProjectsShowcase';
import ProjectsSection from './components/sections/ProjectsSection';
import CodingHub from './components/sections/CodingHub';
import ExperienceSection from './components/sections/ExperienceSection';
import Footer from './components/layout/Footer';

const AiTwinDrawer = lazy(() => import('./components/interactive/AiTwinDrawer'));
const TerminalModal = lazy(() => import('./components/interactive/TerminalModal'));

export default function App() {
  const [selectedRole, setSelectedRole] = useState('all');
  const [aiOpen, setAiOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const openAi = useCallback(() => setAiOpen(true), []);
  const closeAi = useCallback(() => setAiOpen(false), []);
  const openTerminal = useCallback(() => setTerminalOpen(true), []);
  const closeTerminal = useCallback(() => setTerminalOpen(false), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (aiOpen) {
        setAiOpen(false);
        return;
      }
      setTerminalOpen((prev) => !prev);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [aiOpen]);

  const anyModalOpen = aiOpen || terminalOpen;

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider paused={anyModalOpen}>
        <div className="min-h-screen relative text-[#F5F5F4] selection:bg-[#FF4D12] selection:text-[#08080A]">
          <IntroCurtain onComplete={handleIntroComplete} />
          <BackgroundCanvas />
          <Navbar onOpenAi={openAi} onOpenTerminal={openTerminal} />

          <main>
            <Hero introDone={introDone} onOpenAi={openAi} />
            <VelocityMarquee />
            <AboutParallax />
            <ProjectsShowcase />
            <ProjectsSection selectedRole={selectedRole} onSelectRole={setSelectedRole} />
            <CodingHub />
            <ExperienceSection />
          </main>

          <Footer onOpenAi={openAi} />

          <Suspense fallback={null}>
            {aiOpen && <AiTwinDrawer isOpen={aiOpen} onClose={closeAi} />}
            {terminalOpen && <TerminalModal isOpen={terminalOpen} onClose={closeTerminal} />}
          </Suspense>
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
