import FlowerButton from './FlowerButton';
import PetalsBackground from './PetalsBackground';

interface GardenHubProps {
  onNavigate: (section: string) => void;
  partnerName: string;
}

const GardenHub = ({ onNavigate, partnerName }: GardenHubProps) => {
  const sections = [
    { id: 'timeline', icon: '🌹', label: 'Notre Histoire', color: 'rose' as const },
    { id: 'letters', icon: '💌', label: 'Lettres d\'Amour', color: 'peach' as const },
    { id: 'gallery', icon: '🌸', label: 'Toi, ma Rose', color: 'lavender' as const },
    { id: 'reasons', icon: '💖', label: 'Pourquoi je t\'aime', color: 'rose' as const },
    { id: 'games', icon: '🎮', label: 'Jeux Romantiques', color: 'peach' as const },
    { id: 'chat', icon: '💬', label: 'Mon Amour Virtuel', color: 'lavender' as const },
    { id: 'couple', icon: '📸', label: 'Notre Couple', color: 'gold' as const },
    { id: 'countdown', icon: '⏳', label: 'Compte à Rebours', color: 'rose' as const },
    { id: 'finale', icon: '🎂', label: 'Surprise', color: 'gold' as const, locked: true },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-rose-soft via-background to-lavender-soft">
      <PetalsBackground />
      
      {/* Header */}
      <header className="relative z-10 pt-12 pb-6 text-center px-6">
        <h1 className="font-script text-3xl md:text-4xl text-primary mb-2">
          Notre Jardin Secret
        </h1>
        <p className="font-body text-base text-muted-foreground">
          Pour toi, {partnerName} 💕
        </p>
      </header>

      {/* Central initials */}
      <div className="relative z-10 flex justify-center mb-6">
        <div className="w-16 h-16 rounded-full bg-card border border-rose-blush flex items-center justify-center shadow-sm">
          <span className="font-script text-xl text-primary">H & M</span>
        </div>
      </div>

      {/* Flower navigation grid */}
      <main className="relative z-10 px-6 pb-20">
        <div className="grid grid-cols-3 gap-6 md:gap-8 max-w-md mx-auto">
          {sections.map((section, index) => (
            <FlowerButton
              key={section.id}
              icon={section.icon}
              label={section.label}
              color={section.color}
              isLocked={section.locked}
              onClick={() => !section.locked && onNavigate(section.id)}
              delay={index * 100}
            />
          ))}
        </div>
      </main>


      {/* Bottom gradient fade */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-rose-blush/50 to-transparent pointer-events-none z-10" />
    </div>
  );
};

export default GardenHub;
