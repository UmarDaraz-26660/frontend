import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Link } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/navigation';

const ProductCarousel = ({ title, description, items, theme = 'light' }) => {
  return (
    <div className={`py-10 md:py-14 ${theme === 'white' ? 'bg-white' : 'bg-gray-50'}`}>
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-10 max-w-4xl mx-auto md:mx-0">
          <h2 className="text-3xl font-bold text-black mb-4 uppercase">{title}</h2>
          {description && (
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {description}
            </p>
          )}
        </div>

        {/* Carousel */}
        <div className="relative group">
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              480: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
              1280: { slidesPerView: 4 },
            }}
            className="px-4 py-2"
          >
            {items.map((item, index) => (
              <SwiperSlide key={index}>
                <Link to={item.link} className="block group/card">
                  <div className="bg-white border border-gray-100 p-3 shadow-sm hover:shadow-md transition-shadow">
                    <div className="overflow-hidden mb-3 flex items-center justify-center bg-gray-50 aspect-square">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-110"
                      />
                    </div>
                    <h3 className="text-center text-sm md:text-base font-bold text-black uppercase transition-colors group-hover/card:text-primary">
                      {item.name}
                    </h3>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </div>
  );
};

export default ProductCarousel;
