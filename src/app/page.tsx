import React from 'react';
import Hero from '@/components/Hero';
import ExamsSection from '@/components/ExamsSection';
import Features from '@/components/Features';
import PricingSection from '@/components/PricingSection';
import FaqSection from '@/components/FaqSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExamsSection />
      <Features />
      <PricingSection />
      <FaqSection />
    </>
  );
}
