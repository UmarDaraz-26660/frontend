import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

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
    <div className="testimonials-area float-left w-full m-0 relative py-[50px] bg-[#fff]">
      <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
        <div className="flex flex-wrap items-center mx-[-15px]">
          
          <div className="w-full lg:w-1/2 px-[15px]">
            <img 
              src="https://www.skfdecor.com/designer/images/tes-vct.png" 
              className="w-full max-w-[80%] mx-auto block mb-8 lg:mb-0" 
              alt="Testimonials" 
            />
          </div>

          <div className="w-full lg:w-1/2 px-[15px]">
            <div className="testimonials_bx bg-white shadow-[0_5px_30px_rgba(0,0,0,0.05)]">
              <div className="title">Testimonials</div>
              <div className="sub-heading">What Our Client Say</div>
              
              <Swiper
                modules={[Autoplay]}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                spaceBetween={30}
                slidesPerView={1}
                className="testimonials mySwiper"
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
