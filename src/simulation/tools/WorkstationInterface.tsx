'use client';

import React, { useState, useEffect } from 'react';
import Button from '@/components/ui/Button';
import { saveQuestCompletion, getUserProgress, getAchievementDetails } from '@/utils/questStorage';
import styles from './WorkstationInterface.module.css';

interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  xp: number;
  timeLimit?: number;
  completed?: boolean;
}

interface WorkstationProps {
  stationId: string;
  stationName: string;
  onComplete: (questId: string, score: number) => void;
  onClose: () => void;
}

const stationQuests: Record<string, Quest[]> = {
  'dev-desk': [
    {
      id: 'fix-bug',
      title: 'Debug React Component',
      description: 'Find and fix the bug causing the component to crash',
      difficulty: 'medium',
      xp: 150,
      timeLimit: 180,
    },
    {
      id: 'optimize-code',
      title: 'Optimize Algorithm',
      description: 'Improve the performance of this sorting algorithm',
      difficulty: 'hard',
      xp: 250,
      timeLimit: 300,
    },
    {
      id: 'write-tests',
      title: 'Write Unit Tests',
      description: 'Create comprehensive test coverage for this function',
      difficulty: 'easy',
      xp: 100,
      timeLimit: 120,
    },
  ],
  'design-bay': [
    {
      id: 'landing-page',
      title: 'Design Landing Page',
      description: 'Create a modern, responsive landing page design',
      difficulty: 'medium',
      xp: 180,
      timeLimit: 240,
    },
    {
      id: 'logo-design',
      title: 'Create Brand Logo',
      description: 'Design a memorable logo for a tech startup',
      difficulty: 'hard',
      xp: 300,
      timeLimit: 360,
    },
    {
      id: 'user-flow',
      title: 'Map User Journey',
      description: 'Create a user flow diagram for an e-commerce app',
      difficulty: 'easy',
      xp: 120,
      timeLimit: 150,
    },
  ],
  'data-station': [
    {
      id: 'clean-dataset',
      title: 'Clean Sales Data',
      description: 'Remove duplicates and fix inconsistencies in the dataset',
      difficulty: 'easy',
      xp: 100,
      timeLimit: 300,
    },
    {
      id: 'create-dashboard',
      title: 'Build Analytics Dashboard',
      description: 'Create interactive charts showing key business metrics',
      difficulty: 'hard',
      xp: 280,
      timeLimit: 720,
    },
    {
      id: 'sql-queries',
      title: 'Write Complex Queries',
      description: 'Extract insights from multiple related database tables',
      difficulty: 'medium',
      xp: 200,
      timeLimit: 450,
    },
  ],
  'pm-board': [
    {
      id: 'sprint-planning',
      title: 'Plan Sprint Backlog',
      description: 'Organize and prioritize user stories for the next sprint',
      difficulty: 'medium',
      xp: 160,
      timeLimit: 480,
    },
    {
      id: 'stakeholder-meeting',
      title: 'Facilitate Stakeholder Meeting',
      description: 'Lead a meeting to align on project requirements',
      difficulty: 'hard',
      xp: 220,
      timeLimit: 600,
    },
    {
      id: 'risk-assessment',
      title: 'Conduct Risk Analysis',
      description: 'Identify and mitigate potential project risks',
      difficulty: 'easy',
      xp: 130,
      timeLimit: 360,
    },
  ],
  'ai-lab': [
    {
      id: 'prompt-optimization',
      title: 'Optimize AI Prompt',
      description: 'Improve prompt engineering for better AI responses',
      difficulty: 'medium',
      xp: 170,
      timeLimit: 180,
    },
    {
      id: 'model-training',
      title: 'Train Classification Model',
      description: 'Build and train a machine learning model for text classification',
      difficulty: 'hard',
      xp: 350,
      timeLimit: 300,
    },
    {
      id: 'ethics-review',
      title: 'AI Ethics Assessment',
      description: 'Evaluate AI system for bias and ethical considerations',
      difficulty: 'easy',
      xp: 110,
      timeLimit: 120,
    },
  ],
  'qa-station': [
    {
      id: 'test-automation',
      title: 'Automate Test Suite',
      description: 'Create automated tests for web application',
      difficulty: 'medium',
      xp: 160,
      timeLimit: 200,
    },
    {
      id: 'bug-reproduction',
      title: 'Reproduce Bug Report',
      description: 'Investigate and reproduce reported user issues',
      difficulty: 'easy',
      xp: 90,
      timeLimit: 120,
    },
    {
      id: 'performance-testing',
      title: 'Performance Testing',
      description: 'Test application performance under load',
      difficulty: 'hard',
      xp: 220,
      timeLimit: 240,
    },
  ],
  'devops-hub': [
    {
      id: 'deploy-pipeline',
      title: 'Setup CI/CD Pipeline',
      description: 'Configure automated deployment pipeline',
      difficulty: 'hard',
      xp: 280,
      timeLimit: 300,
    },
    {
      id: 'monitor-setup',
      title: 'Configure Monitoring',
      description: 'Set up application monitoring and alerts',
      difficulty: 'medium',
      xp: 180,
      timeLimit: 180,
    },
    {
      id: 'infrastructure',
      title: 'Provision Infrastructure',
      description: 'Deploy cloud infrastructure using IaC',
      difficulty: 'hard',
      xp: 320,
      timeLimit: 360,
    },
  ],
  'security-desk': [
    {
      id: 'vulnerability-scan',
      title: 'Security Vulnerability Scan',
      description: 'Scan application for security vulnerabilities',
      difficulty: 'medium',
      xp: 190,
      timeLimit: 200,
    },
    {
      id: 'penetration-test',
      title: 'Penetration Testing',
      description: 'Conduct security penetration testing',
      difficulty: 'hard',
      xp: 300,
      timeLimit: 300,
    },
    {
      id: 'security-audit',
      title: 'Code Security Audit',
      description: 'Review code for security best practices',
      difficulty: 'easy',
      xp: 120,
      timeLimit: 150,
    },
  ],
  'marketing-bay': [
    {
      id: 'campaign-strategy',
      title: 'Marketing Campaign Strategy',
      description: 'Develop comprehensive marketing campaign',
      difficulty: 'medium',
      xp: 170,
      timeLimit: 240,
    },
    {
      id: 'content-creation',
      title: 'Content Creation',
      description: 'Create engaging marketing content',
      difficulty: 'easy',
      xp: 100,
      timeLimit: 120,
    },
    {
      id: 'analytics-report',
      title: 'Marketing Analytics Report',
      description: 'Analyze campaign performance and ROI',
      difficulty: 'hard',
      xp: 250,
      timeLimit: 280,
    },
  ],
};

export const WorkstationInterface: React.FC<WorkstationProps> = ({
  stationId,
  stationName,
  onComplete,
  onClose,
}) => {
  const [selectedQuest, setSelectedQuest] = useState<Quest | null>(null);
  const [isWorking, setIsWorking] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [newAchievements, setNewAchievements] = useState<string[]>([]);
  const [showAchievements, setShowAchievements] = useState(false);

  const quests = stationQuests[stationId] || [];

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isWorking && timeRemaining !== null && timeRemaining > 0) {
      timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev === null || prev <= 1) {
            setIsWorking(false);
            // Auto-complete quest when time runs out
            if (selectedQuest && progress >= 50) {
              const score = Math.floor(progress);
              onComplete(selectedQuest.id, score);
              setSelectedQuest(null);
            }
            setProgress(0);
            return null;
          }
          return prev - 1;
        });

        // Faster progress for demo purposes
        setProgress(prev => {
          const increment = 100 / (selectedQuest?.timeLimit || 120);
          return Math.min(prev + increment, 100);
        });
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isWorking, timeRemaining, selectedQuest, progress, onComplete]);

  const startQuest = (quest: Quest) => {
    setSelectedQuest(quest);
    setIsWorking(true);
    setTimeRemaining(quest.timeLimit || 300);
    setProgress(0);
    setStartTime(Date.now());
    setNewAchievements([]);
    setShowAchievements(false);
  };

  const completeQuest = () => {
    if (selectedQuest && startTime) {
      const score = Math.floor(progress);
      const timeSpent = Math.floor((Date.now() - startTime) / 1000); // in seconds

      // Save quest completion to storage
      const updatedProgress = saveQuestCompletion(
        selectedQuest.id,
        stationId,
        score,
        selectedQuest.xp,
        timeSpent
      );

      // Check for new achievements
      const currentAchievements = getUserProgress().achievements;
      const newAchievementIds = updatedProgress.achievements.filter(
        id => !currentAchievements.includes(id)
      );

      if (newAchievementIds.length > 0) {
        setNewAchievements(newAchievementIds);
        setShowAchievements(true);
      }

      // Call parent completion handler
      onComplete(selectedQuest.id, score);
      setIsWorking(false);

      // Mark quest as completed
      selectedQuest.completed = true;

      setSelectedQuest(null);
      setTimeRemaining(null);
      setProgress(0);
      setStartTime(null);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '#00ff88';
      case 'medium': return '#00d4ff';
      case 'hard': return '#ff0080';
      default: return '#ffffff';
    }
  };

  const getQuestCode = (questId: string, lineIndex: number) => {
    const codeSnippets: Record<string, string[]> = {
      'fix-bug': [
        'function calculateTotal(items) {',
        '  let total = 0;',
        '  for (let item of items) {',
        '    total += item.price * item.quantity;',
        '  }',
        '  return total;',
        '}',
        '// Bug fixed: Added null check'
      ],
      'optimize-code': [
        'const sortedArray = quickSort(data);',
        'function quickSort(arr) {',
        '  if (arr.length <= 1) return arr;',
        '  const pivot = arr[0];',
        '  const left = arr.filter(x => x < pivot);',
        '  const right = arr.filter(x => x > pivot);',
        '  return [...quickSort(left), pivot, ...quickSort(right)];',
        '}'
      ],
      'landing-page': [
        '<div className="hero-section">',
        '  <h1>Welcome to Our Platform</h1>',
        '  <p>Revolutionary solution for modern teams</p>',
        '  <button className="cta-button">Get Started</button>',
        '</div>',
        '<style>',
        '  .hero-section { padding: 4rem 2rem; }',
        '  .cta-button { background: #007bff; }'
      ],
      'clean-dataset': [
        'import pandas as pd',
        'df = pd.read_csv("sales_data.csv")',
        'df.drop_duplicates(inplace=True)',
        'df.fillna(method="forward", inplace=True)',
        'df["date"] = pd.to_datetime(df["date"])',
        'df = df[df["amount"] > 0]',
        'df.to_csv("cleaned_data.csv", index=False)',
        'print(f"Cleaned {len(df)} records")'
      ],
      default: [
        '// Working on quest...',
        'function processTask() {',
        '  console.log("Processing...");',
        '  return "Task completed";',
        '}',
        '',
        'processTask();',
        '// Quest in progress...'
      ]
    };

    const lines = codeSnippets[questId] || codeSnippets.default;
    return lines[lineIndex] || '';
  };

  return (
    <div className={styles.workstationInterface}>
      <div className={styles.header}>
        <h2>{stationName}</h2>
        <button className={styles.closeButton} onClick={onClose}>
          ✕
        </button>
      </div>

      {!selectedQuest ? (
        <div className={styles.questSelection}>
          <h3>Available Quests</h3>
          <p>Choose a quest to start working and earn XP</p>
          
          <div className={styles.questList}>
            {quests.map((quest) => (
              <div
                key={quest.id}
                className={`${styles.questCard} ${quest.completed ? styles.completed : ''}`}
                style={{ '--difficulty-color': getDifficultyColor(quest.difficulty) } as React.CSSProperties}
              >
                <div className={styles.questHeader}>
                  <h4>{quest.title}</h4>
                  <div className={styles.questMeta}>
                    <span className={styles.difficulty}>{quest.difficulty}</span>
                    <span className={styles.xp}>{quest.xp} XP</span>
                  </div>
                </div>
                
                <p className={styles.questDescription}>{quest.description}</p>
                
                <div className={styles.questFooter}>
                  <span className={styles.timeLimit}>
                    ⏱️ {quest.timeLimit ? formatTime(quest.timeLimit) : 'No limit'}
                  </span>
                  
                  <Button
                    variant="primary"
                    size="small"
                    onClick={() => startQuest(quest)}
                    disabled={quest.completed}
                  >
                    {quest.completed ? '✅ Completed' : '🚀 Start Quest'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className={styles.questExecution}>
          <div className={styles.questInfo}>
            <h3>{selectedQuest.title}</h3>
            <p>{selectedQuest.description}</p>
          </div>

          <div className={styles.workArea}>
            <div className={styles.progressSection}>
              <div className={styles.progressHeader}>
                <span>Progress: {Math.floor(progress)}%</span>
                {timeRemaining !== null && (
                  <span className={styles.timer}>
                    ⏱️ {formatTime(timeRemaining)}
                  </span>
                )}
              </div>
              
              <div className={styles.progressBar}>
                <div 
                  className={styles.progressFill}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className={styles.simulator}>
              <div className={styles.simulatorContent}>
                <div className={styles.codeEditor}>
                  <div className={styles.editorHeader}>
                    <span>🔧 {stationName} Simulator</span>
                    {timeRemaining !== null && (
                      <span className={styles.timeDisplay}>
                        ⏱️ {formatTime(timeRemaining)}
                      </span>
                    )}
                  </div>
                  <div className={styles.editorContent}>
                    <div className={styles.workingIndicator}>
                      {isWorking ? (
                        <>
                          <div className={styles.questWorkspace}>
                            <div className={styles.questHeader}>
                              <h4>🎯 {selectedQuest?.title}</h4>
                              <div className={styles.questMeta}>
                                <span className={styles.difficulty} style={{ backgroundColor: getDifficultyColor(selectedQuest?.difficulty || 'easy') }}>
                                  {selectedQuest?.difficulty?.toUpperCase()}
                                </span>
                                <span className={styles.xpReward}>{selectedQuest?.xp} XP</span>
                              </div>
                            </div>

                            <div className={styles.questDescription}>
                              <p>{selectedQuest?.description}</p>
                            </div>

                            <div className={styles.questSimulator}>
                              <div className={styles.simulatorHeader}>
                                <span>🔧 Working Environment</span>
                                <span className={styles.progressPercent}>{Math.floor(progress)}%</span>
                              </div>

                              <div className={styles.codeSimulator}>
                                <div className={styles.codeLines}>
                                  {Array.from({ length: 8 }, (_, i) => (
                                    <div
                                      key={i}
                                      className={`${styles.codeLine} ${i < (progress / 100) * 8 ? styles.completed : ''}`}
                                    >
                                      <span className={styles.lineNumber}>{i + 1}</span>
                                      <span className={styles.lineContent}>
                                        {getQuestCode(selectedQuest?.id || '', i)}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className={styles.questActions}>
                                <div className={styles.actionButton} onClick={() => setProgress(prev => Math.min(prev + 10, 100))}>
                                  🔧 Debug Code
                                </div>
                                <div className={styles.actionButton} onClick={() => setProgress(prev => Math.min(prev + 15, 100))}>
                                  ✅ Run Tests
                                </div>
                                <div className={styles.actionButton} onClick={() => setProgress(prev => Math.min(prev + 20, 100))}>
                                  🚀 Deploy
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className={styles.questComplete}>
                            <div className={styles.successIcon}>🎉</div>
                            <h3>Quest Completed!</h3>
                            <p className={styles.completionMessage}>
                              Great work! You earned {selectedQuest?.xp} XP
                            </p>
                            <div className={styles.completionStats}>
                              <div className={styles.completionStat}>
                                <span>⏱️ Time</span>
                                <span>{selectedQuest?.timeLimit ? formatTime((selectedQuest.timeLimit || 0) - (timeRemaining || 0)) : 'N/A'}</span>
                              </div>
                              <div className={styles.completionStat}>
                                <span>📊 Score</span>
                                <span>{Math.floor(progress)}%</span>
                              </div>
                              <div className={styles.completionStat}>
                                <span>🏆 XP Earned</span>
                                <span>{selectedQuest?.xp}</span>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.questActions}>
              {isWorking ? (
                <>
                  <Button
                    variant="secondary"
                    size="medium"
                    onClick={completeQuest}
                    disabled={progress < 70}
                  >
                    {progress >= 70 ? '✅ Complete Quest' : `⏳ ${Math.floor(70 - progress)}% remaining`}
                  </Button>
                  <Button
                    variant="ghost"
                    size="medium"
                    onClick={() => {
                      setIsWorking(false);
                      setSelectedQuest(null);
                      setTimeRemaining(null);
                      setProgress(0);
                    }}
                  >
                    ❌ Cancel Quest
                  </Button>
                </>
              ) : (
                <Button
                  variant="primary"
                  size="medium"
                  onClick={() => {
                    setSelectedQuest(null);
                    setProgress(0);
                  }}
                >
                  🎯 Choose Another Quest
                </Button>
              )}

              <Button
                variant="ghost"
                size="medium"
                onClick={onClose}
              >
                🚪 Exit Station
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Achievement Notifications */}
      {showAchievements && newAchievements.length > 0 && (
        <div className={styles.achievementModal}>
          <div className={styles.achievementContent}>
            <h3>🎉 New Achievement{newAchievements.length > 1 ? 's' : ''} Unlocked!</h3>
            <div className={styles.achievementList}>
              {newAchievements.map(achievementId => {
                const achievement = getAchievementDetails(achievementId);
                return (
                  <div key={achievementId} className={styles.achievementItem}>
                    <span className={styles.achievementIcon}>{achievement.icon}</span>
                    <div className={styles.achievementDetails}>
                      <h4>{achievement.title}</h4>
                      <p>{achievement.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <Button
              variant="primary"
              size="medium"
              onClick={() => setShowAchievements(false)}
            >
              🎯 Continue
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkstationInterface;
