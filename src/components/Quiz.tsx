import React, { useState, useEffect, useRef } from 'react';
import type { Question, CategoryKey } from '../types';
import { HelpCircle, ChevronRight, AlertCircle, Award } from 'lucide-react';

interface QuizProps {
  category: CategoryKey;
  questions: Question[];
  onQuizFinished: (answers: { [questionId: string]: number | null }, totalTime: number) => void;
  onExit: () => void;
}

export const Quiz: React.FC<QuizProps> = ({ category, questions, onQuizFinished, onExit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(30);
  const [answers, setAnswers] = useState<{ [questionId: string]: number | null }>({});
  
  // Track total time spent
  const totalTimeRef = useRef(0);
  const timerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const totalTimeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  
  const currentQuestion = questions[currentIndex];
  const isTimeUp = timeRemaining === 0;
  const isAnswered = selectedOption !== null || isTimeUp;

  // Circular timer constants
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (timeRemaining / 30) * circumference;

  // Timer color based on urgency
  const getTimerColor = () => {
    if (timeRemaining > 15) return 'var(--correct)';
    if (timeRemaining > 5) return 'var(--warning)';
    return 'var(--wrong)';
  };

  // Effect to manage the question countdown timer and total time counter
  useEffect(() => {
    // Reset timer for new question
    setTimeRemaining(30);
    setSelectedOption(null);

    // Set interval for 30s countdown
    timerIntervalRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timerIntervalRef.current!);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [currentIndex]);

  // Handle total quiz duration timer
  useEffect(() => {
    totalTimeIntervalRef.current = setInterval(() => {
      totalTimeRef.current += 1;
    }, 1000);

    return () => {
      if (totalTimeIntervalRef.current) clearInterval(totalTimeIntervalRef.current);
    };
  }, []);

  // When timer hits 0 (time's up), mark the question as skipped/unanswered (null)
  useEffect(() => {
    if (isTimeUp && selectedOption === null) {
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: null
      }));
    }
  }, [isTimeUp, currentQuestion.id, selectedOption]);

  const handleOptionSelect = (optionIndex: number) => {
    if (isAnswered) return; // Cannot change answer or select after time's up
    
    // Stop the timer
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    
    setSelectedOption(optionIndex);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex
    }));
  };

  const handleSkip = () => {
    // Skip immediately to the next question, recording null
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: null
    }));
    
    goToNextQuestion();
  };

  const goToNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Finished all questions! Stop duration timer and trigger completion callback
      if (totalTimeIntervalRef.current) clearInterval(totalTimeIntervalRef.current);
      onQuizFinished(answers, totalTimeRef.current);
    }
  };

  // Live score display helper
  const getLiveScore = () => {
    let score = 0;
    Object.entries(answers).forEach(([qId, selectedIdx]) => {
      const q = questions.find((ques) => ques.id === qId);
      if (q && selectedIdx === q.correctAnswer) {
        score += 1;
      }
    });
    return score;
  };

  return (
    <div className="container-center slide-up">
      {/* Header Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {category} Quiz
          </span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            Question {currentIndex + 1} <span style={{ color: 'var(--text-dark)', fontWeight: 400 }}>/ {questions.length}</span>
          </h2>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          {/* Live Score Badge */}
          <div className="score-badge score-badge-green">
            <Award size={16} />
            <span>Score: {getLiveScore()}</span>
          </div>

          {/* Countdown Clock */}
          <div className={`timer-wrapper ${timeRemaining <= 5 && !isAnswered ? 'timer-warn' : ''}`}>
            <svg className="timer-svg">
              <circle className="timer-circle-bg" cx="27" cy="27" r={radius} />
              <circle 
                className="timer-circle-val" 
                cx="27" 
                cy="27" 
                r={radius} 
                stroke={getTimerColor()}
                strokeDasharray={circumference}
                strokeDashoffset={isAnswered ? 0 : strokeDashoffset}
              />
            </svg>
            <span className="timer-text" style={{ color: isAnswered ? 'var(--text-dark)' : getTimerColor() }}>
              {isAnswered ? '-' : timeRemaining}
            </span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-container" style={{ marginBottom: '2rem' }}>
        <div 
          className="progress-fill" 
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
        <p style={{ fontSize: '1.25rem', fontWeight: 600, lineHeight: '1.5', marginBottom: '1.5rem' }}>
          {currentQuestion.text}
        </p>

        {/* Option Selection list */}
        <div className="options-list">
          {currentQuestion.options.map((option, idx) => {
            const letter = ['A', 'B', 'C', 'D'][idx];
            let buttonClass = '';
            
            if (isAnswered) {
              if (idx === currentQuestion.correctAnswer) {
                buttonClass = 'correct'; // Always highlight correct green
              } else if (selectedOption === idx) {
                buttonClass = 'wrong'; // Highlight clicked incorrect red
              }
            }

            return (
              <button
                key={idx}
                className={`option-button ${buttonClass}`}
                onClick={() => handleOptionSelect(idx)}
                disabled={isAnswered}
              >
                <div className="option-text-container">
                  <span className="option-letter">{letter}</span>
                  <span style={{ fontWeight: 500 }}>{option}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Explanation Section */}
        {isAnswered && (
          <div className="explanation-box fade-in">
            <div className="explanation-header">
              {isTimeUp && selectedOption === null ? (
                <>
                  <AlertCircle size={16} style={{ color: 'var(--warning)' }} />
                  <span style={{ color: 'var(--warning)' }}>Time's Up! Unanswered</span>
                </>
              ) : selectedOption === currentQuestion.correctAnswer ? (
                <>
                  <HelpCircle size={16} />
                  <span>Correct! Explanation</span>
                </>
              ) : (
                <>
                  <AlertCircle size={16} style={{ color: 'var(--wrong)' }} />
                  <span style={{ color: 'var(--wrong)' }}>Incorrect. Explanation</span>
                </>
              )}
            </div>
            <p className="explanation-text">{currentQuestion.explanation}</p>
          </div>
        )}
      </div>

      {/* Bottom Nav Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="btn btn-secondary" onClick={onExit}>
          Quit Quiz
        </button>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {!isAnswered && (
            <button className="btn btn-secondary" onClick={handleSkip}>
              Skip Question
            </button>
          )}

          {isAnswered && (
            <button className="btn btn-primary" onClick={goToNextQuestion}>
              {currentIndex < questions.length - 1 ? 'Next Question' : 'View Results'}
              <ChevronRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
