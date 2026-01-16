import { useState } from 'react';
import './RomanticGamesSection.css';
import CompassHearts from './CompassHearts';
import BucketList from './BucketList';
import VirtualDate from './VirtualDate';
import DistanceQuiz from './DistanceQuiz';

interface RomanticGamesSectionProps {
  onBack: () => void;
}

const RomanticGamesSection = ({ onBack }: RomanticGamesSectionProps) => {
  const [activeGame, setActiveGame] = useState<'menu' | 'compass' | 'bucket' | 'vdate' | 'quiz'>('menu');

  if (activeGame === 'compass') {
    return <CompassHearts onBack={() => setActiveGame('menu')} />;
  }

  if (activeGame === 'bucket') {
    return <BucketList onBack={() => setActiveGame('menu')} />;
  }

  if (activeGame === 'vdate') {
    return <VirtualDate onBack={() => setActiveGame('menu')} />;
  }

  if (activeGame === 'quiz') {
    return <DistanceQuiz onBack={() => setActiveGame('menu')} />;
  }

  return (
    <div className="games-section">
      <button className="back-button" onClick={onBack}>
        ← Retour
      </button>
      <h1 className="games-title">Amuse toi bien mon amour</h1>

      <div className="games-menu">
        <button
          className="game-button"
          onClick={() => setActiveGame('compass')}
        >
          <div className="game-icon">🧭</div>
          <div className="game-name">Boussole des Cœurs</div>
          <div className="game-desc">Compte à rebours jusqu'à vos retrouvailles</div>
        </button>

        <button
          className="game-button"
          onClick={() => setActiveGame('bucket')}
        >
          <div className="game-icon">🌈</div>
          <div className="game-name">Nos Futurs Projets</div>
          <div className="game-desc">Décidez ensemble vos activités futures</div>
        </button>

        <button
          className="game-button"
          onClick={() => setActiveGame('vdate')}
        >
          <div className="game-icon">💑</div>
          <div className="game-name">Soirée Virtuelle</div>
          <div className="game-desc">Un moment intime et passionné ensemble</div>
        </button>

        <button
          className="game-button"
          onClick={() => setActiveGame('quiz')}
        >
          <div className="game-icon">💘</div>
          <div className="game-name">Cœurs Entrelacés</div>
          <div className="game-desc">Quiz sur notre amour profond</div>
        </button>
      </div>
    </div>
  );
};

export default RomanticGamesSection;
