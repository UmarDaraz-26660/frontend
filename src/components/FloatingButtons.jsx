import React from 'react';
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa';

const FloatingButtons = () => {
  return (
    <div className="fixed left-[5px] bottom-[90px] z-[99] flex flex-col gap-2">
      <a 
        href="https://wa.me/919718080807" 
        target="_blank" 
        rel="noreferrer"
        className="w-[50px] h-[50px] bg-[#01e675] rounded flex items-center justify-center text-white hover:bg-[#01e675] transition-all shadow"
        title="WhatsApp Now"
      >
        <FaWhatsapp size={24} />
      </a>
      <a 
        href="#" 
        className="w-[50px] h-[50px] bg-[#d62828] rounded flex items-center justify-center text-white hover:bg-red-800 transition-all shadow"
        title="Get a Quote"
      >
        <FaEnvelope size={24} />
      </a>
    </div>
  );
};

export default FloatingButtons;
