




import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaChevronDown,
  FaSearch,
} from "react-icons/fa";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sofaSets = [
    "Living Room Sofa Set",
    "Modern Sofa Set",
    "Luxury Sofa Set",
    "Royal Sofa Set",
    "Wooden Sofa Set",
    "Fabric Sofa Set",
    "Leather Sofa Set",
    "L Shape Sofa Set",
  ];

  const beds = [
    "Queen Size Bed",
    "King Size Bed",
    "Luxury Bed",
    "Smart Bed",
    "Modern Bed",
    "Wooden Bed",
    "Royal Bed",
  ];

  const services = [
    "Villa Interior Designer",
    "Office Interior Designing",
    "Hotel Interior Designing",
    "Cafe Interior Designing",
    "Restaurant Interior Designing",
    "Home Interior Designer",
  ];

  return (
    <>
      {/* Top Bar */}

      <div className="hidden xl:block bg-[#f5f5f5] border-b">
        <div className="max-w-[1700px] mx-auto px-8">
          <div className="flex justify-end items-center h-12 gap-6">

            <button className="hover:text-red-600 transition">
              <FaSearch />
            </button>

            <a
              href="/vendors"
              className="text-red-600 font-semibold hover:text-black transition"
            >
              Apply For Vendors
            </a>

            <div className="border px-3 py-1 text-sm bg-white">
              Select Language ▼
            </div>

          </div>
        </div>
      </div>

      {/* Main Header */}

      <header
        className={`w-full bg-white z-[9999] transition-all duration-300 ${
          sticky
            ? "fixed top-0 left-0 shadow-lg"
            : "relative"
        }`}
      >
        <div className="max-w-[1700px] mx-auto px-5 lg:px-8">

          <div className="flex items-center justify-between h-[88px]">

            {/* Logo */}

            <Link to="/" className="flex-shrink-0">
              <img
                src="https://www.skfdecor.com/designer/images/logo.png"
                alt="SKF Decor"
                className="h-[58px] w-auto"
              />
            </Link>

            {/* Desktop Menu */}

            <nav className="hidden xl:flex items-center">

              <ul className="flex items-center">

                <li>
                  <Link
                    to="/"
                    className="px-4 text-[15px] font-medium text-red-600"
                  >
                    Home
                  </Link>
                </li>

                <li>
                  <Link
                    to="/about-us"
                    className="px-4 text-[15px] font-medium hover:text-red-600"
                  >
                    Company Profile
                  </Link>
                </li>

                {/* Sofa Dropdown */}

                <li className="group relative">
                  <Link
                    to="/sofa-set"
                    className="px-4 flex items-center gap-1 text-[15px] font-medium hover:text-red-600"
                  >
                    Sofa Set
                    <FaChevronDown size={10} />
                  </Link>

                  <div className="absolute top-full left-0 bg-white shadow-xl w-[290px] opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300">

                    {sofaSets.map((item, index) => (
                      <Link
                        key={index}
                        to="/"
                        className="block px-5 py-3 border-b hover:bg-gray-50 hover:text-red-600"
                      >
                        {item}
                      </Link>
                    ))}

                  </div>
                </li>

                {/* Bed Dropdown */}

                <li className="group relative">
                  <Link
                    to="/bed"
                    className="px-4 flex items-center gap-1 text-[15px] font-medium hover:text-red-600"
                  >
                    Bed
                    <FaChevronDown size={10} />
                  </Link>

                  <div className="absolute top-full left-0 bg-white shadow-xl w-[290px] opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300">

                    {beds.map((item, index) => (
                      <Link
                        key={index}
                        to="/"
                        className="block px-5 py-3 border-b hover:bg-gray-50 hover:text-red-600"
                      >
                        {item}
                      </Link>
                    ))}

                  </div>
                </li>

                <li>
                  <Link
                    to="/dining-table"
                    className="px-4 text-[15px] font-medium hover:text-red-600"
                  >
                    Dining Table
                  </Link>
                </li>

                {/* Services */}

                <li className="group relative">
                  <Link
                    to="/services"
                    className="px-4 flex items-center gap-1 text-[15px] font-medium hover:text-red-600"
                  >
                    Services
                    <FaChevronDown size={10} />
                  </Link>

                  <div className="absolute top-full left-0 bg-white shadow-xl w-[320px] opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300">

                    {services.map((item, index) => (
                      <Link
                        key={index}
                        to="/"
                        className="block px-5 py-3 border-b hover:bg-gray-50 hover:text-red-600"
                      >
                        {item}
                      </Link>
                    ))}

                  </div>
                </li>

                <li>
                  <Link
                    to="/gallery"
                    className="px-4 text-[15px] font-medium hover:text-red-600"
                  >
                    Gallery
                  </Link>
                </li>

                <li>
                  <Link
                    to="/blogs"
                    className="px-4 text-[15px] font-medium hover:text-red-600"
                  >
                    Blogs
                  </Link>
                </li>

                <li>
                  <Link
                    to="/contact-us"
                    className="px-4 text-[15px] font-medium hover:text-red-600"
                  >
                    Contact Us
                  </Link>
                </li>

              </ul>
            </nav>

            {/* Mobile Button */}

            <button
              onClick={() => setMobileOpen(true)}
              className="xl:hidden text-red-600 text-2xl"
            >
              <FaBars />
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Menu */}

      <div
        className={`fixed top-0 right-0 h-full w-[320px] bg-white z-[99999] shadow-2xl transition-all duration-300 ${
          mobileOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-5 border-b">

          <h3 className="font-bold text-lg">
            Menu
          </h3>

          <button
            onClick={() => setMobileOpen(false)}
          >
            <FaTimes />
          </button>

        </div>

        <div className="flex flex-col p-5">

          <Link className="py-3 border-b" to="/">
            Home
          </Link>

          <Link className="py-3 border-b" to="/about-us">
            Company Profile
          </Link>

          <Link className="py-3 border-b" to="/sofa-set">
            Sofa Set
          </Link>

          <Link className="py-3 border-b" to="/bed">
            Bed
          </Link>

          <Link className="py-3 border-b" to="/dining-table">
            Dining Table
          </Link>

          <Link className="py-3 border-b" to="/services">
            Services
          </Link>

          <Link className="py-3 border-b" to="/gallery">
            Gallery
          </Link>

          <Link className="py-3 border-b" to="/blogs">
            Blogs
          </Link>

          <Link className="py-3" to="/contact-us">
            Contact Us
          </Link>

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
