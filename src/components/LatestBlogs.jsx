import React from 'react';
import { Link } from 'react-router-dom';

const LatestBlogs = () => {
  const blogs = [
    {
      title: 'Which Folding Dining Table Set Manufacturers Offer the Best Blend of Style and Functionality',
      image: 'https://www.skfdecor.com/uploaded-files/blog/thumb/Which-Folding-Dining-Table-Set-Manufacturers-Offer-the-Best-Blend-of-Style-and-Functionality27.jpg',
      link: '/blog/which-folding-dining-table-set-manufacturers-offer-the-best-blend-of-style-and-functionality'
    },
    {
      title: 'Exclusive Luxury Sofa Set Trends To Transform Your Main Drawing Room',
      image: 'https://www.skfdecor.com/uploaded-files/blog/thumb/Exclusive-Luxury-Sofa-Set-Trends-To-Transform-Your-Main-Drawing-Room68.jpg',
      link: '/blog/exclusive-luxury-sofa-set-trends-to-transform-your-main-drawing-room'
    },
    {
      title: 'How To Cleanly Arrange A Living Room Sofa Set Without Crowding Your Space',
      image: 'https://www.skfdecor.com/uploaded-files/blog/thumb/How-To-Cleanly-Arrange-A-Living-Room-Sofa-Set-Without-Crowding-Your-Space61.jpg',
      link: '/blog/how-to-cleanly-arrange-a-living-room-sofa-set-without-crowding-your-space'
    }
  ];

  return (
    <section className="py-12 md:py-16 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-10 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-black mb-4 uppercase">Latest Blogs</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-shadow">
              <div className="overflow-hidden aspect-video">
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x250?text=Blog+Image' }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-black mb-4 line-clamp-3 hover:text-primary transition-colors">
                  <Link to={blog.link}>{blog.title}</Link>
                </h3>
                <Link to={blog.link} className="inline-block text-primary font-semibold text-sm uppercase hover:text-black transition-colors">
                  View More <span className="ml-1">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestBlogs;
