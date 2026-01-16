import { useState } from 'react';
import './VirtualDate.css';

interface VirtualDateProps {
  onBack: () => void;
}

interface Question {
  id: number;
  question: string;
  emoji: string;
}

const INTIMATE_QUESTIONS: Question[] = [
  {
    id: 1,
    question: 'Quel est le moment où tu as réalisé que tu m\'aimais vraiment?',
    emoji: '💭',
  },
  {
    id: 2,
    question: 'Qu\'est-ce que tu aimes le plus chez moi?',
    emoji: '😍',
  },
  {
    id: 3,
    question: 'Comment tu imagines notre futur ensemble?',
    emoji: '🔮',
  },
  {
    id: 4,
    question: 'Quel est ton plus beau souvenir avec moi?',
    emoji: '✨',
  },
  {
    id: 5,
    question: 'Que fais-tu pour te sentir proche de moi malgré la distance?',
    emoji: '🌍',
  },
  {
    id: 6,
    question: 'Qu\'est-ce que tu ferais en premier quand tu me verras?',
    emoji: '🤗',
  },
  {
    id: 7,
    question: 'Quel est ton rêve avec moi?',
    emoji: '💭',
  },
  {
    id: 8,
    question: 'Comment je te fais sentir?',
    emoji: '💕',
  },
];

const ROMANTIC_CHALLENGES: string[] = [
  '🎵 Mets la chanson qui nous définit et explique pourquoi',
  '😘 Dis-moi comment tu me manques en ce moment',
  '🌹 Décris-moi une journée idéale avec toi',
  '💌 Écris une phrase qui te vient du cœur',
  '🎬 Raconte-moi tes fantasmes romantiques',
  '🌟 Dis-moi pourquoi tu m\'as choisi(e)',
  '💑 Décris ton baiser idéal',
  '🎁 Quel serait ton cadeau préféré de moi?',
];

const VirtualDate = ({ onBack }: VirtualDateProps) => {
  const [phase, setPhase] = useState<'menu' | 'questions' | 'challenges' | 'complete'>('menu');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [sending, setSending] = useState(false);

  const handleQuestionNext = () => {
    // Save the answer
    const key = `question-${currentQuestion}`;
    setAnswers({ ...answers, [key]: currentAnswer });
    setCurrentAnswer('');

    if (currentQuestion < INTIMATE_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setPhase('challenges');
      setCurrentChallenge(0);
    }
  };

  const handleChallengeNext = () => {
    // Save the challenge answer
    const key = `challenge-${currentChallenge}`;
    setAnswers({ ...answers, [key]: currentAnswer });
    setCurrentAnswer('');

    if (currentChallenge < ROMANTIC_CHALLENGES.length - 1) {
      setCurrentChallenge(currentChallenge + 1);
    } else {
      // Send the responses
      sendResponses();
    }
  };

  const sendResponses = async () => {
    setSending(true);
    try {
      const emailContent = `
Réponses à la Soirée Virtuelle du Cœur 💕

=== QUESTIONS DU CŒUR ===
${INTIMATE_QUESTIONS.map((q, i) => `
Q${i + 1}: ${q.question}
R: ${answers[`question-${i}`] || 'Non répondu'}
`).join('\n')}

=== DÉFIS ROMANTIQUES ===
${ROMANTIC_CHALLENGES.map((c, i) => `
D${i + 1}: ${c}
R: ${answers[`challenge-${i}`] || 'Non répondu'}
`).join('\n')}

Sent with love 💕
      `.trim();

      // Créer un mailto link pour ouvrir le client email par défaut
      const subject = encodeURIComponent('Réponses - Soirée Virtuelle du Cœur 💕');
      const body = encodeURIComponent(emailContent);
      const mailtoUrl = `mailto:h.mamoudou@mundiapolis.ma?subject=${subject}&body=${body}`;

      // Ouvrir le client email
      window.location.href = mailtoUrl;

      // Marquer comme complet après un court délai
      setTimeout(() => {
        setPhase('complete');
      }, 1000);

    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la préparation de l\'email. Veuillez réessayer.');
    } finally {
      setSending(false);
    }
  };

  if (phase === 'complete') {
    return (
      <div className="vdate-section">
        <button className="back-button" onClick={onBack}>
          ← Retour
        </button>

        <div className="vdate-container">
          <h1 className="vdate-title">Merci 💕</h1>

          <div className="complete-message">
            <p className="message-text">
              Ce moment ensemble, même virtuel, m\'a rapproché de toi...
            </p>
            <p className="message-text">
              J\'ai adoré t\'entendre partager tes rêves, tes espoirs, et tes sentiments.
            </p>
            <p className="message-text highlight">
              Tu es ma personne favorite, et je ne peux pas attendre le 1er juillet. 💕
            </p>

            <div className="celebration-emojis">
              <span>❤️</span>
              <span>💕</span>
              <span>💖</span>
              <span>💗</span>
              <span>💝</span>
            </div>

            <p className="final-message">
              Tes réponses ont été envoyées avec amour... 🫂
            </p>
          </div>

          <button className="restart-btn" onClick={() => window.location.reload()}>
            Recommencer la soirée
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="vdate-section">
      <button className="back-button" onClick={onBack}>
        ← Retour
      </button>

      <div className="vdate-container">
        {phase === 'menu' && (
          <>
            <h1 className="vdate-title">Soirée Virtuelle 💑</h1>
            <p className="vdate-subtitle">Un moment intime et sincère ensemble</p>

            <div className="menu-content">
              <p className="instruction">
                Nous allons passer une soirée ensemble. Je te poserai des questions intimes et
                tu devras me donner des défis romantiques. Tes réponses me seront envoyées. Prêt(e)?
              </p>

              <button className="start-btn" onClick={() => setPhase('questions')}>
                Commencer la soirée 💕
              </button>
            </div>
          </>
        )}

        {phase === 'questions' && (
          <>
            <h1 className="vdate-title">Questions du Cœur 💭</h1>

            <div className="progress-container">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${((currentQuestion + 1) / INTIMATE_QUESTIONS.length) * 100}%`,
                  }}
                ></div>
              </div>
              <p className="progress-text">
                {currentQuestion + 1} / {INTIMATE_QUESTIONS.length}
              </p>
            </div>

            <div className="question-card">
              <div className="question-emoji">{INTIMATE_QUESTIONS[currentQuestion].emoji}</div>
              <h2 className="question-text">{INTIMATE_QUESTIONS[currentQuestion].question}</h2>

              <textarea
                className="answer-textarea"
                placeholder="Écris ta réponse ici..."
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
              />

              <button
                className="answer-btn"
                onClick={handleQuestionNext}
                disabled={!currentAnswer.trim()}
              >
                ✓ Suivant
              </button>
            </div>
          </>
        )}

        {phase === 'challenges' && (
          <>
            <h1 className="vdate-title">Défis Romantiques 🎁</h1>

            <div className="progress-container">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${((currentChallenge + 1) / ROMANTIC_CHALLENGES.length) * 100}%`,
                  }}
                ></div>
              </div>
              <p className="progress-text">
                {currentChallenge + 1} / {ROMANTIC_CHALLENGES.length}
              </p>
            </div>

            <div className="challenge-card">
              <h2 className="challenge-text">{ROMANTIC_CHALLENGES[currentChallenge]}</h2>

              <textarea
                className="answer-textarea"
                placeholder="Écris ta réponse ici..."
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
              />

              <button
                className="answer-btn"
                onClick={handleChallengeNext}
                disabled={!currentAnswer.trim() || sending}
              >
                {sending ? '⏳ Envoi...' : '✓ Suivant'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VirtualDate;
