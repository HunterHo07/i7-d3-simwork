'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import Button from '../ui/Button';
import ParallaxBackground from '../effects/ParallaxBackground';
import styles from './HeroSection.module.css';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(TextPlugin);
}

interface HeroSectionProps {
  onDemoClick?: () => void;
  onSignUpClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onDemoClick,
  onSignUpClick,
}) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    // Animate title with typing effect
    if (titleRef.current) {
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      ).to(titleRef.current, {
        duration: 2,
        text: {
          value: "The Future of Work Simulation",
          delimiter: ""
        },
        ease: "none"
      }, "-=0.5");
    }

    // Animate subtitle
    if (subtitleRef.current) {
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        "-=1"
      );
    }

    // Animate CTA buttons
    if (ctaRef.current) {
      tl.fromTo(
        ctaRef.current.children,
        { opacity: 0, y: 20, scale: 0.9 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 0.6, 
          stagger: 0.2, 
          ease: 'back.out(1.7)' 
        },
        "-=0.5"
      );
    }

    // Animate demo preview
    if (demoRef.current) {
      tl.fromTo(
        demoRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' },
        "-=0.8"
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  const handleDemoClick = () => {
    if (onDemoClick) {
      onDemoClick();
    } else {
      // Default behavior - scroll to demo section or navigate
      window.location.href = '/demo';
    }
  };

  const handleSignUpClick = () => {
    if (onSignUpClick) {
      onSignUpClick();
    } else {
      // Default behavior - navigate to sign up
      window.location.href = '/sign-up';
    }
  };

  return (
    <section className={styles.heroSection}>
      <ParallaxBackground height="100vh" className={styles.heroBackground}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 ref={titleRef} className={styles.heroTitle}>
              SimWork
            </h1>
            
            <p ref={subtitleRef} className={styles.heroSubtitle}>
              Prove your skills. Play your job. Enter an immersive 2.5D office world 
              where real work meets gamification. Complete AI-generated quests, 
              showcase your abilities, and connect with opportunities.
            </p>

            <div ref={ctaRef} className={styles.heroCTA}>
              <Button
                variant="primary"
                size="large"
                href="/demo"
                className={styles.primaryCTA}
              >
                🎮 Try Live Demo
              </Button>

              <Button
                variant="ghost"
                size="large"
                href="/sign-up"
                className={styles.secondaryCTA}
              >
                🚀 Join Beta
              </Button>
            </div>
          </div>

          <div ref={demoRef} className={styles.heroDemo}>
            <div className={styles.demoPreview}>
              <div className={styles.demoScreen}>
                <div className={styles.demoContent}>
                  <div className={styles.officeLayout}>
                    <div className={styles.workstation}>
                      <div className={styles.stationIcon}>💻</div>
                      <span>Dev Desk</span>
                    </div>
                    <div className={styles.workstation}>
                      <div className={styles.stationIcon}>🎨</div>
                      <span>Design Bay</span>
                    </div>
                    <div className={styles.workstation}>
                      <div className={styles.stationIcon}>📊</div>
                      <span>Data Station</span>
                    </div>
                    <div className={styles.workstation}>
                      <div className={styles.stationIcon}>🤖</div>
                      <span>AI Lab</span>
                    </div>
                  </div>
                  
                  <div className={styles.playerCharacter}>
                    <div className={styles.character}>👤</div>
                    <div className={styles.characterName}>You</div>
                  </div>
                </div>
              </div>
              
              <div className={styles.demoStats}>
                <div className={styles.stat}>
                  <span className={styles.statValue}>2.5D</span>
                  <span className={styles.statLabel}>World</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statValue}>5+</span>
                  <span className={styles.statLabel}>Tools</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statValue}>∞</span>
                  <span className={styles.statLabel}>Quests</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ParallaxBackground>

      <div className={styles.scrollIndicator}>
        <div className={styles.scrollArrow}>↓</div>
        <span>Explore Features</span>
      </div>
    </section>
  );
};

export default HeroSection;
