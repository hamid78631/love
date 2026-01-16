import { useState } from 'react';
import { ArrowLeft, Heart, MessageCircle, Send, Sparkles } from 'lucide-react';
import PetalsBackground from './PetalsBackground';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'partner';
  timestamp: Date;
}

interface VirtualLoveSectionProps {
  onBack: () => void;
  partnerName: string;
}

const VirtualLoveSection = ({ onBack, partnerName }: VirtualLoveSectionProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: `Coucou ${partnerName} 💕`,
      sender: 'partner',
      timestamp: new Date(Date.now() - 3600000)
    },
    {
      id: 2,
      text: "Je voulais juste te dire que tu me manques terriblement aujourd'hui...",
      sender: 'partner',
      timestamp: new Date(Date.now() - 3000000)
    },
    {
      id: 3,
      text: "Chaque moment sans toi semble une éternité...",
      sender: 'partner',
      timestamp: new Date(Date.now() - 2400000)
    },
    {
      id: 4,
      text: "Tu occupes toutes mes pensées, même dans mes rêves 💫",
      sender: 'partner',
      timestamp: new Date(Date.now() - 1800000)
    },
    {
      id: 5,
      text: "J'ai hâte de juillet pour enfin te serrer dans mes bras 🤗",
      sender: 'partner',
      timestamp: new Date(Date.now() - 1200000)
    },
    {
      id: 6,
      text: "Savais-tu que tu es la première chose à laquelle je pense en me réveillant ?",
      sender: 'partner',
      timestamp: new Date(Date.now() - 600000)
    }
  ]);
  
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const getSmartResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Réponses aux questions directes
    if (message.includes('quoi') || message.includes('comment') || message.includes('pourquoi')) {
      if (message.includes('manque')) {
        return "Toi aussi tu me manques plus que tout au monde mon cœur 💕";
      }
      if (message.includes('aime')) {
        return "Moi aussi je t'aime plus que les mots ne peuvent le dire 💖";
      }
      if (message.includes('pense')) {
        return "Je pense à toi chaque seconde de chaque jour, tu es mon obsession 💫";
      }
      if (message.includes('fais')) {
        return "Moi je suis juste là, à t'aimer de toutes mes forces 🌹";
      }
      if (message.includes('veux')) {
        return "Je veux juste être avec toi pour le reste de ma vie 🤗";
      }
    }
    
    // Réponses aux expressions de sentiments
    if (message.includes('bonjour') || message.includes('salut') || message.includes('coucou')) {
      const greetings = [
        `Bonjour mon amour ${partnerName} 💕`,
        "Coucou toi ! Ta voix dans ma tête aujourd'hui...",
        "Salut mon trésor, j'espère que tu vas bien 💖",
        `Bonjour mon soleil, comment vas-tu aujourd'hui ? ☀️`
      ];
      return greetings[Math.floor(Math.random() * greetings.length)];
    }
    
    if (message.includes('bonne nuit') || message.includes('bonne soirée') || message.includes('dors')) {
      const nightMessages = [
        "Fais de beaux rêves de nous mon amour 🌙",
        "Dors bien, je veille sur ton cœur 💕",
        "Bonne nuit mon trésor, à demain 💫",
        "Que les étoiles te gardent jusqu'à demain ⭐"
      ];
      return nightMessages[Math.floor(Math.random() * nightMessages.length)];
    }
    
    // Réponses aux mentions de juillet/retrouvailles
    if (message.includes('juillet') || message.includes('retrouvailles') || message.includes('attends')) {
      const julyMessages = [
        "Moi aussi je compte les jours jusqu'à juillet ! Chaque jour qui passe me rapproche de toi 🗓️",
        "Juillet sera le plus beau mois de ma vie, je te reverrai enfin ! 🌹",
        "J'ai déjà marqué tous les jours sur mon calendrier 💕",
        "Plus que 6 mois à t'embrasser pour de vrai, j'ai hâte ! 🤗"
      ];
      return julyMessages[Math.floor(Math.random() * julyMessages.length)];
    }
    
    // Réponses romantiques générales
    const romanticResponses = [
      "Distance ou pas, mon cœur t'appartient déjà depuis toujours 💕",
      "Tu es la plus belle chose qui me soit arrivée dans cette vie 🌹",
      "Chaque mot de toi fait battre mon cœur plus fort 💓",
      "Je ne peux pas imaginer ma vie sans toi à mes côtés 🤗",
      "Tu es mon rêve éveillé, ma raison de vivre chaque jour 💫",
      "Si l'amour était une personne, ce serait toi sans aucun doute 💖",
      "Même à distance, tu es plus proche que quiconque 💕",
      "Je t'aime plus aujourd'hui qu'hier et moins que demain 💕",
      "Tu es ma maison, mon refuge, mon tout 🏠💕"
    ];
    
    return romanticResponses[Math.floor(Math.random() * romanticResponses.length)];
  };

  const handleQuickMessage = (message: string) => {
    setNewMessage(message);
    handleSendMessage();
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const userMessage: Message = {
        id: messages.length + 1,
        text: newMessage,
        sender: 'user',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, userMessage]);
      setNewMessage('');
      
      // Simuler une réponse intelligente après un délai
      setIsTyping(true);
      setTimeout(() => {
        const partnerResponse: Message = {
          id: messages.length + 2,
          text: getSmartResponse(newMessage),
          sender: 'partner',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, partnerResponse]);
        setIsTyping(false);
      }, 1500 + Math.random() * 1000); // Délai variable entre 1.5 et 2.5 secondes
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-pink-50 via-rose-50 to-peach-50">
      <PetalsBackground />
      
      {/* Header */}
      <header className="sticky top-0 z-20 backdrop-blur-md bg-white/80 border-b border-pink-200">
        <div className="flex items-center gap-4 px-4 py-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-full bg-pink-100 hover:bg-pink-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-pink-600" />
          </button>
          <div>
            <h1 className="font-serif text-2xl text-pink-600">Mon Amour Virtuel</h1>
            <p className="font-sans text-sm text-pink-400">Un espace pour nos cœurs qui s'aiment à distance</p>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <main className="flex-1 px-4 py-4 overflow-y-auto pb-32">
        <div className="max-w-2xl mx-auto">
          {/* Messages */}
          <div className="space-y-4 mb-20">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                      : 'bg-white text-gray-800 shadow-lg border border-pink-100'
                  }`}
                >
                  <p className="font-sans text-sm leading-relaxed">
                    {message.text}
                  </p>
                  <p className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-pink-100' : 'text-gray-400'
                  }`}>
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-white text-gray-800 shadow-lg border border-pink-100 px-4 py-3 rounded-2xl">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Message Input */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-pink-200 p-2">
        <div className="max-w-2xl mx-auto">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Écris ton message d'amour..."
                className="w-full px-3 py-2 pr-10 border border-pink-200 rounded-full focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition-all text-sm"
                disabled={isTyping}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <Heart className="w-4 h-4 text-pink-400 animate-pulse" />
              </div>
            </div>
            
            <button
                onClick={handleSendMessage}
                disabled={!newMessage.trim() || isTyping}
                className="p-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full hover:from-pink-600 hover:to-rose-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
          </div>
          
          {/* Quick Actions */}
          <div className="flex gap-1 mt-2 justify-center flex-wrap">
            <button 
              onClick={() => handleQuickMessage("Je t'aime plus que tout au monde 💕")}
              className="px-2 py-1 bg-pink-100 text-pink-600 rounded-full text-xs hover:bg-pink-200 transition-colors"
            >
              💕 Je t'aime
            </button>
            <button 
              onClick={() => handleQuickMessage("Tu me manques terriblement 🤗")}
              className="px-2 py-1 bg-pink-100 text-pink-600 rounded-full text-xs hover:bg-pink-200 transition-colors"
            >
              🤗 Tu me manques
            </button>
            <button 
              onClick={() => handleQuickMessage("Je pense à toi en ce moment même 💫")}
              className="px-2 py-1 bg-pink-100 text-pink-600 rounded-full text-xs hover:bg-pink-200 transition-colors"
            >
              💫 Pense à toi
            </button>
            <button 
              onClick={() => handleQuickMessage("J'ai tellement hâte de juillet ! 🌹")}
              className="px-2 py-1 bg-pink-100 text-pink-600 rounded-full text-xs hover:bg-pink-200 transition-colors"
            >
              🌹 Hâte de juillet
            </button>
            <button 
              onClick={() => handleQuickMessage("Fais de beaux rêves mon amour 🌙")}
              className="px-2 py-1 bg-pink-100 text-pink-600 rounded-full text-xs hover:bg-pink-200 transition-colors"
            >
              🌙 Bonne nuit
            </button>
            <button 
              onClick={() => handleQuickMessage("Passe une magnifique journée mon soleil ☀️")}
              className="px-2 py-1 bg-pink-100 text-pink-600 rounded-full text-xs hover:bg-pink-200 transition-colors"
            >
              ☀️ Bonne journée
            </button>
            <button 
              onClick={() => handleQuickMessage("J'ai fait de beaux rêves de toi cette nuit 🤗")}
              className="px-2 py-1 bg-pink-100 text-pink-600 rounded-full text-xs hover:bg-pink-200 transition-colors"
            >
              🤗 Rêve de toi
            </button>
            <button 
              onClick={() => handleQuickMessage("Tu es absolument parfaite à mes yeux 💖")}
              className="px-2 py-1 bg-pink-100 text-pink-600 rounded-full text-xs hover:bg-pink-200 transition-colors"
            >
              💖 Tu es parfait(e)
            </button>
            <button 
              onClick={() => handleQuickMessage("J'ai une surprise pour toi... 💌")}
              className="px-2 py-1 bg-pink-100 text-pink-600 rounded-full text-xs hover:bg-pink-200 transition-colors"
            >
              💌 Une surprise pour toi
            </button>
          </div>
        </div>
      </div>

      {/* Floating Hearts */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300 opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 2}s`,
              animationDuration: `${8 + Math.random() * 4}s`
            }}
          >
            💕
          </div>
        ))}
      </div>
    </div>
  );
};

export default VirtualLoveSection;
