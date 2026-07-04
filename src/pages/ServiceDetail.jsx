import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import BreadcrumbBanner from '../components/BreadcrumbBanner';
import FooterCTA from '../components/FooterCTA';
import AwardsGallery from '../components/AwardsGallery';
import { useQuote } from '../context/QuoteContext';

// A dynamic data helper to serve content based on URL parameter
const getPageData = (slug) => {
  // Format slug to readable Title
  const formattedTitle = slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  // Default content maps
  const dataMap = {
    "office-interior-designer": {
      title: "Office Interior Designer in Lahore",
      subtitle: "Top Office Interior Designing Services in Pakistan",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      desc1: "At Pak Decores, we understand that an office is more than just a workspace—it's a place where ideas flourish, teams collaborate, and productivity thrives. As the Best Office Interior Designer in Lahore, we specialize in creating office interiors that not only reflect your company's values but also meet the specific needs of your business. Designs developed by us focus on inspiring creativity, teamwork, and motivation in the workplace.",
      desc2: "To us, office design is so much more than just good-looking spaces. The crafting of a reflection of your brand identity and promoting an overall healthy work atmosphere. Every detail, from the ergonomic furniture to choosing to light, will be carefully put into the design in order to fulfill your vision and maximize the use of the space."
    },
    "living-room-sofa-set": {
      title: "Living Room Sofa Set in Lahore",
      subtitle: "Top Living Room Sofa Set Manufacturers in Pakistan",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
      desc1: "A sofa set is frequently seen as the focal point of the living room, as well as an ideal location for spending quality time with one's family or entertaining guests. Pak Decores is a premium Living Room Sofa Sets Manufacturers in Lahore. Our sofa sets are the most significant component of home decor since they have the potential to offer the house furnishings a beautiful charm.",
      desc2: "Our living room sofa sets combine style, comfort, and durability. Crafted by skilled artisans using high-quality wood and premium upholstery fabrics, our sofas are built to last. We offer a wide range of designs, colors, and layouts to fit any living space perfectly, matching your design vision."
    },
    "queen-size-bed": {
      title: "Queen Size Bed in Lahore",
      subtitle: "Top Queen Size Bed Manufacturers in Pakistan",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
      desc1: "Pak Decores offers an extensive collection of queen size beds to suit any bedroom decor. We are the chief Queen Size Bed Manufacturers in Lahore. Our range of queen size beds includes a variety of styles and designs, from traditional to contemporary. We use only high-quality materials to ensure our beds are durable and long-lasting.",
      desc2: "Our queen size beds are designed to offer optimal support and comfort for a good night's sleep. With built-in storage options, custom headboards, and elegant finishes, our beds combine utility with luxury to make your bedroom a cozy haven."
    },
    "dining-room-table": {
      title: "Dining Room Table in Lahore",
      subtitle: "Top Dining Room Table Manufacturers in Pakistan",
      image: "https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=800&q=80",
      desc1: "Pak Decores has a huge assortment of dining tables to enhance the style and efficiency of any dining space. We are the well-known Dining Room Table Manufacturers in Lahore. Our collection comprises modern, traditional, and contemporary designs made of high-quality materials such as wood, glass, and metal.",
      desc2: "Our dining tables are built to bring families together. Available in multiple finishes, sizes, and seating capacities, we customize every table to fit your dining room size and layout. Enhance your dining experience with our premium craftsmanship."
    }
  };

  // Fallback default structure if slug is not explicitly mapped
  return dataMap[slug] || {
    title: `${formattedTitle} in Lahore`,
    subtitle: `Top ${formattedTitle} Manufacturers & Services in Pakistan`,
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    desc1: `Looking for premium quality ${formattedTitle}? Pak Decores is a leading provider and manufacturer in Lahore, Pakistan. We offer highly durable, customizable, and aesthetically superior designs tailored to fit modern Pakistani homes and commercial spaces. Our designs focus on durability and visual excellence.`,
    desc2: `Our customized ${formattedTitle} collection features top-grade materials, modern designs, and excellent finishes. We work closely with our clients to transform their vision into reality, ensuring maximum utility and style compatibility.`
  };
};

const ServiceDetail = () => {
  const { category, serviceId } = useParams();
  const slug = serviceId || category || "office-interior-designer";
  const data = getPageData(slug);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  const relatedProducts = [
    {
      title: "Commercial Design",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Luxury Lounge Setup",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Modern Bedroom Setup",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const allCategories = [
    {
      title: "Interior Designer",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Commercial Interior Designer",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Apartment Interior Designer",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <>
      <BreadcrumbBanner
        title={data.title}
        bgImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
      />

      <style>{`
        .service_detail_page {
          background: #f6f6f6;
          padding: 50px 0;
        }
        .main_title {
          font-size: 28px;
          font-weight: 700;
          color: #115e3b;
          text-align: center;
          margin-bottom: 40px;
          position: relative;
          padding-bottom: 10px;
        }
        .main_title:after {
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
        .content_text p {
          font-size: 15px;
          line-height: 26px;
          color: #555;
          margin-bottom: 20px;
          text-align: justify;
        }
        .sub_title {
          font-size: 20px;
          font-weight: 600;
          color: #115e3b;
          margin: 25px 0 15px 0;
        }
        .img_container img {
          width: 100%;
          border-radius: 4px;
        }
        .btn_group {
          margin-top: 20px;
          display: flex;
          gap: 10px;
          justify-content: center;
        }
        .quote_btn {
          background: #115e3b;
          color: #fff;
          padding: 10px 20px;
          font-weight: 600;
          font-size: 14px;
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          transition: 0.3s;
        }
        .quote_btn:hover {
          background: #292929;
        }
        .whatsapp_btn {
          background: #25d366;
          color: #fff;
          padding: 10px;
          font-size: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: 0.3s;
          text-decoration: none;
        }
        .whatsapp_btn:hover {
          background: #292929;
        }
        .callback_btn {
          background: #292929;
          color: #fff;
          padding: 10px 15px;
          font-weight: 600;
          font-size: 14px;
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          transition: 0.3s;
        }
        .callback_btn:hover {
          background: #115e3b;
        }

        /* Wall of Fame */
        .wall_of_fame {
          background: #212529;
          padding: 60px 0;
          color: #fff;
          text-align: center;
        }
        .wall_title {
          font-size: 26px;
          font-weight: 700;
          color: #ffb703;
          margin-bottom: 15px;
        }
        .wall_desc {
          font-size: 14px;
          line-height: 24px;
          color: #ddd;
          max-width: 900px;
          margin: 0 auto 40px auto;
        }

        /* Products Grid */
        .products_section {
          padding: 50px 0;
          background: #f8f9fa;
        }
        .sec_header {
          font-size: 22px;
          font-weight: 700;
          color: #115e3b;
          margin-bottom: 30px;
          padding-bottom: 10px;
          border-bottom: 1px solid #ddd;
        }
        .card_item {
          background: #fff;
          margin-bottom: 30px;
          box-shadow: 0 0 10px rgba(0,0,0,0.05);
          text-align: center;
          padding-bottom: 20px;
        }
        .card_item img {
          width: 100%;
          height: 250px;
          object-fit: cover;
          margin-bottom: 15px;
        }
        .card_item h4 {
          font-size: 16px;
          font-weight: 700;
          color: #292929;
          margin-bottom: 15px;
        }
        .card_btn_group {
          display: flex;
          justify-content: center;
          gap: 5px;
          padding: 0 10px;
        }
        
        .view_toggle {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-bottom: 20px;
        }
        .view_btn {
          background: #292929;
          color: #fff;
          padding: 8px 15px;
          font-size: 14px;
          border: none;
          cursor: pointer;
          transition: 0.3s;
        }
        .view_btn.active {
          background: #115e3b;
        }

        @media (max-width: 767px) {
          .main_title {
            font-size: 22px;
            margin-bottom: 25px;
          }
          .content_text p {
            font-size: 14px;
            line-height: 22px;
          }
          .sub_title {
            font-size: 18px;
            margin: 20px 0 10px 0;
          }
          .wall_title {
            font-size: 22px;
          }
          .wall_desc {
            font-size: 13px;
            line-height: 20px;
            margin-bottom: 25px;
          }
          .wall_of_fame img {
            max-width: 45%;
            height: auto;
            max-height: 120px;
          }
          .card_item img {
            height: 200px;
          }
          .card_btn_group {
            flex-wrap: wrap;
            gap: 10px;
          }
        }
      `}</style>

      <section className="service_detail_page">
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          
          <h2 className="main_title">{data.title}</h2>
          
          <div className="flex flex-wrap mx-[-15px]">
            <div className="w-full lg:w-2/3 px-[15px] content_text">
              <p>{data.desc1}</p>
              <h3 className="sub_title">{data.subtitle}</h3>
              <p>{data.desc2}</p>
            </div>
            
            <div className="w-full lg:w-1/3 px-[15px]">
              <div className="img_container">
                <img src={data.image} alt={data.title} />
              </div>
              <div className="btn_group">
                <button 
                  onClick={() => openQuoteModal(data.title)} 
                  className="quote_btn"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', border: 'none', cursor: 'pointer' }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555ZM0 4.697v7.104l5.803-3.558L0 4.697ZM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757Zm3.436-.586L16 11.801V4.697l-5.803 3.546Z"/>
                  </svg>
                  Get A Quote
                </button>
                <a href="#" className="whatsapp_btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wall of Fame */}
      <section className="wall_of_fame">
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          <h2 className="wall_title">Wall of Fame</h2>
          <p className="wall_desc">A celebration of brilliance awaits at Pak Decores, where every captured moment reflects our pursuit of luxury and perfection. This showcase brings together prestigious awards, proud achievements, and snapshots of excellence that define our legacy.</p>
          
          <div className="flex flex-wrap justify-center gap-2">
            <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&h=400&q=80" alt="Award 1" className="h-[200px] rounded border border-[#ffb703]" />
            <img src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&h=400&q=80" alt="Award 2" className="h-[200px] rounded border border-[#ffb703]" />
            <img src="https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=600&h=400&q=80" alt="Award 3" className="h-[200px] rounded border border-[#ffb703]" />
          </div>
        </div>
      </section>

      {/* Products Related Grid */}
      <section className="products_section">
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          
          <h2 className="sec_header">Products Related to this Category</h2>
          
          <div className="flex flex-wrap mx-[-15px]">
            {relatedProducts.map((prod, idx) => (
              <div className="w-full sm:w-1/2 md:w-1/3 px-[15px]" key={idx}>
                <div className="card_item">
                  <img src={prod.image} alt={prod.title} />
                  <h4>{prod.title}</h4>
                  <div className="card_btn_group">
                    <button 
                      onClick={() => openQuoteModal(prod.title)}
                      className="quote_btn" 
                      style={{padding: '8px 12px', fontSize: '12px', cursor: 'pointer', border: 'none'}}
                    >
                      Get A Quote
                    </button>
                    <button className="callback_btn" style={{padding: '8px 12px', fontSize: '12px'}}>
                      Get Callback
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-10 mb-6 border-b border-[#ddd] pb-2">
            <h2 className="text-[22px] font-bold text-[#115e3b] m-0">All Category Range</h2>
            <div className="view_toggle !mb-0">
              <button className={`view_btn ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')}>
                Grid View
              </button>
              <button className={`view_btn ${viewMode === 'list' ? 'active' : ''}`} onClick={() => setViewMode('list')}>
                List View
              </button>
            </div>
          </div>

          <div className={`flex flex-wrap mx-[-15px] ${viewMode === 'list' ? 'flex-col' : ''}`}>
            {allCategories.map((cat, idx) => (
              <div className={`${viewMode === 'list' ? 'w-full px-[15px]' : 'w-full sm:w-1/2 md:w-1/3 px-[15px]'}`} key={idx}>
                <div className={`card_item ${viewMode === 'list' ? 'flex text-left items-center' : ''}`}>
                  <img src={cat.image} alt={cat.title} className={`${viewMode === 'list' ? '!w-1/4 !h-auto !m-0 !mr-4' : ''}`} />
                  <div className={`${viewMode === 'list' ? 'w-3/4 pr-4' : ''}`}>
                    <h4 className={`${viewMode === 'list' ? '!mb-2 !mt-0 text-xl' : ''}`}>{cat.title}</h4>
                    <div className={`card_btn_group ${viewMode === 'list' ? '!justify-start !p-0' : ''}`}>
                      <button className="quote_btn" style={{padding: '8px 20px', fontSize: '13px', background: '#115e3b'}}>
                        Read More
                      </button>
                      <button 
                        onClick={() => openQuoteModal(cat.title)}
                        className="quote_btn" 
                        style={{padding: '8px 20px', fontSize: '13px', background: '#115e3b', cursor: 'pointer', border: 'none'}}
                      >
                        Get A Quote
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <AwardsGallery />

      <FooterCTA />
    </>
  );
};

export default ServiceDetail;
