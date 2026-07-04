import React, { useEffect } from 'react';
import BreadcrumbBanner from '../components/BreadcrumbBanner';
import FooterCTA from '../components/FooterCTA';

const PhotoGallery = () => {
  const photos = [
    {
      thumb: "https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Premium Solid Wood Dining Table Installation"
    },
    {
      thumb: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Custom Handcrafted Designer Bed Setup"
    },
    {
      thumb: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Executive Office Cabin Interior Design"
    },
    {
      thumb: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Royal Green and Gold Sofa Lounge Setup"
    },
    {
      thumb: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Custom Modular Furniture for Apartment Living"
    },
    {
      thumb: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Bespoke Villa Kitchen and Dining Lounge"
    },
    {
      thumb: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Modern Conference and Boardroom Setup"
    },
    {
      thumb: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Custom Aesthetic Furniture for Luxury Cafe"
    },
    {
      thumb: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Custom Smart Bed and Room Decor"
    },
    {
      thumb: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Commercial Office Receptionist Desk Styling"
    },
    {
      thumb: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Custom Handcrafted Royal Living Room Setup"
    },
    {
      thumb: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&h=400&q=80",
      large: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&h=800&q=80",
      title: "Premium Sofa and High Ceiling Villa Setup"
    }
  ];

  return (
    <>
      <BreadcrumbBanner
        title="Photo Gallery"
        bgImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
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
          color: #115e3b;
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
          color: #115e3b;
          font-weight: 700;
          font-size: 14px;
          line-height: 1.4;
          transition: all 0.3s ease;
          position: relative;
          z-index: 1;
        }
        .gallery_item:hover .gallery_item_info {
          background: #115e3b;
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
