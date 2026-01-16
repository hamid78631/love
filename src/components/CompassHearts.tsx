import { useState, useEffect } from 'react';
import './CompassHearts.css';

interface CompassHeartsProps {
  onBack: () => void;
}

const CompassHearts = ({ onBack }: CompassHeartsProps) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [thinking, setThinking] = useState(false);

  // Date de la prochaine rencontre (1er juillet 2026)
  const nextMeetingDate = new Date('2026-07-01T00:00:00').getTime();
  const distance = 1417; // km Montreal à ta ville

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const timeRemaining = nextMeetingDate - now;

      if (timeRemaining > 0) {
        setTimeLeft({
          days: Math.floor(timeRemaining / (1000 * 60 * 60 * 24)),
          hours: Math.floor((timeRemaining / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((timeRemaining / 1000 / 60) % 60),
          seconds: Math.floor((timeRemaining / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [nextMeetingDate]);

  const handleThinking = () => {
    setThinking(true);
    setTimeout(() => setThinking(false), 2000);
  };

  return (
    <div className="compass-section">
      <button className="back-button" onClick={onBack}>
        ← Retour
      </button>

      <div className="compass-container">
        <h1 className="compass-title">La Boussole des Cœurs 💕</h1>

        {/* Distance visualization */}
        <div className="distance-visual">
          <div className="city city-left">
            <div className="city-icon">🏠</div>
            <span className="city-label-simple">Moi</span>
          </div>
          <div className="distance-line">
            <div className="distance-value">{distance} km</div>
          </div>
          <div className="city city-right">
            <div className="city-icon">🏠</div>
            <span className="city-label-simple">Toi</span>
          </div>
        </div>

        {/* Countdown */}
        <div className="countdown-box">
          <p className="countdown-label">Temps avant notre rencontre:</p>
          <div className="countdown-grid">
            <div className="countdown-item">
              <div className="countdown-number">{timeLeft.days}</div>
              <div className="countdown-label-small">Jours</div>
            </div>
            <div className="countdown-separator">:</div>
            <div className="countdown-item">
              <div className="countdown-number">{String(timeLeft.hours).padStart(2, '0')}</div>
              <div className="countdown-label-small">Heures</div>
            </div>
            <div className="countdown-separator">:</div>
            <div className="countdown-item">
              <div className="countdown-number">{String(timeLeft.minutes).padStart(2, '0')}</div>
              <div className="countdown-label-small">Minutes</div>
            </div>
            <div className="countdown-separator">:</div>
            <div className="countdown-item">
              <div className="countdown-number">{String(timeLeft.seconds).padStart(2, '0')}</div>
              <div className="countdown-label-small">Secondes</div>
            </div>
          </div>
        </div>

        {/* Thinking button */}
        <button
          className={`thinking-button ${thinking ? 'active' : ''}`}
          onClick={handleThinking}
        >
          {thinking ? '💭 Je pense à toi...' : '💭 Je pense à toi'}
        </button>

        {thinking && (
          <div className="thinking-animation">
            <div className="heart-float">❤️</div>
            <div className="heart-float">💕</div>
            <div className="heart-float">💖</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompassHearts;
