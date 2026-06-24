import React from 'react';
import BreadcrumbBanner from '../components/BreadcrumbBanner';
import ContactInfo from '../components/ContactInfo';
import ContactForm from '../components/ContactForm';
import AwardsGallery from '../components/AwardsGallery';
import FooterCTA from '../components/FooterCTA';

/* ── Full-width Google Map Section ── */
const MapSection = () => (
  <div style={{ float: 'left', width: '100%', lineHeight: 0 }}>
    <iframe
      title="SKF Decor Pvt. Ltd. Location"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.2985577474506!2d77.18502!3d28.52493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce1cf3e2b3bc3%3A0x6b834f7e65929d77!2sSKF%20Decor%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1691000000000"
      width="100%"
      height="420"
      style={{ border: 0, display: 'block', width: '100%' }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>
);

const ContactUs = () => {
  return (
    <>
      {/* 1. Banner */}
      <BreadcrumbBanner
        title="Contact Us"
        bannerTitle="SKF Decor Pvt. Ltd."
        bgImage="https://www.skfdecor.com/designer/images/contact-banner.jpg"
      />

      {/* 2. Contact Info + Form — two columns, same section */}
      <section
        style={{
          float: 'left',
          width: '100%',
          padding: '40px 0 50px',
          background: '#fff',
        }}
      >
        <div
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            padding: '0 15px',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', margin: '0 -15px' }}>
            {/* Left: Contact Info — col-lg-5 */}
            <div
              style={{
                width: '41.6667%',
                padding: '0 15px',
                boxSizing: 'border-box',
                flexShrink: 0,
              }}
            >
              <ContactInfo />
            </div>

            {/* Right: Form — col-lg-7 */}
            <div
              style={{
                width: '58.3333%',
                padding: '0 15px',
                boxSizing: 'border-box',
                flexShrink: 0,
              }}
            >
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Awards & Recognitions */}
      <AwardsGallery />

      {/* 4. Full-width Google Map */}
      <MapSection />

      {/* 5. Footer CTA */}
      <FooterCTA />
    </>
  );
};

export default ContactUs;
