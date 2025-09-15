import React, { useState, useEffect } from 'react';
import './Gamification.css';

const Gamification = () => {
  const [gamificationData, setGamificationData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockData = {
          currentXP: 1250,
          currentLevel: 3,
          nextLevelXP: 1500,
          xpToNext: 250,
          loginStreak: 7,
          weeklyStreak: 3,
          badges: [
            { id: 1, name: "Attendance Star", icon: "⭐", earned: true, description: "90%+ attendance" },
            { id: 2, name: "Assignment Hero", icon: "🏆", earned: true, description: "Submit 10 assignments" },
            { id: 3, name: "Quiz Master", icon: "🎯", earned: false, description: "Score 90%+ in 5 quizzes" },
            { id: 4, name: "Perfect Week", icon: "💯", earned: false, description: "100% attendance for a week" },
            { id: 5, name: "Early Bird", icon: "🌅", earned: true, description: "Login before 8 AM for 5 days" },
            { id: 6, name: "Consistency King", icon: "👑", earned: false, description: "30-day login streak" }
          ],
          leaderboard: [
            { rank: 1, name: "Alice Johnson", xp: 2150, level: 4 },
            { rank: 2, name: "Bob Smith", xp: 1890, level: 3 },
            { rank: 3, name: "You", xp: 1250, level: 3 },
            { rank: 4, name: "Carol Davis", xp: 1180, level: 3 },
            { rank: 5, name: "David Wilson", xp: 1050, level: 2 }
          ],
          goals: [
            { id: 1, title: "Unlock Quiz Master", description: "Score 90%+ in 2 more quizzes", progress: 60, target: 100 },
            { id: 2, title: "Reach Level 4", description: "Earn 250 more XP", progress: 83, target: 100 },
            { id: 3, title: "Perfect Week Badge", description: "Maintain 100% attendance", progress: 40, target: 100 }
          ]
        };
        
        setGamificationData(mockData);
      } catch (err) {
        console.error('Error fetching gamification data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="gamification">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading gamification...</p>
        </div>
      </div>
    );
  }

  if (!gamificationData) return null;

  const progressPercentage = ((gamificationData.currentXP - (gamificationData.currentLevel - 1) * 500) / 500) * 100;

  return (
    <div className="gamification">
      <div className="gamification-header">
        <h1>Gamification Hub</h1>
        <p>Track your progress and unlock achievements!</p>
      </div>

      <div className="gamification-content">
        
        {/* XP Tracker */}
        <div className="gamification-card xp-card">
          <h2>XP Tracker</h2>
          <div className="xp-display">
            <div className="xp-circle">
              <div className="xp-number">{gamificationData.currentXP}</div>
              <div className="xp-label">Total XP</div>
            </div>
            <div className="level-info">
              <div className="current-level">Level {gamificationData.currentLevel}</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
              </div>
              <div className="next-level">
                {gamificationData.xpToNext} XP to Level {gamificationData.currentLevel + 1}
              </div>
            </div>
          </div>
        </div>

        {/* Streaks */}
        <div className="gamification-card streaks-card">
          <h2>Streaks 🔥</h2>
          <div className="streaks-grid">
            <div className="streak-item">
              <div className="streak-icon">🔥</div>
              <div className="streak-info">
                <div className="streak-number">{gamificationData.loginStreak}</div>
                <div className="streak-label">Day Login Streak</div>
              </div>
            </div>
            <div className="streak-item">
              <div className="streak-icon">📅</div>
              <div className="streak-info">
                <div className="streak-number">{gamificationData.weeklyStreak}</div>
                <div className="streak-label">Week Streak</div>
              </div>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="gamification-card badges-card">
          <h2>Badges & Achievements</h2>
          <div className="badges-grid">
            {gamificationData.badges.map(badge => (
              <div key={badge.id} className={`badge-item ${badge.earned ? 'earned' : 'locked'}`}>
                <div className="badge-icon">{badge.icon}</div>
                <div className="badge-name">{badge.name}</div>
                <div className="badge-description">{badge.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Goals */}
        <div className="gamification-card goals-card">
          <h2>Motivational Goals</h2>
          <div className="goals-list">
            {gamificationData.goals.map(goal => (
              <div key={goal.id} className="goal-item">
                <div className="goal-info">
                  <div className="goal-title">{goal.title}</div>
                  <div className="goal-description">{goal.description}</div>
                </div>
                <div className="goal-progress">
                  <div className="goal-bar">
                    <div className="goal-fill" style={{ width: `${goal.progress}%` }}></div>
                  </div>
                  <span className="goal-percentage">{goal.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="gamification-card leaderboard-card">
          <h2>Leaderboard 🏆</h2>
          <div className="leaderboard-list">
            {gamificationData.leaderboard.map(player => (
              <div key={player.rank} className={`leaderboard-item ${player.name === 'You' ? 'current-user' : ''}`}>
                <div className="rank">#{player.rank}</div>
                <div className="player-info">
                  <div className="player-name">{player.name}</div>
                  <div className="player-level">Level {player.level}</div>
                </div>
                <div className="player-xp">{player.xp} XP</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Gamification;
