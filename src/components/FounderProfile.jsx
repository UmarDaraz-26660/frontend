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
                  color: '#115E3B',
                  marginBottom: '20px',
                  textAlign: "center",
                }}
              >
                Mr. Muhammad Ali
              </h2>
              {[
                'Mr. Muhammad Ali is the Founder of Pak Decores, a premium luxury interior and furniture brand actively operating in Pakistan and the UAE.',
                'With a clear vision and strong industry experience, he has built a solid reputation in the interior and furniture sector. His approach goes beyond design and manufacturing, focusing on creating a complete system where the right people come together to execute large and successful projects.',
                'He has worked with VVIPs, celebrities, business leaders, and influential personalities across various sectors, which has given him a deep understanding of client expectations, preferences, and decision-making.',
                'His core strength lies in understanding client needs, building trust, and transforming ideas into successful and impactful luxury projects.',
                'Mr. Muhammad Ali has developed a strong network of designers, manufacturers, and execution partners, enabling Pak Decores to expand rapidly across Pakistan and international markets.',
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
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
                alt="Mr. Muhammad Ali"
                title="Mr. Muhammad Ali"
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
