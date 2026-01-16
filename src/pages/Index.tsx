import { useState, useEffect } from 'react';
import HeartEntrance from '@/components/HeartEntrance';
import GardenHub from '@/components/GardenHub';
import TimelineSection from '@/components/TimelineSection';
import LettersSection from '@/components/LettersSection';
import ReasonsSection from '@/components/ReasonsSection';
import CountdownSection from '@/components/CountdownSection';
import GallerySection from '@/components/GallerySection';
import RomanticGamesSection from '@/components/RomanticGamesSection';
import VirtualLoveSection from '@/components/VirtualLoveSection';

type AppSection = 'entrance' | 'hub' | 'timeline' | 'letters' | 'gallery' | 'reasons' | 'games' | 'chat' | 'couple' | 'countdown' | 'finale';

const Index = () => {
  const [currentSection, setCurrentSection] = useState<AppSection>('entrance');
  const partnerName = "Mon Amour"; // À personnaliser
  
  // Date cible pour le compte à rebours (juillet 2026 - année future)
  const targetDate = new Date('2026-07-15T00:00:00');

  const handleEnterGarden = () => {
    setCurrentSection('hub');
  };

  const handleNavigate = (section: string) => {
    setCurrentSection(section as AppSection);
  };

  const handleBack = () => {
    setCurrentSection('hub');
  };

  // Prevent scrolling issues on iOS
  useEffect(() => {
    document.body.style.overflow = currentSection === 'entrance' ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [currentSection]);

  return (
    <div className="min-h-screen bg-background">
      {currentSection === 'entrance' && (
        <HeartEntrance 
          partnerName={partnerName} 
          onEnter={handleEnterGarden} 
        />
      )}

      {currentSection === 'hub' && (
        <GardenHub 
          partnerName={partnerName}
          onNavigate={handleNavigate}
        />
      )}

      {currentSection === 'timeline' && (
        <TimelineSection 
          partnerName={partnerName}
          onBack={handleBack}
        />
      )}

      {currentSection === 'letters' && (
        <LettersSection 
          partnerName={partnerName}
          onBack={handleBack}
        />
      )}

      {currentSection === 'reasons' && (
        <ReasonsSection 
          partnerName={partnerName}
          onBack={handleBack}
        />
      )}

      {currentSection === 'countdown' && (
        <CountdownSection 
          partnerName={partnerName}
          targetDate={targetDate}
          onBack={handleBack}
        />
      )}

      {/* Placeholder sections - à développer */}
      {currentSection === 'gallery' && (
        <GallerySection 
          partnerName={partnerName}
          onBack={handleBack}
        />
      )}

      {currentSection === 'games' && (
        <RomanticGamesSection onBack={handleBack} />
      )}

      {currentSection === 'chat' && (
        <VirtualLoveSection 
          partnerName={partnerName}
          onBack={handleBack}
        />
      )}

      {currentSection === 'couple' && (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-rose-soft to-background p-8 text-center">
          <span className="text-8xl mb-4">📸</span>
          <h2 className="font-script text-3xl text-primary mb-2">Notre Couple en Fleurs</h2>
          <p className="font-body text-muted-foreground mb-6">On remplira notre galerie couple en juillet, sois présente</p>
          <button onClick={handleBack} className="romantic-button">Retour au jardin</button>
        </div>
      )}

      {currentSection === 'finale' && (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-rose-soft to-background p-8 text-center">
          <span className="text-6xl mb-4">🎂</span>
          <h2 className="font-script text-3xl text-primary mb-2">Surprise d'Anniversaire</h2>
          <p className="font-body text-muted-foreground mb-6">Finale en préparation...</p>
          <button onClick={handleBack} className="romantic-button">Retour au jardin</button>
        </div>
      )}
    </div>
  );
};

export default Index;
