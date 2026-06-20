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
              Choosing SKF Decor means choosing reliable service, modern designs, and attention to every detail. Our experienced team works closely with you to understand your vision and deliver customized interiors that match your style and needs. We focus on quality, creativity, and timely execution to turn your ideas into beautiful, functional, and long-lasting spaces.
            </p>
          </div>
          <div className="flex flex-wrap items-center mx-[-15px]">
            
            <div className="w-full lg:w-1/2 px-[15px] order-1 lg:order-2">
              <div className="img-center-frame">
                <img 
                  src="https://www.skfdecor.com/uploaded-files/product-images/thumbs/Modern-U-Shape-Sofa-for-Living-Room-thumbs-500X500.webp" 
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
                <div className="title4">Presence in India & UAE</div>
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
                <img loading="lazy" src="https://www.skfdecor.com/designer/images/icon/Client-Satisfaction.png" alt="Client Satisfaction" title="Client Satisfaction" height="128" width="128" />
              </div>
              <div className="title">
                <span>{counts.satisfaction}</span><span>+</span>
              </div>
              <p>Client Satisfaction</p>
            </div>

            <div className="w-1/2 md:w-1/4 px-[15px] text-center counter-bx">
              <div className="flex justify-center">
                <img loading="lazy" src="https://www.skfdecor.com/designer/images/icon/Completed-Project.png" alt="Completed Project" title="Completed Project" height="128" width="128" />
              </div>
              <div className="title">
                <span>{counts.completed}</span><span>+</span>
              </div>
              <p>Completed Project</p>
            </div>

            <div className="w-1/2 md:w-1/4 px-[15px] text-center counter-bx">
              <div className="flex justify-center">
                <img loading="lazy" src="https://www.skfdecor.com/designer/images/icon/Running-Project.png" alt="Running Project" title="Running Project" height="128" width="128" />
              </div>
              <div className="title">
                <span>{counts.running}</span><span>+</span>
              </div>
              <p>Running Project</p>
            </div>

            <div className="w-1/2 md:w-1/4 px-[15px] text-center counter-bx">
              <div className="flex justify-center">
                <img loading="lazy" src="https://www.skfdecor.com/designer/images/icon/Our-Team.png" alt="Our Team" title="Our Team" height="128" width="128" />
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
