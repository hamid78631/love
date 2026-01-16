import { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import PetalsBackground from './PetalsBackground';

interface Letter {
  id: number;
  title: string;
  emoji: string;
  content: string;
}

interface LettersSectionProps {
  onBack: () => void;
  partnerName: string;
}

const letters: Letter[] = [
  {
    id: 1,
    emoji: '💌',
    title: 'À celle qui a volé mon cœur',
    content: `Mon amour,

Si tu lis ces mots, c'est que tu as ouvert la porte de mon cœur. Et je veux que tu saches que cette porte t'appartient désormais, pour toujours.

Tu as volé mon cœur sans même essayer. Un regard, un sourire, et j'étais perdu dans la plus belle des destinations. Perdu en toi.

Chaque jour, je me réveille en pensant à toi. Tu es ma première pensée, mon rêve éveillé, ma raison de sourire même dans les moments difficiles.

Je ne sais pas comment j'ai fait pour vivre avant toi. Maintenant que tu es là, je ne peux plus imaginer un monde sans ton existence.

Avec tout mon amour,
Ton cœur qui t'appartient 💕`,
  },
  {
    id: 2,
    emoji: '🌹',
    title: 'Pourquoi tes imperfections sont parfaites',
    content: `Ma rose,

Tu me parles parfois de tes "défauts". Tu ne vois pas ce que je vois.

Là où tu vois des faiblesses, je vois de la sensibilité. Là où tu vois des erreurs, je vois de l'humanité. Chaque "imperfection" que tu critiques est une facette de toi que j'adore.

Tes moments de doute ? Ils me montrent ton cœur tendre. Ta peur de ne pas être assez ? Elle me prouve à quel point tu veux bien faire.

Tu es parfaite dans ton imperfection. Et c'est cette version authentique de toi que j'aime follement.

Ne change jamais, mon amour. Tu es exactement ce dont le monde — et mon cœur — avaient besoin.

Éternellement à toi,
Celui qui voit ta vraie beauté 🌹`,
  },
  {
    id: 3,
    emoji: '🌙',
    title: 'Les nuits où je rêve de toi',
    content: `Mon étoile,

La nuit tombe, et tu envahis mes pensées. La distance entre nous disparaît quand je ferme les yeux.

Dans mes rêves, je peux te prendre dans mes bras. Je peux sentir ton parfum, entendre ton rire, voir cette lumière dans tes yeux.

Chaque nuit est une promesse silencieuse : un jour, ces rêves deviendront réalité. Un jour, je n'aurai plus à fermer les yeux pour te sentir près de moi.

En attendant, je compte les étoiles en pensant à toi. Et je sais que quelque part, sous ce même ciel, tu existes. Et ça suffit à rendre mes nuits magiques.

Jusqu'à ce que nous soyons réunis,
Ton rêveur d'amour 🌙`,
  },
  {
    id: 4,
    emoji: '✨',
    title: 'Ce que je vois quand je te regarde',
    content: `Mon trésor,

Quand je te regarde, je ne vois pas juste une belle femme. Je vois tellement plus.

Je vois la force que tu as traversée pour être là aujourd'hui. Je vois la tendresse avec laquelle tu traites les autres. Je vois l'intelligence qui brille dans tes yeux. Je vois la passion avec laquelle tu vis.

Je vois la femme que tu es devenue, et celle que tu deviens chaque jour. Je vois mes matins, mes soirs, et tous les moments entre les deux.

Quand je te regarde, je vois mon avenir. Et il n'a jamais été aussi beau.

Ébloui par toi,
Celui qui ne cesse de te regarder ✨`,
  },
  {
    id: 5,
    emoji: '💕',
    title: 'Ma promesse éternelle',
    content: `Mon âme sœur,

Je veux te faire une promesse. Pas celle qu'on fait à la légère, mais celle qui vient du plus profond de mon être.

Je te promets d'être là. Dans les jours de soleil comme dans les tempêtes. Dans les rires comme dans les larmes. Dans les victoires comme dans les épreuves.

Je te promets de t'aimer — pas parfaitement, car je suis humain — mais sincèrement, passionnément, et éternellement.

Je te promets de ne jamais cesser de te choisir. Chaque jour, chaque moment, ce sera toujours toi.

Cette promesse est gravée dans mon cœur. Et elle y restera pour toujours.

Avec tout ce que je suis,
Ton promis 💕`,
  },
  {
    id: 6,
    emoji: '✨',
    title: 'La femme que tu es grâce à toi',
    content: `Ma belle,

Tu ne le réalises peut-être pas, mais tu as accompli tellement de choses. Tu as surmonté tant d'obstacles. Tu es devenue cette femme incroyable que j'admire chaque jour.

Et le plus beau ? C'est que tu l'as fait par toi-même. Ta force, ta résilience, ta douceur — tout cela vient de toi.

Je suis juste là pour te rappeler ce que tu es déjà. Pour te montrer le reflet que tu mérites de voir. Pour t'encourager à continuer de briller.

Tu n'as besoin de personne pour être extraordinaire. Tu l'es déjà.

Admiratif à jamais,
Celui qui croit en toi ✨`,
  },
  {
    id: 7,
    emoji: '🌸',
    title: 'En attendant juillet',
    content: `Mon espoir,

Juillet approche. Et avec lui, le moment où la distance ne sera plus qu'un souvenir.

Je compte les jours, les heures, les minutes. Chaque seconde qui passe nous rapproche de ce moment où je pourrai enfin te serrer dans mes bras.

Je rêve de ce premier regard en vrai. De ce premier contact. De cette première nuit où nous nous endormirons côte à côte, sans avoir à raccrocher.

L'attente est longue, parfois douloureuse. Mais elle en vaut tellement la peine. Car au bout de cette attente, il y a toi.

Et pour toi, j'attendrais l'éternité.

Impatient et amoureux,
Celui qui compte les jours 🌸`,
  },
];

const LettersSection = ({ onBack, partnerName }: LettersSectionProps) => {
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenLetter = (letter: Letter) => {
    setIsOpening(true);
    setTimeout(() => {
      setSelectedLetter(letter);
      setIsOpening(false);
    }, 800);
  };

  const handleCloseLetter = () => {
    setSelectedLetter(null);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-rose-soft via-background to-rose-blush">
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
            <h1 className="font-script text-2xl text-romantic-gradient">Lettres d'Amour</h1>
            <p className="font-body text-sm text-muted-foreground">Mots doux pour toi, {partnerName}</p>
          </div>
        </div>
      </header>

      {/* Letters Grid */}
      <main className="relative z-10 px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-lg mx-auto">
          {letters.map((letter, index) => (
            <button
              key={letter.id}
              onClick={() => handleOpenLetter(letter)}
              className={`group relative opacity-0 animate-bloom`}
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
            >
              {/* Envelope */}
              <div className="aspect-square bg-gradient-to-br from-peach-romantic to-rose-gold rounded-2xl shadow-romantic p-4 flex flex-col items-center justify-center gap-2 transition-all duration-500 group-hover:scale-105 group-hover:shadow-glow border-2 border-rose-blush/50">
                {/* Seal */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-rose-deep flex items-center justify-center shadow-lg">
                  <span className="text-lg">{letter.emoji}</span>
                </div>
                
                {/* Title */}
                <p className="font-body text-xs text-center text-foreground/80 leading-tight mt-2">
                  {letter.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Opening Animation Overlay */}
      {isOpening && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="text-center animate-pulse">
            <span className="text-6xl">💌</span>
            <p className="font-script text-xl text-primary mt-4">Ouverture...</p>
          </div>
        </div>
      )}

      {/* Letter Modal */}
      {selectedLetter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md animate-fade-in-up">
          <div className="relative w-full max-w-md max-h-[85vh] overflow-y-auto">
            {/* Close button */}
            <button
              onClick={handleCloseLetter}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-card/80 shadow-petal hover:scale-110 transition-transform"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>

            {/* Letter content */}
            <div className="romantic-card" style={{ background: 'linear-gradient(180deg, hsl(35 100% 97%), hsl(350 60% 97%))' }}>
              {/* Decorative corners */}
              <div className="absolute top-2 left-2 text-2xl opacity-30">🌸</div>
              <div className="absolute top-2 right-2 text-2xl opacity-30">🌸</div>
              <div className="absolute bottom-2 left-2 text-2xl opacity-30">🌸</div>
              <div className="absolute bottom-2 right-2 text-2xl opacity-30">🌸</div>

              {/* Header */}
              <div className="text-center mb-6 pt-4">
                <span className="text-4xl mb-2 block">{selectedLetter.emoji}</span>
                <h2 className="font-script text-2xl text-primary">
                  {selectedLetter.title}
                </h2>
              </div>

              {/* Letter text */}
              <div className="font-serif text-base leading-relaxed text-foreground whitespace-pre-line px-2">
                {selectedLetter.content}
              </div>

              {/* Signature decoration */}
              <div className="text-center mt-8 mb-4">
                <span className="text-3xl">💕🌹💕</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LettersSection;
