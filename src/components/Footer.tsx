import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpeg';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-dark text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Organization Info */}
          <div>
            <div className="flex items-center mb-4">
              <img
                src={logo}
                alt="Sabka Shah Yogga Foundation Logo"
                className="h-16 w-16 rounded-full object-cover mr-3"
              />
              <div>
                <h3 className="text-xl font-bold text-white">
                  Sabka Shah <span className="text-accent-yellow">Yogga</span>
                </h3>
                <p className="text-xs text-gray-300">Foundation</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 text-sm">
              Dedicated to student awareness, environmental conservation through plantation, 
              and providing free medical camps to underserved communities in Uttar Pradesh.
            </p>
            <div className="space-y-2">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-accent-yellow mr-2 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-300">
                  City Dibai, Anupshahr to Jahangirabad Road,<br />
                  Shikarpur, Uttar Pradesh
                </p>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 text-accent-yellow mr-2 flex-shrink-0" />
                <p className="text-sm text-gray-300">9069827618 / 9870738973</p>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 text-accent-yellow mr-2 flex-shrink-0" />
                <a href="mailto:info@sabkashahyoggafoundation.org" className="text-sm text-gray-300 hover:text-accent-yellow transition-colors">
                  info@sabkashahyoggafoundation.org
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-accent-yellow">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-accent-yellow transition-colors text-sm">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-accent-yellow transition-colors text-sm">About Us</Link>
              </li>
              <li>
                <Link to="/programs" className="text-gray-300 hover:text-accent-yellow transition-colors text-sm">Our Programs</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-accent-yellow transition-colors text-sm">Contact Us</Link>
              </li>
              <li>
                <Link to="/programs#students" className="text-gray-300 hover:text-accent-yellow transition-colors text-sm">Student Awareness</Link>
              </li>
              <li>
                <Link to="/programs#plantation" className="text-gray-300 hover:text-accent-yellow transition-colors text-sm">Plantation</Link>
              </li>
              <li>
                <Link to="/programs#medical" className="text-gray-300 hover:text-accent-yellow transition-colors text-sm">Free Medical Camp</Link>
              </li>
            </ul>
          </div>

          {/* Our Mission */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-accent-yellow">Our Mission</h3>
            <p className="text-gray-300 text-sm mb-4">
              To empower communities through education, environmental conservation, 
              and accessible healthcare services, creating a sustainable and healthy future 
              for all in Uttar Pradesh.
            </p>
            <div className="mt-4">
              <h4 className="text-sm font-medium text-accent-yellow mb-2">Our Focus Areas</h4>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>• Student Awareness Programs</li>
                <li>• Environmental Plantation</li>
                <li>• Free Medical Camps</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-primary mt-8 pt-6">
          <p className="text-xs text-center text-gray-400">
            © {new Date().getFullYear()} Sabka Shah Yogga Foundation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
