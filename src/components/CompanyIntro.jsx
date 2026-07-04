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
      <div
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          padding: '0 15px',
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 0 }}>
          {/* Left: Image — col-lg-5 */}
          <div
            style={{
              width: '41.6667%',
              paddingRight: '15px',
              boxSizing: 'border-box',
              flexShrink: 0,
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
              alt="Luxury Interior & Furniture Brand in Pakistan & UAE"
              title="Luxury Interior & Furniture Brand in Pakistan & UAE"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          {/* Right: Content — col-lg-7 */}
          <div
            style={{
              width: '58.3333%',
              paddingLeft: '15px',
              boxSizing: 'border-box',
              flexShrink: 0,
            }}
          >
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
                  'We work on projects such as homes, cafes, salons, jewellery showrooms, offices, and hotels, where every design is crafted not just for aesthetics but with a deep understanding of the client\'s needs, brand value, and overall experience.',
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
