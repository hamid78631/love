import { useState } from 'react';
import './KissBox.css';

interface KissBoxProps {
  onBack: () => void;
}

const KissBox = ({ onBack }: KissBoxProps) => {
  const [isPressed, setIsPressed] = useState(false);
  const [pressTime, setPressTime] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const startPress = () => {
    setIsPressed(true);
    setPressTime(0);
  };

  const handlePressProgress = () => {
    if (isPressed) {
      setPressTime((prev) => {
        const newTime = prev + 0.1;
        if (newTime >= 5) {
          setRevealed(true);
          setIsPressed(false);
          triggerHearts();
          return 5;
        }
        return newTime;
      });
    }
  };

  const triggerHearts = () => {
    const newHearts = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));
    setHearts(newHearts);

    setTimeout(() => setHearts([]), 2000);
  };

  const endPress = () => {
    if (pressTime < 5) {
      setIsPressed(false);
      setPressTime(0);
    }
  };

  return (
    <div className="kiss-section">
      <button className="back-button" onClick={onBack}>
        ← Retour
      </button>

      <h1 className="kiss-title">La Boîte à Bisous 💋</h1>

      <div className="kiss-container">
        <p className="kiss-instruction">Appuie et maintiens pour me donner un bisou</p>

        <div className="kiss-box-wrapper">
          <div
            className={`kiss-heart ${isPressed ? 'pressed' : ''}`}
            onMouseDown={startPress}
            onMouseUp={endPress}
            onMouseLeave={endPress}
            onTouchStart={startPress}
            onTouchEnd={endPress}
          >
            💖
          </div>

          {/* Progress ring */}
          {isPressed && (
            <svg className="progress-ring" width="200" height="200">
              <circle
                className="progress-ring-circle"
                cx="100"
                cy="100"
                r="90"
                style={{
                  strokeDashoffset: 565.48 - (pressTime / 5) * 565.48,
                }}
              />
            </svg>
          )}

          {/* Intensity indicator */}
          {isPressed && (
            <div className="intensity-bar">
              <div
                className="intensity-fill"
                style={{ width: `${(pressTime / 5) * 100}%` }}
              ></div>
            </div>
          )}
        </div>

        {/* Falling hearts animation */}
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="falling-heart"
            style={{
              left: `${heart.x}%`,
              animation: `fall 2s ease-in forwards`,
              animationDelay: `${heart.id * 0.1}s`,
            }}
          >
            ❤️
          </div>
        ))}

        {/* Revealed message */}
        {revealed && (
          <div className="revealed-message">
            <div className="message-box">
              <h2>Message Secret 💕</h2>
              <p>Je pense à toi chaque instant du jour...</p>
              <p>Tu es ma plus belle raison de sourire</p>
              <p className="signature">Avec tout mon amour ❤️</p>
            </div>
          </div>
        )}

        {/* Reset button */}
        {revealed && (
          <button
            className="reset-btn"
            onClick={() => {
              setRevealed(false);
              setPressTime(0);
            }}
          >
            Nouveau bisou
          </button>
        )}
      </div>
    </div>
  );
};

export default KissBox;
