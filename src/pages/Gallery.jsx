import React from "react";
import BreadcrumbBanner from "../components/BreadcrumbBanner";
import AwardsGallery from "../components/AwardsGallery";
import FooterCTA from "../components/FooterCTA";

const Gallery = () => {
  return (
    <>
      <BreadcrumbBanner
        title="Gallery"
        bannerTitle="Gallery"
        bgImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
      />

      <AwardsGallery />

      <FooterCTA />
    </>
  );
};

export default Gallery;
