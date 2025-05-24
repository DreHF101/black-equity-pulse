
import React from 'react';
import HeroSection from '@/components/homepage/HeroSection';
import MissionStatement from '@/components/homepage/MissionStatement';
import KeyStatistics from '@/components/homepage/KeyStatistics';
import DataDrivenInsights from '@/components/homepage/DataDrivenInsights';
import PlatformFeatures from '@/components/homepage/PlatformFeatures';
import DiscriminationAnalysis from '@/components/homepage/DiscriminationAnalysis';
import CommunityImpact from '@/components/homepage/CommunityImpact';
import CallToAction from '@/components/homepage/CallToAction';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection />
      <MissionStatement />
      <KeyStatistics />
      <DataDrivenInsights />
      <PlatformFeatures />
      <DiscriminationAnalysis />
      <CommunityImpact />
      <CallToAction />
    </div>
  );
};

export default Homepage;
