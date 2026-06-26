import React from 'react';
import SaaSValueProposition from '@/components/SaaSValueProposition/SaaSValueProposition';
import HomeIntro from '@/components/HomeIntro/HomeIntro';
import SaaSPlatformCard from '@/components/SaaSPlatformCard/SaaSPlatformCard';
import DetailedFeatures from '@/components/DetailedFeatures/DetailedFeatures';
import HowItWorks from '@/components/HowItWorks/HowItWorks';
import UserReviews from '@/components/UserReviews/UserReviews';
import ResponsibleGamblingGuide from '@/components/ResponsibleGamblingGuide/ResponsibleGamblingGuide';

export default function Home() {
  return (
    <>
      <SaaSValueProposition />
      <SaaSPlatformCard rankIndex={0} />
      <HomeIntro />
      <DetailedFeatures />
      <HowItWorks />
      <UserReviews />
      <ResponsibleGamblingGuide />
    </>
  );
}
