import React from 'react';
import BreadcrumbBanner from '../components/BreadcrumbBanner';
import FooterCTA from '../components/FooterCTA';
import { Link } from 'react-router-dom';
import AwardsGallery from '../components/AwardsGallery';

const Blogs = () => {
  const allBlogs = [
    {
      id: "which-l-shape-sofa-set-designs",
      title: "Which L Shape Sofa Set Designs Are Trending in Modern Homes Right Now",
      image: "https://www.skfdecor.com/uploaded-files/blog/images/thumbs/Which-L-Shape-Sofa-Set-Designs-Are-Trending-in-Modern-Homes-Right-Now-thumbs-644X370.jpg",
      thumb: "https://www.skfdecor.com/uploaded-files/blog/images/thumbs/Which-L-Shape-Sofa-Set-Designs-Are-Trending-in-Modern-Homes-Right-Now-thumbs-400X254.jpg",
      excerpt: "The L Shape Sofa Set is having a genuine moment in modern Indian homes, and designers like those at SKF Decor...",
      latestExcerpt: "The L Shape Sofa Set is having a genuine moment in..."
    },
    {
      id: "which-folding-dining-table-set",
      title: "Which Folding Dining Table Set Manufacturers Offer the Best Blend of Style and Functionality",
      image: "https://www.skfdecor.com/uploaded-files/blog/images/thumbs/Which-Folding-Dining-Table-Set-Manufacturers-Offer-the-Best-Blend-of-Style-and-Functionality-thumbs-644X370.jpg",
      thumb: "https://www.skfdecor.com/uploaded-files/blog/images/thumbs/Which-Folding-Dining-Table-Set-Manufacturers-Offer-the-Best-Blend-of-Style-and-Functionality-thumbs-400X254.jpg",
      excerpt: "Buying furniture for a home involves more trade-offs and considerations. And folding dining tables have become an essential piece for homes that are...",
      latestExcerpt: "Buying furniture for a home involves more trade-of..."
    },
    {
      id: "exclusive-luxury-sofa-set-trends",
      title: "Exclusive Luxury Sofa Set Trends To Transform Your Main Drawing Room",
      image: "https://www.skfdecor.com/uploaded-files/blog/images/thumbs/Exclusive-Luxury-Sofa-Set-Trends-To-Transform-Your-Main-Drawing-Room-thumbs-644X370.jpg",
      thumb: "https://www.skfdecor.com/uploaded-files/blog/images/thumbs/Exclusive-Luxury-Sofa-Set-Trends-To-Transform-Your-Main-Drawing-Room-thumbs-400X254.jpg",
      excerpt: "If you want to transform a standard drawing room into an extraordinary space, a luxury sofa set is a must-have piece...",
      latestExcerpt: "If you want to transform a standard drawing room i..."
    },
    {
      id: "how-to-cleanly-arrange-a-living-room-sofa-set",
      title: "How To Cleanly Arrange A Living Room Sofa Set Without Crowding Your Space",
      image: "https://www.skfdecor.com/uploaded-files/blog/images/thumbs/How-To-Cleanly-Arrange-A-Living-Room-Sofa-Set-Without-Crowding-Your-Space-thumbs-644X370.jpg",
      thumb: "https://www.skfdecor.com/uploaded-files/blog/images/thumbs/How-To-Cleanly-Arrange-A-Living-Room-Sofa-Set-Without-Crowding-Your-Space-thumbs-400X254.jpg",
      excerpt: "If you want to create a layout that feels balanced, welcoming, and easy to move around in without feeling overly cluttered, this guide is for you...",
      latestExcerpt: "If you want to create a layout that feels balanced..."
    },
    {
      id: "the-smarter-way-to-fit-a-new-sofa-set-in-a-small-space",
      title: "The Smarter Way To Fit A New Sofa Set In A Small Space",
      image: "https://www.skfdecor.com/uploaded-files/blog/images/thumbs/The-Smarter-Way-To-Fit-A-New-Sofa-Set-In-A-Small-Space-thumbs-644X370.jpg",
      thumb: "https://www.skfdecor.com/uploaded-files/blog/images/thumbs/The-Smarter-Way-To-Fit-A-New-Sofa-Set-In-A-Small-Space-thumbs-400X254.jpg",
      excerpt: "Fitting a new sofa into a small living room can feel like a daunting task, but it doesn't have to be with careful planning and...",
      latestExcerpt: "Fitting a new sofa into a small living room can fe..."
    }
  ];

  return (
    <>
      <BreadcrumbBanner
        title="Blogs"
        bgImage="https://www.skfdecor.com/designer/images/about/abt-banner.jpg"
      />

      <style>{`
        .blog_page {
          padding: 50px 0;
          background: #f6f6f6;
        }
        .title_2 {
          font-size: 24px;
          font-weight: 700;
          color: #292929;
          text-align: center;
          margin-bottom: 40px;
          text-transform: capitalize;
          position: relative;
          padding-bottom: 10px;
        }
        .title_2 span {
          color: #c6261d;
        }
        .title_2:after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          width: 50px;
          height: 2px;
          background: #292929;
          margin: 0 auto;
        }
        
        .blog-2 {
          background: #fff;
          margin-bottom: 30px;
          box-shadow: 0 0 10px rgba(0,0,0,0.05);
        }
        .blog-photo img {
          width: 100%;
          display: block;
        }
        .blog-details {
          padding: 30px;
        }
        .blog-details h3 {
          margin: 0 0 15px 0;
        }
        .blog-details h3 a {
          color: #c6261d;
          font-size: 18px;
          font-weight: 600;
          text-decoration: none;
          line-height: 1.4;
          transition: 0.3s;
        }
        .blog-details h3 a:hover {
          color: #292929;
        }
        .blog-details p {
          color: #555;
          font-size: 14px;
          line-height: 24px;
          margin-bottom: 20px;
        }
        .read-more {
          display: inline-block;
          background: #c6261d;
          color: #fff;
          padding: 8px 20px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: 0.3s;
        }
        .read-more:hover {
          background: #292929;
          color: #fff;
        }

        .sideBar {
          background: #fff;
          padding: 30px;
          box-shadow: 0 0 10px rgba(0,0,0,0.05);
        }
        .sideBar h3 {
          font-size: 18px;
          font-weight: 700;
          color: #292929;
          margin-top: 0;
          margin-bottom: 20px;
          border-bottom: 1px solid #f1f1f1;
          padding-bottom: 15px;
        }
        .sideBar h3 span {
          color: #c6261d;
        }
        
        .blog-1 {
          display: flex;
          margin-bottom: 20px;
          padding-bottom: 20px;
          border-bottom: 1px solid #f1f1f1;
        }
        .blog-1:last-child {
          margin-bottom: 0;
          padding-bottom: 0;
          border-bottom: none;
        }
        .blog-1 .blog-photo {
          width: 80px;
          flex-shrink: 0;
          margin-right: 15px;
        }
        .blog-1 .blog-photo img {
          width: 100%;
          border-radius: 2px;
        }
        .blog-1 .blog-details {
          padding: 0;
        }
        .blog-1 .blog-details h4 {
          margin: 0 0 5px 0;
        }
        .blog-1 .blog-details h4 a {
          color: #292929;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          line-height: 1.4;
          transition: 0.3s;
        }
        .blog-1 .blog-details h4 a:hover {
          color: #c6261d;
        }
        .blog-1 .blog-details p {
          color: #777;
          font-size: 12px;
          line-height: 20px;
          margin: 0;
        }
      `}</style>

      <section className="blog_page">
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          
          <h2 className="title_2">Our <span>Blogs</span></h2>
          
          <div className="flex flex-wrap mx-[-15px]">
            
            {/* Left Column - Main Blogs */}
            <div className="w-full lg:w-2/3 px-[15px] lg:px-[40px]">
              {allBlogs.map((blog, idx) => (
                <div className="blog-2" key={idx}>
                  <div className="blog-photo">
                    <Link to={`/blog/${blog.id}`} title={blog.title}>
                      <img src={blog.image} alt={blog.title} title={blog.title} />
                    </Link>
                  </div>
                  <div className="blog-details">
                    <h3>
                      <Link to={`/blog/${blog.id}`} title={blog.title}>
                        {blog.title}
                      </Link>
                    </h3>
                    <p>{blog.excerpt}</p>
                    <Link to={`/blog/${blog.id}`} className="read-more" title="Read More">
                      Read More
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column - Sidebar */}
            <div className="w-full lg:w-1/3 px-[15px]">
              <div className="sideBar">
                <h3>Latest <span>Blogs</span></h3>
                
                {allBlogs.map((blog, idx) => (
                  <div className="blog-1" key={idx}>
                    <div className="blog-photo">
                      <Link to={`/blog/${blog.id}`} title={blog.title}>
                        <img src={blog.thumb} alt={blog.title} title={blog.title} />
                      </Link>
                    </div>
                    <div className="blog-details">
                      <h4>
                        <Link to={`/blog/${blog.id}`} title={blog.title}>
                          {blog.title}
                        </Link>
                      </h4>
                      <p>{blog.latestExcerpt}</p>
                    </div>
                  </div>
                ))}

              </div>
            </div>

          </div>
        </div>
      </section>

      <AwardsGallery/>

      <FooterCTA />
    </>
  );
};

export default Blogs;
