// import React from 'react';
// import { Link } from 'react-router-dom';

// const BreadcrumbBanner = ({ title, bgImage }) => {
//   return (
//     <>
//       {/* Hero Banner - explicit inline styles because ::before pseudo-element can't be done in JSX */}
//       <div
//         style={{
//           width: '100%',
//           position: 'relative',
//           backgroundImage: `url(${bgImage})`,
//           backgroundSize: 'cover',
//           backgroundPosition: 'center center',
//           padding: '90px 0 85px',
//           margin: 0,
//           zIndex: 1,
//           float: 'left',
//           display: 'block',
//         }}
//       >
//         {/* Dark overlay */}
//         <div
//           style={{
//             position: 'absolute',
//             display: 'block',
//             width: '100%',
//             height: '100%',
//             backgroundColor: 'rgba(0,0,0,0.45)',
//             top: 0,
//             left: 0,
//             zIndex: 0,
//           }}
//         />
//         {/* Title */}
//         <div style={{ position: 'relative', zIndex: 9, textAlign: 'center' }}>
//           <div className="cat_title">{title}</div>
//         </div>
//       </div>

//       {/* Breadcrumb bar */}
//       <div className="inner_breadcrumb" style={{ float: 'left', width: '100%' }}>
//         <div
//           style={{
//             maxWidth: '1320px',
//             margin: '0 auto',
//             padding: '0 15px',
//           }}
//         >
//           <ul className="breadcrumb">
//             <li>
//               <Link to="/" title="Home">Home</Link>
//             </li>
//             <li className="active">{title}</li>
//           </ul>
//         </div>
//       </div>
//     </>
//   );
// };

// export default BreadcrumbBanner;






















import React from "react";
import { Link } from "react-router-dom";

const BreadcrumbBanner = ({ title, bannerTitle, bgImage }) => {
  const displayBannerTitle = bannerTitle || title;
  return (
    <>
      {/* Banner */}
      <section
        className="relative w-full overflow-hidden breadcrumb-banner-section"
        style={{
          height: "350px",
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
        }}
      >
        {/* Light Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Title */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="
              bg-[#d62d20]
              text-white
              font-bold
              uppercase
              px-10
              lg:px-14
              py-5
              shadow-lg
            "
          >
            <h1
              className="
                text-[20px]
                md:text-[35px]
                lg:text-[40px]
                leading-none
                tracking-wide
              "
            >
              {displayBannerTitle}
            </h1>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <section className="bg-white border-t border-[#e5e5e5]">
        <div className="max-w-[1770px] mx-auto px-6">
          <div className="h-[56px] flex items-center">
            <ul className="flex items-center gap-3 uppercase">
              <li>
                <Link
                  to="/"
                  className="
                    text-[#5d6770]
                    font-bold
                    text-[16px]
                    hover:text-[#d62d20]
                  "
                >
                  Home
                </Link>
              </li>

              <li className="text-[#999]">/</li>

              <li
                className="
                  text-[#d62d20]
                  font-bold
                  text-[16px]
                "
              >
                {title}
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default BreadcrumbBanner;
