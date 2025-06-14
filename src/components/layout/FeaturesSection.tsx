'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '../ui/Button';
import styles from './FeaturesSection.module.css';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  benefits: string[];
  color: string;
}

const features: Feature[] = [
  {
    id: 'simulation',
    icon: '🎮',
    title: '2.5D Office Simulation',
    description: 'Navigate a realistic office environment inspired by classic RPGs like Ragnarok Online.',
    benefits: ['Isometric 3D world', 'Real-time navigation', 'Interactive workstations', 'Immersive experience'],
    color: '#00d4ff',
  },
  {
    id: 'tools',
    icon: '🛠️',
    title: 'Real Embedded Tools',
    description: 'Work with actual development tools, design software, and productivity applications.',
    benefits: ['VS Code integration', 'Design canvas', 'Data processing', 'Project management'],
    color: '#b300ff',
  },
  {
    id: 'quests',
    icon: '🎯',
    title: 'AI-Generated Quests',
    description: 'Complete dynamic, role-specific challenges that adapt to your skill level.',
    benefits: ['Personalized tasks', 'Difficulty scaling', 'Real-world scenarios', 'Instant feedback'],
    color: '#00ff88',
  },
  {
    id: 'discovery',
    icon: '👥',
    title: 'Freelancer Discovery',
    description: 'Connect with talent and showcase your skills in a public, interactive environment.',
    benefits: ['Live skill demos', 'Public profiles', 'Real-time matching', 'Verified abilities'],
    color: '#ff0080',
  },
  {
    id: 'assessment',
    icon: '📊',
    title: 'Real-Time Assessment',
    description: 'Get instant feedback on your performance with detailed analytics and scoring.',
    benefits: ['Performance metrics', 'Skill tracking', 'Progress analytics', 'Competency mapping'],
    color: '#ff6600',
  },
  {
    id: 'gamification',
    icon: '🏆',
    title: 'Gamified Learning',
    description: 'Earn XP, badges, and achievements while developing real professional skills.',
    benefits: ['XP point system', 'Achievement badges', 'Leaderboards', 'Skill progression'],
    color: '#ffff00',
  },
];

export const FeaturesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current || !featuresRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
    });

    // Animate title
    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    );

    // Animate feature cards
    const featureCards = featuresRef.current.children;
    tl.fromTo(
      featureCards,
      { opacity: 0, y: 30, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'back.out(1.7)',
      },
      '-=0.5'
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.featuresSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 ref={titleRef} className={styles.sectionTitle}>
            Why SimWork Changes Everything
          </h2>
          <p className={styles.sectionSubtitle}>
            Experience the future of work assessment with our revolutionary platform
            that combines gaming, real tools, and AI-powered evaluation.
          </p>
        </div>

        <div ref={featuresRef} className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className={styles.featureCard}
              style={{ '--feature-color': feature.color } as React.CSSProperties}
            >
              <div className={styles.cardHeader}>
                <div className={styles.featureIcon}>{feature.icon}</div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
              </div>

              <p className={styles.featureDescription}>{feature.description}</p>

              <ul className={styles.benefitsList}>
                {feature.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className={styles.benefit}>
                    <span className={styles.benefitIcon}>✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className={styles.cardFooter}>
                <Button
                  variant="ghost"
                  size="small"
                  className={styles.learnMoreBtn}
                >
                  Learn More
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.sectionCTA}>
          <h3>Ready to Experience the Future?</h3>
          <p>Join thousands of professionals already using SimWork to showcase their skills.</p>
          <div className={styles.ctaButtons}>
            <Button variant="primary" size="large" href="/demo">
              🎮 Try Live Demo
            </Button>
            <Button variant="secondary" size="large" href="/sign-up">
              🚀 Get Started Free
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
