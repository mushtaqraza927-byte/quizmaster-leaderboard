import React, { useState } from 'react';
import type { Question, CategoryKey, LeaderboardEntry } from '../types';
import { Award, RefreshCw, Home, CheckCircle2, HelpCircle, Send } from 'lucide-react';

interface ResultsProps {
  category: CategoryKey;
  questions: Question[];
  answers: { [questionId: string]: number | null };
  totalTime: number;
  onRestart: () => void;
  onGoHome: () => void;
  onSaveHighScore: (name: string, score: number, accuracy: number) => void;
  leaderboard: LeaderboardEntry[];
}

export const Results: React.FC<ResultsProps> = ({
  category,
  questions,
  answers,
  totalTime,
  onRestart,
  onGoHome,
  onSaveHighScore,
  leaderboard
}) => {
  const [userName, setUserName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Calculate statistics
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let skippedCount = 0;

  const wrongQuestionsList: { question: Question; selectedIndex: number | null }[] = [];

  questions.forEach((q) => {
    const userAnswer = answers[q.id];
    if (userAnswer === undefined) {
      skippedCount += 1;
    } else if (userAnswer === null) {
      skippedCount += 1;
    } else if (userAnswer === q.correctAnswer) {
      correctCount += 1;
    } else {
      wrongCount += 1;
      wrongQuestionsList.push({ question: q, selectedIndex: userAnswer });
    }
  });

  const accuracy = Math.round((correctCount / totalQuestions) * 100);

  // Time formatter
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    if (mins === 0) return `${remainingSecs}s`;
    return `${mins}m ${remainingSecs}s`;
  };

  // Radial progress ring values
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (accuracy / 100) * circumference;

  // Check if this score qualifies as a personal high score or leaderboard entry
  const checkLeaderboardQualification = () => {
    const categoryScores = leaderboard
      .filter((e) => e.category === category)
      .sort((a, b) => b.score - a.score);

    // Qualifies if leaderboard has space (< 5 items) or if score is higher than the lowest leaderboard score
    if (categoryScores.length < 5) return true;
    const lowestHighScore = categoryScores[categoryScores.length - 1].score;
    return correctCount > lowestHighScore;
  };

  const handleScoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) return;
    onSaveHighScore(userName.trim(), correctCount, accuracy);
    setIsSubmitted(true);
  };

  const isEligibleForLeaderboard = checkLeaderboardQualification();

  return (
    <div className="container-center slide-up" style={{ paddingBottom: '3rem' }}>
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 className="glow-text" style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)' }}>
          Quiz Completed!
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>Here is how you performed in {category}</p>
      </div>

      {/* Main Results Board */}
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '1.5rem', textAlign: 'center' }}>
        
        {/* Radial Progress for Accuracy */}
        <div className="progress-ring-container">
          <div style={{ position: 'relative', width: '130px', height: '130px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
              <circle 
                cx="65" 
                cy="65" 
                r={radius} 
                fill="none" 
                stroke="rgba(255,255,255,0.03)" 
                strokeWidth="8" 
              />
              <circle 
                cx="65" 
                cy="65" 
                r={radius} 
                fill="none" 
                stroke="var(--accent)" 
                strokeWidth="8" 
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1)' }}
              />
            </svg>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)' }}>{accuracy}%</span>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Accuracy</span>
            </div>
          </div>
        </div>

        {/* Motivational Subheading */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <Award style={{ color: 'var(--warning)' }} />
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700 }}>
            You Scored: {correctCount} / {totalQuestions}
          </h2>
        </div>

        {/* Key Metrics Grid */}
        <div className="results-grid">
          <div className="stat-item">
            <span className="stat-label">Time Taken</span>
            <span className="stat-value" style={{ color: 'var(--info)' }}>{formatTime(totalTime)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Avg Speed</span>
            <span className="stat-value" style={{ color: 'var(--primary)' }}>
              {Math.round(totalTime / totalQuestions)}s / q
            </span>
          </div>
        </div>

        {/* Numerical breakdown bar */}
        <div style={{ display: 'flex', gap: '0.5rem', height: '10px', borderRadius: '5px', overflow: 'hidden', margin: '1.5rem 0' }}>
          <div style={{ width: `${(correctCount / totalQuestions) * 100}%`, background: 'var(--correct)' }} title={`Correct: ${correctCount}`} />
          <div style={{ width: `${(wrongCount / totalQuestions) * 100}%`, background: 'var(--wrong)' }} title={`Wrong: ${wrongCount}`} />
          <div style={{ width: `${(skippedCount / totalQuestions) * 100}%`, background: 'var(--text-dark)' }} title={`Skipped: ${skippedCount}`} />
        </div>

        {/* Breakdown Text */}
        <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--correct)' }} />
            Correct: <strong>{correctCount}</strong>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--wrong)' }} />
            Wrong: <strong>{wrongCount}</strong>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--text-dark)' }} />
            Skipped: <strong>{skippedCount}</strong>
          </span>
        </div>

      </div>

      {/* Leaderboard Submission Box */}
      {isEligibleForLeaderboard && (
        <div className="glass-panel" style={{ padding: '1.75rem', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={18} style={{ color: 'var(--warning)' }} />
            Leaderboard Entry!
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1rem' }}>
            Your score of {correctCount}/{totalQuestions} qualifies you for the top 5! Enter your name to register.
          </p>

          {!isSubmitted ? (
            <form onSubmit={handleScoreSubmit} style={{ display: 'flex', gap: '0.75rem' }}>
              <input
                type="text"
                className="input-name-field"
                placeholder="Enter your name..."
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                maxLength={15}
                required
                style={{ margin: 0, flex: 1 }}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '0 1.25rem' }}>
                <Send size={16} />
                Submit
              </button>
            </form>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--correct)', fontWeight: 600, fontSize: '0.95rem', padding: '0.5rem 0' }}>
              <CheckCircle2 size={16} />
              Saved to leaderboard! Check the rankings on the category screen.
            </div>
          )}
        </div>
      )}

      {/* Review Incorrect Questions (if any) */}
      {wrongQuestionsList.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' }}>
            Review Incorrect Answers ({wrongQuestionsList.length})
          </h3>
          <div className="review-list">
            {wrongQuestionsList.map(({ question, selectedIndex }, index) => {
              const selectedAnswerText = selectedIndex !== null ? question.options[selectedIndex] : 'No answer selected';
              const correctAnswerText = question.options[question.correctAnswer];
              
              return (
                <div key={index} className="review-item">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                    <p style={{ fontWeight: 600, fontSize: '0.98rem', lineHeight: '1.4' }}>
                      {question.text}
                    </p>
                    <span className="review-badge review-badge-wrong">
                      Incorrect
                    </span>
                  </div>

                  <div style={{ fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <div style={{ color: 'var(--wrong)' }}>
                      <strong>Your Answer:</strong> {selectedAnswerText}
                    </div>
                    <div style={{ color: 'var(--correct)' }}>
                      <strong>Correct Answer:</strong> {correctAnswerText}
                    </div>
                  </div>

                  <div style={{ padding: '0.75rem', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-color)', fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.25rem' }}>
                      <HelpCircle size={14} /> Explanation:
                    </div>
                    {question.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button className="btn btn-secondary" onClick={onGoHome} style={{ flex: 1, maxWidth: '200px' }}>
          <Home size={16} />
          Another Category
        </button>
        <button className="btn btn-primary" onClick={onRestart} style={{ flex: 1, maxWidth: '200px' }}>
          <RefreshCw size={16} />
          Restart Quiz
        </button>
      </div>

    </div>
  );
};
