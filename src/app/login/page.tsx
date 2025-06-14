'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import ParallaxBackground from '@/components/effects/ParallaxBackground';
import styles from './login.module.css';

interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export default function LoginPage() {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (field: keyof LoginFormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      setIsSubmitting(false);
      return;
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Check for demo credentials
    if (formData.email === 'demo@simwork.dev' && formData.password === 'demo123') {
      // Store demo user data
      localStorage.setItem('simwork_user', JSON.stringify({
        firstName: 'Demo',
        lastName: 'User',
        email: 'demo@simwork.dev',
        role: 'developer',
        experience: 'mid',
        interests: ['Remote Work', 'Skill Assessment', 'Web Development'],
      }));
      
      setIsSubmitting(false);
      window.location.href = '/demo';
    } else {
      setError('Invalid credentials. Try demo@simwork.dev / demo123');
      setIsSubmitting(false);
    }
  };

  const handleDemoLogin = () => {
    setFormData({
      email: 'demo@simwork.dev',
      password: 'demo123',
      rememberMe: false,
    });
  };

  return (
    <div className={styles.loginPage}>
      <ParallaxBackground height="100vh" className={styles.background}>
        <div className={styles.loginContainer}>
          <div className={styles.loginCard}>
            {/* Header */}
            <div className={styles.cardHeader}>
              <div className={styles.logo}>
                <span className={styles.logoIcon}>🎮</span>
                <span className={styles.logoText}>SimWork</span>
              </div>
              <h1>Welcome Back</h1>
              <p>Sign in to continue your simulation journey</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className={styles.loginForm}>
              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  placeholder="Enter your password"
                  required
                />
              </div>

              <div className={styles.formOptions}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={formData.rememberMe}
                    onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                  />
                  <span className={styles.checkmark}></span>
                  Remember me
                </label>
                
                <a href="#forgot" className={styles.forgotLink}>
                  Forgot password?
                </a>
              </div>

              {error && (
                <div className={styles.errorMessage}>
                  {error}
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="large"
                disabled={isSubmitting}
                className={styles.submitButton}
              >
                {isSubmitting ? '🔄 Signing In...' : '🚀 Sign In'}
              </Button>
            </form>

            {/* Demo Login */}
            <div className={styles.demoSection}>
              <div className={styles.divider}>
                <span>or</span>
              </div>
              
              <Button
                type="button"
                variant="secondary"
                size="large"
                onClick={handleDemoLogin}
                className={styles.demoButton}
              >
                🎮 Try Demo Login
              </Button>
              
              <div className={styles.demoCredentials}>
                <p>Demo credentials:</p>
                <code>demo@simwork.dev / demo123</code>
              </div>
            </div>

            {/* Footer */}
            <div className={styles.cardFooter}>
              <p>
                Don't have an account?{' '}
                <a href="/sign-up" className={styles.link}>Sign up here</a>
              </p>
              <p>
                <a href="/" className={styles.link}>← Back to Home</a>
              </p>
            </div>
          </div>

          {/* Side Panel */}
          <div className={styles.sidePanel}>
            <div className={styles.sidePanelContent}>
              <h2>Join the Future of Work</h2>
              <div className={styles.features}>
                <div className={styles.feature}>
                  <span className={styles.featureIcon}>🏢</span>
                  <div>
                    <h4>2.5D Office Simulation</h4>
                    <p>Navigate realistic work environments</p>
                  </div>
                </div>
                
                <div className={styles.feature}>
                  <span className={styles.featureIcon}>🛠️</span>
                  <div>
                    <h4>Real Professional Tools</h4>
                    <p>Work with actual industry software</p>
                  </div>
                </div>
                
                <div className={styles.feature}>
                  <span className={styles.featureIcon}>🎯</span>
                  <div>
                    <h4>AI-Generated Quests</h4>
                    <p>Dynamic challenges that adapt to you</p>
                  </div>
                </div>
                
                <div className={styles.feature}>
                  <span className={styles.featureIcon}>📊</span>
                  <div>
                    <h4>Real-Time Assessment</h4>
                    <p>Instant feedback and skill verification</p>
                  </div>
                </div>
              </div>
              
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <span>10K+</span>
                  <label>Active Users</label>
                </div>
                <div className={styles.stat}>
                  <span>50+</span>
                  <label>Enterprise Clients</label>
                </div>
                <div className={styles.stat}>
                  <span>85%</span>
                  <label>Success Rate</label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ParallaxBackground>
    </div>
  );
}
