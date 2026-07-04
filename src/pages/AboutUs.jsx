import React from 'react';
import BreadcrumbBanner from '../components/BreadcrumbBanner';
import CompanyIntro from '../components/CompanyIntro';
import FounderProfile from '../components/FounderProfile';
import AwardsGallery from '../components/AwardsGallery';
import Testimonials from '../components/Testimonials';
import FeaturesGrid from '../components/FeaturesGrid';
import FooterCTA from '../components/FooterCTA';

const AboutUs = () => {
  return (
    <>
      <BreadcrumbBanner 
        title="Company Profile" 
        bgImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80" 
      />
      <CompanyIntro />
      <FounderProfile />
      <AwardsGallery />
      <Testimonials />
      <FeaturesGrid />
      <FooterCTA />
    </>
  );
};

export default AboutUs;
