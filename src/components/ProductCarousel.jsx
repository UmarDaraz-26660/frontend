import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Link } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/navigation';

const ProductCarousel = ({ title, description, items, theme = 'light' }) => {
  return (
    <div className={`float-left w-full m-0 relative py-[50px] ${theme === 'white' ? 'bg-[#fff]' : 'bg-[#f6f6f6]'}`}>
      <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
        
        {/* Section Header */}
        <div className="sec_bx">
          <div className="sec_h">{title}</div>
          {description && <p>{description}</p>}
        </div>

        {/* Carousel */}
        <div className="flex flex-wrap mx-[-15px]">
          <div className="w-full px-[15px]">
            <div className="ourBest relative">
              <Swiper
                modules={[Navigation]}
                navigation={{
                  nextEl: '.swiper-button-next',
                  prevEl: '.swiper-button-prev',
                }}
                spaceBetween={20}
                slidesPerView={1}
                breakpoints={{
                  480: { slidesPerView: 2 },
                  768: { slidesPerView: 3 },
                  1024: { slidesPerView: 4 },
                  1280: { slidesPerView: 4 },
                }}
                className="mySwiper px-1"
              >
                {items.map((item, index) => (
                  <SwiperSlide key={index}>
                    <Link to={item.link} className="block" title={`${item.name} in Lahore`}>
                      <div className="c_bx">
                        <div className="img_bx aspect-square">
                          <img 
                            src={item.image} 
                            alt={`${item.name} in Lahore`} 
                            title={`${item.name} in Lahore`}
                            loading="lazy"
                          />
                        </div>
                        <h3 className="des">{item.name}</h3>
                      </div>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="swiper-button-next shadow-md border border-gray-100"></div>
              <div className="swiper-button-prev shadow-md border border-gray-100"></div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductCarousel;
