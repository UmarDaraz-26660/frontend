import React from 'react';
import BreadcrumbBanner from '../components/BreadcrumbBanner';
import FooterCTA from '../components/FooterCTA';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      link: "/interior-designer",
      image: "https://www.skfdecor.com/uploaded-files/category/images/thumbs/Interior-Designer-thumbs-350X350.webp",
      title: "Interior Designer",
      description: "SKF Decor Pvt. Ltd. helps you transform space into something that is quintessentially yours, into a real reflection of your style and needs. With the distinction of being the Best Interior Designer in Delhi, we take great pride in the fact that we are able to provide individualized design solutions that cater to every taste and requirement, combining contemporary trends with classic appeal."
    },
    {
      link: "/office-interior-designer",
      image: "https://www.skfdecor.com/uploaded-files/category/images/thumbs/Office-Interior-Designer-thumbs-350X350.webp",
      title: "Office Interior Designer",
      description: "At SKF Decor Pvt. Ltd., we understand that an office is more than just a workspace—it's a place where ideas flourish, teams collaborate, and productivity thrives. As the Best Office Interior Designer in Delhi, we specialize in creating office interiors that not only reflect your company's values but also meet the specific needs of your business."
    },
    {
      link: "/commercial-interior-designer",
      image: "https://www.skfdecor.com/uploaded-files/category/images/thumbs/Commercial-Interior-Designer-thumbs-350X350.webp",
      title: "Commercial Interior Designer",
      description: "SKF Decor Pvt. Ltd. is aware of the fact that a well-designed commercial space, when given careful consideration, has the ability to wow guests, as well as boost productivity and morale, which ultimately leads to improved business outcomes."
    },
    {
      link: "/apartment-interior-designer",
      image: "https://www.skfdecor.com/uploaded-files/category/images/thumbs/Apartment-Interior-Designer-thumbs-350X350.webp",
      title: "Apartment Interior Designer",
      description: "Transform your apartment into a luxurious and comfortable living space with our expert apartment interior designing services. We focus on maximizing space utility while maintaining an elegant aesthetic."
    },
    {
      link: "/villa-interior-designer",
      image: "https://www.skfdecor.com/uploaded-files/category/images/thumbs/Villa-Interior-Designer-thumbs-350X350.webp",
      title: "Villa Interior Designer",
      description: "Experience grandeur and opulence with our specialized villa interior designing solutions. We bring your dream home to life with sophisticated designs, premium materials, and flawless execution."
    }
  ];

  return (
    <>
      <BreadcrumbBanner
        title="Services"
        bgImage="https://www.skfdecor.com/designer/images/about/abt-banner.jpg"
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
          color: #c6261d;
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
          color: #c6261d;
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
          background: #c6261d;
          color: #fff;
          padding: 10px 25px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: 0.3s;
          border: 1px solid #c6261d;
        }
        .moreBtn:hover {
          background: transparent;
          color: #c6261d;
        }
        .moreBtn svg {
          margin-right: 8px;
        }
      `}</style>

      <section className="services_page">
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          
          <h2 className="title_2">Our <span>Services</span></h2>
          
          <div className="w-full">
            {services.map((service, idx) => (
              <div className="service_row flex flex-wrap" key={idx}>
                {/* Image Column */}
                <div className="w-full lg:w-1/3 md:w-5/12">
                  <Link to={service.link}>
                    <div className="img_bx">
                      <img src={service.image} alt={service.title} title={service.title} />
                    </div>
                  </Link>
                </div>
                
                {/* Text Column */}
                <div className="w-full lg:w-2/3 md:w-7/12 flex items-center bg-[#f9f9f9]">
                  <div className="tx-bx">
                    <h4 className="title">
                      <Link to={service.link} title={service.title}>
                        {service.title}
                      </Link>
                    </h4>
                    <div className="info">
                      <p>{service.description}</p>
                    </div>
                    <div className="bt_bx">
                      <Link to={service.link} className="moreBtn" title="Read More">
                        Read More
                      </Link>
                      <button className="moreBtn" title="Get A Quote">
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

      <FooterCTA />
    </>
  );
};

export default Services;
