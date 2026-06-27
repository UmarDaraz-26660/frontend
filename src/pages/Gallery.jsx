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
        bgImage="https://www.skfdecor.com/designer/images/about/abt-banner.jpg"
      />

      <AwardsGallery />

      <FooterCTA />
    </>
  );
};

export default Gallery;
