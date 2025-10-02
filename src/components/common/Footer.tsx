import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-dark text-white mt-auto">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Ministry Info */}
          <div className="md:col-span-2">
            <div className="flex items-start space-x-4 mb-4">
              <img
                src="https://nesetu.mdoner.gov.in/vikassetu/public/images/logo.png"
                alt="MDoNER Logo"
                className="h-16 w-16 object-contain"
              />
              <div>
                <h3 className="text-lg font-bold mb-2">Ministry of Development of North Eastern Region</h3>
                <p className="text-gray-300 text-sm">Government of India</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              DPR Quality Assessment System for streamlining project evaluation and approval process across North Eastern states.
            </p>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Important Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white text-sm transition-colors flex items-center">
                  About MDoNER
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-gray-300 hover:text-white text-sm transition-colors flex items-center">
                  Guidelines & FAQs
                </Link>
              </li>
              <li>
                <a
                  href="https://mdoner.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white text-sm transition-colors flex items-center"
                >
                  Official Website <ExternalLink className="h-3 w-3 ml-1" />
                </a>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white text-sm transition-colors flex items-center">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Details</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-gray-400" />
                <span className="text-gray-300">
                  Vigyan Bhawan Annexe, Maulana Azad Road, New Delhi - 110011
                </span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Phone className="h-4 w-4 flex-shrink-0 text-gray-400" />
                <a href="tel:+911123092121" className="text-gray-300 hover:text-white transition-colors">
                  +91-11-23092121
                </a>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Mail className="h-4 w-4 flex-shrink-0 text-gray-400" />
                <a href="mailto:info@mdoner.gov.in" className="text-gray-300 hover:text-white transition-colors">
                  info@mdoner.gov.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p className="text-gray-400 text-xs">
              © {new Date().getFullYear()} Ministry of Development of North Eastern Region, Government of India. All rights reserved.
            </p>
            <div className="flex space-x-4 text-xs text-gray-400">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <span>|</span>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <span>|</span>
              <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
