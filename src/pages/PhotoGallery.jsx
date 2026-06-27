import React, { useEffect } from 'react';
import BreadcrumbBanner from '../components/BreadcrumbBanner';
import FooterCTA from '../components/FooterCTA';

const PhotoGallery = () => {
  const photos = [
    {
      thumb: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Rithvik-Dhanjani-with-Mr.-Naseem-Khan-in-Industry-Leader-Awards-20229-thumbs-600X400.jpg",
      large: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Rithvik-Dhanjani-with-Mr.-Naseem-Khan-in-Industry-Leader-Awards-20229-thumbs-800X533.jpg",
      title: "Rithvik Dhanjani with Mr. Naseem Khan in Industry Leader Awards 2022"
    },
    {
      thumb: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/SKF-Decor-Received-ILA-202210-thumbs-600X400.jpg",
      large: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/SKF-Decor-Received-ILA-202210-thumbs-800X533.jpg",
      title: "SKF Decor Received ILA 2022"
    },
    {
      thumb: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/ILA-202211-thumbs-600X400.jpg",
      large: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/ILA-202211-thumbs-800X533.jpg",
      title: "ILA 2022"
    },
    {
      thumb: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Rithvik-Dhanjani-with-Mr.-Naseem-Khan-in-ILA-202212-thumbs-600X400.jpg",
      large: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Rithvik-Dhanjani-with-Mr.-Naseem-Khan-in-ILA-202212-thumbs-800X533.jpg",
      title: "Rithvik Dhanjani with Mr. Naseem Khan in ILA 2022"
    },
    {
      thumb: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Mr.-Naseem-Khan-Received-the-ILA-Awards-2022-from-Ms.-Sonali-Bendre13-thumbs-600X400.jpg",
      large: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Mr.-Naseem-Khan-Received-the-ILA-Awards-2022-from-Ms.-Sonali-Bendre13-thumbs-800X533.jpg",
      title: "Mr. Naseem Khan Received the ILA Awards 2022 from Ms. Sonali Bendre"
    },
    {
      thumb: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Mr.-Nasheem-Khan-at-ILA-202214-thumbs-600X400.jpg",
      large: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Mr.-Nasheem-Khan-at-ILA-202214-thumbs-800X533.jpg",
      title: "Mr. Nasheem Khan at ILA 2022"
    },
    {
      thumb: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/SKF-Decor-Received-the-ILA-Awards-2022-from-Ms.-Sonali-Bendre15-thumbs-600X400.jpg",
      large: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/SKF-Decor-Received-the-ILA-Awards-2022-from-Ms.-Sonali-Bendre15-thumbs-800X533.jpg",
      title: "SKF Decor Received the ILA Awards 2022 from Ms. Sonali Bendre"
    },
    {
      thumb: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Award-Received-from-Mr.-Sonu-Sood16-thumbs-600X400.jpg",
      large: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Award-Received-from-Mr.-Sonu-Sood16-thumbs-800X533.jpg",
      title: "Award Received from Mr. Sonu Sood"
    },
    {
      thumb: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/GEA-202217-thumbs-600X400.jpg",
      large: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/GEA-202217-thumbs-800X533.jpg",
      title: "GEA 2022"
    },
    {
      thumb: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/SKF-Decor-Received-Award-from-Mr.-Anupam-Kher19-thumbs-600X400.jpg",
      large: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/SKF-Decor-Received-Award-from-Mr.-Anupam-Kher19-thumbs-800X533.jpg",
      title: "SKF Decor Received Award from Mr. Anupam Kher"
    },
    {
      thumb: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Global-Exellence-Awards-202220-thumbs-600X400.jpg",
      large: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Global-Exellence-Awards-202220-thumbs-800X533.jpg",
      title: "Global Exellence Awards 2022"
    },
    {
      thumb: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Mr.-Naseem-Khan-at-GEA-202222-thumbs-600X400.jpg",
      large: "https://www.skfdecor.com/uploaded-files/gallery/photos/thumbs/Mr.-Naseem-Khan-at-GEA-202222-thumbs-800X533.jpg",
      title: "Mr. Naseem Khan at GEA 2022"
    }
  ];

  return (
    <>
      <BreadcrumbBanner
        title="Photo Gallery"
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
        .gallery_item {
          position: relative;
          margin-bottom: 30px;
          overflow: hidden;
          background: #f1f1f1;
        }
        .gallery_item img {
          width: 100%;
          height: auto;
          transition: transform 0.5s ease;
          display: block;
        }
        .gallery_item:hover img {
          transform: scale(1.1);
        }
        .gallery_item_info {
          background: #f1f1f1;
          padding: 10px 15px;
          text-align: center;
          color: #c6261d;
          font-weight: 700;
          font-size: 14px;
          line-height: 1.4;
          transition: all 0.3s ease;
          position: relative;
          z-index: 1;
        }
        .gallery_item:hover .gallery_item_info {
          background: #c6261d;
          color: #fff;
        }
      `}</style>

      <section className="gallery_page">
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          <h2 className="title_2"><span>Photo Gallery</span></h2>
          <div className="flex flex-wrap mx-[-15px]">
            {photos.map((photo, index) => (
              <div key={index} className="w-full sm:w-1/2 md:w-1/3 px-[15px]">
                <div className="gallery_item">
                  <a href={photo.large} target="_blank" rel="noopener noreferrer">
                    <img src={photo.thumb} alt={photo.title} title={photo.title} />
                    <div className="gallery_item_info">{photo.title}</div>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterCTA />
    </>
  );
};

export default PhotoGallery;
