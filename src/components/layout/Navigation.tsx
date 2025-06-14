'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Button from '../ui/Button';
import styles from './Navigation.module.css';

interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/', icon: '🏠' },
  { label: 'Demo', href: '/demo', icon: '🎮' },
  { label: 'Why Us', href: '/why-us', icon: '🚀' },
  { label: 'Pitch Deck', href: '/pitch-deck', icon: '📊' },
  { label: 'Roadmap', href: '/roadmap', icon: '🗺️' },
];

interface NavigationProps {
  variant?: 'header' | 'footer';
  className?: string;
}

export const Navigation: React.FC<NavigationProps> = ({ 
  variant = 'header', 
  className = '' 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  if (variant === 'footer') {
    return (
      <footer className={`${styles.footer} ${className}`}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>🎮</span>
              <span className={styles.logoText}>SimWork</span>
            </div>
            <p className={styles.footerDescription}>
              The future of work simulation. Prove your skills. Play your job.
            </p>
          </div>

          <div className={styles.footerSection}>
            <h4>Platform</h4>
            <ul className={styles.footerLinks}>
              <li><a href="/demo">Live Demo</a></li>
              <li><a href="/sign-up">Sign Up</a></li>
              <li><a href="/why-us">Why SimWork</a></li>
              <li><a href="/roadmap">Roadmap</a></li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4>Company</h4>
            <ul className={styles.footerLinks}>
              <li><a href="/pitch-deck">Pitch Deck</a></li>
              <li><a href="/why-us">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#careers">Careers</a></li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4>Connect</h4>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink}>📧</a>
              <a href="#" className={styles.socialLink}>🐦</a>
              <a href="#" className={styles.socialLink}>💼</a>
              <a href="#" className={styles.socialLink}>📱</a>
            </div>
            <p className={styles.copyright}>
              © 2024 SimWork. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''} ${className}`}>
      <nav className={styles.nav}>
        <div className={styles.navContent}>
          {/* Logo */}
          <a href="/" className={styles.logo}>
            <span className={styles.logoIcon}>🎮</span>
            <span className={styles.logoText}>SimWork</span>
          </a>

          {/* Desktop Navigation */}
          <div className={styles.navItems}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`${styles.navItem} ${
                  pathname === item.href ? styles.active : ''
                }`}
              >
                {item.icon && <span className={styles.navIcon}>{item.icon}</span>}
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className={styles.navActions}>
            <Button
              variant="ghost"
              size="small"
              href="/demo"
              className={styles.demoButton}
            >
              🎮 Try Demo
            </Button>
            <Button
              variant="ghost"
              size="small"
              href="/login"
              className={styles.loginButton}
            >
              🔑 Login
            </Button>
            <Button
              variant="primary"
              size="small"
              href="/sign-up"
              className={styles.signUpButton}
            >
              🚀 Sign Up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={styles.mobileMenuButton}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className={`${styles.hamburger} ${isMenuOpen ? styles.open : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.open : ''}`}>
          <div className={styles.mobileMenuContent}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`${styles.mobileNavItem} ${
                  pathname === item.href ? styles.active : ''
                }`}
                onClick={closeMenu}
              >
                {item.icon && <span className={styles.navIcon}>{item.icon}</span>}
                {item.label}
              </a>
            ))}
            
            <div className={styles.mobileActions}>
              <Button
                variant="ghost"
                size="medium"
                href="/demo"
                onClick={closeMenu}
              >
                🎮 Try Demo
              </Button>
              <Button
                variant="ghost"
                size="medium"
                href="/login"
                onClick={closeMenu}
              >
                🔑 Login
              </Button>
              <Button
                variant="primary"
                size="medium"
                href="/sign-up"
                onClick={closeMenu}
              >
                🚀 Sign Up
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className={styles.mobileMenuOverlay} onClick={closeMenu} />
        )}
      </nav>
    </header>
  );
};

export default Navigation;
