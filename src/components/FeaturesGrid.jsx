import React, { useEffect, useState } from 'react';

const FeaturesGrid = () => {
  const [counts, setCounts] = useState({
    satisfaction: 0,
    completed: 0,
    running: 0,
    team: 0
  });

  useEffect(() => {
    // Simple counter animation
    const targetCounts = {
      satisfaction: 7000,
      completed: 8500,
      running: 250,
      team: 150
    };

    const duration = 2000;
    const steps = 50;
    const stepTime = duration / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      setCounts({
        satisfaction: Math.round((targetCounts.satisfaction / steps) * currentStep),
        completed: Math.round((targetCounts.completed / steps) * currentStep),
        running: Math.round((targetCounts.running / steps) * currentStep),
        team: Math.round((targetCounts.team / steps) * currentStep)
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setCounts(targetCounts);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="skf-premium-interactive">
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          <div className="sec_bx">
            <div className="sec_h">Why Choose Us</div>
            <p>
              Choosing Pak Decores means choosing reliable service, modern designs, and attention to every detail. Our experienced team works closely with you to understand your vision and deliver customized interiors that match your style and needs. We focus on quality, creativity, and timely execution to turn your ideas into beautiful, functional, and long-lasting spaces.
            </p>
          </div>
          <div className="flex flex-wrap items-center mx-[-15px]">
            
            <div className="w-full lg:w-1/2 px-[15px] order-1 lg:order-2 mb-8 lg:mb-0">
              <div className="img-center-frame pb-6 lg:pb-[35px]">
                <img 
                  src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=500&q=80" 
                  className="luxury-main-img" 
                  alt="Why Choose Us" 
                  title="Why Choose Us" 
                />
                <div className="quote-banner">
                  <div className="quote">"We don’t just deliver products — we deliver <b>complete luxury experiences.</b>"</div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 lg:w-1/4 px-[15px] order-2 lg:order-1">
              <div className="feat-card text-right">
                <span className="feat-num">01</span>
                <div className="title4">17+ Years of Industry Experience</div>
                <p>Decades of mastery in crafting elite spaces that redefine lifestyle.</p>
              </div>

              <div className="feat-card text-right">
                <span className="feat-num">02</span>
                <div className="title4">7000+ Happy Clients</div>
                <p>A global legacy of trust built through thousands of successful projects.</p>
              </div>

              <div className="feat-card text-right">
                <span className="feat-num">03</span>
                <div className="title4">Presence in Pakistan & UAE</div>
                <p>Bringing international design standards and seamless execution to you.</p>
              </div>
            </div>

            <div className="w-full md:w-1/2 lg:w-1/4 px-[15px] order-3 lg:order-3">
              <div className="feat-card text-left text-start">
                <span className="feat-num">04</span>
                <div className="title4">Customized Luxury Designs</div>
                <p>Every element is uniquely tailored to match your exclusive status.</p>
              </div>

              <div className="feat-card text-left text-start">
                <span className="feat-num">05</span>
                <div className="title4">End-to-End Interior Solutions</div>
                <p>Complete peace of mind from 3D conceptualization to final site handover.</p>
              </div>

              <div className="feat-card text-left text-start">
                <span className="feat-num">06</span>
                <div className="title4">Strong Designer Network</div>
                <p>Collaborating with top manufacturers to ensure unmatched material quality.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <div className="services_feature counter">
        <div className="container mx-auto px-[15px] xl:max-w-[1320px] lg:max-w-[1140px] md:max-w-[720px] sm:max-w-[540px]">
          <div className="flex flex-wrap mt-[8px] mx-[-15px]">
            
            <div className="w-1/2 md:w-1/4 px-[15px] text-center counter-bx">
              <div className="flex justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#115e3b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-[15px]">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                </svg>
              </div>
              <div className="title">
                <span>{counts.satisfaction}</span><span>+</span>
              </div>
              <p>Client Satisfaction</p>
            </div>

            <div className="w-1/2 md:w-1/4 px-[15px] text-center counter-bx">
              <div className="flex justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#115e3b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-[15px]">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div className="title">
                <span>{counts.completed}</span><span>+</span>
              </div>
              <p>Completed Project</p>
            </div>

            <div className="w-1/2 md:w-1/4 px-[15px] text-center counter-bx">
              <div className="flex justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#115e3b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-[15px]">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              <div className="title">
                <span>{counts.running}</span><span>+</span>
              </div>
              <p>Running Project</p>
            </div>

            <div className="w-1/2 md:w-1/4 px-[15px] text-center counter-bx">
              <div className="flex justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#115e3b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-[15px]">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="title">
                <span>{counts.team}</span><span>+</span>
              </div>
              <p>Our Team</p>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default FeaturesGrid;
