import React from 'react';

const CompanyIntro = () => {
  return (
    <section
      style={{
        float: 'left',
        width: '100%',
        margin: 0,
        padding: '50px 0',
        background: '#fff',
        boxSizing: 'border-box',
      }}
    >
      <style>{`
        .company-intro-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0;
        }
        .company-intro-img-col {
          width: 41.6667%;
          padding-right: 15px;
          box-sizing: border-box;
          flex-shrink: 0;
        }
        .company-intro-text-col {
          width: 58.3333%;
          padding-left: 15px;
          box-sizing: border-box;
          flex-shrink: 0;
        }

        @media (max-width: 767px) {
          .company-intro-img-col {
            width: 100%;
            padding-right: 0;
            margin-bottom: 25px;
          }
          .company-intro-text-col {
            width: 100%;
            padding-left: 0;
          }
          .company-intro-text-col h1 {
            font-size: 20px !important;
          }
          .company-intro-scroll {
            max-height: none !important;
            overflow-y: visible !important;
          }
        }

        @media (min-width: 768px) and (max-width: 991px) {
          .company-intro-img-col {
            width: 40%;
          }
          .company-intro-text-col {
            width: 60%;
          }
        }
      `}</style>

      <div
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          padding: '0 15px',
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        <div className="company-intro-row">
          {/* Left: Image */}
          <div className="company-intro-img-col">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
              alt="Luxury Interior & Furniture Brand in Pakistan & UAE"
              title="Luxury Interior & Furniture Brand in Pakistan & UAE"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          {/* Right: Content */}
          <div className="company-intro-text-col">
            <div style={{ padding: '0 15px' }}>
              <h1
                style={{
                  color: '#115E3B',
                  fontWeight: 700,
                  fontSize: '26px',
                  marginBottom: '15px',
                  lineHeight: '1.3',
                }}
              >
                Luxury Interior &amp; Furniture Brand in Pakistan &amp; UAE
              </h1>

              <div
                className="company-intro-scroll"
                style={{
                  maxHeight: '340px',
                  overflowY: 'auto',
                  overflowX: 'hidden',
                  paddingRight: '8px',
                }}
              >
                {[
                  'Pak Decores is a premium luxury interior and furniture brand, actively operating in Lahore (Pakistan) and the (UAE).',
                  'We are not limited to furniture manufacturing or interior designing alone; we create a complete system where an idea is transformed into a successful and impactful space.',
                  "We work on projects such as homes, cafes, salons, jewellery showrooms, offices, and hotels, where every design is crafted not just for aesthetics but with a deep understanding of the client's needs, brand value, and overall experience.",
                  'Over the years, Pak Decores has built a strong and impressive portfolio, including work for VIPs, politicians, executives, and celebrities. Our experience covers luxury, modern, and classic style interior and customized furniture projects across homes, villas, commercial spaces, hotels, jewellery showrooms, and salons. We have successfully served more than 7000 clients.',
                  'Our journey has been recognized with several prestigious awards, reflecting our commitment to quality and trust.',
                  'The biggest strength of Pak Decores lies in its strong network of designers, manufacturers, and execution partners, enabling us to deliver every project professionally, on time, and with superior quality.',
                  'Today, Pak Decores is a rapidly growing brand, recognized for its luxury interior and furniture projects across Pakistan and international markets.',
                  'Our goal is not just to deliver projects, but to create spaces that become a complete experience for our clients.',
                ].map((text, i) => (
                  <p
                    key={i}
                    style={{
                      textAlign: 'justify',
                      marginBottom: '15px',
                      lineHeight: '26px',
                      fontSize: '15px',
                      color: '#333',
                    }}
                  >
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyIntro;
