// import React from 'react';
// import { MapPin, Phone, Mail } from 'lucide-react';
// import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
// import { Link } from 'react-router-dom';

// const Footer = () => {
//   return (
//     <footer className="bg-secondary text-gray-300 pt-16 pb-8">
//       <div className="container mx-auto px-4 md:px-8">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
//           {/* About */}
//           <div>
//             <h3 className="text-2xl font-bold text-white mb-6 tracking-wider">SKF DECOR</h3>
//             <p className="mb-6 text-sm leading-relaxed">
//               SKF Decor Pvt. Ltd. is a leading Best Furniture Manufacturers in Delhi, Royal Sofa Set, Wooden Sofa Set Wholesale Suppliers in India at best rates.
//             </p>
//             <div className="flex gap-4">
//               <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
//                 <FaFacebook size={18} />
//               </a>
//               <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
//                 <FaTwitter size={18} />
//               </a>
//               <a href="https://www.instagram.com/decorskf" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
//                 <FaInstagram size={18} />
//               </a>
//               <a href="https://www.youtube.com/channel/UCcIVW1yFZD7nJ9xFl5pDGWg" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
//                 <FaYoutube size={18} />
//               </a>
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h4 className="text-xl font-bold text-white mb-6">Quick Links</h4>
//             <ul className="space-y-3 text-sm">
//               <li><Link to="/about-us" className="hover:text-primary transition-colors">Company Profile</Link></li>
//               <li><Link to="/sofa-set" className="hover:text-primary transition-colors">Sofa Set</Link></li>
//               <li><Link to="/bed" className="hover:text-primary transition-colors">Bed Collection</Link></li>
//               <li><Link to="/dining-table" className="hover:text-primary transition-colors">Dining Table</Link></li>
//               <li><Link to="/contact-us" className="hover:text-primary transition-colors">Contact Us</Link></li>
//             </ul>
//           </div>

//           {/* Categories */}
//           <div>
//             <h4 className="text-xl font-bold text-white mb-6">Categories</h4>
//             <ul className="space-y-3 text-sm">
//               <li><Link to="/royal-sofa-set" className="hover:text-primary transition-colors">Royal Sofa Set</Link></li>
//               <li><Link to="/luxury-bed" className="hover:text-primary transition-colors">Luxury Bed</Link></li>
//               <li><Link to="/wooden-sofa-set" className="hover:text-primary transition-colors">Wooden Sofa Set</Link></li>
//               <li><Link to="/modern-sofa-set" className="hover:text-primary transition-colors">Modern Sofa Set</Link></li>
//             </ul>
//           </div>

//           {/* Contact */}
//           <div>
//             <h4 className="text-xl font-bold text-white mb-6">Contact Us</h4>
//             <ul className="space-y-4 text-sm">
//               <li className="flex gap-3">
//                 <MapPin className="text-primary shrink-0" size={20} />
//                 <span>F - 343, Old MB Road, Lado Sarai, New Delhi, Delhi 110030, India</span>
//               </li>
//               <li className="flex gap-3 items-center">
//                 <Phone className="text-primary shrink-0" size={20} />
//                 <a href="tel:+91-971-808-0807" className="hover:text-primary transition-colors">+91-971-808-0807</a>
//               </li>
//               <li className="flex gap-3 items-center">
//                 <Mail className="text-primary shrink-0" size={20} />
//                 <a href="mailto:info@skfdecor.com" className="hover:text-primary transition-colors">info@skfdecor.com</a>
//               </li>
//             </ul>
//           </div>
//         </div>

//         <div className="border-t border-gray-800 pt-8 mt-8 text-center text-sm">
//           <p>&copy; {new Date().getFullYear()} SKF Decor Pvt. Ltd. All Rights Reserved.</p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;



import React from "react";
import { MapPin, Phone } from "lucide-react";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#1f2529] text-gray-300 pt-14">
      <div className="max-w-[1320px] mx-auto px-4">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* ABOUT */}
          <div className="lg:col-span-1">
            <h4 className="text-[#115e3b] text-xl font-bold mb-4">
              About Pak Decores
            </h4>
            <p className="text-sm leading-relaxed mb-6">
              Established in 2007 in Lahore, Pakistan, Pak Decores has risen
              to prominence as a premier entity in the market.
            </p>
            <button className="bg-[#115e3b] text-white text-sm px-6 py-2 flex items-center gap-2 hover:bg-[#0b3f27] transition-colors">
              VIEW MORE <span>▶</span>
            </button>
          </div>

          {/* USEFUL LINKS */}
          <div>
            <h4 className="text-[#115e3b] text-xl font-bold mb-4">
              Useful Links
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Company Profile", href: "/about-us" },
                { label: "Our Team", href: "/our-team" },
                { label: "Photo Gallery", href: "/photo-gallery" },
                { label: "Blogs", href: "/blogs" },
                { label: "Contact Us", href: "/contact-us" },
                { label: "Market Area", href: "/market-area" },
                { label: "Sitemap", href: "/sitemap" },
                { label: "Terms and Conditions", href: "/terms" },
              ].map((item, i) => (
                <li key={i}>
                  <Link to={item.href} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SOFA SET */}
          <div>
            <h4 className="text-[#115e3b] text-xl font-bold mb-4">
              Sofa Set
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Living Room Sofa Set", href: "/living-room-sofa-set" },
                { label: "Modern Sofa Set", href: "/modern-sofa-set" },
                { label: "Luxury Sofa Set", href: "/luxury-sofa-set" },
                { label: "Royal Sofa Set", href: "/royal-sofa-set" },
                { label: "Wooden Sofa Set", href: "/wooden-sofa-set" },
                { label: "Fabric Sofa", href: "/fabric-sofa" },
                { label: "U Shaped Sofa Set", href: "/u-shaped-sofa-set" },
                { label: "Designer Sofa Set", href: "/designer-sofa-set" },
              ].map((item, i) => (
                <li key={i}>
                  <Link to={item.href} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* DINING TABLE */}
          <div>
            <h4 className="text-[#115e3b] text-xl font-bold mb-4">
              Dining Table
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Dining Room Table", href: "/dining-room-table" },
                { label: "Dining Table Set", href: "/dining-table-set" },
                { label: "Round Dining Table", href: "/round-dining-table" },
                { label: "Antique Dining Table", href: "/antique-dining-table" },
                { label: "Square Dining Table", href: "/square-dining-table" },
                { label: "Marble Dining Table", href: "/marble-dining-table" },
                { label: "Carved Dining Table", href: "/carved-dining-table" },
                { label: "Oval Dining Table", href: "/oval-dining-table" },
              ].map((item, i) => (
                <li key={i}>
                  <Link to={item.href} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-[#115e3b] text-xl font-bold mb-4">
              Contact Us
            </h4>

            <p className="font-semibold text-white mb-2">
              Pak Decores
            </p>

            <div className="flex gap-3 text-sm mb-3">
              <MapPin size={18} className="text-[#115e3b]" />
              <span>
                Plot 42, Main Boulevard, Gulberg III, Lahore, Pakistan
              </span>
            </div>

            <div className="flex gap-3 text-sm mb-3">
              <Phone size={18} className="text-[#115e3b]" />
              <span>+92-318-492-9544</span>
            </div>

            <div className="flex gap-4 mt-4">
              <FaYoutube size={22} className="text-red-600" />
              <FaInstagram size={22} className="text-pink-500" />
            </div>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-[#2f353a] mt-10 py-4 text-center text-sm">
          © {new Date().getFullYear()} Pak Decores. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;