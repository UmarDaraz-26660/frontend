import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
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
    { name: 'Living Room Sofa Set', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=263&q=80', link: '/sofa-set/living-room-sofa-set' },
    { name: 'Luxury Sofa Set', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=263&q=80', link: '/sofa-set/luxury-sofa-set' },
    { name: 'Wooden Sofa Set', image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=263&q=80', link: '/sofa-set/wooden-sofa-set' },
    { name: 'U Shaped Sofa Set', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=263&q=80', link: '/sofa-set/u-shaped-sofa-set' },
    { name: 'Modern Sofa Set', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=263&q=80', link: '/sofa-set/modern-sofa-set' },
    { name: 'Leather Sofa Set', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=263&q=80', link: '/sofa-set/leather-sofa-set' },
    { name: 'Royal Sofa Set', image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=263&q=80', link: '/sofa-set/royal-sofa-set' },
    { name: 'Fabric Sofa', image: 'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&w=263&q=80', link: '/sofa-set/fabric-sofa' },
  ];

  const interiorServices = [
    { name: 'Villa Interior Designer', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=263&q=80', link: '/services/villa-interior-designer' },
    { name: 'Living Room Interior Designer', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=263&q=80', link: '/services/living-room-interior-designer' },
    { name: 'Jewellery Shop Interior Designing', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=263&q=80', link: '/services/jewellery-shop-interior-designing' },
    { name: 'Cafe Interior Designing', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=263&q=80', link: '/services/cafe-interior-designing' },
    { name: 'Showroom Interior Designing', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=263&q=80', link: '/services/showroom-interior-designing' },
    { name: 'Commercial Interior Designing', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=263&q=80', link: '/services/commercial-interior-designing' },
    { name: 'Office Interior Designing', image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=263&q=80', link: '/services/office-interior-designing' },
    { name: 'Hotel Interior Designing', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=263&q=80', link: '/services/hotel-interior-designing' },
  ];

  const beds = [
    { name: 'Queen Size Bed', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=263&q=80', link: '/bed/queen-size-bed' },
    { name: 'Smart Bed', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=263&q=80', link: '/bed/smart-bed' },
    { name: 'Multifunctional Bed', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=263&q=80', link: '/bed/multifunctional-bed' },
    { name: 'Luxury Bed', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=263&q=80', link: '/bed/luxury-bed' },
    { name: 'Carved Bed', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=263&q=80', link: '/bed/carved-bed' },
    { name: 'King Size Bed', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=263&q=80', link: '/bed/king-size-bed' },
    { name: 'Modern Bed', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=263&q=80', link: '/bed/modern-bed' },
    { name: 'Bedroom Furniture', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=263&q=80', link: '/bed/bedroom-furniture' },
  ];

  const diningTables = [
    { name: 'Dining Room Table', image: 'https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=263&q=80', link: '/dining-table/dining-room-table' },
    { name: 'Dining Table Set', image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=263&q=80', link: '/dining-table/dining-table-set' },
    { name: 'Round Dining Table', image: 'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=263&q=80', link: '/dining-table/round-dining-table' },
    { name: 'Antique Dining Table', image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=263&q=80', link: '/dining-table/antique-dining-table' },
    { name: 'Square Dining Table', image: 'https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=263&q=80', link: '/dining-table/square-dining-table' },
    { name: 'Marble Dining Table', image: 'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=263&q=80', link: '/dining-table/marble-dining-table' },
    { name: 'Carved Dining Table', image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=263&q=80', link: '/dining-table/carved-dining-table' },
    { name: 'Oval Dining Table', image: 'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=263&q=80', link: '/dining-table/oval-dining-table' },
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
      
      {/* About Section */}
      <div className="welcomeSection float-left w-full m-0 relative py-[60px] bg-[url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80')] bg-center bg-cover z-[1]">
        <div className="absolute top-0 left-0 w-full h-full z-[-1] bg-[rgba(243,243,243,0.9)]"></div>
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          <div className="flex flex-wrap mx-[-15px]">
            <div className="w-full px-[15px]">
              <div
                ref={welcomeRef}
                className="content-bx opacity-0 translate-x-[-60px] transition-all duration-700 ease-out">
                <div className="title_1">Pakistan & UAE’s Trusted Luxury Interior & Furniture Brand</div>
                <p>We design interiors that don’t just look beautiful  they define your lifestyle.  
      From complete interior solutions to customized furniture, we deliver luxury, comfort, and elegance in every detail.</p>
                <h1 className="title_1">Furniture Manufacturers in Lahore</h1>
                <div className="scroll-bars">
                  <p>Stepping into a beautifully designed room just feels right, doesn't it? That’s exactly the vibe we try to create at Pak Decores. We've built our name as leading <strong>Furniture Manufacturers in Lahore</strong>, but honestly, we see ourselves as a premium brand delivering complete lifestyle experiences. With over <strong>17+ years</strong> in the business and more than <strong>7000+ satisfied clients</strong>, we know a thing or two about turning bare spaces into something spectacular. We aren't just putting chairs and tables in a room. From sleek contemporary wall art and unique lighting fixtures to elegant textiles, we want your home to actually reflect who you are. Whether you love the charm of traditional setups or crave a crisp modern aesthetic, we’ve got a massive collection to bring your ideas to life with real comfort and luxury.</p>

                  <h2>Royal Sofa Set Suppliers in Pakistan</h2>

                  <p>Every single room has its own personality, and we completely get that. That’s why we source the absolute best materials—think solid wood, sturdy metal, and premium glass—to build pieces that really anchor a space. People often know us best as the chief <strong>Royal Sofa Set Suppliers in Pakistan</strong>, simply because we pour so much craftsmanship into our seating. But we do a lot more than just sofas. We’re talking stylish, energy-efficient lighting, ridiculously cozy living room rugs, and bedroom comforters that feel like pure luxury. And it’s the little things that pull a room together, right? We carry plenty of home accents like vases, candles, and picture frames so you can add those final, personal touches to your decor.</p>

                  <h3>Wooden Sofa Set Wholesale Suppliers in Pakistan</h3>

                  <p>Here is the truth: outfitting a beautiful space shouldn’t completely drain your bank account. We make sure our pricing stays affordable without ever cutting corners on how long the furniture lasts or how good it looks. Because we operate as top-notch <strong>Wooden Sofa Set Wholesale Suppliers in Pakistan</strong>, we can pass real, exceptional value straight to you. Customer service is huge for us, too. Our team of friendly experts knows the inventory inside and out and is genuinely happy to answer your questions to find the perfect fit for your home. Plus, we keep returns completely hassle-free. Why wait to get the space you’ve been dreaming of? Go ahead and browse our website today to discover endless possibilities for your home.</p>

                  <h3>Customized Luxury Furniture & Interior Solutions</h3>

                  <p>Sometimes off-the-shelf just won’t cut it. We offer high-end customised furniture alongside full, start-to-finish interior solutions. Need a bespoke designer bed, a stunning dining setup, or an ultra-plush luxury sofa? We have you covered. From the very first concept sketch right through to final execution, our team ensures premium quality, modern aesthetics, and long-lasting durability.</p>

                  <p>We specialize in both residential and commercial interiors. You'll find our custom work breathing life into elegant homes, busy cafés, high-end salons, corporate offices and luxury jewellery showrooms. While we proudly serve clients all over Pakistan, our footprint is expanding globally. We are actively taking on projects and delivering luxury interiors across <strong>Dubai, Abu Dhabi, the wider UAE, and other international markets</strong>.</p>
                </div>
                <Link to="/about-us" className="readMore_2 has-caret group" title="View More">
                  View More <span className="btn_caret">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                      <path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z"></path>
                    </svg>
                  </span>
                </Link>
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
        description="At Pak Decores, we create stylish and functional interiors for homes and offices. Our team focuses on smart design, quality materials, and personalized solutions to transform your space beautifully."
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
