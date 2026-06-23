import React, { useEffect, useRef } from 'react';
import HeroSlider from '../components/HeroSlider';
import ProductCarousel from '../components/ProductCarousel';
import FeaturesGrid from '../components/FeaturesGrid';
import Testimonials from '../components/Testimonials';
import AwardsGallery from '../components/AwardsGallery';
import LatestBlogs from '../components/LatestBlogs';
import FooterCTA from '../components/FooterCTA';
import Footer from '../components/Footer';

const Home = () => {
  const sofaSets = [
    { name: 'Living Room Sofa Set', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Living-Room-Sofa-Set-thumbs-263X263.webp', link: '/living-room-sofa-set' },
    { name: 'Luxury Sofa Set', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Luxury-Sofa-Set-thumbs-263X263.webp', link: '/luxury-sofa-set' },
    { name: 'Wooden Sofa Set', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Wooden-Sofa-Set-thumbs-263X263.webp', link: '/wooden-sofa-set' },
    { name: 'U Shaped Sofa Set', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/U-Shaped-Sofa-Set-thumbs-263X263.webp', link: '/u-shaped-sofa-set' },
    { name: 'Modern Sofa Set', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Modern-Sofa-Set-thumbs-263X263.webp', link: '/modern-sofa-set' },
    { name: 'Leather Sofa Set', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Leather-Sofa-Set-thumbs-263X263.webp', link: '/leather-sofa-set' },
    { name: 'Royal Sofa Set', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Royal-Sofa-Set-thumbs-263X263.webp', link: '/royal-sofa-set' },
    { name: 'Fabric Sofa', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Fabric-Sofa-thumbs-263X263.webp', link: '/fabric-sofa' },
  ];

  const interiorServices = [
    { name: 'Villa Interior Designer', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Villa-Interior-Designer-thumbs-263X263.webp', link: '/villa-interior-designer' },
    { name: 'Living Room Interior Designer', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Living-Room-Interior-Designer-thumbs-263X263.webp', link: '/living-room-interior-designer' },
    { name: 'Jewellery Shop Interior Designing', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Jewellery-Shop-Interior-Designing-thumbs-263X263.webp', link: '/jewellery-shop-interior-designing' },
    { name: 'Cafe Interior Designing', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Cafe-Interior-Designing-thumbs-263X263.webp', link: '/cafe-interior-designing' },
    { name: 'Showroom Interior Designing', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Showroom-Interior-Designing-thumbs-263X263.webp', link: '/showroom-interior-designing' },
    { name: 'Commercial Interior Designing', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Commercial-Interior-Designing-thumbs-263X263.webp', link: '/commercial-interior-designing' },
    { name: 'Office Interior Designing', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Office-Interior-Designing-thumbs-263X263.webp', link: '/office-interior-designing' },
    { name: 'Hotel Interior Designing', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Hotel-Interior-Designing-thumbs-263X263.jpeg', link: '/hotel-interior-designing' },
  ];

  const beds = [
    { name: 'Queen Size Bed', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Queen-Size-Bed-thumbs-263X263.webp', link: '/queen-size-bed' },
    { name: 'Smart Bed', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Smart-Bed-thumbs-263X263.webp', link: '/smart-bed' },
    { name: 'Multifunctional Bed', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Multifunctional-Bed-thumbs-263X263.jpg', link: '/multifunctional-bed' },
    { name: 'Luxury Bed', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Luxury-Bed-thumbs-263X263.jpg', link: '/luxury-bed' },
    { name: 'Carved Bed', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Carved-Bed-thumbs-263X263.webp', link: '/carved-bed' },
    { name: 'King Size Bed', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/King-Size-Bed-thumbs-263X263.webp', link: '/king-size-bed' },
    { name: 'Modern Bed', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Modern-Bed-thumbs-263X263.webp', link: '/modern-bed' },
    { name: 'Bedroom Furniture', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Bedroom-Furniture-thumbs-263X263.webp', link: '/bedroom-furniture' },
  ];

  const diningTables = [
    { name: 'Dining Room Table', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Dining-Room-Table-thumbs-263X263.webp', link: '/dining-room-table' },
    { name: 'Dining Table Set', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Dining-Table-Set-thumbs-263X263.webp', link: '/dining-table-set' },
    { name: 'Round Dining Table', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Round-Dining-Table-thumbs-263X263.webp', link: '/round-dining-table' },
    { name: 'Antique Dining Table', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Antique-Dining-Table-thumbs-263X263.webp', link: '/antique-dining-table' },
    { name: 'Square Dining Table', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Square-Dining-Table-thumbs-263X263.webp', link: '/square-dining-table' },
    { name: 'Marble Dining Table', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Marble-Dining-Table-thumbs-263X263.webp', link: '/marble-dining-table' },
    { name: 'Carved Dining Table', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Carved-Dining-Table-thumbs-263X263.webp', link: '/carved-dining-table' },
    { name: 'Oval Dining Table', image: 'https://www.skfdecor.com/uploaded-files/category/images/thumbs/Oval-Dining-Table-thumbs-263X263.webp', link: '/oval-dining-table' },
  ];

  const welcomeRef = useRef(null);

  useEffect(() => {
    const el = welcomeRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove('opacity-0', 'translate-x-[-60px]');
          el.classList.add('opacity-100', 'translate-x-0');
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full">
      <HeroSlider />
      
      {/* About SKF Section */}
      <div className="welcomeSection float-left w-full m-0 relative py-[60px] bg-[url('https://www.skfdecor.com/designer/images/bg/abt-bg.webp')] bg-center bg-cover z-[1]">
        <div className="absolute top-0 left-0 w-full h-full z-[-1] bg-[rgba(243,243,243,0.9)]"></div>
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          <div className="flex flex-wrap mx-[-15px]">
            <div className="w-full px-[15px]">
              <div
                ref={welcomeRef}
                className="content-bx opacity-0 translate-x-[-60px] transition-all duration-700 ease-out">
                <div className="title_1">India & UAE’s Trusted Luxury Interior & Furniture Brand</div>
                <p>We design interiors that don’t just look beautiful  they define your lifestyle.  
      From complete interior solutions to customized furniture, we deliver luxury, comfort, and elegance in every detail.</p>
                <h1 className="title_1">Furniture Manufacturers in Delhi</h1>
                <div className="scroll-bars">
                  <p>Stepping into a beautifully designed room just feels right, doesn't it? That’s exactly the vibe we try to create at SKF Decor Pvt. Ltd. We've built our name as leading <strong>Furniture Manufacturers in Delhi</strong>, but honestly, we see ourselves as a premium brand delivering complete lifestyle experiences. With over <strong>17+ years</strong> in the business and more than <strong>7000+ satisfied clients</strong>, we know a thing or two about turning bare spaces into something spectacular. We aren't just putting chairs and tables in a room. From sleek contemporary wall art and unique lighting fixtures to elegant textiles, we want your home to actually reflect who you are. Whether you love the charm of traditional setups or crave a crisp modern aesthetic, we’ve got a massive collection to bring your ideas to life with real comfort and luxury.</p>

                  <h2>Royal Sofa Set Suppliers in India</h2>

                  <p>Every single room has its own personality, and we completely get that. That’s why we source the absolute best materials—think solid wood, sturdy metal, and premium glass—to build pieces that really anchor a space. People often know us best as the chief <strong>Royal Sofa Set Suppliers in India</strong>, simply because we pour so much craftsmanship into our seating. But we do a lot more than just sofas. We’re talking stylish, energy-efficient lighting, ridiculously cozy living room rugs, and bedroom comforters that feel like pure luxury. And it’s the little things that pull a room together, right? We carry plenty of home accents like vases, candles, and picture frames so you can add those final, personal touches to your decor.</p>

                  <h3>Wooden Sofa Set Wholesale Suppliers in India</h3>

                  <p>Here is the truth: outfitting a beautiful space shouldn’t completely drain your bank account. We make sure our pricing stays affordable without ever cutting corners on how long the furniture lasts or how good it looks. Because we operate as top-notch <strong>Wooden Sofa Set Wholesale Suppliers in India</strong>, we can pass real, exceptional value straight to you. Customer service is huge for us, too. Our team of friendly experts knows the inventory inside and out and is genuinely happy to answer your questions to find the perfect fit for your home. Plus, we keep returns completely hassle-free. Why wait to get the space you’ve been dreaming of? Go ahead and browse our website today to discover endless possibilities for your home.</p>

                  <h3>Customized Luxury Furniture & Interior Solutions</h3>

                  <p>Sometimes off-the-shelf just won’t cut it. We offer high-end customised furniture alongside full, start-to-finish interior solutions. Need a bespoke designer bed, a stunning dining setup, or an ultra-plush luxury sofa? We have you covered. From the very first concept sketch right through to final execution, our team ensures premium quality, modern aesthetics, and long-lasting durability.</p>

                  <p>We specialize in both residential and commercial interiors. You'll find our custom work breathing life into elegant homes, busy cafés, high-end salons, corporate offices and luxury jewellery showrooms. While we proudly serve clients all over India, our footprint is expanding globally. We are actively taking on projects and delivering luxury interiors across <strong>Dubai, Abu Dhabi, the wider UAE, and other international markets</strong>.</p>
                </div>
                <a href="/about-us" className="readMore_2 has-caret group" title="View More">
                  View More <span className="btn_caret">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                      <path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z"></path>
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Carousels */}
      <ProductCarousel 
        title="Sofa Sets" 
        description="Elevate your living space with our stunning Sofa Sets—where comfort meets sophistication. Designed to suit every lifestyle, our collection offers plush seating, durable craftsmanship, and styles that range from classic to contemporary. Whether you’re curling up with a book or entertaining guests, these sofas create the perfect centerpiece for any room. Sit back, relax, and enjoy in style."
        items={sofaSets} 
        theme="light" 
      />
      
      <ProductCarousel 
        title="Interior Services" 
        description="At SKF Decor, we create stylish and functional interiors for homes and offices. Our team focuses on smart design, quality materials, and personalized solutions to transform your space beautifully."
        items={interiorServices} 
        theme="white" 
      />
      
      <ProductCarousel 
        title="Beds" 
        description="Turn every night into a luxurious escape with our thoughtfully designed Beds. From sleek modern frames to timeless classics, each piece promises unmatched comfort and lasting quality."
        items={beds} 
        theme="light" 
      />
      
      <ProductCarousel 
        title="Dining Tables" 
        description="Gather, connect, and create memories around our beautifully crafted Dining Tables. From intimate breakfasts to festive feasts, each table is designed to be the heart of your home."
        items={diningTables} 
        theme="white" 
      />
      
      <FeaturesGrid />
      
      <AwardsGallery />
      
      <Testimonials />
      
      <LatestBlogs />
      
      <FooterCTA />
      {/* <Footer/> */}
    </div>
  );
};

export default Home;
