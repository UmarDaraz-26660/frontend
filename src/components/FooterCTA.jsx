import React from 'react';
import { Phone, FileText } from 'lucide-react';

const FooterCTA = () => {
  return (
    <div className="bg-primary py-8 md:py-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-white uppercase m-0">
              Best Furniture Manufacturers in Delhi
            </h2>
          </div>
          
          <div className="md:w-1/2 flex flex-col sm:flex-row items-center justify-center md:justify-end gap-4">
            <a href="tel:+91-971-808-0807" className="flex items-center gap-2 bg-transparent text-white border-2 border-white font-semibold py-3 px-6 hover:bg-white hover:text-primary transition-colors whitespace-nowrap">
              <Phone size={20} />
              Call us: +91-971-808-0807
            </a>
            <span className="text-white font-semibold hidden sm:inline">Or</span>
            <a href="#quote" className="flex items-center gap-2 bg-black text-white border-2 border-black font-semibold py-3 px-6 hover:bg-white hover:text-black transition-colors whitespace-nowrap">
              <FileText size={20} />
              Get A Quote
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterCTA;
