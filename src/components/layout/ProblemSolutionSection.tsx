'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '../ui/Button';
import styles from './ProblemSolutionSection.module.css';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProblemPoint {
  icon: string;
  title: string;
  description: string;
  stat: string;
}

interface SolutionPoint {
  icon: string;
  title: string;
  description: string;
  benefit: string;
}

const problems: ProblemPoint[] = [
  {
    icon: '❌',
    title: 'Unreliable Interviews',
    description: 'Traditional interviews fail to assess real work capabilities',
    stat: '70% of hiring managers say interviews are unreliable',
  },
  {
    icon: '💸',
    title: 'Expensive Bad Hires',
    description: 'Wrong hires cost companies massive amounts in training and lost productivity',
    stat: '$240K average cost per bad hire',
  },
  {
    icon: '⏰',
    title: 'Slow Hiring Process',
    description: 'Lengthy recruitment cycles with high candidate dropout rates',
    stat: '36 days average time to hire, 60% dropout rate',
  },
  {
    icon: '🎭',
    title: 'Fake Portfolios',
    description: 'No way to verify if candidates actually did the work they claim',
    stat: '40% of portfolios contain misrepresented work',
  },
];

const solutions: SolutionPoint[] = [
  {
    icon: '🎮',
    title: '2.5D Work Simulation',
    description: 'Immersive office environment where candidates perform actual work tasks',
    benefit: 'Real skills assessment in realistic work environments',
  },
  {
    icon: '🛠️',
    title: 'Embedded Real Tools',
    description: 'Actual professional software and development environments',
    benefit: 'Authentic work experience with industry-standard tools',
  },
  {
    icon: '🤖',
    title: 'AI-Generated Quests',
    description: 'Dynamic, personalized challenges that adapt to skill level',
    benefit: 'Scalable assessment with infinite variety and difficulty scaling',
  },
  {
    icon: '📊',
    title: 'Real-Time Analytics',
    description: 'Instant performance tracking and detailed competency mapping',
    benefit: 'Data-driven hiring decisions with objective skill verification',
  },
];

export const ProblemSolutionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const problemsRef = useRef<HTMLDivElement>(null);
  const solutionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !problemsRef.current || !solutionsRef.current) return;

    // Problems animation
    const problemCards = problemsRef.current.querySelectorAll(`.${styles.problemCard}`);
    gsap.fromTo(
      problemCards,
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: problemsRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Solutions animation
    const solutionCards = solutionsRef.current.querySelectorAll(`.${styles.solutionCard}`);
    gsap.fromTo(
      solutionCards,
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: solutionsRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.problemSolutionSection}>
      <div className={styles.container}>
        {/* Problems Section */}
        <div className={styles.problemsSection}>
          <div className={styles.sectionHeader}>
            <h2>The Hiring Crisis</h2>
            <p>Current recruitment methods are broken, costing companies billions and leaving talent undiscovered</p>
          </div>

          <div ref={problemsRef} className={styles.problemsGrid}>
            {problems.map((problem, index) => (
              <div key={index} className={styles.problemCard}>
                <div className={styles.problemIcon}>{problem.icon}</div>
                <h3>{problem.title}</h3>
                <p className={styles.problemDescription}>{problem.description}</p>
                <div className={styles.problemStat}>{problem.stat}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className={styles.divider}>
          <div className={styles.dividerLine}></div>
          <div className={styles.dividerIcon}>⚡</div>
          <div className={styles.dividerLine}></div>
        </div>

        {/* Solutions Section */}
        <div className={styles.solutionsSection}>
          <div className={styles.sectionHeader}>
            <h2>The SimWork Solution</h2>
            <p>Revolutionary technology that transforms how we assess, discover, and connect talent</p>
          </div>

          <div ref={solutionsRef} className={styles.solutionsGrid}>
            {solutions.map((solution, index) => (
              <div key={index} className={styles.solutionCard}>
                <div className={styles.solutionIcon}>{solution.icon}</div>
                <div className={styles.solutionContent}>
                  <h3>{solution.title}</h3>
                  <p className={styles.solutionDescription}>{solution.description}</p>
                  <div className={styles.solutionBenefit}>
                    <span className={styles.benefitIcon}>✓</span>
                    {solution.benefit}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className={styles.ctaSection}>
          <div className={styles.ctaContent}>
            <h3>Ready to Experience the Difference?</h3>
            <p>See how SimWork revolutionizes talent assessment with real work simulation</p>
            <div className={styles.ctaButtons}>
              <Button variant="primary" size="large" href="/demo">
                🎮 Try Live Demo
              </Button>
              <Button variant="secondary" size="large" href="/why-us">
                🚀 Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;
