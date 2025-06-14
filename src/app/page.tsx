'use client';

import React from 'react';
import HeroSection from '@/components/layout/HeroSection';
import ProblemSolutionSection from '@/components/layout/ProblemSolutionSection';
import FeaturesSection from '@/components/layout/FeaturesSection';

export default function Home() {
  return (
    <>
      <HeroSection />

      <ProblemSolutionSection />

      <FeaturesSection />
    </>
  );
}
