import React from 'react';

const AwardsGallery = () => {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-10 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-black mb-4 uppercase">Awards and Recognitions</h2>
          <p className="text-gray-600 leading-relaxed">
            Honoring Achievements: A Glimpse Into the Awards, Recognitions, and Accomplishments That Reflect Our Dedication to Excellence and Commitment to Making a Lasting Impact
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-center bg-gray-50 p-6 md:p-8 rounded-lg">
          {/* Video / Thumbnail Placeholder */}
          <div className="w-full md:w-1/2">
            <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden group">
               {/* Embed YouTube video or show a thumbnail */}
               <img src="https://www.skfdecor.com/uploaded-files/awards/GEA-2025.jpg" alt="GEA 2025 Award" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" onError={(e) => { e.target.src = 'https://via.placeholder.com/640x360?text=GEA+2025+Award+Video' }} />
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white shadow-lg">
                   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16" className="ml-1">
                     <path d="M10.804 8 5 4.633v6.734L10.804 8zm.792-.696a.802.802 0 0 1 0 1.392l-6.363 3.692C4.713 12.69 4 12.345 4 11.692V4.308c0-.653.713-.998 1.233-.696l6.363 3.692z"/>
                   </svg>
                 </div>
               </div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2">
            <h3 className="text-2xl font-bold text-black mb-4">
              Naseem Khan (SKF Decor Pvt Ltd) Wins Inspiring Entrepreneur of the Year | GEA 2025
            </h3>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <span className="text-primary mr-3 mt-1">★</span>
                <span className="text-gray-700 font-semibold text-lg">Best Luxury Home Furniture & Interior</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 mt-1">★</span>
                <span className="text-gray-700 font-semibold text-lg">Winner of National Quality Awards 2024</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 mt-1">★</span>
                <span className="text-gray-700 font-semibold text-lg">Best Luxury Home Furniture Manufacturer in India</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 mt-1">★</span>
                <span className="text-gray-700 font-semibold text-lg">Winner of Global Excellence Awards 2022</span>
              </li>
            </ul>
            
            <a href="https://www.youtube.com/channel/UCcIVW1yFZD7nJ9xFl5pDGWg" target="_blank" rel="noopener noreferrer" className="inline-block bg-primary text-white font-semibold py-3 px-8 uppercase tracking-wider hover:bg-black transition-colors">
              View More Videos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsGallery;
