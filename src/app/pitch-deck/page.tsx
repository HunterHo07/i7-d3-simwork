'use client';

import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '@/components/ui/Button';
import ParallaxBackground from '@/components/effects/ParallaxBackground';
import styles from './pitch.module.css';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Slide {
  id: string;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
  background?: string;
}

export default function PitchDeckPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPresenting, setIsPresenting] = useState(false);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const slides: Slide[] = [
    {
      id: 'title',
      title: 'SimWork',
      subtitle: 'The Future of Work Simulation',
      content: (
        <div className={styles.titleSlide}>
          <div className={styles.logoContainer}>
            <div className={styles.logo}>🎮</div>
          </div>
          <h1>SimWork</h1>
          <h2>Prove your skills. Play your job.</h2>
          <p>An immersive 2.5D simulation platform that replicates the future of work</p>
          <div className={styles.slideStats}>
            <div className={styles.stat}>
              <span>2.5D</span>
              <label>World</label>
            </div>
            <div className={styles.stat}>
              <span>∞</span>
              <label>Quests</label>
            </div>
            <div className={styles.stat}>
              <span>5+</span>
              <label>Tools</label>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'problem',
      title: 'The Problem',
      content: (
        <div className={styles.problemSlide}>
          <div className={styles.problemStats}>
            <div className={styles.problemStat}>
              <span className={styles.statNumber}>70%</span>
              <p>of hiring managers say traditional interviews are unreliable</p>
            </div>
            <div className={styles.problemStat}>
              <span className={styles.statNumber}>$240K</span>
              <p>average cost per bad hire including training and lost productivity</p>
            </div>
            <div className={styles.problemStat}>
              <span className={styles.statNumber}>36 days</span>
              <p>average time to hire, with 60% of candidates dropping out</p>
            </div>
          </div>
          <div className={styles.problemList}>
            <h3>Current Solutions Fall Short:</h3>
            <ul>
              <li>❌ Static coding challenges (HackerRank, Codility)</li>
              <li>❌ Expensive assessment centers ($5K+ per candidate)</li>
              <li>❌ Fake portfolios with no real-time verification</li>
              <li>❌ Limited to programming roles only</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'solution',
      title: 'Our Solution',
      content: (
        <div className={styles.solutionSlide}>
          <div className={styles.solutionGrid}>
            <div className={styles.solutionCard}>
              <div className={styles.cardIcon}>🏢</div>
              <h4>2.5D Office Simulation</h4>
              <p>Navigate a realistic office environment with interactive workstations</p>
            </div>
            <div className={styles.solutionCard}>
              <div className={styles.cardIcon}>🛠️</div>
              <h4>Real Embedded Tools</h4>
              <p>VS Code, design canvas, data tools - actual work environments</p>
            </div>
            <div className={styles.solutionCard}>
              <div className={styles.cardIcon}>🤖</div>
              <h4>AI-Generated Quests</h4>
              <p>Dynamic, role-specific challenges that adapt to skill level</p>
            </div>
            <div className={styles.solutionCard}>
              <div className={styles.cardIcon}>👥</div>
              <h4>Freelancer Discovery</h4>
              <p>Connect talent with opportunities through live skill demonstrations</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'market',
      title: 'Market Opportunity',
      content: (
        <div className={styles.marketSlide}>
          <div className={styles.marketChart}>
            <div className={styles.marketSegment} style={{ height: '100%', background: 'var(--gradient-primary)' }}>
              <span className={styles.marketValue}>$262.6B</span>
              <label>Total Addressable Market</label>
            </div>
            <div className={styles.marketSegment} style={{ height: '80%', background: 'var(--gradient-secondary)' }}>
              <span className={styles.marketValue}>$52.6B</span>
              <label>Serviceable Market</label>
            </div>
            <div className={styles.marketSegment} style={{ height: '60%', background: 'var(--gradient-accent)' }}>
              <span className={styles.marketValue}>$500M</span>
              <label>5-Year Target</label>
            </div>
          </div>
          <div className={styles.marketBreakdown}>
            <h3>Market Segments:</h3>
            <div className={styles.segments}>
              <div className={styles.segment}>
                <span>Global Recruitment</span>
                <strong>$240B</strong>
              </div>
              <div className={styles.segment}>
                <span>Skills Assessment</span>
                <strong>$7.2B</strong>
              </div>
              <div className={styles.segment}>
                <span>Gamification</span>
                <strong>$15.4B</strong>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'business-model',
      title: 'Business Model',
      content: (
        <div className={styles.businessSlide}>
          <div className={styles.pricingTiers}>
            <div className={styles.tier}>
              <h4>Free</h4>
              <div className={styles.price}>$0</div>
              <ul>
                <li>✓ Explore office world</li>
                <li>✓ Complete basic tasks</li>
                <li>✓ Personal profile</li>
                <li>✓ Community access</li>
              </ul>
            </div>
            <div className={styles.tier}>
              <h4>Pro</h4>
              <div className={styles.price}>$49<span>/month</span></div>
              <ul>
                <li>✓ All Free features</li>
                <li>✓ Advanced quests</li>
                <li>✓ Recruiter dashboard</li>
                <li>✓ Analytics & insights</li>
                <li>✓ Freelancer discovery</li>
              </ul>
            </div>
            <div className={styles.tier}>
              <h4>Enterprise</h4>
              <div className={styles.price}>Custom</div>
              <ul>
                <li>✓ All Pro features</li>
                <li>✓ Custom simulations</li>
                <li>✓ API access</li>
                <li>✓ Branded workspaces</li>
                <li>✓ Dedicated support</li>
              </ul>
            </div>
          </div>
          <div className={styles.revenueProjection}>
            <h3>5-Year Revenue Projection</h3>
            <div className={styles.projectionChart}>
              <div className={styles.year}>
                <span>Year 1</span>
                <div className={styles.bar} style={{ height: '20%' }}>$1M</div>
              </div>
              <div className={styles.year}>
                <span>Year 2</span>
                <div className={styles.bar} style={{ height: '40%' }}>$10M</div>
              </div>
              <div className={styles.year}>
                <span>Year 3</span>
                <div className={styles.bar} style={{ height: '60%' }}>$50M</div>
              </div>
              <div className={styles.year}>
                <span>Year 4</span>
                <div className={styles.bar} style={{ height: '80%' }}>$200M</div>
              </div>
              <div className={styles.year}>
                <span>Year 5</span>
                <div className={styles.bar} style={{ height: '100%' }}>$500M</div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'competition',
      title: 'Competitive Advantage',
      content: (
        <div className={styles.competitionSlide}>
          <div className={styles.comparisonTable}>
            <div className={styles.tableHeader}>
              <div></div>
              <div>SimWork</div>
              <div>HackerRank</div>
              <div>Codility</div>
              <div>Traditional</div>
            </div>
            <div className={styles.tableRow}>
              <div>2.5D Simulation</div>
              <div className={styles.checkmark}>✅</div>
              <div className={styles.cross}>❌</div>
              <div className={styles.cross}>❌</div>
              <div className={styles.cross}>❌</div>
            </div>
            <div className={styles.tableRow}>
              <div>Real Tools</div>
              <div className={styles.checkmark}>✅</div>
              <div className={styles.partial}>⚠️</div>
              <div className={styles.partial}>⚠️</div>
              <div className={styles.cross}>❌</div>
            </div>
            <div className={styles.tableRow}>
              <div>Multi-Role Support</div>
              <div className={styles.checkmark}>✅</div>
              <div className={styles.cross}>❌</div>
              <div className={styles.cross}>❌</div>
              <div className={styles.partial}>⚠️</div>
            </div>
            <div className={styles.tableRow}>
              <div>Freelancer Discovery</div>
              <div className={styles.checkmark}>✅</div>
              <div className={styles.cross}>❌</div>
              <div className={styles.cross}>❌</div>
              <div className={styles.cross}>❌</div>
            </div>
            <div className={styles.tableRow}>
              <div>Gamified Experience</div>
              <div className={styles.checkmark}>✅</div>
              <div className={styles.partial}>⚠️</div>
              <div className={styles.cross}>❌</div>
              <div className={styles.cross}>❌</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'demo',
      title: 'Live Demo',
      content: (
        <div className={styles.demoSlide}>
          <div className={styles.demoPreview}>
            <div className={styles.demoScreen}>
              <div className={styles.demoContent}>
                <h3>Experience SimWork Now</h3>
                <p>See our 2.5D office simulation in action</p>
                <div className={styles.demoFeatures}>
                  <div className={styles.feature}>🏢 Navigate office environment</div>
                  <div className={styles.feature}>💻 Interact with workstations</div>
                  <div className={styles.feature}>🎯 Complete real quests</div>
                  <div className={styles.feature}>📊 Track your progress</div>
                </div>
                <Button variant="primary" size="large" href="/demo">
                  🎮 Try Live Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'ask',
      title: 'The Ask',
      content: (
        <div className={styles.askSlide}>
          <div className={styles.askContent}>
            <h2>Seeking $5M Series A</h2>
            <div className={styles.useOfFunds}>
              <h3>Use of Funds:</h3>
              <div className={styles.fundItem}>
                <span className={styles.percentage}>40%</span>
                <div>
                  <strong>Product Development</strong>
                  <p>Enhanced 3D engine, mobile app, VR integration</p>
                </div>
              </div>
              <div className={styles.fundItem}>
                <span className={styles.percentage}>30%</span>
                <div>
                  <strong>Team Expansion</strong>
                  <p>Engineers, designers, AI specialists</p>
                </div>
              </div>
              <div className={styles.fundItem}>
                <span className={styles.percentage}>20%</span>
                <div>
                  <strong>Marketing & Sales</strong>
                  <p>Customer acquisition, partnerships</p>
                </div>
              </div>
              <div className={styles.fundItem}>
                <span className={styles.percentage}>10%</span>
                <div>
                  <strong>Operations</strong>
                  <p>Infrastructure, legal, compliance</p>
                </div>
              </div>
            </div>
            <div className={styles.contact}>
              <h3>Ready to Join the Future?</h3>
              <div className={styles.contactButtons}>
                <Button variant="primary" size="large">
                  📧 Contact Us
                </Button>
                <Button variant="secondary" size="large" href="/demo">
                  🎮 Try Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'Escape') {
        setIsPresenting(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSlide]);

  return (
    <div className={`${styles.pitchPage} ${isPresenting ? styles.presenting : ''}`}>
      <ParallaxBackground height="100vh" className={styles.background}>
        {/* Header */}
        {!isPresenting && (
          <header className={styles.header}>
            <div className={styles.headerContent}>
              <h1>SimWork Pitch Deck</h1>
              <div className={styles.headerActions}>
                <Button
                  variant="ghost"
                  size="small"
                  onClick={() => setIsPresenting(true)}
                >
                  📺 Present Mode
                </Button>
                <Button variant="secondary" size="small" href="/">
                  ← Back to Home
                </Button>
              </div>
            </div>
          </header>
        )}

        {/* Slide Container */}
        <div className={styles.slideContainer}>
          <div className={styles.slide}>
            {slides[currentSlide].content}
          </div>
        </div>

        {/* Navigation */}
        <div className={styles.navigation}>
          <div className={styles.slideIndicators}>
            {slides.map((_, index) => (
              <button
                key={index}
                className={`${styles.indicator} ${
                  index === currentSlide ? styles.active : ''
                }`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>

          <div className={styles.navButtons}>
            <Button
              variant="ghost"
              size="small"
              onClick={prevSlide}
              disabled={currentSlide === 0}
            >
              ← Previous
            </Button>
            <span className={styles.slideCounter}>
              {currentSlide + 1} / {slides.length}
            </span>
            <Button
              variant="ghost"
              size="small"
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
            >
              Next →
            </Button>
          </div>
        </div>

        {/* Exit Presentation */}
        {isPresenting && (
          <button
            className={styles.exitPresentation}
            onClick={() => setIsPresenting(false)}
          >
            ✕ Exit Presentation
          </button>
        )}
      </ParallaxBackground>
    </div>
  );
}
