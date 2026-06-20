// import React, { useRef } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation, Autoplay, EffectFade } from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/effect-fade';

// const HeroSlider = () => {
//   const prevRef = useRef(null);
//   const nextRef = useRef(null);

//   return (
//     <div className="home_slider relative w-full overflow-hidden bg-black h-[400px] md:h-[700px] xl:h-[800px] group">
//       <Swiper
//         modules={[Navigation, Autoplay, EffectFade]}
//         effect="fade"
//         fadeEffect={{ crossFade: true }}
//         onInit={(swiper) => {
//           swiper.params.navigation.prevEl = prevRef.current;
//           swiper.params.navigation.nextEl = nextRef.current;
//           swiper.navigation.init();
//           swiper.navigation.update();
//         }}
//         autoplay={{ delay: 5000, disableOnInteraction: false }}
//         loop={true}
//         className="h-full w-full"
//       >
//         <SwiperSlide>
//           {({ isActive }) => (
//             <div 
//               className={`w-full h-full bg-cover bg-center ${isActive ? 'active-slide' : ''}`}
//               style={{ backgroundImage: "url('https://www.skfdecor.com/uploaded-files/banner-image/Luxury-Furniture-Manufacturer30.jpg')" }}
//             >
//               <div className="sec-overlay absolute inset-0 bg-black/40 z-10"></div>
//               <div className="caption absolute top-1/2 -translate-y-1/2 left-[5%] md:left-[10%] z-20 w-11/12 md:w-[60%]">
//                 <h4 className="subTitle_1">
//                   <span>Skf Decor</span>
//                   India & UAE's Trusted
//                 </h4>
//                 <h2 className="sliderTitle_1">Luxury Interior</h2>
//                 <h3 className="sliderTitle_2">
//                   <span className="banner_span1">& Furniture</span> Brand
//                 </h3>
//                 <p className="slider_desc text-white text-lg md:text-xl font-light mb-6">
//                   Transform your living space with our premium quality handcrafted furniture and expert interior design services.
//                 </p>
//                 <a href="/about-us" className="readMore_1">
//                   EXPLORE NOW <span className="btn_caret">→</span>
//                 </a>
//               </div>
//             </div>
//           )}
//         </SwiperSlide>
        
//         <SwiperSlide>
//           {({ isActive }) => (
//             <div 
//               className={`w-full h-full bg-cover bg-center ${isActive ? 'active-slide' : ''}`}
//               style={{ backgroundImage: "url('https://www.skfdecor.com/uploaded-files/banner-image/Designer-Beds41.webp')" }}
//             >
//               <div className="sec-overlay absolute inset-0 bg-black/40 z-10"></div>
//               <div className="caption absolute top-1/2 -translate-y-1/2 left-[5%] md:left-[10%] z-20 w-11/12 md:w-[60%]">
//                 <h4 className="subTitle_1">
//                   <span>Skf Decor</span>
//                   India & UAE's Trusted
//                 </h4>
//                 <h2 className="sliderTitle_1">Luxury Interior</h2>
//                 <h3 className="sliderTitle_2">
//                   <span className="banner_span1">& Furniture</span> Brand
//                 </h3>
//                 <p className="slider_desc text-white text-lg md:text-xl font-light mb-6">
//                   Experience ultimate comfort with our luxury bedroom collection and elegant designs.
//                 </p>
//                 <a href="/bed" className="readMore_1">
//                   EXPLORE NOW <span className="btn_caret">→</span>
//                 </a>
//               </div>
//             </div>
//           )}
//         </SwiperSlide>
//       </Swiper>

//       {/* Custom Navigation Arrows grouped on the right side */}
//       <div className="absolute right-[5%] top-[163px] md:top-1/2 md:-translate-y-1/2 z-30 flex flex-col md:flex-row gap-2">
//         <button 
//           ref={prevRef} 
//           className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-black/50 hover:bg-primary text-white border border-white/20 transition-all duration-300"
//         >
//           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
//             <path fillRule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
//           </svg>
//         </button>
//         <button 
//           ref={nextRef} 
//           className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-black/50 hover:bg-primary text-white border border-white/20 transition-all duration-300"
//         >
//           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
//             <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
//           </svg>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default HeroSlider;




import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const HeroSlider = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const slides = [
    {
      image:
        "https://www.skfdecor.com/uploaded-files/banner-image/Designer-Beds41.webp",
      subtitle: "DESIGNER BEDS BY SKF",
      bgText: "LUXURY",
      title1: "Bedtime Comfort",
      title2: "Designed for You",
      link: "/bed",
    },
    {
      image:
        "https://www.skfdecor.com/uploaded-files/banner-image/Luxury-Furniture-Manufacturer30.jpg",
      subtitle: "LUXURY FURNITURE BY SKF",
      bgText: "ROYAL",
      title1: "Luxury Living",
      title2: "Made For Royalty",
      link: "/sofa-set",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden">
      <Swiper
        modules={[Navigation, Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop={true}
        speed={1200}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        onInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;

          swiper.navigation.init();
          swiper.navigation.update();
        }}
        className="w-full h-[85vh] min-h-[650px]"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              {/* Background Image */}
              <img
                src={slide.image}
                alt={slide.title1}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30"></div>

              {/* Content */}
              <div className="absolute inset-0 flex items-center z-20">
                <div className="ml-[6%] lg:ml-[8%] max-w-[700px] relative">

                  {/* Huge Background Text */}
                  <div className="absolute -top-20 left-0 text-[120px] md:text-[180px] lg:text-[220px] font-black uppercase text-white/10 leading-none select-none pointer-events-none">
                    {slide.bgText}
                  </div>

                  {/* Subtitle */}
                  <p className="relative z-10 text-[#d9251d] uppercase tracking-[8px] font-bold text-sm md:text-base mb-5">
                    {slide.subtitle}
                  </p>

                  {/* Heading */}
                  <h1 className="relative z-10 text-white font-extrabold leading-[0.95]">
                    <span className="block text-[50px] md:text-[70px] lg:text-[82px]">
                      {slide.title1}
                    </span>

                    <span className="block text-[50px] md:text-[70px] lg:text-[82px]">
                      {slide.title2}
                    </span>
                  </h1>

                  {/* Button */}
                  <a
                    href={slide.link}
                    className="inline-flex items-center mt-10 group"
                  >
                    <span className="bg-[#d9251d] text-white uppercase font-semibold px-10 py-5 text-sm tracking-wide">
                      View More
                    </span>

                    <span className="bg-[#bf1d16] text-white px-6 py-5 flex items-center justify-center transition-all duration-300 group-hover:bg-black">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Buttons */}
      <div className="absolute bottom-10 right-10 z-30 flex gap-2">
        <button
          ref={prevRef}
          className="w-16 h-16 bg-white text-black hover:bg-[#d9251d] hover:text-white transition-all duration-300 flex items-center justify-center shadow-lg"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="26"
            height="26"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path
              fillRule="evenodd"
              d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"
            />
          </svg>
        </button>

        <button
          ref={nextRef}
          className="w-16 h-16 bg-white text-black hover:bg-[#d9251d] hover:text-white transition-all duration-300 flex items-center justify-center shadow-lg"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="26"
            height="26"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path
              fillRule="evenodd"
              d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default HeroSlider;