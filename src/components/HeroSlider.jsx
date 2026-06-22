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
      image: "https://www.skfdecor.com/uploaded-files/banner-image/Luxury-Furniture-Manufacturer30.jpg",
    },
    {
      image: "https://www.skfdecor.com/uploaded-files/banner-image/Most-Trusted-Furniture-Manufacturer-&-Interior-Service-Provider-in-India51.jpg",
    },
    {
      image: "https://www.skfdecor.com/uploaded-files/banner-image/International-Business-Award-202303.webp",
    },
    {
      image: "https://www.skfdecor.com/uploaded-files/banner-image/Designer-Beds41.webp",
      subTitle: <>Designer Beds by SKF <span>Luxury </span></>,
      sliderTitle1: "Bedtime Comfort",
      sliderTitle2: <><span>Designed</span> for You</>,
      link: "/bed",
    },
    {
      image: "https://www.skfdecor.com/uploaded-files/banner-image/Smart-Bed25.webp",
      subTitle: <>Designer Beds by SKF <span>Luxury </span></>,
      sliderTitle1: "Bedtime Comfort",
      sliderTitle2: <><span>Designed</span> for You</>,
      link: "/smart-bed",
    },
    {
      image: "https://www.skfdecor.com/uploaded-files/banner-image/Sofa-Sets54.webp",
      subTitle: <>Sofa Sets by SKF <span>Luxury </span></>,
      sliderTitle1: "Your Imagination",
      sliderTitle2: <>Our <span>Sofa Creations</span></>,
      link: "/sofa-set",
    },
    {
      image: "https://www.skfdecor.com/uploaded-files/banner-image/Interior-Designer47.webp",
      subTitle: <>Interior Designer <span> Leading </span></>,
      sliderTitle1: "Your Space",
      sliderTitle2: <>Our <span>Artistry</span></>,
      link: "/interior-designer",
    },
    {
      image: "https://www.skfdecor.com/uploaded-files/banner-image/Sofa-Set40.webp",
      subTitle: <>Interior Designer<span>Leading </span></>,
      sliderTitle1: "Your Space",
      sliderTitle2: <>Our <span>Artistry</span></>,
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
          if (prevRef.current && nextRef.current) {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }
        }}
        className="w-full h-[700px] homeSlider"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            {({ isActive }) => (
              <div className={`relative w-full h-full sliderItem ${isActive ? 'active-slide' : ''}`}>
                <div className="sliderInner w-full h-full">
                  <div className="imgDiv absolute inset-0">
                    <img
                      src={slide.image}
                      alt={slide.sliderTitle1 || "Banner"}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {slide.subTitle && (
                    <div className="over-bx absolute inset-0">
                      <div className="sec-overlay absolute inset-0 bg-black/40"></div>
                      <div className="caption">
                        <div className="subTitle_1">{slide.subTitle}</div>
                        <div className="sliderTitle_1">{slide.sliderTitle1}</div>
                        <div className="sliderTitle_2">{slide.sliderTitle2}</div>
                        <a href={slide.link} className="readMore_1" title="View More">
                          View More
                          <span className="btn_caret">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                              <path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z" />
                            </svg>
                          </span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Buttons */}
      <div className="absolute bottom-10 right-10 z-30 flex">
        <button
          ref={prevRef}
          className="w-[45px] h-[45px] bg-white text-black flex items-center justify-center hover:bg-[#c6261d] hover:text-white transition-colors duration-300 mr-[55px] shadow"
        >
          ❮
        </button>
        <button
          ref={nextRef}
          className="w-[45px] h-[45px] bg-white text-black flex items-center justify-center hover:bg-[#c6261d] hover:text-white transition-colors duration-300 absolute right-0 shadow"
        >
          ❯
        </button>
      </div>
    </section>
  );
};

export default HeroSlider;