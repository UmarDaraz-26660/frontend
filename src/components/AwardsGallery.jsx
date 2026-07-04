import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const AwardsGallery = () => {
  const [lightboxImg, setLightboxImg] = useState(null);

  const awards = [
    {
      thumb: "https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Best Interior Design Firm — Pakistan Design Awards 2024",
      year: "2024"
    },
    {
      thumb: "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Excellence in Craftsmanship — Lahore Furniture Expo",
      year: "2024"
    },
    {
      thumb: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Top Luxury Home Decorator — Pakistan Living Awards",
      year: "2023"
    },
    {
      thumb: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Premium Quality Furniture — FPCCI Business Excellence",
      year: "2023"
    },
    {
      thumb: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Innovative Design Solutions — Pak Design Council",
      year: "2022"
    },
    {
      thumb: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Customer Satisfaction Award — Pakistan Consumer Association",
      year: "2022"
    }
  ];

  return (
    <>
      <style>{`
        .awards_section {
          padding: 60px 0;
          background: linear-gradient(180deg, #f8fdf9 0%, #ffffff 100%);
          float: left;
          width: 100%;
        }
        .awards_heading {
          text-align: center;
          margin-bottom: 10px;
          color: #115e3b;
          font-size: 28px;
          font-weight: 700;
          position: relative;
          padding-bottom: 12px;
        }
        .awards_heading:after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, #115e3b, #1a8f5c);
          margin: 0 auto;
          border-radius: 2px;
        }
        .awards_subtitle {
          text-align: center;
          color: #777;
          font-size: 15px;
          margin-bottom: 45px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }
        .award_card {
          position: relative;
          overflow: hidden;
          border-radius: 12px;
          margin-bottom: 30px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
          background: #fff;
          cursor: pointer;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }
        .award_card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 35px rgba(17, 94, 59, 0.15);
        }
        .award_img_wrap {
          position: relative;
          overflow: hidden;
          height: 200px;
        }
        .award_img_wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }
        .award_card:hover .award_img_wrap img {
          transform: scale(1.08);
        }
        .award_badge {
          position: absolute;
          top: 12px;
          right: 12px;
          background: linear-gradient(135deg, #ffb703, #e09600);
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: 20px;
          letter-spacing: 0.5px;
          z-index: 2;
          box-shadow: 0 2px 8px rgba(255, 183, 3, 0.4);
        }
        .award_overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 40%, rgba(17, 94, 59, 0.7) 100%);
          display: flex;
          align-items: flex-end;
          padding: 15px;
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .award_card:hover .award_overlay {
          opacity: 1;
        }
        .award_overlay_icon {
          width: 36px;
          height: 36px;
          background: rgba(255,255,255,0.9);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #115e3b;
        }
        .award_text {
          padding: 14px 16px 16px;
        }
        .award_text h4 {
          color: #292929;
          font-size: 14px;
          font-weight: 600;
          margin: 0 0 4px;
          line-height: 1.4;
          transition: color 0.3s ease;
        }
        .award_card:hover .award_text h4 {
          color: #115e3b;
        }
        .award_text .award_year {
          color: #999;
          font-size: 12px;
          font-weight: 500;
        }

        /* Lightbox */
        .award_lightbox {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.85);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: awardFadeIn 0.3s ease;
        }
        @keyframes awardFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .award_lightbox_close {
          position: absolute;
          top: 20px;
          right: 25px;
          width: 45px;
          height: 45px;
          background: rgba(255,255,255,0.15);
          border: none;
          border-radius: 50%;
          color: #fff;
          font-size: 24px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease;
          z-index: 10000;
        }
        .award_lightbox_close:hover {
          background: rgba(255,255,255,0.3);
        }
        .award_lightbox img {
          max-width: 90%;
          max-height: 85vh;
          border-radius: 8px;
          box-shadow: 0 0 60px rgba(0,0,0,0.4);
        }
        .awards_more_link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #115e3b;
          font-weight: 600;
          font-size: 15px;
          text-decoration: none;
          border: 2px solid #115e3b;
          padding: 10px 28px;
          border-radius: 30px;
          transition: all 0.3s ease;
        }
        .awards_more_link:hover {
          background: #115e3b;
          color: #fff;
        }
      `}</style>

      <section className="awards_section">
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          <h2 className="awards_heading">Awards & Recognitions</h2>
          <p className="awards_subtitle">
            Honoring achievements that reflect our dedication to excellence and commitment to crafting extraordinary interiors across Pakistan.
          </p>

          <div className="flex flex-wrap mx-[-15px]">
            {awards.map((award, index) => (
              <div key={index} className="w-full sm:w-1/2 lg:w-1/3 px-[15px]">
                <div className="award_card" onClick={() => setLightboxImg(award)}>
                  <div className="award_img_wrap">
                    <span className="award_badge">🏆 {award.year}</span>
                    <img src={award.thumb} alt={award.title} title={award.title} />
                    <div className="award_overlay">
                      <div className="award_overlay_icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                          <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
                          <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1h12z"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="award_text">
                    <h4>{award.title}</h4>
                    <span className="award_year">{award.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-3">
            <Link to="/photo-gallery" className="awards_more_link" title="View Full Gallery">
              View Full Gallery
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImg && (
        <div className="award_lightbox" onClick={() => setLightboxImg(null)}>
          <button className="award_lightbox_close" onClick={() => setLightboxImg(null)}>✕</button>
          <img
            src={lightboxImg.large}
            alt={lightboxImg.title}
            title={lightboxImg.title}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};

export default AwardsGallery;
