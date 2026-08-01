import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import Logo from '../common/Logo';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-8 border-t border-gray-800 noise relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2">
              <Logo variant="light" showTagline={true} />
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mt-2 font-medium">
              WORK. CONNECT. GROW. Co-Working Spaces. Elevated. Premium workspace solutions designed to inspire productivity, collaboration, and scaling success.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-primary-600 hover:text-white flex items-center justify-center transition-all">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-primary-600 hover:text-white flex items-center justify-center transition-all">
                <Twitter size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-primary-600 hover:text-white flex items-center justify-center transition-all">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-primary-600 hover:text-white flex items-center justify-center transition-all">
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link to="/workspaces" className="hover:text-primary-500 transition-colors">Browse Workspaces</Link></li>
              <li><Link to="/pricing" className="hover:text-primary-500 transition-colors">Pricing Plans</Link></li>
              <li><Link to="/about" className="hover:text-primary-500 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary-500 transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Categories</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link to="/workspaces?category=PRIVATE_CABIN" className="hover:text-primary-500 transition-colors">Private Cabins</Link></li>
              <li><Link to="/workspaces?category=CONFERENCE_HALL" className="hover:text-primary-500 transition-colors">Conference Rooms</Link></li>
              <li><Link to="/workspaces?category=OPEN_DESK" className="hover:text-primary-500 transition-colors">Open Desks</Link></li>
              <li><Link to="/workspaces?category=PREMIUM_LOUNGE" className="hover:text-primary-500 transition-colors">VIP Lounges</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact Us</h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-500 shrink-0 mt-0.5" />
                <span>101, BKC Corporate Towers, G Block, BKC, Mumbai, Maharashtra 400051</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary-500 shrink-0" />
                <span>+91 99999 99999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary-500 shrink-0" />
                <span>contact@alphaspacex.com</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-800 my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2026 Alpha SpaceX. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-primary-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary-500 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
