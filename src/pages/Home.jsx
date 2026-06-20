import React from 'react';
import HeroSlider from '../components/HeroSlider';
import ProductCarousel from '../components/ProductCarousel';
import FeaturesGrid from '../components/FeaturesGrid';
import Testimonials from '../components/Testimonials';
import AwardsGallery from '../components/AwardsGallery';
import LatestBlogs from '../components/LatestBlogs';
import FooterCTA from '../components/FooterCTA';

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

  return (
    <div className="w-full">
      <HeroSlider />
      
      {/* Intro / About Section */}
      <section className="py-12 md:py-16 bg-white relative z-10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-[1200px]">
            <h1 className="text-3xl font-bold text-black uppercase mb-6 relative pb-4 before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-[60px] before:h-[3px] before:bg-primary">
              Furniture Manufacturers in Delhi
            </h1>
            
            <div className="space-y-4 text-gray-600 text-[15px] leading-relaxed">
              <p>Stepping into a beautifully designed room just feels right, doesn't it? That’s exactly the vibe we try to create at SKF Decor Pvt. Ltd. We've built our name as leading <strong>Furniture Manufacturers in Delhi</strong>, but honestly, we see ourselves as a premium brand delivering complete lifestyle experiences. With over <strong>17+ years</strong> in the business and more than <strong>7000+ satisfied clients</strong>, we know a thing or two about turning bare spaces into something spectacular. We aren't just putting chairs and tables in a room. From sleek contemporary wall art and unique lighting fixtures to elegant textiles, we want your home to actually reflect who you are. Whether you love the charm of traditional setups or crave a crisp modern aesthetic, we’ve got a massive collection to bring your ideas to life with real comfort and luxury.</p>

              <h2 className="text-2xl font-bold text-black mt-8 mb-3">Royal Sofa Set Suppliers in India</h2>
              <p>Every single room has its own personality, and we completely get that. That’s why we source the absolute best materials—think solid wood, sturdy metal, and premium glass—to build pieces that really anchor a space. People often know us best as the chief <strong>Royal Sofa Set Suppliers in India</strong>, simply because we pour so much craftsmanship into our seating. But we do a lot more than just sofas. We’re talking stylish, energy-efficient lighting, ridiculously cozy living room rugs, and bedroom comforters that feel like pure luxury. And it’s the little things that pull a room together, right? We carry plenty of home accents like vases, candles, and picture frames so you can add those final, personal touches to your decor.</p>

              <h3 className="text-xl font-bold text-black mt-8 mb-3">Wooden Sofa Set Wholesale Suppliers in India</h3>
              <p>Here is the truth: outfitting a beautiful space shouldn’t completely drain your bank account. We make sure our pricing stays affordable without ever cutting corners on how long the furniture lasts or how good it looks. Because we operate as top-notch <strong>Wooden Sofa Set Wholesale Suppliers in India</strong>, we can pass real, exceptional value straight to you. Customer service is huge for us, too. Our team of friendly experts knows the inventory inside and out and is genuinely happy to answer your questions to find the perfect fit for your home. Plus, we keep returns completely hassle-free. Why wait to get the space you’ve been dreaming of? Go ahead and browse our website today to discover endless possibilities for your home.</p>

              <h3 className="text-xl font-bold text-black mt-8 mb-3">Customized Luxury Furniture & Interior Solutions</h3>
              <p>Sometimes off-the-shelf just won’t cut it. We offer high-end customised furniture alongside full, start-to-finish interior solutions. Need a bespoke designer bed, a stunning dining setup, or an ultra-plush luxury sofa? We have you covered. From the very first concept sketch right through to final execution, our team ensures premium quality, modern aesthetics, and long-lasting durability.</p>
              <p>We specialize in both residential and commercial interiors. You'll find our custom work breathing life into elegant homes, busy cafés, high-end salons, corporate offices and luxury jewellery showrooms. While we proudly serve clients all over India, our footprint is expanding globally. We are actively taking on projects and delivering luxury interiors across <strong>Dubai, Abu Dhabi, the wider UAE, and other international markets</strong>.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Carousels */}
      <ProductCarousel 
        title="Sofa Sets" 
        description="Elevate your living space with our stunning Sofa Sets—where comfort meets sophistication. Designed to suit every lifestyle, our collection offers plush seating, durable craftsmanship, and styles that range from classic to contemporary."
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
    </div>
  );
};

export default Home;
