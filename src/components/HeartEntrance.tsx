import { useState, useCallback } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface HeartEntranceProps {
  partnerName: string;
  onEnter: () => void;
}

const HeartEntrance = ({ partnerName, onEnter }: HeartEntranceProps) => {
  const [isPressed, setIsPressed] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([]);

  const handlePress = useCallback(() => {
    setIsPressed(true);
  }, []);

  const handleRelease = useCallback(() => {
    if (isPressed) {
      setIsRevealing(true);
      
      // Create sparkle explosion
      const newSparkles = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        x: Math.random() * 200 - 100,
        y: Math.random() * 200 - 100,
      }));
      setSparkles(newSparkles);

      // Trigger vibration if available
      if (navigator.vibrate) {
        navigator.vibrate(100);
      }

      setTimeout(() => {
        onEnter();
      }, 1500);
    }
    setIsPressed(false);
  }, [isPressed, onEnter]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-rose-soft via-background to-rose-blush overflow-hidden">
      {/* Subtle floating sparkles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(4)].map((_, i) => (
          <Sparkles
            key={i}
            className="absolute text-gold-shimmer/30 animate-sparkle"
            style={{
              left: `${15 + i * 20}%`,
              top: `${20 + i * 15}%`,
              animationDelay: `${i * 0.5}s`,
              width: 16,
              height: 16,
            }}
          />
        ))}
      </div>

      {/* Partner name */}
      <h1 
        className={`font-script text-5xl md:text-6xl text-gold-shimmer mb-12 animate-fade-in-up ${
          isRevealing ? 'opacity-0 transition-opacity duration-500' : ''
        }`}
      >
        {partnerName}
      </h1>

      {/* Main heart */}
      <div className="relative mb-12">
        {/* Glow effect */}
        <div 
          className={`absolute inset-0 rounded-full blur-3xl transition-all duration-500 ${
            isPressed ? 'bg-primary/60 scale-150' : 'bg-primary/30 scale-100'
          }`}
        />
        
        {/* Heart container */}
        <button
          onMouseDown={handlePress}
          onMouseUp={handleRelease}
          onMouseLeave={() => setIsPressed(false)}
          onTouchStart={handlePress}
          onTouchEnd={handleRelease}
          className={`relative z-10 transition-all duration-300 ${
            isPressed ? 'scale-110' : 'scale-100'
          } ${isRevealing ? 'scale-150 opacity-0' : ''}`}
        >
          <Heart
            className={`w-40 h-40 md:w-48 md:h-48 transition-all duration-300 ${
              isPressed 
                ? 'text-primary fill-primary' 
                : 'text-rose-petal fill-rose-petal/80'
            } ${!isRevealing ? 'animate-heartbeat' : ''}`}
            strokeWidth={1}
          />
          
          {/* Inner glow when pressed */}
          {isPressed && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-gold-shimmer/50 rounded-full blur-xl animate-pulse" />
            </div>
          )}
        </button>

        {/* Sparkle explosion on release */}
        {sparkles.map((sparkle) => (
          <Sparkles
            key={sparkle.id}
            className="absolute text-gold-shimmer animate-sparkle"
            style={{
              left: `calc(50% + ${sparkle.x}px)`,
              top: `calc(50% + ${sparkle.y}px)`,
              animationDelay: `${sparkle.id * 0.05}s`,
            }}
            size={16}
          />
        ))}
      </div>

      {/* Instruction text */}
      <p 
        className={`font-body text-lg md:text-xl text-muted-foreground text-center px-8 animate-fade-in-up animation-delay-300 ${
          isRevealing ? 'opacity-0 transition-opacity duration-500' : ''
        }`}
      >
        Pose ton doigt sur mon cœur
      </p>

      {/* Reveal message */}
      {isRevealing && (
        <div className="absolute inset-0 flex items-center justify-center animate-fade-in-up">
          <div className="text-center px-8">
            <p className="font-script text-3xl md:text-4xl text-primary mb-4">
              Bienvenue dans notre jardin secret
            </p>
            <p className="font-serif text-xl md:text-2xl text-foreground italic">
              {partnerName} 💕
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeartEntrance;
