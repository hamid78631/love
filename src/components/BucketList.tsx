import { useState } from 'react';
import './BucketList.css';

interface BucketItem {
  id: number;
  title: string;
  emoji: string;
}

interface BucketListProps {
  onBack: () => void;
}

const BucketList = ({ onBack }: BucketListProps) => {
  const [items] = useState<BucketItem[]>([
    { id: 1, title: 'Manger dans ce resto italien', emoji: '🍝' },
    { id: 2, title: 'Regarder le coucher de soleil ensemble', emoji: '🌅' },
    { id: 3, title: 'Danser sous la pluie', emoji: '🌧️' },
    { id: 4, title: 'Voyager à l\'étranger', emoji: '✈️' },
    { id: 5, title: 'Faire un pique-nique romantique', emoji: '🧺' },
    { id: 6, title: 'Se perdre dans une ville nouvelle', emoji: '🗺️' },
    { id: 7, title: 'Cuisiner ensemble', emoji: '👨‍🍳' },
    { id: 8, title: 'Visiter un musée', emoji: '🎨' },
    { id: 9, title: 'Marcher main dans la main à la plage', emoji: '🏖️' },
    { id: 10, title: 'Te rencontrer à l\'aéroport', emoji: '✈️' },
    { id: 11, title: 'Te présenter à ma famille', emoji: '👨‍👩‍👧‍👦' },
    { id: 12, title: 'Passer une nuit étoilée', emoji: '⭐' },
    { id: 13, title: 'Te dire "je t\'aime" en personne', emoji: '💕' },
    { id: 14, title: 'Te serrer dans mes bras pour de vrai', emoji: '🤗' },
    { id: 15, title: 'Créer des souvenirs ensemble', emoji: '📸' },
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [matched, setMatched] = useState<BucketItem[]>([]);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);

  const sendResults = () => {
    const emailContent = `
Résultats - Nos Futurs Projets 🌈

Vous avez choisi de faire ${matched.length} choses ensemble! 💕

=== PROJETS SÉLECTIONNÉS ===
${matched.map((item, index) => `
${index + 1}. ${item.emoji} ${item.title}
`).join('\n')}

=== PROJETS NON SÉLECTIONNÉS ===
${items.filter(item => !matched.find(m => m.id === item.id)).map((item, index) => `
${index + 1}. ${item.emoji} ${item.title}
`).join('\n')}

Total: ${matched.length}/${items.length} projets sélectionnés

Sent with love 💕
    `.trim();

    const subject = encodeURIComponent('Résultats - Nos Futurs Projets 🌈');
    const body = encodeURIComponent(emailContent);
    const mailtoUrl = `mailto:h.mamoudou@mundiapolis.ma?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;
  };

  const handleSwipe = (direction: 'left' | 'right') => {
    setSwipeDirection(direction);

    setTimeout(() => {
      if (direction === 'right') {
        setMatched([...matched, items[currentIndex]]);
      }

      if (currentIndex < items.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setSwipeDirection(null);
      } else {
        // Fin du quiz - passer directement aux résultats
        setTimeout(() => {
          setSwipeDirection(null);
        }, 500);
      }
    }, 300);
  };

  const currentItem = items[currentIndex];
  const isComplete = currentIndex >= items.length - 1;

  return (
    <div className="bucket-section">
      <button className="back-button" onClick={onBack}>
        ← Retour
      </button>

      <h1 className="bucket-title">Nos Futurs Projets 🌈</h1>

      {!isComplete ? (
        <div className="bucket-container">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${((currentIndex + 1) / items.length) * 100}%` }}
            ></div>
          </div>

          <div className="card-stack">
            <div
              className={`card ${swipeDirection === 'left' ? 'swipe-left' : ''} ${swipeDirection === 'right' ? 'swipe-right' : ''}`}
            >
              <div className="card-emoji">{currentItem.emoji}</div>
              <div className="card-title">{currentItem.title}</div>
            </div>
          </div>

          <div className="swipe-buttons">
            <button className="swipe-btn swipe-no" onClick={() => handleSwipe('left')}>
              ✗ Non
            </button>
            <button className="swipe-btn swipe-yes" onClick={() => handleSwipe('right')}>
              ✓ Oui
            </button>
          </div>

          <p className="card-counter">
            {currentIndex + 1} / {items.length}
          </p>
        </div>
      ) : (
        <div className="results-container">
          <h2 className="results-title">Résultats 💕</h2>
          <p className="results-count">Vous voulez faire {matched.length} choses ensemble!</p>

          <div className="matched-list">
            {matched.map((item) => (
              <div key={item.id} className="matched-item">
                <span className="matched-emoji">{item.emoji}</span>
                <span className="matched-title">{item.title}</span>
              </div>
            ))}
          </div>

          <div className="celebration">
            <p>C'est magnifique! Vous avez tellement à explorer ensemble! 🌟</p>
          </div>

          <div className="action-buttons">
            <button className="send-email-btn" onClick={sendResults}>
              📧 Envoyer les réponses
            </button>
            <button className="restart-btn" onClick={() => window.location.reload()}>
              Recommencer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BucketList;
