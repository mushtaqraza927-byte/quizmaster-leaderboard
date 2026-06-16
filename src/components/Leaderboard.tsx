import React, { useState } from 'react';
import type { LeaderboardEntry, CategoryKey } from '../types';
import { Trophy, Calendar, Zap, Percent } from 'lucide-react';
import { CATEGORIES } from './Home';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  activeCategory: CategoryKey;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ entries }) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('Java');

  // Filter and sort entries for the selected category (highest score first, then highest accuracy, then fastest or newest)
  const categoryEntries = entries
    .filter((e) => e.category === selectedCategory)
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return b.accuracy - a.accuracy; // Tie breaker: accuracy
    })
    .slice(0, 5); // Show top 5

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem', marginTop: '2.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <Trophy style={{ color: 'var(--warning)' }} size={22} />
        <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Leaderboard</h3>
      </div>

      {/* Category Tabs */}
      <div className="tab-container">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            className={`tab-button ${selectedCategory === cat.key ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.key)}
          >
            {cat.key}
          </button>
        ))}
      </div>

      {/* Leaderboard Table */}
      {categoryEntries.length > 0 ? (
        <div style={{ overflowX: 'auto' }}>
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th style={{ width: '60px' }}>Rank</th>
                <th>Name</th>
                <th style={{ textAlign: 'center' }}>Score</th>
                <th style={{ textAlign: 'center' }}>Accuracy</th>
                <th style={{ textAlign: 'right' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {categoryEntries.map((entry, index) => {
                const rank = index + 1;
                let rankClass = '';
                if (rank === 1) rankClass = 'rank-1';
                else if (rank === 2) rankClass = 'rank-2';
                else if (rank === 3) rankClass = 'rank-3';

                return (
                  <tr key={index} className="leaderboard-row">
                    <td>
                      <span className={`leaderboard-rank ${rankClass}`}>
                        #{rank}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600 }}>{entry.name}</td>
                    <td style={{ textAlign: 'center', fontWeight: 700, color: 'var(--accent)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Zap size={14} style={{ color: 'var(--warning)' }} />
                        {entry.score} / 10
                      </span>
                    </td>
                    <td style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Percent size={12} />
                        {entry.accuracy}%
                      </span>
                    </td>
                    <td style={{ textAlign: 'right', color: 'var(--text-dark)', fontSize: '0.8rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Calendar size={12} />
                        {formatDate(entry.date)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-dark)' }}>
          <p style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>No records found for this category yet.</p>
          <p style={{ fontSize: '0.82rem' }}>Be the first to complete a quiz and register a high score!</p>
        </div>
      )}
    </div>
  );
};
