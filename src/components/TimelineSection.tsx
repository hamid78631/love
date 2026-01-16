import { ArrowLeft, Heart } from 'lucide-react';
import PetalsBackground from './PetalsBackground';

interface TimelineEvent {
  id: number;
  emoji: string;
  title: string;
  description: string;
  date?: string;
}

interface TimelineSectionProps {
  onBack: () => void;
  partnerName: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    id: 1,
    emoji: '💫',
    title: 'Le jour où nos chemins se sont croisés',
    description: 'Ce moment magique où tout a commencé... Grâce à une amie, nos mondes se sont touchés malgré la distance, et mon cœur a su que c\'était toi.',
  },
  {
    id: 2,
    emoji: '💬',
    title: 'Notre premier "je t\'aime"',
    description: 'Ces trois mots qui ont changé nos vies pour toujours. Je les ressens encore plus fort chaque jour.',
  },
  {
    id: 3,
    emoji: '🌙',
    title: 'Les nuits où l\'on parle jusqu\'à l\'aube',
    description: 'Ces conversations infinies, ces silences confortables, cette connexion qui défie le temps.',
  },
  {
    id: 4,
    emoji: '📱',
    title: 'Notre premier appel de 5 heures',
    description: 'Quand raccrocher semblait impossible, parce que chaque seconde avec toi est précieuse.',
  },
  {
    id: 5,
    emoji: '💕',
    title: 'Quand j\'ai su que c\'était toi',
    description: 'Ce moment de certitude absolue. Tu es la personne que j\'attendais depuis toujours.',
  },
  {
    id: 6,
    emoji: '🌹',
    title: 'Le jour où tu m\'as dit que je comptais',
    description: 'Tes mots ont réchauffé mon âme. Je savais que notre amour était réel et profond.',
  },
  {
    id: 7,
    emoji: '✈️',
    title: 'Quand on a commencé à rêver de juillet',
    description: 'Le jour où notre rêve de se retrouver est devenu un projet, une promesse, une réalité en devenir.',
  },
  {
    id: 8,
    emoji: '🎂',
    title: 'Aujourd\'hui — Ton Anniversaire',
    description: 'Le jour où le monde a reçu le plus beau cadeau : toi. Et moi, j\'ai la chance de t\'aimer.',
  },
];

const TimelineSection = ({ onBack, partnerName }: TimelineSectionProps) => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-rose-soft via-background to-peach-romantic">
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
            <h1 className="font-script text-2xl text-romantic-gradient">Notre Histoire</h1>
            <p className="font-body text-sm text-muted-foreground">Un chemin de roses vers toi</p>
          </div>
        </div>
      </header>

      {/* Timeline */}
      <main className="relative z-10 px-6 py-8">
        <div className="max-w-md mx-auto">
          {/* Central line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary/60 to-primary/20 -translate-x-1/2" />

          {timelineEvents.map((event, index) => (
            <div
              key={event.id}
              className="relative mb-12 last:mb-0 opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'forwards' }}
            >
              {/* Rose marker */}
              <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-rose-petal flex items-center justify-center shadow-romantic animate-pulse-glow">
                  <span className="text-2xl">{event.emoji}</span>
                </div>
              </div>

              {/* Content card - alternating sides on larger screens */}
              <div className={`pt-10 ${index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2'}`}>
                <div className="romantic-card hover:scale-[1.02] transition-transform duration-300">
                  <h3 className="font-serif text-lg md:text-xl text-foreground mb-2">
                    {event.title}
                  </h3>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                  {event.date && (
                    <p className="font-body text-sm text-primary mt-3">
                      {event.date}
                    </p>
                  )}
                  
                  {/* Heart button */}
                  <button className="mt-4 flex items-center gap-2 text-primary/70 hover:text-primary transition-colors group">
                    <Heart className="w-4 h-4 group-hover:fill-primary transition-all" />
                    <span className="font-body text-sm">Garder ce moment</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Final message */}
        <div className="text-center mt-16 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '1.5s', animationFillMode: 'forwards' }}>
          <p className="font-script text-2xl text-primary mb-2">
            Notre histoire continue...
          </p>
          <p className="font-body text-muted-foreground">
            Et les plus beaux chapitres restent à écrire, {partnerName} 💕
          </p>
        </div>
      </main>
    </div>
  );
};

export default TimelineSection;
