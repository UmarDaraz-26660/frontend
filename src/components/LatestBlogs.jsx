import React from 'react';
import { Link } from 'react-router-dom';

const LatestBlogs = () => {
  const blogs = [
    {
      title: "Which Folding Dining Table Set Manufacturers Offer the Best Blend of Style and Functionality",
      image: "https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=400&h=254&q=80",
      link: "/blog/which-folding-dining-table-set"
    },
    {
      title: "Exclusive Luxury Sofa Set Trends To Transform Your Main Drawing Room",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=400&h=254&q=80",
      link: "/blog/exclusive-luxury-sofa-set-trends"
    },
    {
      title: "How To Cleanly Arrange A Living Room Sofa Set Without Crowding Your Space",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&h=254&q=80",
      link: "/blog/how-to-cleanly-arrange-a-living-room-sofa-set"
    }
  ];

  return (
    <div className="homeBlog">
      <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
        
        <div className="sec_bx">
          <div className="sec_h">Latest Blogs</div>
        </div>
        
        <div className="clearfix"></div>
        
        <div className="flex flex-wrap mx-[-15px]">
          {blogs.map((blog, idx) => (
            <div key={idx} className="w-full md:w-1/2 lg:w-1/3 px-[15px]">
              <div className="singleBlog">
                <Link to={blog.link} title={blog.title}>
                  <div className="image">
                    <img 
                      loading="lazy" 
                      src={blog.image} 
                      alt={blog.title} 
                      title={blog.title} 
                      width="293" 
                      height="220" 
                    />
                  </div>
                </Link>
                <div className="entry">
                  <div className="blogTitle">
                    <Link to={blog.link} title={blog.title}>
                      {blog.title}
                    </Link>
                  </div>
                </div>
                <div className="showMore">
                  <Link to={blog.link} className="read-more" title="View More">
                    View More
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default LatestBlogs;
