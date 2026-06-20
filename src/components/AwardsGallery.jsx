import React from 'react';

const AwardsGallery = () => {
  return (
    <div className="achievement">
      <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
        <div className="sec_bx">
          <div className="sec_h">Awards and Recognitions</div>
          <p>
            Honoring Achievements: A Glimpse Into the Awards, Recognitions, and Accomplishments That Reflect Our
            Dedication to Excellence and Commitment to Making a Lasting Impact
          </p>
        </div>

        <div className="flex flex-wrap mx-[-15px]">
          <div className="w-full md:w-1/2 lg:w-1/3 px-[15px]">
            <div className="vd_Bx mb-0">
              <img
                src="https://img.youtube.com/vi/ZPr4VHefMKM/hqdefault.jpg"
                alt="Naseem Khan (SKF Decor Pvt Ltd) Wins Inspiring Entrepreneur of the Year | GEA 2025"
                title="Naseem Khan (SKF Decor Pvt Ltd) Wins Inspiring Entrepreneur of the Year | GEA 2025"
                width="1280"
                height="720"
              />
              <a
                href="https://www.youtube.com/watch?v=ZPr4VHefMKM"
                className="video-btn"
                title="Naseem Khan (SKF Decor Pvt Ltd) Wins Inspiring Entrepreneur of the Year | GEA 2025"
                target="_blank"
                rel="noreferrer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-play-fill" viewBox="0 0 16 16">
                  <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"></path>
                </svg>
              </a>
            </div>
            <div className="video-text">
              <div className="tt">Inspiring Entrepreneur of the Year</div>
              <p>Global Excellence Awards 2025</p>
            </div>
          </div>

          <div className="w-full md:w-1/2 lg:w-1/3 px-[15px]">
            <div className="vd_Bx mb-0">
              <img
                src="https://img.youtube.com/vi/w-RoVcTOe-o/hqdefault.jpg"
                alt="SKF Decor Pvt Ltd Featured on Zee Business as winner of National Quality Awards 2024"
                title="SKF Decor Pvt Ltd Featured on Zee Business as winner of National Quality Awards 2024"
                width="1280"
                height="720"
              />
              <a
                href="https://www.youtube.com/watch?v=w-RoVcTOe-o"
                className="video-btn"
                title="SKF Decor Pvt Ltd Featured on Zee Business as winner of National Quality Awards 2024"
                target="_blank"
                rel="noreferrer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-play-fill" viewBox="0 0 16 16">
                  <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"></path>
                </svg>
              </a>
            </div>
            <div className="video-text">
              <div className="tt">Winner of National Quality Awards 2024</div>
              <p>Best Luxury Home Furniture Manufacturer in India</p>
            </div>
          </div>

          <div className="w-full md:w-1/2 lg:w-1/3 px-[15px]">
            <div className="vd_Bx mb-0">
              <img
                src="https://img.youtube.com/vi/47IAWShygLI/hqdefault.jpg"
                alt="Naseem Khan (SKF Decor) won GEA 2022 for Best Furniture Manufacturer in India"
                title="Naseem Khan (SKF Decor) won GEA 2022 for Best Furniture Manufacturer in India"
                width="480"
                height="360"
              />
              <a
                href="https://www.youtube.com/watch?v=47IAWShygLI"
                className="video-btn"
                title="Naseem Khan (SKF Decor) won GEA 2022 for Best Furniture Manufacturer in India"
                target="_blank"
                rel="noreferrer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-play-fill" viewBox="0 0 16 16">
                  <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"></path>
                </svg>
              </a>
            </div>
            <div className="video-text">
              <div className="tt">Winner of Global Excellence Awards 2022</div>
              <p>Best Furniture Manufacturer in India</p>
            </div>
          </div>
        </div>

        <div className="text-center mt-3">
          <a href="/video-gallery" className="readMore_2 group" title="View More Videos">
            View More Videos
            <span className="btn_caret">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z"></path>
              </svg>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default AwardsGallery;
