import React from 'react';
import BreadcrumbBanner from '../components/BreadcrumbBanner';
import FooterCTA from '../components/FooterCTA';

const VideoGallery = () => {
  const videos = [
    {
      id: "47IAWShygLI",
      title: "Naseem Khan (SKF Decor) won GEA 2022 for Best Furniture Manufacturer in India"
    },
    {
      id: "UFfcpEzFbgI",
      title: "SKF Decor won ILA2022 for Most Trusted Furniture Manufacturer in Central India."
    },
    {
      id: "nX1v5irX61Q",
      title: "International Fame Award 2023 | Winner | SKF Decor Won Best Furniture Manufacturer in India"
    },
    {
      id: "w-RoVcTOe-o",
      title: "SKF Decor Pvt Ltd Featured on Zee Business as winner of National Quality Awards 2024"
    },
    {
      id: "ZPr4VHefMKM",
      title: "Winner of Global Excellence Awards | GEA 2025"
    }
  ];

  return (
    <>
      <BreadcrumbBanner
        title="Video Gallery"
        bgImage="https://www.skfdecor.com/designer/images/about/abt-banner.jpg"
      />

      <style>{`
        .gallery_page {
          padding: 50px 0;
          background: #fff;
          float: left;
          width: 100%;
        }
        .title_2 {
          text-align: center;
          margin-bottom: 40px;
          color: #c6261d;
          font-size: 24px;
          font-weight: 700;
          text-transform: capitalize;
          position: relative;
          padding-bottom: 10px;
        }
        .title_2:after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          width: 50px;
          height: 2px;
          background: #292929;
          margin: 0 auto;
        }
        .vd_Bx {
          position: relative;
          overflow: hidden;
        }
        .vd_Bx img {
          width: 100%;
          display: block;
        }
        .video-btn {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 50px;
          height: 50px;
          background: #c6261d;
          color: #fff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          box-shadow: 0 0 0 0 rgba(198, 38, 29, 0.7);
          animation: pulse 2s infinite;
        }
        .video-btn:hover {
          color: #fff;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(198, 38, 29, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(198, 38, 29, 0); }
          100% { box-shadow: 0 0 0 0 rgba(198, 38, 29, 0); }
        }
        .gallery_item_info2 {
          text-align: center;
          padding: 15px;
          color: #555;
          font-size: 14px;
          margin-bottom: 30px;
          line-height: 1.5;
        }
      `}</style>

      <section className="gallery_page">
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          <h2 className="title_2"><span>Video Gallery</span></h2>
          <div className="flex flex-wrap mx-[-15px]">
            {videos.map((video, index) => (
              <div key={index} className="w-full md:w-1/2 px-[15px]">
                <div className="vd_Bx">
                  <img src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`} alt={video.title} title={video.title} />
                  <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" className="video-btn" title={video.title}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-play-fill" viewBox="0 0 16 16">
                      <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"></path>
                    </svg>
                  </a>
                </div>
                <div className="gallery_item_info2">{video.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterCTA />
    </>
  );
};

export default VideoGallery;
