import { useState, useEffect } from 'react';
import { ArrowLeft, Heart, Sparkles } from 'lucide-react';
import PetalsBackground from './PetalsBackground';

interface ReasonsSectionProps {
  onBack: () => void;
  partnerName: string;
}

const reasons = [
  "Ton sourire qui illumine mes journées",
  "La façon dont tu dis mon prénom",
  "Tes yeux dans lesquels je me perds",
  "Ta douceur même quand tu es blessée",
  "Comment tu te soucies des autres",
  "Ton rire contagieux",
  "Ta force cachée derrière ta tendresse",
  "Les messages que tu m'envoies le matin",
  "Ta façon de voir le beau partout",
  "Comment tu me rends meilleur",
  "Tes petits moments de timidité",
  "Ta passion quand tu parles de tes rêves",
  "Les audios où j'entends ta voix",
  "Ta capacité à pardonner",
  "Comment tu me fais sentir spécial",
  "Ton intelligence qui me surprend",
  "Les silences confortables avec toi",
  "Ta manière de danser quand tu es heureuse",
  "Tes fossettes quand tu souris vraiment",
  "Comment tu te blottis dans mes mots",
  "Ta vulnérabilité que tu me confies",
  "Les efforts que tu fais pour nous",
  "Ta façon de croire en moi",
  "Comment tu me manques quand on ne parle pas",
  "Tes petites attentions",
  "Ta patience avec mes défauts",
  "Les rêves qu'on partage",
  "Comment tu me comprends sans mots",
  "Ta beauté naturelle que tu ne vois pas",
  "L'espoir que tu mets dans notre avenir",
  "Tes inquiétudes qui montrent que tu m'aimes",
  "Ta façon unique de m'aimer",
  "Comment tu me rappelles l'essentiel",
  "Tes petits surnoms affectueux",
  "La confiance que tu me donnes",
  "Comment tu célèbres mes victoires",
  "Ta présence même à distance",
  "Les promesses qu'on se fait",
  "Ta voix qui me calme",
  "Comment tu m'inspires chaque jour",
  "Ton courage face aux difficultés",
  "Les projets qu'on imagine ensemble",
  "Ta façon de me réconforter",
  "Comment tu es devenue ma maison",
  "Chaque détail qui fait de toi, toi",
  "Le simple fait que tu existes",
  "Que tu aies choisi de m'aimer",
  "Comment tu me donnes envie d'avancer",
  "Parce que tu es ma personne",
  "Parce que c'est toi, tout simplement 💕"
];

const ReasonsSection = ({ onBack, partnerName }: ReasonsSectionProps) => {
  const [visibleCount, setVisibleCount] = useState(10);
  const [likedReasons, setLikedReasons] = useState<Set<number>>(new Set());

  const handleShowMore = () => {
    setVisibleCount(prev => Math.min(prev + 10, reasons.length));
  };

  const handleLike = (index: number) => {
    setLikedReasons(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-lavender-soft via-background to-rose-soft">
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
            <h1 className="font-script text-2xl text-romantic-gradient">Pourquoi je t'aime</h1>
            <p className="font-body text-sm text-muted-foreground">{reasons.length} raisons et plus encore...</p>
          </div>
        </div>
      </header>

      {/* Reasons List */}
      <main className="relative z-10 px-6 py-8">
        <div className="max-w-md mx-auto space-y-4">
          {reasons.slice(0, visibleCount).map((reason, index) => (
            <div
              key={index}
              className="opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${(index % 10) * 100}ms`, animationFillMode: 'forwards' }}
            >
              <button
                onClick={() => handleLike(index)}
                className="w-full text-left group"
              >
                <div className={`romantic-card transition-all duration-300 ${
                  likedReasons.has(index) 
                    ? 'bg-gradient-to-r from-primary/20 to-rose-petal/20 border-primary/50' 
                    : 'hover:scale-[1.02]'
                }`}>
                  <div className="flex items-start gap-4">
                    {/* Number flower */}
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-rose-petal flex items-center justify-center shadow-romantic">
                      <span className="font-body text-sm font-bold text-primary-foreground">
                        {index + 1}
                      </span>
                    </div>
                    
                    {/* Reason text */}
                    <div className="flex-1">
                      <p className="font-body text-foreground leading-relaxed">
                        {reason}
                      </p>
                    </div>

                    {/* Heart */}
                    <Heart 
                      className={`w-5 h-5 transition-all duration-300 ${
                        likedReasons.has(index) 
                          ? 'text-primary fill-primary scale-110' 
                          : 'text-muted-foreground group-hover:text-primary'
                      }`}
                    />
                  </div>
                </div>
              </button>
            </div>
          ))}

          {/* Show more button */}
          {visibleCount < reasons.length && (
            <div className="text-center pt-6">
              <button
                onClick={handleShowMore}
                className="romantic-button inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Révéler 10 raisons de plus</span>
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Completion message */}
          {visibleCount >= reasons.length && (
            <div className="text-center pt-8 pb-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}>
              <div className="text-6xl mb-4">💐</div>
              <p className="font-script text-2xl text-primary mb-2">
                {reasons.length} raisons...
              </p>
              <p className="font-serif text-lg text-muted-foreground italic">
                Et chaque jour, j'en découvre de nouvelles, {partnerName}
              </p>
              <p className="font-body text-sm text-foreground/70 mt-4">
                Tu as aimé {likedReasons.size} raisons 💕
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ReasonsSection;
