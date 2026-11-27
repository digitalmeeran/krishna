import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import AmbientBackground from './components/AmbientBackground';
import MusicPlayer from './components/MusicPlayer';
import StepIndicator from './components/StepIndicator';
import PasswordGate from './components/sections/PasswordGate';
import BirthdayWelcome from './components/sections/BirthdayWelcome';
import MemoriesGallery from './components/sections/MemoriesGallery';
import BirthdayLetter from './components/sections/BirthdayLetter';
import BirthdayCake from './components/sections/BirthdayCake';
import FinalWish from './components/sections/FinalWish';

export default function App() {
  const [section, setSection] = useState(1);

  const handleUnlock = () => setSection(2);
  const handleReplay = () => setSection(1);

  return (
    <div className={`app-shell ${section === 1 ? 'is-locked' : ''}`}>
      <AmbientBackground highlightFlowers={section === 6} />

      {section > 1 && (
        <StepIndicator
          currentSection={section}
          onNavigate={setSection}
          onLock={handleReplay}
        />
      )}

      <main className="stage-container">
        <AnimatePresence mode="wait">
          {section === 1 && (
            <PasswordGate key="section-1" onUnlock={handleUnlock} />
          )}
          {section === 2 && (
            <BirthdayWelcome key="section-2" onNext={() => setSection(3)} />
          )}
          {section === 3 && (
            <MemoriesGallery key="section-3" onNext={() => setSection(4)} />
          )}
          {section === 4 && (
            <BirthdayLetter key="section-4" onNext={() => setSection(5)} />
          )}
          {section === 5 && (
            <BirthdayCake key="section-5" onNext={() => setSection(6)} />
          )}
          {section === 6 && (
            <FinalWish key="section-6" onReplay={handleReplay} />
          )}
        </AnimatePresence>
      </main>

      <MusicPlayer />
    </div>
  );
}
