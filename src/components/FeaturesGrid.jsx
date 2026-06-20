import React from 'react';
import { ShieldCheck, Users, MapPin, Sparkles, LayoutDashboard, Share2 } from 'lucide-react';

const FeaturesGrid = () => {
  const features = [
    {
      id: '01',
      title: '17+ Years of Industry Experience',
      description: 'Decades of mastery in crafting elite spaces that redefine lifestyle.',
      icon: <ShieldCheck size={40} className="text-primary mb-4" />
    },
    {
      id: '02',
      title: '7000+ Happy Clients',
      description: 'A global legacy of trust built through thousands of successful projects.',
      icon: <Users size={40} className="text-primary mb-4" />
    },
    {
      id: '03',
      title: 'Presence in India & UAE',
      description: 'Bringing international design standards and seamless execution to you.',
      icon: <MapPin size={40} className="text-primary mb-4" />
    },
    {
      id: '04',
      title: 'Customized Luxury Designs',
      description: 'Every element is uniquely tailored to match your exclusive status.',
      icon: <Sparkles size={40} className="text-primary mb-4" />
    },
    {
      id: '05',
      title: 'End-to-End Interior Solutions',
      description: 'Complete peace of mind from 3D conceptualization to final site handover.',
      icon: <LayoutDashboard size={40} className="text-primary mb-4" />
    },
    {
      id: '06',
      title: 'Strong Designer Network',
      description: 'Collaborating with top manufacturers to ensure unmatched material quality.',
      icon: <Share2 size={40} className="text-primary mb-4" />
    }
  ];

  return (
    <section className="py-12 md:py-16 bg-gray-50 border-t border-b border-gray-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-10">
            {/* Left Side Content */}
            <div className="lg:w-1/3">
                <h2 className="text-3xl font-bold text-black uppercase mb-4 relative pb-4 before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-[60px] before:h-[3px] before:bg-primary">
                    Why Choose Us
                </h2>
                <div className="text-gray-600 space-y-4 text-[15px] leading-relaxed">
                    <p>Choosing SKF Decor means choosing reliable service, modern designs, and attention to every detail. Our experienced team works closely with you to understand your vision and deliver customized interiors that match your style and needs. We focus on quality, creativity, and timely execution to turn your ideas into beautiful, functional, and long-lasting spaces.</p>
                    <p className="font-semibold text-black italic">"We don’t just deliver products — we deliver complete luxury experiences."</p>
                </div>
            </div>

            {/* Right Side Grid */}
            <div className="lg:w-2/3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                    <div key={index} className="flex p-6 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                        <div className="mr-6 relative">
                            {feature.icon}
                            <span className="absolute -top-3 -left-3 text-5xl font-black text-gray-100 opacity-50 z-0 group-hover:text-red-50 transition-colors duration-300 pointer-events-none">{feature.id}</span>
                        </div>
                        <div className="relative z-10">
                            <h3 className="font-bold text-black text-lg mb-2">{feature.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                        </div>
                    </div>
                ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
