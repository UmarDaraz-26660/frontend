import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-secondary text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 tracking-wider">SKF DECOR</h3>
            <p className="mb-6 text-sm leading-relaxed">
              SKF Decor Pvt. Ltd. is a leading Best Furniture Manufacturers in Delhi, Royal Sofa Set, Wooden Sofa Set Wholesale Suppliers in India at best rates.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <FaTwitter size={18} />
              </a>
              <a href="https://www.instagram.com/decorskf" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <FaInstagram size={18} />
              </a>
              <a href="https://www.youtube.com/channel/UCcIVW1yFZD7nJ9xFl5pDGWg" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about-us" className="hover:text-primary transition-colors">Company Profile</Link></li>
              <li><Link to="/sofa-set" className="hover:text-primary transition-colors">Sofa Set</Link></li>
              <li><Link to="/bed" className="hover:text-primary transition-colors">Bed Collection</Link></li>
              <li><Link to="/dining-table" className="hover:text-primary transition-colors">Dining Table</Link></li>
              <li><Link to="/contact-us" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Categories</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/royal-sofa-set" className="hover:text-primary transition-colors">Royal Sofa Set</Link></li>
              <li><Link to="/luxury-bed" className="hover:text-primary transition-colors">Luxury Bed</Link></li>
              <li><Link to="/wooden-sofa-set" className="hover:text-primary transition-colors">Wooden Sofa Set</Link></li>
              <li><Link to="/modern-sofa-set" className="hover:text-primary transition-colors">Modern Sofa Set</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="text-primary shrink-0" size={20} />
                <span>F - 343, Old MB Road, Lado Sarai, New Delhi, Delhi 110030, India</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="text-primary shrink-0" size={20} />
                <a href="tel:+91-971-808-0807" className="hover:text-primary transition-colors">+91-971-808-0807</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="text-primary shrink-0" size={20} />
                <a href="mailto:info@skfdecor.com" className="hover:text-primary transition-colors">info@skfdecor.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} SKF Decor Pvt. Ltd. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
