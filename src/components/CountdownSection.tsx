import { useState, useEffect } from 'react';
import { ArrowLeft, Heart, Sparkles, Plane } from 'lucide-react';
import PetalsBackground from './PetalsBackground';

interface CountdownSectionProps {
  onBack: () => void;
  partnerName: string;
  targetDate: Date;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const messages = [
  "Chaque seconde nous rapproche",
  "Bientôt, plus de distance",
  "Le voyage de notre vie arrive",
  "Bientôt, je pourrai te serrer contre moi",
  "La plus belle attente de ma vie",
  "Dans mes bras, bientôt mon amour",
  "Chaque jour est un pas vers toi",
  "Le compte à rebours de notre bonheur",
];

const CountdownSection = ({ onBack, partnerName, targetDate }: CountdownSectionProps) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [currentMessage, setCurrentMessage] = useState(0);
  const [sparkleEffect, setSparkleEffect] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  useEffect(() => {
    const messageTimer = setInterval(() => {
      setCurrentMessage(prev => (prev + 1) % messages.length);
    }, 5000);

    return () => clearInterval(messageTimer);
  }, []);

  const handleCounterClick = () => {
    setSparkleEffect(true);
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
    setTimeout(() => setSparkleEffect(false), 1000);
  };

  const progress = Math.max(0, Math.min(100, 
    100 - (timeLeft.days / 180) * 100 // Assuming ~6 months
  ));

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-lavender-soft via-rose-soft to-peach-romantic">
      <PetalsBackground />
      
      {/* Header */}
      <header className="sticky top-0 z-20 backdrop-blur-md bg-background/60 border-b border-rose-blush/30">
        <div className="flex items-center gap-4 px-4 py-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-full bg-card/80 shadow-petal hover:scale-110 transition-transform"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="font-script text-2xl text-romantic-gradient">Bientôt dans tes bras</h1>
            <p className="font-body text-sm text-muted-foreground">Notre rendez-vous approche</p>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 px-6 py-12">
        <div className="max-w-md mx-auto text-center">
          
          {/* Airplane animation */}
          <div className="relative h-20 mb-8">
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2" />
            <Plane 
              className="absolute text-primary w-8 h-8 animate-float"
              style={{ 
                left: `${progress}%`,
                transform: 'translateX(-50%)',
              }}
            />
            <Heart className="absolute left-[5%] top-1/2 -translate-y-1/2 w-6 h-6 text-rose-petal animate-heartbeat" />
            <Heart className="absolute right-[5%] top-1/2 -translate-y-1/2 w-6 h-6 text-primary animate-heartbeat" fill="currentColor" />
          </div>

          {/* Countdown display */}
          <button
            onClick={handleCounterClick}
            className="relative mb-8"
          >
            <div className={`glass-romantic p-8 transition-all duration-300 ${sparkleEffect ? 'scale-105' : ''}`}>
              {/* Sparkle effects */}
              {sparkleEffect && (
                <>
                  {[...Array(8)].map((_, i) => (
                    <Sparkles
                      key={i}
                      className="absolute text-gold-shimmer animate-sparkle"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${i * 0.1}s`,
                      }}
                      size={16}
                    />
                  ))}
                </>
              )}
              
              {/* Time units */}
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="font-script text-4xl md:text-5xl text-primary mb-1">
                    {timeLeft.days}
                  </div>
                  <div className="font-body text-xs text-muted-foreground uppercase tracking-wide">
                    Jours
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-script text-4xl md:text-5xl text-primary mb-1">
                    {timeLeft.hours.toString().padStart(2, '0')}
                  </div>
                  <div className="font-body text-xs text-muted-foreground uppercase tracking-wide">
                    Heures
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-script text-4xl md:text-5xl text-primary mb-1">
                    {timeLeft.minutes.toString().padStart(2, '0')}
                  </div>
                  <div className="font-body text-xs text-muted-foreground uppercase tracking-wide">
                    Minutes
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-script text-4xl md:text-5xl text-rose-petal mb-1 animate-pulse">
                    {timeLeft.seconds.toString().padStart(2, '0')}
                  </div>
                  <div className="font-body text-xs text-muted-foreground uppercase tracking-wide">
                    Secondes
                  </div>
                </div>
              </div>
            </div>
          </button>

          {/* Progress bar */}
          <div className="mb-10">
            <div className="h-3 bg-rose-blush/50 rounded-full overflow-hidden shadow-inner">
              <div 
                className="h-full bg-gradient-to-r from-primary via-rose-petal to-gold-shimmer rounded-full transition-all duration-1000 relative"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
              </div>
            </div>
            <div className="flex justify-between mt-2 text-xs font-body text-muted-foreground">
              <span>Aujourd'hui</span>
              <span>Juillet 💕</span>
            </div>
          </div>

          {/* Rotating message */}
          <div className="h-16 flex items-center justify-center">
            <p 
              key={currentMessage}
              className="font-serif text-xl text-foreground italic animate-fade-in-up"
            >
              {messages[currentMessage]} ✨
            </p>
          </div>

          {/* Two silhouettes getting closer */}
          <div className="mt-12 relative h-32">
            <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-rose-blush to-transparent" />
            
            {/* Left silhouette (you) */}
            <div 
              className="absolute bottom-2 text-4xl transition-all duration-1000"
              style={{ left: `${20 + progress * 0.25}%` }}
            >
              🧑
            </div>
            
            {/* Right silhouette (her) */}
            <div 
              className="absolute bottom-2 text-4xl transition-all duration-1000"
              style={{ right: `${20 + (100 - progress) * 0.25}%` }}
            >
              👩
            </div>

            {/* Hearts between */}
            {progress > 50 && (
              <div className="absolute left-1/2 bottom-8 -translate-x-1/2 animate-heartbeat">
                <Heart className="w-8 h-8 text-primary fill-primary" />
              </div>
            )}
          </div>

          {/* Final message */}
          <p className="font-body text-muted-foreground mt-8">
            Pour toi, {partnerName}, j'attendrais l'éternité 💕
          </p>
        </div>
      </main>
    </div>
  );
};

export default CountdownSection;
