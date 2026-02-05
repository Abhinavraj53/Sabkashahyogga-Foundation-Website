import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import studentAwareness from '../assets/StudentAwarness.jpeg';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ 
          backgroundImage: `url(${studentAwareness})`,
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary-dark/80"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 animate-fade-in">
            <span className="text-accent-yellow">Empowering</span> Communities,
            <br />Through <span className="text-accent-yellow">Education</span> & <span className="text-accent-red">Care</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 animate-fade-in-delay">
            Sabka Shah Yogga Foundation is dedicated to student awareness, 
            environmental conservation through plantation, and providing free medical camps 
            to underserved communities in Uttar Pradesh.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-delay-2">
            <Link
              to="/programs"
              className="bg-accent-yellow hover:bg-accent-yellow/90 text-primary-dark font-medium py-3 px-6 rounded-md transition-all flex items-center justify-center sm:justify-start group"
            >
              Explore Our Programs
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="bg-transparent hover:bg-white/10 border border-white text-white font-medium py-3 px-6 rounded-md transition-all flex items-center justify-center sm:justify-start"
            >
              Get Involved
            </Link>
          </div>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
        <span className="text-white text-sm mb-2">Scroll to discover</span>
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full animate-scroll-down mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
