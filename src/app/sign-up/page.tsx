'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import ParallaxBackground from '@/components/effects/ParallaxBackground';
import styles from './signup.module.css';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: string;
  experience: string;
  interests: string[];
}

export default function SignUpPage() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
    experience: '',
    interests: [],
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const roles = [
    { id: 'developer', name: 'Software Developer', icon: '💻' },
    { id: 'designer', name: 'UI/UX Designer', icon: '🎨' },
    { id: 'data-analyst', name: 'Data Analyst', icon: '📊' },
    { id: 'project-manager', name: 'Project Manager', icon: '📋' },
    { id: 'ai-engineer', name: 'AI Engineer', icon: '🤖' },
    { id: 'recruiter', name: 'Recruiter/HR', icon: '👥' },
  ];

  const experienceLevels = [
    { id: 'entry', name: 'Entry Level (0-2 years)', icon: '🌱' },
    { id: 'mid', name: 'Mid Level (2-5 years)', icon: '🌿' },
    { id: 'senior', name: 'Senior Level (5+ years)', icon: '🌳' },
    { id: 'lead', name: 'Lead/Manager (8+ years)', icon: '🏆' },
  ];

  const interestOptions = [
    'Remote Work', 'Freelancing', 'Skill Assessment', 'Career Growth',
    'Team Building', 'AI/ML', 'Web Development', 'Mobile Development',
    'Data Science', 'Design Systems', 'Project Management', 'Recruiting'
  ];

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Store in localStorage for demo purposes
    localStorage.setItem('simwork_user', JSON.stringify(formData));
    
    setIsSubmitting(false);
    
    // Redirect to demo
    window.location.href = '/demo';
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.firstName && formData.lastName && formData.email && 
               formData.password && formData.confirmPassword && 
               formData.password === formData.confirmPassword;
      case 2:
        return formData.role && formData.experience;
      case 3:
        return formData.interests.length > 0;
      default:
        return false;
    }
  };

  return (
    <div className={styles.signupPage}>
      <ParallaxBackground height="100vh" className={styles.background}>
        <div className={styles.signupContainer}>
          <div className={styles.signupCard}>
            {/* Header */}
            <div className={styles.cardHeader}>
              <h1>Join SimWork</h1>
              <p>Start your journey in the future of work simulation</p>
              
              {/* Progress Indicator */}
              <div className={styles.progressBar}>
                {[1, 2, 3].map(step => (
                  <div 
                    key={step}
                    className={`${styles.progressStep} ${
                      step <= currentStep ? styles.active : ''
                    }`}
                  >
                    {step}
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className={styles.signupForm}>
              {/* Step 1: Basic Info */}
              {currentStep === 1 && (
                <div className={styles.formStep}>
                  <h2>Basic Information</h2>
                  
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="firstName">First Name</label>
                      <input
                        type="text"
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        placeholder="Enter your first name"
                        required
                      />
                    </div>
                    
                    <div className={styles.formGroup}>
                      <label htmlFor="lastName">Last Name</label>
                      <input
                        type="text"
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        placeholder="Enter your last name"
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email address"
                      required
                    />
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="password">Password</label>
                      <input
                        type="password"
                        id="password"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        placeholder="Create a password"
                        required
                      />
                    </div>
                    
                    <div className={styles.formGroup}>
                      <label htmlFor="confirmPassword">Confirm Password</label>
                      <input
                        type="password"
                        id="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        placeholder="Confirm your password"
                        required
                      />
                    </div>
                  </div>

                  {formData.password && formData.confirmPassword && 
                   formData.password !== formData.confirmPassword && (
                    <p className={styles.errorMessage}>Passwords do not match</p>
                  )}
                </div>
              )}

              {/* Step 2: Role & Experience */}
              {currentStep === 2 && (
                <div className={styles.formStep}>
                  <h2>Professional Profile</h2>
                  
                  <div className={styles.formGroup}>
                    <label>What's your primary role?</label>
                    <div className={styles.roleGrid}>
                      {roles.map(role => (
                        <div
                          key={role.id}
                          className={`${styles.roleCard} ${
                            formData.role === role.id ? styles.selected : ''
                          }`}
                          onClick={() => handleInputChange('role', role.id)}
                        >
                          <span className={styles.roleIcon}>{role.icon}</span>
                          <span className={styles.roleName}>{role.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label>Experience Level</label>
                    <div className={styles.experienceGrid}>
                      {experienceLevels.map(level => (
                        <div
                          key={level.id}
                          className={`${styles.experienceCard} ${
                            formData.experience === level.id ? styles.selected : ''
                          }`}
                          onClick={() => handleInputChange('experience', level.id)}
                        >
                          <span className={styles.experienceIcon}>{level.icon}</span>
                          <span className={styles.experienceName}>{level.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Interests */}
              {currentStep === 3 && (
                <div className={styles.formStep}>
                  <h2>Your Interests</h2>
                  <p>Select areas you're interested in (choose at least one):</p>

                  <div className={styles.interestsGrid}>
                    {interestOptions.map(interest => (
                      <div
                        key={interest}
                        className={`${styles.interestTag} ${
                          formData.interests.includes(interest) ? styles.selected : ''
                        }`}
                        onClick={() => handleInterestToggle(interest)}
                      >
                        {interest}
                      </div>
                    ))}
                  </div>

                  <div className={styles.selectedCount}>
                    {formData.interests.length} selected
                  </div>
                </div>
              )}

              {/* Form Actions */}
              <div className={styles.formActions}>
                {currentStep > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={prevStep}
                  >
                    ← Previous
                  </Button>
                )}
                
                {currentStep < 3 ? (
                  <Button
                    type="button"
                    variant="primary"
                    onClick={nextStep}
                    disabled={!isStepValid()}
                  >
                    Next →
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={!isStepValid() || isSubmitting}
                  >
                    {isSubmitting ? '🚀 Creating Account...' : '🎮 Create Account'}
                  </Button>
                )}
              </div>
            </form>

            {/* Footer */}
            <div className={styles.cardFooter}>
              <p>
                Already have an account?{' '}
                <a href="/login" className={styles.link}>Sign in here</a>
              </p>
              <p>
                <a href="/" className={styles.link}>← Back to Home</a>
              </p>
            </div>
          </div>
        </div>
      </ParallaxBackground>
    </div>
  );
}
