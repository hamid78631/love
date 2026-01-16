import { useState } from 'react';
import './DistanceQuiz.css';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface DistanceQuizProps {
  onBack: () => void;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Quel détail physique chez moi te fascine le plus?',
    options: [
      'Tes yeux qui expriment tous tes sentiments',
      'Ton sourire qui me met à genoux',
      'La manière dont tu me touches',
      'Tout simplement toi',
    ],
    correctAnswer: 3,
    explanation: 'Parce que c\'est l\'ensemble qui me captive... ta présence tout entière 💕',
  },
  {
    id: 2,
    question: 'Qu\'est-ce que je fais qui te fait tomber amoureuse chaque jour?',
    options: [
      'La façon dont je te regarde',
      'Mon engagement envers toi',
      'Comment je t\'écoute vraiment',
      'Tout ça, mais surtout ta vulnérabilité',
    ],
    correctAnswer: 3,
    explanation: 'C\'est ton authenticité qui me fait t\'aimer davantage chaque jour... 🌹',
  },
  {
    id: 3,
    question: 'Si tu pouvais vivre un moment parfait avec moi, ce serait...?',
    options: [
      'Une nuit étroitement enlacés',
      'Te murmurer "je t\'aime" dans l\'oreille',
      'Juste nous deux, dans le silence',
      'Tous les moments précédents',
    ],
    correctAnswer: 3,
    explanation: 'Chaque instant avec toi est déjà parfait, même la distance ne peut pas nous l\'enlever 💫',
  },
  {
    id: 4,
    question: 'Comment tu sais que je suis vraiment épris(e) de toi?',
    options: [
      'Par mes messages constants',
      'Par ma patience malgré la distance',
      'Par la manière dont je te mets en priorité',
      'Parce que je suis prêt(e) à tout pour toi',
    ],
    correctAnswer: 3,
    explanation: 'L\'amour vrai, c\'est être prêt à traverser n\'importe quelle distance pour quelqu\'un 💖',
  },
  {
    id: 5,
    question: 'Qu\'est-ce que je voudrais te dire face à face, les yeux dans les yeux?',
    options: [
      'Que tu es mon avenir',
      'Que tu m\'as sauvé(e)',
      'Que je suis à toi, entièrement',
      'Tout ça avec une intensité inimaginable',
    ],
    correctAnswer: 3,
    explanation: 'Les mots ne suffiront pas... je devrai le montrer avec chaque battement de mon cœur ❤️',
  },
];

const DistanceQuiz = ({ onBack }: DistanceQuizProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);
  const [answers, setAnswers] = useState<{[key: number]: number}>({});

  const sendResults = () => {
    const emailContent = `
Résultats - Cœurs Entrelacés 💕

Score: ${score}/${QUIZ_QUESTIONS.length} questions correctes

=== DÉTAIL DES RÉPONSES ===
${QUIZ_QUESTIONS.map((q, i) => {
  const userAnswer = answers[i];
  const isCorrect = userAnswer === q.correctAnswer;
  return `
Question ${i + 1}: ${q.question}
Ta réponse: ${userAnswer !== undefined ? q.options[userAnswer] : 'Non répondue'}
${isCorrect ? '✓ CORRECT' : '✗ INCORRECT'}
Explication: ${q.explanation}
${isCorrect ? '' : `Bonne réponse: ${q.options[q.correctAnswer]}`}
---
`;
}).join('\n')}

Récompense: ${getReward()}

Sent with love 💕
    `.trim();

    const subject = encodeURIComponent('Résultats - Cœurs Entrelacés 💕');
    const body = encodeURIComponent(emailContent);
    const mailtoUrl = `mailto:h.mamoudou@mundiapolis.ma?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;
  };

  const question = QUIZ_QUESTIONS[currentQuestion];

  const handleAnswer = (optionIndex: number) => {
    setSelectedAnswer(optionIndex);
    setAnswered(true);
    
    // Enregistrer la réponse
    setAnswers({...answers, [currentQuestion]: optionIndex});

    if (optionIndex === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswered(false);
      setSelectedAnswer(null);
    } else {
      setCompleted(true);
    }
  };

  const getReward = () => {
    if (score === 5) return '🏆 Parfait! Tu me connais par cœur!';
    if (score >= 4) return '⭐ Excellent! Tu es une experte!';
    if (score >= 3) return '💕 Bien! Tu me connais bien!';
    if (score >= 2) return '🤔 Pas mal, on doit se parler plus!';
    return '💔 Oh non! Il faut plus d\'appels!';
  };

  if (completed) {
    return (
      <div className="quiz-section">
        <button className="back-button" onClick={onBack}>
          ← Retour
        </button>

        <h1 className="quiz-title">Résultats 💕</h1>

        <div className="results-container">
          <div className="score-display">
            <div className="score-number">{score}/5</div>
            <div className="score-text">Questions correctes</div>
          </div>

          <div className="reward-message">{getReward()}</div>

          <div className="reward-box">
            <h3>Ticket Spécial 🎟️</h3>
            <p>Tu as débloqué: Priorité pour le prochain appel vidéo!</p>
            <p className="small-text">Et tu mérites une surprise quand on se verra 🎁</p>
          </div>

          <div className="action-buttons">
            <button className="send-email-btn" onClick={sendResults}>
              📧 Envoyer les réponses
            </button>
            <button className="restart-btn" onClick={() => window.location.reload()}>
              Refaire le quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-section">
      <button className="back-button" onClick={onBack}>
        ← Retour
      </button>

      <h1 className="quiz-title">Distance & Complicité 💑</h1>

      <div className="quiz-container">
        <div className="progress-indicator">
          <div className="progress-steps">
            {QUIZ_QUESTIONS.map((_, i) => (
              <div
                key={i}
                className={`progress-dot ${i === currentQuestion ? 'active' : ''} ${i < currentQuestion ? 'completed' : ''}`}
              ></div>
            ))}
          </div>
          <p className="progress-text">
            Question {currentQuestion + 1}/{QUIZ_QUESTIONS.length}
          </p>
        </div>

        <div className="question-container">
          <h2 className="question-text">{question.question}</h2>

          <div className="options">
            {question.options.map((option, index) => (
              <button
                key={index}
                className={`option-btn ${selectedAnswer === index ? 'selected' : ''} ${answered && index === question.correctAnswer ? 'correct' : ''} ${answered && selectedAnswer === index && index !== question.correctAnswer ? 'incorrect' : ''}`}
                onClick={() => !answered && handleAnswer(index)}
                disabled={answered}
              >
                <span className="option-letter">
                  {answered && index === question.correctAnswer ? '✓' : answered && selectedAnswer === index ? '✗' : String.fromCharCode(65 + index)}
                </span>
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>

          {answered && (
            <div className="explanation">
              <p className="explanation-text">{question.explanation}</p>
            </div>
          )}

          {answered && (
            <button className="next-btn" onClick={handleNext}>
              {currentQuestion === QUIZ_QUESTIONS.length - 1 ? 'Voir les résultats' : 'Question suivante'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DistanceQuiz;
