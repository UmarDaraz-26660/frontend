import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaSearch } from "react-icons/fa";
import { useQuote } from "../context/QuoteContext";

const Navbar = () => {
  const { openQuoteModal } = useQuote();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Helper to create URL-friendly slugs
  const slugify = (text) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const sofaSets = [
    "Living Room Sofa Set",
    "Modern Sofa Set",
    "Luxury Sofa Set",
    "Royal Sofa Set",
    "Wooden Sofa Set",
    "Fabric Sofa",
    "U Shaped Sofa Set",
    "Designer Sofa Set",
    "Leather Sofa Set",
    "L Shape Sofa Set",
    "Wooden Carved Sofa Set",
    "1/3/5 Seater Sofas",
    "Sectional Sofas",
    "Corner Sofa",
    "Sofa Couch",
    "Sofa Bed",
    "Antique Sofa Set",
  ];
  const beds = [
    "Queen Size Bed",
    "Smart Bed",
    "Multifunctional Bed",
    "Luxury Bed",
    "Carved Bed",
    "King Size Bed",
    "Modern Bed",
    "Bedroom Furniture",
    "Trundle Bed",
    "Wooden Bed",
    "Double Bed",
    "Childrens Beds",
    "Bedroom Wardrobe",
    "Royal Bed",
  ];
  const diningTables = [
    "Dining Room Table",
    "Dining Table Set",
    "Round Dining Table",
    "Antique Dining Table",
    "Square Dining Table",
    "Marble Dining Table",
    "Carved Dining Table",
    "Oval Dining Table",
    "Granite Dining Table",
    "Acrylic Dining Table",
    "Royal Dining Set",
    "Glass Dining Table",
    "Wooden Dining Table",
    "Luxury Dining Set",
    "Solid Wood Dining Set",
    "Marble Dining Sets",
    "Modern Dining Set",
    "Epoxy Dining Table",
  ];
  const services = [
    "Interior Designer",
    "Office Interior Designer",
    "Commercial Interior Designer",
    "Apartment Interior Designer",
    "Villa Interior Designer",
    "Bedroom Interior Designer",
    "Living Room Interior Designer",
    "Home Interior Designer",
    "School Interior Designing",
    "Jewellery Shop Interior Designing",
    "Salon Interior Designing",
    "Optical Showroom Designing",
    "Cafe Interior Designing",
    "Showroom Interior Designing",
    "Play School Interior Designing",
    "Home Interior Designing Services",
    "Commercial Interior Designing",
    "Office Interior Designing",
    "Hotel Interior Designing",
    "Resort Interior Designing",
  ];
  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className={`w-full bg-white z-[999] float-left relative ${sticky ? "fixed top-0 left-0 shadow-md animate-[fadeInDown_1s_both]" : ""}`}>
        <div className="w-full px-[15px] mx-auto xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          <div className="flex flex-wrap items-center">
            
            {/* Logo */}
            <div className="w-7/12 md:w-3/12 lg:w-2/12 xl:w-2/12">
              <div className="py-[5px]">
                <Link to="/">
                  <div className="flex items-center gap-3">
                    <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-[#115E3B] text-white font-serif text-xl font-bold border-2 border-[#E2CFAD] shrink-0">
                      P
                      <span className="absolute -bottom-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-[#E2CFAD] text-[#115E3B] text-[10px] font-sans font-bold border border-[#115E3B]">
                        D
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[18px] md:text-[20px] font-black text-[#115E3B] tracking-wide leading-none">PAK DECORES</span>
                      <span className="text-[8px] md:text-[9px] font-bold text-gray-400 tracking-[0.2em] uppercase leading-none mt-1">Luxury Interior & Furniture</span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            {/* Navigation */}
            <div className="w-5/12 md:w-9/12 lg:w-10/12 xl:w-10/12 flex items-center justify-end">
              
              {/* Desktop Menu */}
              <div className="hidden lg:block w-full">
                <ul className="flex items-center justify-end m-0 p-0 list-none pr-[1rem]">
                  
                  <li className="relative group">
                    <Link
                      to="/"
                      className={`block px-[6px] py-[22px] pb-[20px] text-[14px] font-medium transition-all duration-300 ${isActive("/") ? "text-[#115e3b]" : "text-[#292929] hover:text-[#115e3b]"}`}
                    >
                      Home
                    </Link>
                  </li>

                  <li className="relative group">
                    <Link
                      to="/about-us"
                      className={`block px-[6px] py-[22px] pb-[20px] text-[14px] font-medium transition-all duration-300 ${isActive("/about-us") ? "text-[#115e3b]" : "text-[#292929] hover:text-[#115e3b]"}`}
                    >
                      Company Profile
                    </Link>
                  </li>

                  <li className="relative group">
                    <Link
                      to="/sofa-set"
                      className={`block px-[6px] py-[22px] pb-[20px] text-[14px] font-medium transition-all duration-300 ${isActive("/sofa-set") ? "text-[#115e3b]" : "text-[#292929] hover:text-[#115e3b]"}`}
                    >
                      Sofa Set
                    </Link>
                    <ul className="absolute top-[100%] left-0 text-left bg-white shadow-lg w-[260px] opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300 z-50 border-t-2 border-[#115e3b]">
                      {sofaSets.map((item, idx) => (
                        <li key={idx} className="border-b border-gray-100 last:border-0">
                          <Link to={`/sofa-set/${slugify(item)}`} className="block px-4 py-[10px] text-[14px] text-gray-700 hover:text-[#115e3b] hover:bg-gray-50 transition-colors">
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>

                  <li className="relative group">
                    <Link
                      to="/bed"
                      className={`block px-[6px] py-[22px] pb-[20px] text-[14px] font-medium transition-all duration-300 ${isActive("/bed") ? "text-[#115e3b]" : "text-[#292929] hover:text-[#115e3b]"}`}
                    >
                      Bed
                    </Link>
                    <ul className="absolute top-[100%] left-0 text-left bg-white shadow-lg w-[260px] opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300 z-50 border-t-2 border-[#115e3b]">
                      {beds.map((item, idx) => (
                        <li key={idx} className="border-b border-gray-100 last:border-0">
                          <Link to={`/bed/${slugify(item)}`} className="block px-4 py-[10px] text-[14px] text-gray-700 hover:text-[#115e3b] hover:bg-gray-50 transition-colors">
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>

                  <li className="relative group">
                    <Link
                      to="/dining-table"
                      className={`block px-[6px] py-[22px] pb-[20px] text-[14px] font-medium transition-all duration-300 ${isActive("/dining-table") ? "text-[#115e3b]" : "text-[#292929] hover:text-[#115e3b]"}`}
                    >
                      Dining Table
                    </Link>
                    <ul className="absolute top-[100%] left-0 text-left bg-white shadow-lg w-[260px] opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300 z-50 border-t-2 border-[#115e3b]">
                      {diningTables.map((item, idx) => (
                        <li key={idx} className="border-b border-gray-100 last:border-0">
                          <Link to={`/dining-table/${slugify(item)}`} className="block px-4 py-[10px] text-[14px] text-gray-700 hover:text-[#115e3b] hover:bg-gray-50 transition-colors">
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>

                  <li className="relative group">
                    <Link
                      to="/services"
                      className={`block px-[6px] py-[22px] pb-[20px] text-[14px] font-medium transition-all duration-300 ${isActive("/services") ? "text-[#115e3b]" : "text-[#292929] hover:text-[#115e3b]"}`}
                    >
                      Services
                    </Link>
                    <ul className="absolute top-[100%] left-0 text-left bg-white shadow-lg w-[260px] opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300 z-50 border-t-2 border-[#115e3b]">
                      {services.map((item, idx) => (
                        <li key={idx} className="border-b border-gray-100 last:border-0">
                          <Link to={`/services/${slugify(item)}`} className="block px-4 py-[10px] text-[14px] text-gray-700 hover:text-[#115e3b] hover:bg-gray-50 transition-colors">
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>

                  <li className="relative group">
                    <Link
                      to="/gallery"
                      className={`block px-[6px] py-[22px] pb-[20px] text-[14px] font-medium transition-all duration-300 ${isActive("/gallery") ? "text-[#115e3b]" : "text-[#292929] hover:text-[#115e3b]"}`}
                    >
                      Gallery
                    </Link>
                    <ul className="absolute top-[100%] left-0 text-left bg-white shadow-lg w-[200px] opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300 z-50 border-t-2 border-[#115e3b]">
                      <li className="border-b border-gray-100">
                        <Link to="/photo-gallery" className="block px-4 py-[10px] text-[14px] text-gray-700 hover:text-[#115e3b] hover:bg-gray-50 transition-colors">
                          Photo Gallery
                        </Link>
                      </li>
                      <li>
                        <Link to="/video-gallery" className="block px-4 py-[10px] text-[14px] text-gray-700 hover:text-[#115e3b] hover:bg-gray-50 transition-colors">
                          Video Gallery
                        </Link>
                      </li>
                    </ul>
                  </li>

                  <li className="relative group">
                    <Link
                      to="/blogs"
                      className={`block px-[6px] py-[22px] pb-[20px] text-[14px] font-medium transition-all duration-300 ${isActive("/blogs") ? "text-[#115e3b]" : "text-[#292929] hover:text-[#115e3b]"}`}
                    >
                      Blogs
                    </Link>
                  </li>

                  <li className="relative group">
                    <Link
                      to="/contact-us"
                      className={`block px-[6px] py-[22px] pb-[20px] text-[14px] font-medium transition-all duration-300 ${isActive("/contact-us") ? "text-[#115e3b]" : "text-[#292929] hover:text-[#115e3b]"}`}
                    >
                      Contact Us
                    </Link>
                  </li>

                  <li className="mx-2">
                    <button className="text-[#292929] hover:text-[#115e3b] transition">
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15.7955 15.8111L21 21M18 10.5C18 14.6421 14.6421 18 10.5 18C6.35786 18 3 14.6421 3 10.5C3 6.35786 6.35786 3 10.5 3C14.6421 3 18 6.35786 18 10.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                    </button>
                  </li>

                  <li className="ml-[7px] mr-[5px]">
                    <button
                      onClick={() => openQuoteModal('Vendor Application')}
                      className="inline-block relative z-[1] bg-[#115e3b] text-white font-medium px-[11px] py-[6px] rounded-[2px] shadow-[0_1px_4px_rgba(0,0,0,0.1)] text-[15px] capitalize overflow-hidden transition-all duration-400 group border-none outline-none cursor-pointer"
                    >
                      <div className="absolute top-[-20px] left-[-20px] h-[50px] w-[50px] bg-white/15 rounded-full transition-all duration-400 group-hover:h-[200%] group-hover:w-[200%] group-hover:rounded-none z-[-1]"></div>
                      Apply for Vendors
                    </button>
                  </li>
                </ul>
              </div>

              {/* Mobile Menu Button */}
              <div className="lg:hidden ml-auto">
                <button
                  onClick={() => setMobileOpen(true)}
                  className="w-10 h-10 bg-transparent border-none text-[#115e3b] text-2xl flex items-center justify-center relative cursor-pointer"
                >
                  <FaBars />
                </button>
              </div>

            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-[320px] bg-white z-[99999] shadow-2xl transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex justify-between items-center p-5 border-b">
          <h3 className="font-bold text-lg text-[#115e3b]">Menu</h3>
          <button onClick={() => setMobileOpen(false)} className="text-xl">
            <FaTimes />
          </button>
        </div>
        <div className="flex flex-col p-5 overflow-y-auto max-h-[calc(100vh-70px)]">
          <Link className="py-3 border-b text-black font-medium" to="/">Home</Link>
          <Link className="py-3 border-b text-black font-medium" to="/about-us">Company Profile</Link>
          <Link className="py-3 border-b text-black font-medium" to="/sofa-set">Sofa Set</Link>
          <Link className="py-3 border-b text-black font-medium" to="/bed">Bed</Link>
          <Link className="py-3 border-b text-black font-medium" to="/dining-table">Dining Table</Link>
          <Link className="py-3 border-b text-black font-medium" to="/services">Services</Link>
          <Link className="py-3 border-b text-black font-medium" to="/gallery">Gallery</Link>
          <Link className="py-3 border-b text-black font-medium" to="/blogs">Blogs</Link>
          <Link className="py-3 text-black font-medium" to="/contact-us">Contact Us</Link>
        </div>
      </div>

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/50 z-[99998]"
        />
      )}
    </>
  );
};

export default Navbar;
