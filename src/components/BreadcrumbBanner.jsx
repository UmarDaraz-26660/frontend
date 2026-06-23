import React from 'react';
import { Link } from 'react-router-dom';

const BreadcrumbBanner = ({ title, bgImage }) => {
  return (
    <>
      {/* Hero Banner - explicit inline styles because ::before pseudo-element can't be done in JSX */}
      <div
        style={{
          width: '100%',
          position: 'relative',
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          padding: '90px 0 85px',
          margin: 0,
          zIndex: 1,
          float: 'left',
          display: 'block',
        }}
      >
        {/* Dark overlay */}
        <div
          style={{
            position: 'absolute',
            display: 'block',
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.45)',
            top: 0,
            left: 0,
            zIndex: 0,
          }}
        />
        {/* Title */}
        <div style={{ position: 'relative', zIndex: 9, textAlign: 'center' }}>
          <div className="cat_title">{title}</div>
        </div>
      </div>

      {/* Breadcrumb bar */}
      <div className="inner_breadcrumb" style={{ float: 'left', width: '100%' }}>
        <div
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            padding: '0 15px',
          }}
        >
          <ul className="breadcrumb">
            <li>
              <Link to="/" title="Home">Home</Link>
            </li>
            <li className="active">{title}</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default BreadcrumbBanner;
