// Quest Progress Storage and Management

export interface QuestResult {
  questId: string;
  stationId: string;
  score: number;
  xpEarned: number;
  completedAt: string;
  timeSpent: number;
}

export interface UserProgress {
  totalXP: number;
  questsCompleted: number;
  stationsVisited: string[];
  completedQuests: QuestResult[];
  achievements: string[];
  lastActive: string;
}

const STORAGE_KEY = 'simwork_progress';

// Get user progress from localStorage
export const getUserProgress = (): UserProgress => {
  if (typeof window === 'undefined') {
    return getDefaultProgress();
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading user progress:', error);
  }
  
  return getDefaultProgress();
};

// Save user progress to localStorage
export const saveUserProgress = (progress: UserProgress): void => {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving user progress:', error);
  }
};

// Get default progress structure
const getDefaultProgress = (): UserProgress => ({
  totalXP: 0,
  questsCompleted: 0,
  stationsVisited: [],
  completedQuests: [],
  achievements: [],
  lastActive: new Date().toISOString(),
});

// Save quest completion
export const saveQuestCompletion = (
  questId: string,
  stationId: string,
  score: number,
  xpEarned: number,
  timeSpent: number
): UserProgress => {
  const progress = getUserProgress();
  
  // Create quest result
  const questResult: QuestResult = {
    questId,
    stationId,
    score,
    xpEarned,
    completedAt: new Date().toISOString(),
    timeSpent,
  };
  
  // Update progress
  progress.totalXP += xpEarned;
  progress.questsCompleted += 1;
  progress.completedQuests.push(questResult);
  progress.lastActive = new Date().toISOString();
  
  // Add station to visited list if not already there
  if (!progress.stationsVisited.includes(stationId)) {
    progress.stationsVisited.push(stationId);
  }
  
  // Check for achievements
  const newAchievements = checkAchievements(progress);
  progress.achievements = [...new Set([...progress.achievements, ...newAchievements])];
  
  // Save updated progress
  saveUserProgress(progress);
  
  return progress;
};

// Check for new achievements
const checkAchievements = (progress: UserProgress): string[] => {
  const achievements: string[] = [];
  
  // First Quest
  if (progress.questsCompleted === 1) {
    achievements.push('first_quest');
  }
  
  // Quest Milestones
  if (progress.questsCompleted >= 5) {
    achievements.push('quest_novice');
  }
  if (progress.questsCompleted >= 10) {
    achievements.push('quest_expert');
  }
  if (progress.questsCompleted >= 20) {
    achievements.push('quest_master');
  }
  
  // XP Milestones
  if (progress.totalXP >= 500) {
    achievements.push('xp_collector');
  }
  if (progress.totalXP >= 1000) {
    achievements.push('xp_hoarder');
  }
  if (progress.totalXP >= 2000) {
    achievements.push('xp_legend');
  }
  
  // Station Explorer
  if (progress.stationsVisited.length >= 3) {
    achievements.push('station_explorer');
  }
  if (progress.stationsVisited.length >= 6) {
    achievements.push('station_wanderer');
  }
  if (progress.stationsVisited.length >= 9) {
    achievements.push('station_master');
  }
  
  // Perfect Scores
  const perfectScores = progress.completedQuests.filter(q => q.score >= 95).length;
  if (perfectScores >= 3) {
    achievements.push('perfectionist');
  }
  
  // Speed Runner (completed quest in under 60 seconds)
  const speedRuns = progress.completedQuests.filter(q => q.timeSpent < 60).length;
  if (speedRuns >= 2) {
    achievements.push('speed_runner');
  }
  
  return achievements;
};

// Get achievement details
export const getAchievementDetails = (achievementId: string) => {
  const achievements: Record<string, { title: string; description: string; icon: string }> = {
    first_quest: {
      title: 'First Steps',
      description: 'Complete your first quest',
      icon: '🎯',
    },
    quest_novice: {
      title: 'Quest Novice',
      description: 'Complete 5 quests',
      icon: '🏅',
    },
    quest_expert: {
      title: 'Quest Expert',
      description: 'Complete 10 quests',
      icon: '🏆',
    },
    quest_master: {
      title: 'Quest Master',
      description: 'Complete 20 quests',
      icon: '👑',
    },
    xp_collector: {
      title: 'XP Collector',
      description: 'Earn 500 total XP',
      icon: '💎',
    },
    xp_hoarder: {
      title: 'XP Hoarder',
      description: 'Earn 1000 total XP',
      icon: '💰',
    },
    xp_legend: {
      title: 'XP Legend',
      description: 'Earn 2000 total XP',
      icon: '⭐',
    },
    station_explorer: {
      title: 'Station Explorer',
      description: 'Visit 3 different workstations',
      icon: '🗺️',
    },
    station_wanderer: {
      title: 'Station Wanderer',
      description: 'Visit 6 different workstations',
      icon: '🧭',
    },
    station_master: {
      title: 'Station Master',
      description: 'Visit all 9 workstations',
      icon: '🌟',
    },
    perfectionist: {
      title: 'Perfectionist',
      description: 'Score 95%+ on 3 quests',
      icon: '💯',
    },
    speed_runner: {
      title: 'Speed Runner',
      description: 'Complete 2 quests in under 60 seconds',
      icon: '⚡',
    },
  };
  
  return achievements[achievementId] || {
    title: 'Unknown Achievement',
    description: 'Mystery achievement',
    icon: '❓',
  };
};

// Export user data for portfolio/resume
export const exportUserData = (): string => {
  const progress = getUserProgress();
  
  const exportData = {
    summary: {
      totalXP: progress.totalXP,
      questsCompleted: progress.questsCompleted,
      stationsVisited: progress.stationsVisited.length,
      achievements: progress.achievements.length,
    },
    skills: getSkillBreakdown(progress),
    achievements: progress.achievements.map(id => getAchievementDetails(id)),
    questHistory: progress.completedQuests.map(quest => ({
      station: quest.stationId,
      quest: quest.questId,
      score: quest.score,
      xp: quest.xpEarned,
      date: quest.completedAt,
    })),
    generatedAt: new Date().toISOString(),
  };
  
  return JSON.stringify(exportData, null, 2);
};

// Get skill breakdown by station
const getSkillBreakdown = (progress: UserProgress) => {
  const skillMap: Record<string, string> = {
    'dev-desk': 'Software Development',
    'design-bay': 'UI/UX Design',
    'data-station': 'Data Analysis',
    'pm-board': 'Project Management',
    'ai-lab': 'AI Engineering',
    'qa-station': 'Quality Assurance',
    'devops-hub': 'DevOps Engineering',
    'security-desk': 'Cybersecurity',
    'marketing-bay': 'Digital Marketing',
  };
  
  const skills: Record<string, { xp: number; quests: number; avgScore: number }> = {};
  
  progress.completedQuests.forEach(quest => {
    const skillName = skillMap[quest.stationId] || quest.stationId;
    
    if (!skills[skillName]) {
      skills[skillName] = { xp: 0, quests: 0, avgScore: 0 };
    }
    
    skills[skillName].xp += quest.xpEarned;
    skills[skillName].quests += 1;
    skills[skillName].avgScore = 
      (skills[skillName].avgScore * (skills[skillName].quests - 1) + quest.score) / 
      skills[skillName].quests;
  });
  
  return skills;
};

// Reset progress (for testing)
export const resetProgress = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
};
