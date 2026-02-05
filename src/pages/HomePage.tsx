import React from 'react';
import HeroSection from '../components/HeroSection';
import WhatWeDo from '../components/WhatWeDo';
import StatsSection from '../components/StatsSection';
import MissionSection from '../components/MissionSection';
import TestimonialSection from '../components/TestimonialSection';
import NewsSection from '../components/NewsSection';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <main>
      <HeroSection />
      
      <WhatWeDo />
      
      <div className="text-center py-8 bg-white">
        <Link 
          to="/programs" 
          className="inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-medium py-3 px-6 rounded-md transition-all"
        >
          View All Programs
        </Link>
      </div>
      
      <StatsSection />
      
      <MissionSection />

      <NewsSection />
      
      <TestimonialSection />
      
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-6">Join Us in Making a Difference</h2>
            <p className="text-white/90 mb-8">
              Whether you want to volunteer, donate, or collaborate, there are many ways to 
              support our mission and help create a better future for communities in Uttar Pradesh.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center justify-center bg-accent-yellow hover:bg-accent-yellow/90 text-primary-dark font-medium py-3 px-8 rounded-md transition-all"
            >
              Get Involved Today
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
