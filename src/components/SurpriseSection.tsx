import { useState, useEffect } from 'react';
import { ArrowLeft, Heart, Lock, Gift, Sparkles } from 'lucide-react';
import PetalsBackground from './PetalsBackground';

interface SurpriseSectionProps {
  onBack: () => void;
  partnerName: string;
}

const SurpriseSection = ({ onBack, partnerName }: SurpriseSectionProps) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [currentCode, setCurrentCode] = useState('');

  // Date de débloquage - 15 juillet 2026 (anniversaire de Chloé)
  const unlockDate = new Date('2026-07-15T00:00:00');
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = unlockDate.getTime() - new Date().getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / (1000 * 60)) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
        setIsUnlocked(false);
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setIsUnlocked(true);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleUnlockAttempt = () => {
    const correctCode = 'CHLOE2026';
    setAttempts(attempts + 1);
    
    if (currentCode.toUpperCase() === correctCode) {
      setIsUnlocked(true);
      setShowContent(true);
      setTimeout(() => {
        // Animation de célébration
        const celebration = document.createElement('div');
        celebration.innerHTML = '🎉🎊🎈✨';
        celebration.className = 'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl z-50 animate-bounce';
        document.body.appendChild(celebration);
        setTimeout(() => document.body.removeChild(celebration), 3000);
      }, 500);
    } else {
      // Animation d'erreur
      const input = document.getElementById('code-input');
      if (input) {
        input.classList.add('animate-shake');
        setTimeout(() => input.classList.remove('animate-shake'), 500);
      }
    }
  };

  if (showContent) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-purple-900 via-pink-800 to-rose-900">
        <PetalsBackground />
        
        {/* Celebration Content */}
        <div className="relative z-10 px-6 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <div className="glass-romantic p-8 rounded-2xl">
              <h1 className="font-script text-4xl md:text-5xl text-white mb-6 animate-fade-in">
                🎂 Surprise d'Anniversaire 🎂
              </h1>
              
              <div className="space-y-6 text-white">
                <p className="font-serif text-xl mb-4">
                  Bon anniversaire ma très chère <span className="text-pink-300 font-bold">{partnerName}</span> ! 💕
                </p>
                
                <p className="font-body text-lg leading-relaxed mb-6">
                  Aujourd'hui est le plus beau jour de l'année, car c'est le jour où tu es née.
                  Mais pour moi, chaque jour où tu existes est un cadeau.
                </p>
                
                <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                  <h2 className="font-script text-2xl text-pink-300 mb-4">
                    Pour toi, mon amour infini...
                  </h2>
                  
                  <div className="space-y-4 text-left">
                    <p className="font-body text-white">
                      💝 <span className="font-bold">Ma promesse :</span> T'être rendre heureuse chaque jour de ta vie
                    </p>
                    <p className="font-body text-white">
                      🌹 <span className="font-bold">Mon rêve :</span> Que chaque instant avec toi soit magique
                    </p>
                    <p className="font-body text-white">
                      💕 <span className="font-bold">Ma dévotion :</span> T'aimer plus fort chaque jour qui passe
                    </p>
                    <p className="font-body text-white">
                      🌟 <span className="font-bold">Mon avenir :</span> Construire notre monde ensemble, main dans la main
                    </p>
                  </div>
                </div>
                
                <div className="mt-8">
                  <p className="font-script text-xl text-pink-300 animate-pulse">
                    Joyeux Anniversaire mon amour éternel ! 🎂💕
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating Hearts */}
          <div className="fixed inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute text-pink-300 opacity-30 animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${i * 0.3}s`,
                  animationDuration: `${6 + Math.random() * 4}s`
                }}
              >
                💕
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-rose-soft to-background">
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
            <h1 className="font-script text-2xl text-romantic-gradient">🎂 Surprise d'Anniversaire</h1>
            <p className="font-body text-sm text-muted-foreground">
              {isUnlocked ? "Cadeau débloqué !" : "Patience... le meilleur arrive"}
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-6 py-12">
        <div className="max-w-md mx-auto text-center">
          {!isUnlocked ? (
            <div className="glass-romantic p-8 rounded-2xl">
              <div className="mb-8">
                <Lock className="w-16 h-16 text-pink-500 mx-auto mb-4 animate-pulse" />
              </div>
              
              <h2 className="font-script text-2xl text-foreground mb-4">
                Un cadeau spécial t'attend...
              </h2>
              
              <p className="font-body text-muted-foreground mb-6">
                Cette surprise est protégée par un code secret.
                Elle sera débloquée le jour de ton anniversaire !
              </p>
              
              {/* Countdown */}
              <div className="bg-rose-blush/20 p-4 rounded-xl mb-6">
                <h3 className="font-script text-lg text-pink-600 mb-2">
                  ⏰ Temps d'attente
                </h3>
                <div className="grid grid-cols-4 gap-2 text-2xl font-mono text-pink-700">
                  <div className="text-center">
                    <div className="font-bold">{timeLeft.days}</div>
                    <div className="text-xs uppercase">Jours</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
                    <div className="text-xs uppercase">Heures</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                    <div className="text-xs uppercase">Minutes</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                    <div className="text-xs uppercase">Secondes</div>
                  </div>
                </div>
              </div>
              
              {/* Code Input */}
              <div className="space-y-4">
                <label className="font-body text-sm text-muted-foreground">
                  Code secret (essais : {attempts}) :
                </label>
                <div className="flex gap-2">
                  <input
                    id="code-input"
                    type="text"
                    value={currentCode}
                    onChange={(e) => setCurrentCode(e.target.value)}
                    placeholder="Entre le code magique..."
                    className="flex-1 px-4 py-3 border border-pink-200 rounded-lg focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                    maxLength={20}
                  />
                  <button
                    onClick={handleUnlockAttempt}
                    className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg hover:from-pink-600 hover:to-rose-600 transition-all"
                  >
                    <Gift className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="mt-6 text-center">
              </p>
              
              <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                <h2 className="font-script text-2xl text-pink-300 mb-4">
                  Pour toi, mon amour infini...
                </h2>
                
                <div className="space-y-4 text-left">
                  <p className="font-body text-white">
                    💝 <span className="font-bold">Ma promesse :</span> T'être rendre heureuse chaque jour de ta vie
                  </p>
                  <p className="font-body text-white">
                    🌹 <span className="font-bold">Mon rêve :</span> Que chaque instant avec toi soit magique
                  </p>
                  <p className="font-body text-white">
                    💕 <span className="font-bold">Ma dévotion :</span> T'aimer plus fort chaque jour qui passe
                  </p>
                  <p className="font-body text-white">
                    🌟 <span className="font-bold">Mon avenir :</span> Construire notre monde ensemble, main dans la main
                  </p>
                </div>
              </div>
              
              <div className="mt-8">
                <p className="font-script text-xl text-pink-300 animate-pulse">
                  Joyeux Anniversaire mon amour éternel ! 🎂💕
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating Hearts */}
        <div className="fixed inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-pink-300 opacity-30 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${6 + Math.random() * 4}s`
              }}
            >
              💕
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

return (
  <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-rose-soft to-background">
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
          <h1 className="font-script text-2xl text-romantic-gradient">🎂 Surprise d'Anniversaire</h1>
          <p className="font-body text-sm text-muted-foreground">
            {isUnlocked ? "Cadeau débloqué !" : "Patience... le meilleur arrive"}
          </p>
        </div>
      </div>
    </header>

    {/* Main Content */}
    <main className="relative z-10 px-6 py-12">
      <div className="max-w-md mx-auto text-center">
        {!isUnlocked ? (
          <div className="glass-romantic p-8 rounded-2xl">
            <div className="mb-8">
              <Lock className="w-16 h-16 text-pink-500 mx-auto mb-4 animate-pulse" />
            </div>
            
            <h2 className="font-script text-2xl text-foreground mb-4">
              Un cadeau spécial t'attend...
            </h2>
            
            <p className="font-body text-muted-foreground mb-6">
              Cette surprise est protégée par un code secret.
              Elle sera débloquée le jour de ton anniversaire !
            </p>
            
            {/* Countdown */}
            <div className="bg-rose-blush/20 p-4 rounded-xl mb-6">
              <h3 className="font-script text-lg text-pink-600 mb-2">
                ⏰ Temps d'attente
              </h3>
              <div className="grid grid-cols-4 gap-2 text-2xl font-mono text-pink-700">
                <div className="text-center">
                  <div className="font-bold">{timeLeft.days}</div>
                  <div className="text-xs uppercase">Jours</div>
                </div>
                <div className="text-center">
                  <div className="font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
                  <div className="text-xs uppercase">Heures</div>
                </div>
                <div className="text-center">
                  <div className="font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                  <div className="text-xs uppercase">Minutes</div>
                </div>
                <div className="text-center">
                  <div className="font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                  <div className="text-xs uppercase">Secondes</div>
                </div>
              </div>
            </div>
            
            {/* Code Input */}
            <div className="space-y-4">
              <label className="font-body text-sm text-muted-foreground">
                Code secret (essais : {attempts}) :
              </label>
              <div className="flex gap-2">
                <input
                  id="code-input"
                  type="text"
                  value={currentCode}
                  onChange={(e) => setCurrentCode(e.target.value)}
                  placeholder="Entre le code magique..."
                  className="flex-1 px-4 py-3 border border-pink-200 rounded-lg focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                  maxLength={20}
                />
                <button
                  onClick={handleUnlockAttempt}
                  className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg hover:from-pink-600 hover:to-rose-600 transition-all"
                >
                  <Gift className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <p className="font-body text-sm text-muted-foreground italic">
                💡 Indice : Le code contient le prénom et l'année...
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <Sparkles className="w-16 h-16 text-pink-500 mx-auto mb-4 animate-spin" />
            <h2 className="font-script text-2xl text-foreground mb-4">
              Chargement de votre surprise...
            </h2>
            <p className="font-body text-muted-foreground">
              Préparation du cadeau spécial en cours...
            </p>
          </div>
        )}
      </div>
    </main>

    <style>
      @keyframes float {
        0%, 100% { transform: translateY(100vh) rotate(0deg); }
        50% { transform: translateY(-100vh) rotate(180deg); }
      }
      
      @keyframes fade-in {
        from { opacity: 0; transform: translateY(20px) scale(0.9); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
      }
      
      .animate-float {
        animation: float linear infinite;
      }
      
      .animate-fade-in {
        animation: fade-in 0.6s ease-out;
      }
      
      .animate-shake {
        animation: shake 0.5s ease-in-out;
      }
      
      .glass-romantic {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
      }
    </style>
  </div>
);

export default SurpriseSection;
