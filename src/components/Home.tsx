import React from 'react';
import type { CategoryKey, CategoryInfo, LeaderboardEntry } from '../types';
import { Coffee, Terminal, FileCode, Binary, Globe, Trophy, Star } from 'lucide-react';

interface HomeProps {
  onStartQuiz: (category: CategoryKey) => void;
  leaderboard: LeaderboardEntry[];
}

export const CATEGORIES: CategoryInfo[] = [
  {
    key: 'Java',
    title: 'Java Master',
    iconName: 'Coffee',
    description: 'Test your understanding of OOPs, JVM internals, Collections framework, and Exception handling.',
    color: '#f97316' // Orange
  },
  {
    key: 'Python',
    title: 'Python Essentials',
    iconName: 'Terminal',
    description: 'Evaluate your knowledge of Python structures, syntax, list comprehensions, and classes.',
    color: '#3b82f6' // Blue
  },
  {
    key: 'JavaScript',
    title: 'Modern JavaScript',
    iconName: 'FileCode',
    description: 'Challenge yourself with ES6, Closures, Promises, event loop, and asynchronous operations.',
    color: '#eab308' // Yellow
  },
  {
    key: 'DSA',
    title: 'Data Structures & Algorithms',
    iconName: 'Binary',
    description: 'Solve questions on trees, graph search, stack LIFO, hash tables, sorting, and time complexities.',
    color: '#a855f7' // Purple
  },
  {
    key: 'General Knowledge',
    title: 'General Knowledge',
    iconName: 'Globe',
    description: 'Broad trivia including science, history, space, geography, and world literature.',
    color: '#10b981' // Green
  }
];

export const Home: React.FC<HomeProps> = ({ onStartQuiz, leaderboard }) => {
  
  const getIcon = (iconName: string, color: string) => {
    const props = { size: 24, style: { color } };
    switch (iconName) {
      case 'Coffee': return <Coffee {...props} />;
      case 'Terminal': return <Terminal {...props} />;
      case 'FileCode': return <FileCode {...props} />;
      case 'Binary': return <Binary {...props} />;
      case 'Globe': return <Globe {...props} />;
      default: return <Coffee {...props} />;
    }
  };

  const getDifficulty = (categoryKey: CategoryKey) => {
    switch (categoryKey) {
      case 'Python':
      case 'General Knowledge':
        return { label: 'Easy', color: '#10b981' };
      case 'Java':
      case 'JavaScript':
        return { label: 'Medium', color: '#f59e0b' };
      case 'DSA':
        return { label: 'Hard', color: '#f43f5e' };
    }
  };

  const getBestScore = (categoryKey: CategoryKey) => {
    const categoryScores = leaderboard
      .filter((e) => e.category === categoryKey)
      .sort((a, b) => b.score - a.score);
    return categoryScores.length > 0 ? categoryScores[0] : null;
  };

  return (
    <div className="slide-up">
      {/* Hero Section */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div className="logo-container">
          <div className="logo-icon">
            <Trophy size={22} />
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--accent)' }}>MUSHTAQ</h2>
        </div>
        <h1 className="glow-text" style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '1rem', background: 'linear-gradient(to right, #ffffff, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Quiz Master
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Select a category to test your engineering and logical capabilities. 10 questions. 30 seconds each. Can you top the board?
        </p>
      </div>

      {/* Category Grid */}
      <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.25rem' }}>Select a Quiz Category</h3>
      <div className="category-grid">
        {CATEGORIES.map((cat) => {
          const diff = getDifficulty(cat.key);
          const bestScore = getBestScore(cat.key);
          
          return (
            <div 
              key={cat.key} 
              className="glass-panel category-card"
              onClick={() => onStartQuiz(cat.key)}
            >
              <div className="category-header">
                <div className="category-icon-wrapper" style={{ backgroundColor: `${cat.color}15` }}>
                  {getIcon(cat.iconName, cat.color)}
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '0.25rem 0.5rem', borderRadius: '6px', backgroundColor: `${diff.color}15`, color: diff.color, border: `1px solid ${diff.color}25` }}>
                  {diff.label}
                </span>
              </div>
              
              <div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.35rem' }}>{cat.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineBreak: 'normal', lineHeight: '1.4' }}>{cat.description}</p>
              </div>

              <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-dark)' }}>10 Questions</span>
                {bestScore ? (
                  <span style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
                    <Star size={14} fill="var(--accent)" /> Best: {bestScore.score}/10
                  </span>
                ) : (
                  <span style={{ color: 'var(--text-dark)' }}>No high score yet</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
