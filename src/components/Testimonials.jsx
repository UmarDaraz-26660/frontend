import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const Testimonials = () => {
  const testimonials = [
    {
      text: "\"SKF Decor's Leather Sofa Set redefines luxury. The craftsmanship is impeccable, and the quality is outstanding. It perfectly complements my living room, adding a touch of elegance. I'm extremely satisfied with my purchase and would highly recommend SKF Decor to anyone seeking premium furniture.\"",
      name: "Rajesh Sharma",
      location: "Mumbai"
    },
    {
      text: "\"The Fabric Sofa from SKF Decor exceeded my expectations. The design is modern yet comfortable, making it a perfect fit for my home. The attention to detail and quality of materials are truly commendable. I'm thrilled with my purchase!\"",
      name: "Anjali Kapoor",
      location: "Delhi"
    },
    {
      text: "\"The L Shape Sofa Set from SKF Decor is a masterpiece. It fits perfectly into my space, maximizing both style and comfort. The plush cushions and fine upholstery make it an absolute delight. I couldn't be happier with my choice!\"",
      name: "Rakesh Singhani",
      location: "Bangalore"
    }
  ];

  return (
    <div 
      className="testimonials-area float-left w-full m-0 relative py-[80px] bg-cover bg-center bg-no-repeat bg-fixed"
      style={{ backgroundImage: "url('https://www.skfdecor.com/uploaded-files/banner-image/Sofa-Sets54.webp')" }}
    >
      <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px] relative z-10">
        <div className="flex flex-wrap items-center mx-[-15px]">

          <div className="w-full lg:w-[60%] xl:w-[55%] px-[15px]">
            <div className="testimonials_bx bg-white shadow-[0_5px_30px_rgba(0,0,0,0.05)]">
              <div className="title">Testimonials</div>
              <div className="sub-heading">What Our Client Say</div>
              
              <Swiper
                modules={[Autoplay, Pagination]}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                spaceBetween={30}
                slidesPerView={1}
                className="testimonials mySwiper pb-12"
              >
                {testimonials.map((test, idx) => (
                  <SwiperSlide key={idx}>
                    <div className="test-bx">
                      <div className="cmt">{test.text}</div>
                      <div className="name">{test.name}</div>
                      <div className="des">{test.location}</div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Testimonials;
