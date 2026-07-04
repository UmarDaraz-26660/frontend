import React from 'react';
import { useParams, Link } from 'react-router-dom';
import BreadcrumbBanner from '../components/BreadcrumbBanner';
import FooterCTA from '../components/FooterCTA';
import AwardsGallery from '../components/AwardsGallery';

const BlogDetail = () => {
  const { id } = useParams();

  // Basic mock data for the blog detail page
  const title = id.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  
  return (
    <>
      <BreadcrumbBanner
        title={title}
        bgImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="py-12 bg-[#f6f6f6]">
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          <div className="bg-white p-8 shadow-sm">
            <h1 className="text-3xl font-bold text-[#115e3b] mb-4">{title}</h1>
            <div className="text-gray-600 mb-8">
              <p className="mb-4">
                This is a placeholder for the full blog post content. The actual content for <strong>{title}</strong> would go here, complete with additional images, detailed paragraphs, and formatting.
              </p>
              <p>
                In a full implementation, this page would fetch the blog content dynamically based on the <code>{id}</code> parameter from a backend API or a detailed static data file.
              </p>
            </div>
            <Link to="/blogs" className="inline-block bg-[#115e3b] text-white px-6 py-2 font-semibold hover:bg-[#0b3f27] transition-colors">
              &larr; Back to Blogs
            </Link>
          </div>
        </div>
      </section>

      <AwardsGallery/>

      <FooterCTA />
    </>
  );
};

export default BlogDetail;
