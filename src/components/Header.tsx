import React, { useState, useEffect } from 'react';
import { Menu, X, Home, Users, BookOpen, PhoneCall, Heart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.jpeg';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    document.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { name: 'Home', path: '/', icon: <Home className="w-5 h-5 mr-1" /> },
    { name: 'About', path: '/about', icon: <Users className="w-5 h-5 mr-1" /> },
    { name: 'Programs & Gallery', path: '/programs', icon: <BookOpen className="w-5 h-5 mr-1" /> },
    { name: 'Contact', path: '/contact', icon: <PhoneCall className="w-5 h-5 mr-1" /> },
  ];

  const isHomeHero = location.pathname === '/' && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'py-4'
      } ${!scrolled && !isHomeHero ? 'bg-transparent' : ''}`}
      style={
        isHomeHero
          ? {
              background: 'linear-gradient(180deg, rgba(15,31,53,0.94) 0%, rgba(15,31,53,0.78) 45%, rgba(15,31,53,0.45) 80%, transparent 100%)',
              backdropFilter: 'saturate(1.15) blur(10px)',
              WebkitBackdropFilter: 'saturate(1.15) blur(10px)',
              boxShadow: '0 1px 0 rgba(255,255,255,0.06) inset',
            }
          : undefined
      }
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <div className="flex items-center">
            <img
              src={logo}
              alt="Sabka Shah Yogga Foundation Logo"
              className={`h-12 w-12 md:h-14 md:w-14 rounded-full object-cover ${scrolled ? '' : 'ring-2 ring-white'}`}
            />
          </div>
          <div className="ml-3">
            <h1 className={`text-base md:text-lg font-bold ${scrolled ? 'text-primary' : 'text-white'}`}>
              Sabka Shah <span className={scrolled ? 'text-accent-red' : 'text-accent-yellow'}>Yogga</span>
            </h1>
            <p className={`text-[10px] md:text-xs -mt-1 ${scrolled ? 'text-primary-light' : 'text-white/90'}`}>
              Foundation
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center text-sm font-medium transition-all hover:text-accent-red ${
                location.pathname === item.path
                  ? scrolled ? 'text-primary font-semibold' : 'text-white font-semibold'
                  : scrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              <span>
                {item.icon}
              </span>
              {item.name}
            </Link>
          ))}
          <Link
            to="/about#donate"
            className={`flex items-center text-sm font-medium transition-all ${
              scrolled 
                ? 'bg-accent-yellow hover:bg-accent-yellow/90 text-primary-dark px-4 py-2 rounded-md font-semibold' 
                : 'bg-accent-yellow hover:bg-accent-yellow/90 text-primary-dark px-4 py-2 rounded-md font-semibold'
            }`}
          >
            <Heart className="w-4 h-4 mr-1" />
            Donate Now
          </Link>
        </nav>

        {/* Mobile Navigation Toggle */}
        <button
          onClick={toggleMenu}
          className={`md:hidden focus:outline-none ${scrolled ? 'text-gray-700' : 'text-white'}`}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute w-full bg-white shadow-lg transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-80 py-4' : 'max-h-0 overflow-hidden'
        }`}
      >
        <div className="container mx-auto px-4">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center text-sm font-medium transition-all ${
                  location.pathname === item.path
                    ? 'text-primary font-semibold'
                    : 'text-gray-700'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
            <Link
              to="/about#donate"
              className="flex items-center text-sm font-medium bg-accent-yellow text-primary-dark px-4 py-2 rounded-md font-semibold mt-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <Heart className="w-4 h-4 mr-1" />
              Donate Now
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
