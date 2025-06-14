'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '@/components/ui/Button';
import ParallaxBackground from '@/components/effects/ParallaxBackground';
import styles from './roadmap.module.css';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface RoadmapPhase {
  id: string;
  phase: string;
  title: string;
  timeline: string;
  status: 'completed' | 'in-progress' | 'planned';
  description: string;
  features: string[];
  milestones: string[];
  investment?: string;
  team?: string;
  color: string;
}

const roadmapPhases: RoadmapPhase[] = [
  {
    id: 'mvp',
    phase: 'Phase 1',
    title: 'MVP Launch',
    timeline: 'Q1 2024 - Q2 2024',
    status: 'completed',
    description: 'Core 2.5D simulation platform with basic workstations and quest system.',
    features: [
      '2.5D office environment with navigation',
      'Five interactive workstations',
      'Basic AI quest generation',
      'User profiles and progress tracking',
      'Real-time performance metrics',
      'Freelancer discovery system'
    ],
    milestones: [
      '✅ Beta launch with 1,000 users',
      '✅ 5 workstation types implemented',
      '✅ Basic quest system operational',
      '✅ User authentication and profiles'
    ],
    color: '#00ff88',
  },
  {
    id: 'growth',
    phase: 'Phase 2',
    title: 'Market Expansion',
    timeline: 'Q3 2024 - Q4 2024',
    status: 'in-progress',
    description: 'Enhanced features, mobile support, and enterprise partnerships.',
    features: [
      'Advanced AI quest generation',
      'Mobile app (iOS & Android)',
      'Enhanced 3D graphics and animations',
      'Team collaboration features',
      'Advanced analytics dashboard',
      'API for enterprise integrations'
    ],
    milestones: [
      '🔄 10,000+ active users',
      '🔄 Mobile app beta release',
      '🔄 Enterprise pilot programs',
      '⏳ Advanced AI implementation'
    ],
    investment: '$2M Seed Round',
    team: '15 employees',
    color: '#00d4ff',
  },
  {
    id: 'scale',
    phase: 'Phase 3',
    title: 'Platform Scaling',
    timeline: 'Q1 2025 - Q4 2025',
    status: 'planned',
    description: 'Multi-language support, advanced AI, and global market expansion.',
    features: [
      'Multi-language platform (10+ languages)',
      'Advanced AI coaching and mentoring',
      'VR/AR integration capabilities',
      'Custom enterprise workspaces',
      'Blockchain-based skill verification',
      'Global talent marketplace'
    ],
    milestones: [
      '🎯 100,000+ users globally',
      '🎯 Enterprise revenue $10M+',
      '🎯 VR/AR beta launch',
      '🎯 International expansion'
    ],
    investment: '$5M Series A',
    team: '50 employees',
    color: '#b300ff',
  },
  {
    id: 'domination',
    phase: 'Phase 4',
    title: 'Market Leadership',
    timeline: 'Q1 2026 - Q4 2026',
    status: 'planned',
    description: 'Industry standard platform with AI-powered workforce solutions.',
    features: [
      'Full VR/AR immersive experiences',
      'AI-powered workforce planning',
      'Automated skill certification',
      'Global compliance frameworks',
      'Advanced predictive analytics',
      'White-label enterprise solutions'
    ],
    milestones: [
      '🎯 1M+ users worldwide',
      '🎯 $100M+ annual revenue',
      '🎯 IPO preparation',
      '🎯 Industry standard platform'
    ],
    investment: '$20M Series B',
    team: '200+ employees',
    color: '#ff0080',
  },
  {
    id: 'future',
    phase: 'Phase 5',
    title: 'Future Vision',
    timeline: '2027 and Beyond',
    status: 'planned',
    description: 'Revolutionary AI-driven work ecosystem and metaverse integration.',
    features: [
      'Full metaverse integration',
      'AI-generated virtual worlds',
      'Quantum computing optimization',
      'Neural interface compatibility',
      'Autonomous skill development',
      'Global work ecosystem platform'
    ],
    milestones: [
      '🎯 10M+ users globally',
      '🎯 $1B+ valuation',
      '🎯 Metaverse standard',
      '🎯 AI workforce revolution'
    ],
    investment: 'IPO / Strategic Partnerships',
    team: '1000+ employees',
    color: '#ff6600',
  },
];

export default function RoadmapPage() {
  const [selectedPhase, setSelectedPhase] = useState<string | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLElement>(null);
  const detailsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Hero animation
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          delay: 0.5,
        }
      );
    }

    // Timeline animation
    if (timelineRef.current) {
      const phases = timelineRef.current.querySelectorAll(`.${styles.phaseCard}`);
      
      gsap.fromTo(
        phases,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return '✅';
      case 'in-progress':
        return '🔄';
      case 'planned':
        return '🎯';
      default:
        return '⏳';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      case 'planned':
        return 'Planned';
      default:
        return 'Pending';
    }
  };

  return (
    <div className={styles.roadmapPage}>
      {/* Hero Section */}
      <section ref={heroRef} className={styles.heroSection}>
        <ParallaxBackground height="100vh" className={styles.heroBackground}>
          <div className={styles.heroContent}>
            <h1>SimWork Roadmap</h1>
            <p>
              Our journey to revolutionize the future of work assessment and 
              talent discovery through immersive simulation technology.
            </p>
            <div className={styles.heroStats}>
              <div className={styles.heroStat}>
                <span>5</span>
                <label>Development Phases</label>
              </div>
              <div className={styles.heroStat}>
                <span>3</span>
                <label>Years to Market Leadership</label>
              </div>
              <div className={styles.heroStat}>
                <span>$1B+</span>
                <label>Target Valuation</label>
              </div>
            </div>
          </div>
        </ParallaxBackground>
      </section>

      {/* Timeline Section */}
      <section ref={timelineRef} className={styles.timelineSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Development Timeline</h2>
            <p>Strategic phases designed to capture market share and establish dominance</p>
          </div>

          <div className={styles.timeline}>
            {roadmapPhases.map((phase, index) => (
              <div
                key={phase.id}
                className={`${styles.phaseCard} ${
                  selectedPhase === phase.id ? styles.selected : ''
                }`}
                style={{ '--phase-color': phase.color } as React.CSSProperties}
                onClick={() => setSelectedPhase(selectedPhase === phase.id ? null : phase.id)}
              >
                <div className={styles.phaseHeader}>
                  <div className={styles.phaseNumber}>{index + 1}</div>
                  <div className={styles.phaseInfo}>
                    <div className={styles.phaseLabel}>{phase.phase}</div>
                    <h3>{phase.title}</h3>
                    <div className={styles.phaseTimeline}>{phase.timeline}</div>
                  </div>
                  <div className={styles.phaseStatus}>
                    <span className={styles.statusIcon}>{getStatusIcon(phase.status)}</span>
                    <span className={styles.statusLabel}>{getStatusLabel(phase.status)}</span>
                  </div>
                </div>

                <p className={styles.phaseDescription}>{phase.description}</p>

                {selectedPhase === phase.id && (
                  <div className={styles.phaseDetails}>
                    <div className={styles.detailsGrid}>
                      <div className={styles.detailSection}>
                        <h4>Key Features</h4>
                        <ul>
                          {phase.features.map((feature, featureIndex) => (
                            <li key={featureIndex}>{feature}</li>
                          ))}
                        </ul>
                      </div>

                      <div className={styles.detailSection}>
                        <h4>Milestones</h4>
                        <ul>
                          {phase.milestones.map((milestone, milestoneIndex) => (
                            <li key={milestoneIndex}>{milestone}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {(phase.investment || phase.team) && (
                      <div className={styles.phaseMetrics}>
                        {phase.investment && (
                          <div className={styles.metric}>
                            <span className={styles.metricLabel}>Investment</span>
                            <span className={styles.metricValue}>{phase.investment}</span>
                          </div>
                        )}
                        {phase.team && (
                          <div className={styles.metric}>
                            <span className={styles.metricLabel}>Team Size</span>
                            <span className={styles.metricValue}>{phase.team}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Focus */}
      <section className={styles.currentFocusSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Current Focus: Phase 2</h2>
            <p>What we're building right now to accelerate growth</p>
          </div>

          <div className={styles.focusGrid}>
            <div className={styles.focusCard}>
              <div className={styles.focusIcon}>📱</div>
              <h4>Mobile App Development</h4>
              <p>Native iOS and Android apps for on-the-go skill assessment</p>
              <div className={styles.progress}>
                <div className={styles.progressBar} style={{ width: '75%' }}></div>
                <span>75% Complete</span>
              </div>
              <Button variant="ghost" size="small" href="/demo">
                Preview Mobile
              </Button>
            </div>

            <div className={styles.focusCard}>
              <div className={styles.focusIcon}>🤖</div>
              <h4>Advanced AI Engine</h4>
              <p>Machine learning algorithms for personalized quest generation</p>
              <div className={styles.progress}>
                <div className={styles.progressBar} style={{ width: '60%' }}></div>
                <span>60% Complete</span>
              </div>
              <Button variant="ghost" size="small" href="/demo">
                Test AI Quests
              </Button>
            </div>

            <div className={styles.focusCard}>
              <div className={styles.focusIcon}>🏢</div>
              <h4>Enterprise Platform</h4>
              <p>B2B dashboard and API for enterprise customers</p>
              <div className={styles.progress}>
                <div className={styles.progressBar} style={{ width: '45%' }}></div>
                <span>45% Complete</span>
              </div>
              <Button variant="ghost" size="small" href="/pitch-deck">
                View Enterprise
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2>Join Our Journey</h2>
            <p>
              Be part of the revolution that's reshaping how the world works. 
              Whether you're a user, investor, or partner, there's a place for you in our future.
            </p>
            <div className={styles.ctaButtons}>
              <Button variant="primary" size="large" href="/demo">
                🎮 Try the Platform
              </Button>
              <Button variant="secondary" size="large" href="/pitch-deck">
                📊 Investment Opportunity
              </Button>
              <Button variant="ghost" size="large" href="/sign-up">
                🚀 Join Beta Program
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Home */}
      <div className={styles.backButton}>
        <Button variant="ghost" size="small" href="/">
          ← Back to Home
        </Button>
      </div>
    </div>
  );
}
