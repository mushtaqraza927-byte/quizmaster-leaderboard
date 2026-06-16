import { useState, useEffect } from 'react';
import type { CategoryKey, Question, LeaderboardEntry } from './types';
import { Home } from './components/Home';
import { Quiz } from './components/Quiz';
import { Results } from './components/Results';
import { Leaderboard } from './components/Leaderboard';
import questionsData from './data/questions.json';

type Screen = 'HOME' | 'QUIZ' | 'RESULTS';

function App() {
  const [screen, setScreen] = useState<Screen>('HOME');
  const [activeCategory, setActiveCategory] = useState<CategoryKey | null>(null);
  const [answers, setAnswers] = useState<{ [questionId: string]: number | null }>({});
  const [totalTime, setTotalTime] = useState<number>(0);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  // Typecast JSON data to array of Question
  const questions: Question[] = questionsData as Question[];

  // Load leaderboard from localStorage on mount
  useEffect(() => {
    const savedLeaderboard = localStorage.getItem('mushtaq_quiz_leaderboard');
    if (savedLeaderboard) {
      try {
        setLeaderboard(JSON.parse(savedLeaderboard));
      } catch (e) {
        console.error('Error parsing leaderboard data:', e);
      }
    }
  }, []);

  const handleStartQuiz = (category: CategoryKey) => {
    setActiveCategory(category);
    setAnswers({});
    setTotalTime(0);
    setScreen('QUIZ');
  };

  const handleQuizFinished = (finalAnswers: { [questionId: string]: number | null }, timeTaken: number) => {
    setAnswers(finalAnswers);
    setTotalTime(timeTaken);
    setScreen('RESULTS');
  };

  const handleSaveHighScore = (name: string, score: number, accuracy: number) => {
    if (!activeCategory) return;
    
    const newEntry: LeaderboardEntry = {
      name,
      category: activeCategory,
      score,
      accuracy,
      date: new Date().toISOString()
    };

    const updatedLeaderboard = [...leaderboard, newEntry];
    setLeaderboard(updatedLeaderboard);
    localStorage.setItem('mushtaq_quiz_leaderboard', JSON.stringify(updatedLeaderboard));
  };

  const handleRestart = () => {
    if (activeCategory) {
      handleStartQuiz(activeCategory);
    }
  };

  const handleGoHome = () => {
    setActiveCategory(null);
    setScreen('HOME');
  };

  // Filter questions for the active category
  const activeQuestions = activeCategory 
    ? questions.filter(q => q.category === activeCategory) 
    : [];

  return (
    <>
      {/* Background visual effects */}
      <div className="bg-decorations">
        <div className="bg-circle bg-circle-1"></div>
        <div className="bg-circle bg-circle-2"></div>
        <div className="bg-circle bg-circle-3"></div>
      </div>

      <main className="app-wrapper">
        {screen === 'HOME' && (
          <div className="fade-in">
            <Home 
              onStartQuiz={handleStartQuiz} 
              leaderboard={leaderboard} 
            />
            <Leaderboard 
              entries={leaderboard} 
              activeCategory={activeCategory || 'Java'} 
            />
          </div>
        )}

        {screen === 'QUIZ' && activeCategory && (
          <Quiz 
            category={activeCategory}
            questions={activeQuestions}
            onQuizFinished={handleQuizFinished}
            onExit={handleGoHome}
          />
        )}

        {screen === 'RESULTS' && activeCategory && (
          <Results 
            category={activeCategory}
            questions={activeQuestions}
            answers={answers}
            totalTime={totalTime}
            onRestart={handleRestart}
            onGoHome={handleGoHome}
            onSaveHighScore={handleSaveHighScore}
            leaderboard={leaderboard}
          />
        )}
      </main>
    </>
  );
}

export default App;
