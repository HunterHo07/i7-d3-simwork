'use client';

import React, { useState, useEffect } from 'react';
import { getUserProgress, getAchievementDetails, exportUserData, resetProgress } from '@/utils/questStorage';
import Button from './Button';
import styles from './ProgressDashboard.module.css';

interface ProgressDashboardProps {
  onClose: () => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({ onClose }) => {
  const [progress, setProgress] = useState(getUserProgress());
  const [activeTab, setActiveTab] = useState<'overview' | 'achievements' | 'quests' | 'export'>('overview');

  useEffect(() => {
    // Refresh progress data when component mounts
    setProgress(getUserProgress());
  }, []);

  const handleExport = () => {
    const data = exportUserData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `simwork-portfolio-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      resetProgress();
      setProgress(getUserProgress());
    }
  };

  const getSkillLevel = (xp: number) => {
    if (xp >= 2000) return { level: 'Expert', color: '#ff0080' };
    if (xp >= 1000) return { level: 'Advanced', color: '#b300ff' };
    if (xp >= 500) return { level: 'Intermediate', color: '#00d4ff' };
    if (xp >= 100) return { level: 'Beginner', color: '#00ff88' };
    return { level: 'Novice', color: '#ffffff' };
  };

  const skillLevel = getSkillLevel(progress.totalXP);

  return (
    <div className={styles.dashboardModal}>
      <div className={styles.dashboardContent}>
        <div className={styles.header}>
          <h2>🏆 Your SimWork Progress</h2>
          <button className={styles.closeButton} onClick={onClose}>✕</button>
        </div>

        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${activeTab === 'overview' ? styles.active : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'achievements' ? styles.active : ''}`}
            onClick={() => setActiveTab('achievements')}
          >
            🏅 Achievements
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'quests' ? styles.active : ''}`}
            onClick={() => setActiveTab('quests')}
          >
            🎯 Quest History
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'export' ? styles.active : ''}`}
            onClick={() => setActiveTab('export')}
          >
            📄 Export
          </button>
        </div>

        <div className={styles.tabContent}>
          {activeTab === 'overview' && (
            <div className={styles.overview}>
              <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                  <div className={styles.statIcon}>⚡</div>
                  <div className={styles.statInfo}>
                    <h3>{progress.totalXP}</h3>
                    <p>Total XP</p>
                  </div>
                </div>
                
                <div className={styles.statCard}>
                  <div className={styles.statIcon}>🎯</div>
                  <div className={styles.statInfo}>
                    <h3>{progress.questsCompleted}</h3>
                    <p>Quests Completed</p>
                  </div>
                </div>
                
                <div className={styles.statCard}>
                  <div className={styles.statIcon}>🏢</div>
                  <div className={styles.statInfo}>
                    <h3>{progress.stationsVisited.length}/9</h3>
                    <p>Stations Visited</p>
                  </div>
                </div>
                
                <div className={styles.statCard}>
                  <div className={styles.statIcon}>🏆</div>
                  <div className={styles.statInfo}>
                    <h3>{progress.achievements.length}</h3>
                    <p>Achievements</p>
                  </div>
                </div>
              </div>

              <div className={styles.skillLevel}>
                <h3>Skill Level</h3>
                <div className={styles.levelBadge} style={{ color: skillLevel.color }}>
                  {skillLevel.level}
                </div>
                <div className={styles.levelProgress}>
                  <div 
                    className={styles.levelBar} 
                    style={{ 
                      width: `${Math.min((progress.totalXP % 500) / 500 * 100, 100)}%`,
                      backgroundColor: skillLevel.color 
                    }}
                  />
                </div>
                <p>{500 - (progress.totalXP % 500)} XP to next level</p>
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className={styles.achievements}>
              {progress.achievements.length === 0 ? (
                <div className={styles.emptyState}>
                  <p>🎯 Complete quests to unlock achievements!</p>
                </div>
              ) : (
                <div className={styles.achievementGrid}>
                  {progress.achievements.map(achievementId => {
                    const achievement = getAchievementDetails(achievementId);
                    return (
                      <div key={achievementId} className={styles.achievementCard}>
                        <div className={styles.achievementIcon}>{achievement.icon}</div>
                        <h4>{achievement.title}</h4>
                        <p>{achievement.description}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'quests' && (
            <div className={styles.questHistory}>
              {progress.completedQuests.length === 0 ? (
                <div className={styles.emptyState}>
                  <p>🎮 Start completing quests to see your history!</p>
                </div>
              ) : (
                <div className={styles.questList}>
                  {progress.completedQuests.slice().reverse().map((quest, index) => (
                    <div key={index} className={styles.questHistoryItem}>
                      <div className={styles.questIcon}>🎯</div>
                      <div className={styles.questDetails}>
                        <h4>{quest.questId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</h4>
                        <p>{quest.stationId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</p>
                      </div>
                      <div className={styles.questStats}>
                        <span className={styles.score}>{quest.score}%</span>
                        <span className={styles.xp}>+{quest.xpEarned} XP</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'export' && (
            <div className={styles.exportTab}>
              <div className={styles.exportInfo}>
                <h3>📄 Export Your Portfolio</h3>
                <p>
                  Download your SimWork progress as a JSON file that you can include 
                  in your portfolio or resume to showcase your demonstrated skills.
                </p>
                
                <div className={styles.exportStats}>
                  <div className={styles.exportStat}>
                    <strong>Skills Demonstrated:</strong> {progress.stationsVisited.length} areas
                  </div>
                  <div className={styles.exportStat}>
                    <strong>Quests Completed:</strong> {progress.questsCompleted} challenges
                  </div>
                  <div className={styles.exportStat}>
                    <strong>Total XP Earned:</strong> {progress.totalXP} points
                  </div>
                  <div className={styles.exportStat}>
                    <strong>Achievements:</strong> {progress.achievements.length} unlocked
                  </div>
                </div>
              </div>

              <div className={styles.exportActions}>
                <Button variant="primary" size="large" onClick={handleExport}>
                  📥 Download Portfolio Data
                </Button>
                <Button variant="ghost" size="medium" onClick={handleReset}>
                  🔄 Reset Progress
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressDashboard;
