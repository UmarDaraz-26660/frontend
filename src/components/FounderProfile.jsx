import React from 'react';

const FounderProfile = () => {
  return (
    <div
      style={{
        background: '#f1f1f1',
        float: 'left',
        width: '100%',
        padding: '50px 0 35px',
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
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Left: Text — col-xl-7 */}
          <div
            style={{
              width: '58.3333%',
              paddingRight: '15px',
              boxSizing: 'border-box',
              flexShrink: 0,
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: '25px',
                  fontWeight: 600,
                  color: '#d62828',
                  marginBottom: '20px',
                  textAlign: "center",
                }}
              >
                Mr. Naseem Khan
              </h2>
              {[
                'Mr. Naseem Khan is the Founder of SKF Decor Pvt. Ltd., a premium luxury interior and furniture brand actively operating in India and the UAE.',
                'With a clear vision and strong industry experience, he has built a solid reputation in the interior and furniture sector. His approach goes beyond design and manufacturing, focusing on creating a complete system where the right people come together to execute large and successful projects.',
                'He has worked with VVIPs, celebrities, business leaders, and influential personalities across various sectors, which has given him a deep understanding of client expectations, preferences, and decision-making.',
                'His core strength lies in understanding client needs, building trust, and transforming ideas into successful and impactful luxury projects.',
                'Mr. Naseem Khan has developed a strong network of designers, manufacturers, and execution partners, enabling SKF Decor to expand rapidly across India and international markets.',
                'His goal is not just to deliver projects, but to create spaces that leave a lasting impression and become a complete experience for the client.',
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

          {/* Right: Image — col-xl-5 */}
          <div
            style={{
              width: '41.6667%',
              paddingLeft: '15px',
              boxSizing: 'border-box',
              flexShrink: 0,
            }}
          >
            <div style={{ float: 'right', margin: 0, maxWidth: '455px', width: '100%' }}>
              <img
                src="https://www.skfdecor.com/uploaded-files/page-images/thumbs/our-founder-thumbs-455X390.jpg"
                alt="Mr. Naseem Khan"
                title="Mr. Naseem Khan"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FounderProfile;
