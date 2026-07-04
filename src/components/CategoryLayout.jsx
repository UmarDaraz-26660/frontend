import React from 'react';
import BreadcrumbBanner from './BreadcrumbBanner';
import FooterCTA from './FooterCTA';
import AwardsGallery from './AwardsGallery';
import { Link } from 'react-router-dom';
import { useQuote } from '../context/QuoteContext';

const CategoryLayout = ({ title, items }) => {
  const { openQuoteModal } = useQuote();
  return (
    <>
      <BreadcrumbBanner
        title={title}
        bgImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
      />

      <style>{`
        .services_page {
          padding: 50px 0;
          background: #fff;
        }
        .title_2 {
          font-size: 24px;
          font-weight: 700;
          color: #292929;
          text-align: center;
          margin-bottom: 40px;
          text-transform: capitalize;
          position: relative;
          padding-bottom: 10px;
        }
        .title_2 span {
          color: #115e3b;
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

        .service_row {
          margin-bottom: 30px;
          box-shadow: 0 0 10px rgba(0,0,0,0.05);
          background: #f9f9f9;
        }
        .img_bx {
          width: 100%;
          height: 100%;
          overflow: hidden;
        }
        .img_bx img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.5s;
          display: block;
        }
        .service_row:hover .img_bx img {
          transform: scale(1.05);
        }
        
        .tx-bx {
          padding: 30px;
          width: 100%;
        }
        .tx-bx .title {
          margin: 0 0 15px 0;
        }
        .tx-bx .title a {
          color: #115e3b;
          font-size: 22px;
          font-weight: 600;
          text-decoration: none;
          transition: 0.3s;
        }
        .tx-bx .title a:hover {
          color: #292929;
        }
        .tx-bx .info p {
          color: #555;
          font-size: 15px;
          line-height: 26px;
          margin-bottom: 25px;
        }
        .bt_bx {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }
        .moreBtn {
          display: inline-flex;
          align-items: center;
          background: #115e3b;
          color: #fff;
          padding: 10px 25px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: 0.3s;
          border: 1px solid #115e3b;
        }
        .moreBtn:hover {
          background: transparent;
          color: #115e3b;
        }
        .moreBtn svg {
          margin-right: 8px;
        }
        @media (max-width: 767px) {
          .tx-bx {
            padding: 20px 15px;
          }
          .tx-bx .title a {
            font-size: 18px;
          }
          .tx-bx .info p {
            font-size: 14px;
            line-height: 22px;
            margin-bottom: 20px;
          }
        }
      `}</style>

      <section className="services_page">
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          
          <h2 className="title_2">Our <span>{title}</span></h2>
          
          <div className="w-full">
            {items.map((item, idx) => (
              <div className="service_row flex flex-wrap" key={idx}>
                <div className="w-full lg:w-1/3 md:w-5/12">
                  <Link to={item.link}>
                    <div className="img_bx">
                      <img src={item.image} alt={item.title} title={item.title} />
                    </div>
                  </Link>
                </div>
                
                <div className="w-full lg:w-2/3 md:w-7/12 flex items-center bg-[#f9f9f9]">
                  <div className="tx-bx">
                    <h4 className="title">
                      <Link to={item.link} title={item.title}>
                        {item.title}
                      </Link>
                    </h4>
                    <div className="info">
                      <p>{item.description}</p>
                    </div>
                    <div className="bt_bx">
                      <Link to={item.link} className="moreBtn" title="Read More">
                        Read More
                      </Link>
                       <button 
                        className="moreBtn" 
                        title="Get A Quote"
                        onClick={() => openQuoteModal(item.title)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                          <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2zM8 1.918l-.797.161A4.002 4.002 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4.002 4.002 0 0 0-3.203-3.92L8 1.917zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5.002 5.002 0 0 1 13 6c0 .88.32 4.2 1.22 6z"/>
                        </svg>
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

export default CategoryLayout;
