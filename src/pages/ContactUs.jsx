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
      title="Pak Decores Location"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.597148906981!2d74.3468512!3d31.5074211!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919045a27863bf7%3A0xb30de15814bfb2cb!2sGulberg%20III%2C%20Lahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1691000000000"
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
        bannerTitle="Pak Decores"
        bgImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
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
