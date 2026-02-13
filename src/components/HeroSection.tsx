import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import studentAwareness from '../assets/StudentAwarness.jpeg';
import plantation from '../assets/Plantation.jpeg';
import medicalCamp from '../assets/freemedicalcamp1.jpeg';

const slides = [
  {
    image: studentAwareness,
    title: (
      <>
        <span className="text-accent-yellow">Empowering</span> Communities,
        <br />Through <span className="text-accent-yellow">Education</span> & <span className="text-accent-red">Care</span>
      </>
    ),
    description: 'Sabka Shah Yogga Foundation is dedicated to student awareness, environmental conservation through plantation, and providing free medical camps to underserved communities in Uttar Pradesh.',
  },
  {
    image: plantation,
    title: (
      <>
        <span className="text-accent-yellow">Green</span> Tomorrow,
        <br />One <span className="text-accent-yellow">Tree</span> at a <span className="text-accent-red">Time</span>
      </>
    ),
    description: 'Join our plantation drives and environmental conservation initiatives. Together we create a healthier, greener future for communities across Uttar Pradesh.',
  },
  {
    image: medicalCamp,
    title: (
      <>
        <span className="text-accent-yellow">Healthcare</span> for All,
        <br />Free <span className="text-accent-yellow">Medical</span> <span className="text-accent-red">Camps</span>
      </>
    ),
    description: 'We conduct free medical camps to ensure quality healthcare reaches the underserved. Your support helps us bring doctors and care to those who need it most.',
  },
];

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Carousel background images - image visible, especially on right */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center z-0 transition-opacity duration-700 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundPosition: 'center',
          }}
        />
      ))}

      {/* Left-side gradient overlay: dark left → transparent right for text readability */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'linear-gradient(105deg, rgba(15,31,53,0.94) 0%, rgba(30,58,95,0.88) 28%, rgba(30,58,95,0.5) 50%, rgba(15,31,53,0.25) 72%, transparent 100%)',
        }}
      />

      {/* Soft blur strip behind text area (left side) - adds depth */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[min(100%,520px)] z-[2] pointer-events-none"
        style={{
          backdropFilter: 'blur(2px)',
          WebkitBackdropFilter: 'blur(2px)',
          maskImage: 'linear-gradient(to right, black 70%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, black 70%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl text-white">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`transition-all duration-500 ${
                index === currentSlide
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 absolute inset-0 pointer-events-none translate-y-4'
              }`}
            >
              <h1
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 hero-headline"
                style={{
                  textShadow: '0 2px 8px rgba(0,0,0,0.5), 0 4px 20px rgba(0,0,0,0.4)',
                }}
              >
                {slide.title}
              </h1>
              <p
                className="text-lg md:text-xl text-gray-100 mb-8 hero-description"
                style={{
                  textShadow: '0 1px 4px rgba(0,0,0,0.6), 0 2px 12px rgba(0,0,0,0.5)',
                }}
              >
                {slide.description}
              </p>
            </div>
          ))}
          <div
            className="flex flex-col sm:flex-row gap-4 mt-4"
            style={{ textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}
          >
            <Link
              to="/about#donate"
              className="bg-accent-red hover:bg-accent-red/90 text-white font-semibold py-3 px-6 rounded-md transition-all flex items-center justify-center sm:justify-start group shadow-lg shadow-black/30"
            >
              Donate Now
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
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

      {/* Carousel controls */}
      <button
        onClick={goPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center text-white transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={goNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center text-white transition-all"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots indicator */}
      <div
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex gap-2"
        style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.4))' }}
      >
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              index === currentSlide ? 'bg-accent-yellow w-8' : 'bg-white/70 hover:bg-white/90'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-20"
        style={{ textShadow: '0 1px 6px rgba(0,0,0,0.7)' }}
      >
        <span className="text-white text-sm mb-2">Scroll to discover</span>
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
          <div className="w-1 h-3 bg-white rounded-full animate-scroll-down mt-2" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
