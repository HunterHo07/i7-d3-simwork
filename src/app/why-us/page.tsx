'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '@/components/ui/Button';
import ParallaxBackground from '@/components/effects/ParallaxBackground';
import styles from './whyus.module.css';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Advantage {
  id: string;
  icon: string;
  title: string;
  description: string;
  details: string[];
  color: string;
}

interface TeamMember {
  name: string;
  role: string;
  avatar: string;
  background: string;
  skills: string[];
}

const advantages: Advantage[] = [
  {
    id: 'unique-tech',
    icon: '🚀',
    title: 'Revolutionary Technology',
    description: 'First-ever 2.5D work simulation platform combining gaming with real professional tools.',
    details: [
      'Proprietary 3D engine optimized for web',
      'Real-time collaboration in virtual spaces',
      'AI-powered quest generation system',
      'Cross-platform compatibility'
    ],
    color: '#00d4ff',
  },
  {
    id: 'market-timing',
    icon: '⏰',
    title: 'Perfect Market Timing',
    description: 'Remote work revolution meets gamification trend in a $262B market opportunity.',
    details: [
      'Remote work adoption at all-time high',
      'Skills gap crisis in tech industry',
      'Gamification market growing 25% annually',
      'AI assessment tools in high demand'
    ],
    color: '#b300ff',
  },
  {
    id: 'proven-team',
    icon: '👥',
    title: 'Proven Team',
    description: 'Experienced founders with successful exits and deep domain expertise.',
    details: [
      'Previous startup exits totaling $50M+',
      '15+ years combined experience',
      'Former employees of Google, Meta, Uber',
      'Strong technical and business backgrounds'
    ],
    color: '#00ff88',
  },
  {
    id: 'early-traction',
    icon: '📈',
    title: 'Strong Early Traction',
    description: 'Validated product-market fit with growing user base and enterprise interest.',
    details: [
      '10,000+ beta users in 3 months',
      '50+ enterprise pilot programs',
      '85% user retention rate',
      '$100K+ in pre-orders'
    ],
    color: '#ff0080',
  },
];

const teamMembers: TeamMember[] = [
  {
    name: 'Alex Chen',
    role: 'CEO & Co-Founder',
    avatar: '👨‍💼',
    background: 'Former VP Engineering at Meta, led VR/AR initiatives. Stanford CS, 2 successful exits.',
    skills: ['Leadership', 'Product Strategy', 'VR/AR', 'Team Building'],
  },
  {
    name: 'Sarah Kim',
    role: 'CTO & Co-Founder',
    avatar: '👩‍💻',
    background: 'Ex-Google Senior Staff Engineer, built large-scale 3D systems. MIT PhD in Computer Graphics.',
    skills: ['3D Graphics', 'WebGL', 'System Architecture', 'AI/ML'],
  },
  {
    name: 'Marcus Johnson',
    role: 'Head of Design',
    avatar: '👨‍🎨',
    background: 'Former Design Director at Uber, specialized in gamification. RISD graduate.',
    skills: ['UX Design', 'Gamification', 'User Research', 'Prototyping'],
  },
  {
    name: 'Dr. Lisa Wang',
    role: 'Head of AI',
    avatar: '👩‍🔬',
    background: 'PhD in Machine Learning from Carnegie Mellon. Former research scientist at OpenAI.',
    skills: ['Machine Learning', 'NLP', 'Computer Vision', 'Research'],
  },
];

export default function WhyUsPage() {
  const heroRef = useRef<HTMLElement>(null);
  const advantagesRef = useRef<HTMLElement>(null);
  const teamRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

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

    // Advantages animation
    if (advantagesRef.current) {
      gsap.fromTo(
        advantagesRef.current.querySelectorAll(`.${styles.advantageCard}`),
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: advantagesRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // Team animation
    if (teamRef.current) {
      gsap.fromTo(
        teamRef.current.querySelectorAll(`.${styles.teamCard}`),
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: teamRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // CTA animation
    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className={styles.whyUsPage}>
      {/* Hero Section */}
      <section ref={heroRef} className={styles.heroSection}>
        <ParallaxBackground height="100vh" className={styles.heroBackground}>
          <div className={styles.heroContent}>
            <h1>Why SimWork Will Dominate</h1>
            <p>
              We're not just building another assessment tool. We're creating the future 
              of how work gets done, evaluated, and rewarded in a digital-first world.
            </p>
            <div className={styles.heroStats}>
              <div className={styles.heroStat}>
                <span>First</span>
                <label>2.5D Work Simulation</label>
              </div>
              <div className={styles.heroStat}>
                <span>$262B</span>
                <label>Market Opportunity</label>
              </div>
              <div className={styles.heroStat}>
                <span>10x</span>
                <label>Better Than Competitors</label>
              </div>
            </div>
          </div>
        </ParallaxBackground>
      </section>

      {/* Competitive Advantages */}
      <section ref={advantagesRef} className={styles.advantagesSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Our Unfair Advantages</h2>
            <p>Four key factors that make SimWork impossible to replicate</p>
          </div>

          <div className={styles.advantagesGrid}>
            {advantages.map((advantage, index) => (
              <div
                key={advantage.id}
                className={styles.advantageCard}
                style={{ '--advantage-color': advantage.color } as React.CSSProperties}
              >
                <div className={styles.cardHeader}>
                  <div className={styles.advantageIcon}>{advantage.icon}</div>
                  <h3>{advantage.title}</h3>
                </div>
                
                <p className={styles.advantageDescription}>
                  {advantage.description}
                </p>
                
                <ul className={styles.advantageDetails}>
                  {advantage.details.map((detail, detailIndex) => (
                    <li key={detailIndex}>
                      <span className={styles.checkIcon}>✓</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className={styles.teamSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>World-Class Team</h2>
            <p>Proven leaders with the experience to execute at scale</p>
          </div>

          <div className={styles.teamGrid}>
            {teamMembers.map((member, index) => (
              <div key={index} className={styles.teamCard}>
                <div className={styles.memberHeader}>
                  <div className={styles.memberAvatar}>{member.avatar}</div>
                  <div className={styles.memberInfo}>
                    <h4>{member.name}</h4>
                    <p>{member.role}</p>
                  </div>
                </div>
                
                <p className={styles.memberBackground}>
                  {member.background}
                </p>
                
                <div className={styles.memberSkills}>
                  {member.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className={styles.skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Deep Dive */}
      <section className={styles.techSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Technical Innovation</h2>
            <p>Breakthrough technology that creates lasting competitive moats</p>
          </div>

          <div className={styles.techGrid}>
            <div className={styles.techCard}>
              <h4>🎮 Game Engine</h4>
              <p>Custom WebGL engine optimized for professional simulations</p>
              <div className={styles.techSpecs}>
                <span>60fps performance</span>
                <span>Cross-platform</span>
                <span>Real-time collaboration</span>
              </div>
            </div>
            
            <div className={styles.techCard}>
              <h4>🤖 AI Quest System</h4>
              <p>Machine learning algorithms that generate personalized challenges</p>
              <div className={styles.techSpecs}>
                <span>Dynamic difficulty</span>
                <span>Role-specific tasks</span>
                <span>Performance prediction</span>
              </div>
            </div>
            
            <div className={styles.techCard}>
              <h4>📊 Analytics Engine</h4>
              <p>Real-time performance tracking and competency mapping</p>
              <div className={styles.techSpecs}>
                <span>Behavioral analysis</span>
                <span>Skill assessment</span>
                <span>Predictive insights</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section ref={ctaRef} className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2>Ready to Join the Revolution?</h2>
            <p>
              Don't just take our word for it. Experience the future of work 
              simulation and see why we're positioned to dominate this market.
            </p>
            <div className={styles.ctaButtons}>
              <Button variant="primary" size="large" href="/demo">
                🎮 Experience the Demo
              </Button>
              <Button variant="secondary" size="large" href="/pitch-deck">
                📊 View Full Pitch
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
