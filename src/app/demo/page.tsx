'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Button from '@/components/ui/Button';
import WorkstationInterface from '@/simulation/tools/WorkstationInterface';
// import ProgressDashboard from '@/components/ui/ProgressDashboard';
// import { getUserProgress } from '@/utils/questStorage';
import styles from './demo.module.css';

// Dynamically import WorldRenderer to avoid SSR issues with Three.js
const WorldRenderer = dynamic(
  () => import('@/game/world/WorldRenderer'),
  { 
    ssr: false,
    loading: () => (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner} />
        <p>Loading 3D World...</p>
      </div>
    )
  }
);

interface DemoStats {
  timeSpent: number;
  stationsVisited: number;
  questsCompleted: number;
  skillPoints: number;
}

export default function DemoPage() {
  const [currentStation, setCurrentStation] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [showProgress, setShowProgress] = useState(false);
  const [demoStats, setDemoStats] = useState<DemoStats>({
    timeSpent: 0,
    stationsVisited: 0,
    questsCompleted: 0,
    skillPoints: 0,
  });

  // Timer for demo session
  useEffect(() => {
    const timer = setInterval(() => {
      setDemoStats(prev => ({
        ...prev,
        timeSpent: prev.timeSpent + 1,
      }));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleStationClick = (stationId: string) => {
    setCurrentStation(stationId);
    setDemoStats(prev => ({
      ...prev,
      stationsVisited: prev.stationsVisited + 1,
      skillPoints: prev.skillPoints + 10,
    }));
  };

  const handleQuestComplete = (questId: string, score: number) => {
    // Update local demo stats
    setDemoStats(prev => ({
      ...prev,
      questsCompleted: prev.questsCompleted + 1,
      skillPoints: prev.skillPoints + Math.floor(score * 2),
    }));

    // Progress is automatically saved by WorkstationInterface
    // No need to manually update here as it uses questStorage
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStationInfo = (stationId: string) => {
    const stations = {
      'dev-desk': {
        name: 'Developer Desk',
        description: 'Code challenges, debugging tasks, and algorithm problems',
        tools: ['VS Code', 'Terminal', 'Git', 'Docker'],
        quests: ['Fix the Bug', 'Optimize Algorithm', 'Code Review'],
      },
      'design-bay': {
        name: 'Design Bay',
        description: 'UI/UX design tasks, prototyping, and creative challenges',
        tools: ['Figma', 'Photoshop', 'Sketch', 'Principle'],
        quests: ['Design Landing Page', 'Create Logo', 'User Flow'],
      },
      'data-station': {
        name: 'Data Station',
        description: 'Data entry, analysis, and processing tasks',
        tools: ['Excel', 'SQL', 'Python', 'Tableau'],
        quests: ['Clean Dataset', 'Create Report', 'Data Visualization'],
      },
      'pm-board': {
        name: 'PM Boardroom',
        description: 'Project management, planning, and coordination tasks',
        tools: ['Jira', 'Slack', 'Notion', 'Gantt Charts'],
        quests: ['Plan Sprint', 'Stakeholder Meeting', 'Risk Assessment'],
      },
      'ai-lab': {
        name: 'AI Prompt Lab',
        description: 'AI prompt engineering and machine learning tasks',
        tools: ['ChatGPT', 'Claude', 'Jupyter', 'TensorFlow'],
        quests: ['Optimize Prompt', 'Train Model', 'AI Ethics Review'],
      },
    };
    return stations[stationId as keyof typeof stations];
  };

  return (
    <div className={styles.demoPage}>
      {/* Header */}
      <header className={styles.demoHeader}>
        <div className={styles.headerLeft}>
          <h1>SimWork Demo</h1>
          <p>Experience the future of work simulation</p>
        </div>
        
        <div className={styles.headerRight}>
          <div className={styles.demoStats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>{demoStats.questsCompleted}</span>
              <span className={styles.statLabel}>Quests</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>{demoStats.skillPoints}</span>
              <span className={styles.statLabel}>XP</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>{demoStats.stationsVisited}</span>
              <span className={styles.statLabel}>Stations</span>
            </div>
          </div>

          <div className={styles.headerActions}>
            <Button
              variant="ghost"
              size="small"
              onClick={() => setShowProgress(true)}
            >
              🏆 Progress
            </Button>
            <Button
              variant="ghost"
              size="small"
              onClick={toggleFullscreen}
            >
              {isFullscreen ? '🗗' : '🗖'} Fullscreen
            </Button>
            
            <Button
              variant="secondary"
              size="small"
              href="/"
            >
              ← Back to Home
            </Button>
          </div>
        </div>
      </header>

      {/* Main Demo Area */}
      <main className={styles.demoMain}>
        <div className={styles.worldContainer}>
          <WorldRenderer 
            onStationClick={handleStationClick}
            className={styles.worldRenderer}
          />
        </div>

        {/* Workstation Interface */}
        {currentStation && (
          <WorkstationInterface
            stationId={currentStation}
            stationName={getStationInfo(currentStation)?.name || 'Unknown Station'}
            onComplete={handleQuestComplete}
            onClose={() => setCurrentStation(null)}
          />
        )}
      </main>

      {/* Tutorial Overlay */}
      <div className={styles.tutorialOverlay}>
        <div className={styles.tutorialStep}>
          <div className={styles.stepNumber}>1</div>
          <p>Use WASD or Arrow Keys to move around</p>
        </div>
        <div className={styles.tutorialStep}>
          <div className={styles.stepNumber}>2</div>
          <p>Click workstations to start real quests</p>
        </div>
        <div className={styles.tutorialStep}>
          <div className={styles.stepNumber}>3</div>
          <p>Complete quests to earn XP and prove skills</p>
        </div>
        <div className={styles.tutorialStep}>
          <div className={styles.stepNumber}>4</div>
          <p>Explore 9 different professional roles</p>
        </div>
      </div>

      {/* Welcome Modal */}
      {showWelcome && (
        <div className={styles.welcomeModal}>
          <div className={styles.welcomeContent}>
            <h2>Welcome to SimWork Demo! 🎮</h2>
            <div className={styles.welcomeInstructions}>
              <div className={styles.instruction}>
                <span className={styles.instructionIcon}>⌨️</span>
                <p><strong>Movement:</strong> Use WASD or Arrow Keys to walk around the office</p>
              </div>
              <div className={styles.instruction}>
                <span className={styles.instructionIcon}>🖱️</span>
                <p><strong>Camera:</strong> Click and drag to rotate, scroll to zoom</p>
              </div>
              <div className={styles.instruction}>
                <span className={styles.instructionIcon}>🎯</span>
                <p><strong>Interact:</strong> Click on glowing workstations to start quests</p>
              </div>
              <div className={styles.instruction}>
                <span className={styles.instructionIcon}>🏆</span>
                <p><strong>Goal:</strong> Complete quests to earn XP and showcase your skills</p>
              </div>
            </div>
            <div className={styles.welcomeActions}>
              <Button
                variant="primary"
                size="large"
                onClick={() => setShowWelcome(false)}
              >
                🚀 Start Demo
              </Button>
              <Button
                variant="ghost"
                size="medium"
                href="/sign-up"
              >
                📝 Skip to Sign Up
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Progress Dashboard */}
      {showProgress && (
        <div className={styles.progressModal}>
          <div className={styles.progressContent}>
            <h3>🏆 Progress Dashboard</h3>
            <p>Coming soon! Your progress is being tracked.</p>
            <button onClick={() => setShowProgress(false)}>Close</button>
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <div className={styles.bottomCTA}>
        <div className={styles.ctaContent}>
          <h3>Ready to prove your skills?</h3>
          <p>Join thousands of professionals showcasing their abilities in SimWork</p>
          <div className={styles.ctaButtons}>
            <Button variant="primary" size="large" href="/sign-up">
              🎮 Create Account
            </Button>
            <Button variant="ghost" size="large" href="/pitch-deck">
              📊 View Pitch Deck
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
