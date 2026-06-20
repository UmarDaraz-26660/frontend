import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rahul Sharma",
      location: "New Delhi",
      text: "SKF Decor transformed my living room completely. The quality of the Royal Sofa Set is exceptional and the finishing is top-notch. Highly recommended!"
    },
    {
      name: "Priya Singh",
      location: "Gurgaon",
      text: "We hired SKF for our entire villa interior designing. Their team was professional and delivered everything on time. The customized beds are extremely comfortable."
    },
    {
      name: "Amit Patel",
      location: "Dubai, UAE",
      text: "I ordered a custom dining table and it was shipped to Dubai flawlessly. The craftsmanship and attention to detail in the carved wood is truly luxurious."
    },
    {
      name: "Neha Gupta",
      location: "Noida",
      text: "The interior services provided by SKF Decor were phenomenal. They understood our modern aesthetic and delivered a space that feels both elegant and cozy."
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h4 className="text-primary font-semibold uppercase tracking-wider mb-2">Testimonials</h4>
          <h2 className="text-3xl md:text-4xl font-bold text-black uppercase">What Our Clients Say</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="pb-12"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="text-center px-4 md:px-12">
                  <Quote size={48} className="text-gray-200 mx-auto mb-6" />
                  <p className="text-lg md:text-xl text-gray-600 italic mb-8 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <h3 className="text-xl font-bold text-black">{testimonial.name}</h3>
                  <p className="text-primary">{testimonial.location}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
