import React, { useState } from 'react';
import BreadcrumbBanner from '../components/BreadcrumbBanner';
import FooterCTA from '../components/FooterCTA';

const VideoGallery = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  const videos = [
    {
      id: "8mD1X0S0f5M",
      thumb: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&h=400&q=80",
      title: "Premium Living Room & Sofa Styling Setup",
      category: "Living Room"
    },
    {
      id: "lK_yF86nKn8",
      thumb: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&h=400&q=80",
      title: "Premium Woodworking & Furniture Crafting",
      category: "Craftsmanship"
    },
    {
      id: "a9j_O08LzOk",
      thumb: "https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=600&h=400&q=80",
      title: "Modern Drawing Room & Dining Setups",
      category: "Dining Room"
    },
    {
      id: "sV7wMwq_6S4",
      thumb: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&h=400&q=80",
      title: "Luxury Home Office & Study Room Design",
      category: "Home Office"
    },
    {
      id: "eCgoQjF_Hks",
      thumb: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&h=400&q=80",
      title: "Modern Bedroom & Wardrobe Solutions",
      category: "Bedroom"
    },
    {
      id: "8mD1X0S0f5M",
      thumb: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&h=400&q=80",
      title: "Luxury Villa Interior Walkthrough",
      category: "Villa"
    },
    {
      id: "lK_yF86nKn8",
      thumb: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&h=400&q=80",
      title: "Bespoke Kitchen & Dining Area Tour",
      category: "Kitchen"
    },
    {
      id: "a9j_O08LzOk",
      thumb: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&h=400&q=80",
      title: "Apartment Interior Makeover Journey",
      category: "Apartment"
    }
  ];

  return (
    <>
      <BreadcrumbBanner
        title="Video Gallery"
        bgImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
      />

      <style>{`
        .vgallery_page {
          padding: 60px 0;
          background: #fafafa;
          float: left;
          width: 100%;
        }
        .vgallery_title {
          text-align: center;
          margin-bottom: 15px;
          color: #115e3b;
          font-size: 28px;
          font-weight: 700;
          text-transform: capitalize;
          position: relative;
          padding-bottom: 12px;
        }
        .vgallery_title:after {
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
        .vgallery_subtitle {
          text-align: center;
          color: #777;
          font-size: 15px;
          margin-bottom: 45px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }
        .vgallery_card {
          position: relative;
          overflow: hidden;
          border-radius: 12px;
          margin-bottom: 30px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          cursor: pointer;
          background: #fff;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }
        .vgallery_card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 35px rgba(17, 94, 59, 0.15);
        }
        .vgallery_thumb {
          position: relative;
          overflow: hidden;
          height: 220px;
        }
        .vgallery_thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }
        .vgallery_card:hover .vgallery_thumb img {
          transform: scale(1.08);
        }
        .vgallery_overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 30%, rgba(17, 94, 59, 0.6) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .vgallery_card:hover .vgallery_overlay {
          opacity: 1;
        }
        .vgallery_play {
          width: 60px;
          height: 60px;
          background: rgba(255,255,255,0.95);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #115e3b;
          box-shadow: 0 0 0 0 rgba(17, 94, 59, 0.5);
          animation: vpulse 2s infinite;
          transition: transform 0.3s ease;
        }
        .vgallery_card:hover .vgallery_play {
          transform: scale(1.1);
        }
        @keyframes vpulse {
          0% { box-shadow: 0 0 0 0 rgba(17, 94, 59, 0.5); }
          70% { box-shadow: 0 0 0 15px rgba(17, 94, 59, 0); }
          100% { box-shadow: 0 0 0 0 rgba(17, 94, 59, 0); }
        }
        .vgallery_category {
          position: absolute;
          top: 12px;
          left: 12px;
          background: #115e3b;
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 20px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          z-index: 2;
        }
        .vgallery_info {
          padding: 16px 18px;
        }
        .vgallery_info h4 {
          color: #292929;
          font-size: 15px;
          font-weight: 600;
          margin: 0;
          line-height: 1.4;
          transition: color 0.3s ease;
        }
        .vgallery_card:hover .vgallery_info h4 {
          color: #115e3b;
        }

        /* Lightbox */
        .vgallery_lightbox {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.9);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .vgallery_lightbox_close {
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
        .vgallery_lightbox_close:hover {
          background: rgba(255,255,255,0.3);
        }
        .vgallery_iframe_wrap {
          width: 90%;
          max-width: 900px;
          aspect-ratio: 16/9;
        }
        .vgallery_iframe_wrap iframe {
          width: 100%;
          height: 100%;
          border: none;
          border-radius: 8px;
        }
      `}</style>

      <section className="vgallery_page">
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          <h2 className="vgallery_title">Video Gallery</h2>
          <p className="vgallery_subtitle">
            Explore our curated collection of interior design videos showcasing premium craftsmanship, elegant setups, and luxury transformations by Pak Decores.
          </p>

          <div className="flex flex-wrap mx-[-15px]">
            {videos.map((video, index) => (
              <div key={index} className="w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 px-[15px]">
                <div className="vgallery_card" onClick={() => setActiveVideo(video.id)}>
                  <div className="vgallery_thumb">
                    <span className="vgallery_category">{video.category}</span>
                    <img src={video.thumb} alt={video.title} title={video.title} />
                    <div className="vgallery_overlay">
                      <div className="vgallery_play">
                        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" viewBox="0 0 16 16">
                          <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="vgallery_info">
                    <h4>{video.title}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeVideo && (
        <div className="vgallery_lightbox" onClick={() => setActiveVideo(null)}>
          <button className="vgallery_lightbox_close" onClick={() => setActiveVideo(null)}>✕</button>
          <div className="vgallery_iframe_wrap" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
              title="Video Player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      <FooterCTA />
    </>
  );
};

export default VideoGallery;
