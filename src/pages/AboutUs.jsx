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
        bgImage="https://www.skfdecor.com/designer/images/about/abt-banner.jpg" 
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
