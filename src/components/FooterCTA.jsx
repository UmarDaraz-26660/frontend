// import React from 'react';

// const FooterCTA = () => {
//   return (
//     <section className="webpule_quote">
//       <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
//         <div className="flex flex-wrap mx-[-15px]">
//           <div className="w-full px-[15px]">
            
//             <div className="banner-content overflow-hidden">
//               <h4 className="wow fadeInLeft">Best Furniture Manufacturers in Delhi</h4>
              
//               <div className="banner-contact wow fadeInRight">
//                 <a href="tel:+91-971-808-0807" title="Call Us" className="call-us">
//                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
//                     <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z"></path>
//                   </svg> 
//                   Call us: +91-971-808-0807
//                 </a>
//                 <span>Or</span>
//                 <button type="button" title="Get A Quote" className="readMore_2 border-0 group !mt-0 ml-[20px]">
//                   Get A Quote 
//                   <span className="btn_caret">
//                     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
//                       <path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z"></path>
//                     </svg>
//                   </span>
//                 </button>
//               </div>

//             </div>
            
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FooterCTA;


import React from "react";
import { useQuote } from "../context/QuoteContext";

const FooterCTA = () => {
  const { openQuoteModal } = useQuote();
  return (
    <section className="bg-[#2a2f33] border-b border-[#3a3f44]">
      <div className="max-w-[1320px] mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between footer-cta-inner">
        
        <h4 className="text-white text-lg font-semibold tracking-wide">
          Best Furniture Manufacturers In Pakistan
        </h4>

        <div className="flex items-center gap-4 mt-3 md:mt-0 footer-cta-actions">
          <a
            href="tel:+923184929544"
            className="flex items-center gap-2 text-white text-sm font-medium"
          >
            📞 Call us: +92-318-492-9544
          </a>

          <span className="text-gray-400 text-sm">Or</span>

          <button 
            onClick={() => openQuoteModal('General Inquiry')}
            className="bg-[#115e3b] text-white text-sm font-semibold px-6 py-2 flex items-center gap-2 hover:bg-[#0b3f27] transition hover:scale-105 duration-300 border-none cursor-pointer"
          >
            GET A QUOTE
            <span className="bg-black/20 px-2 py-1">▶</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FooterCTA;
