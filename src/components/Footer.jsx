import { Link } from 'react-router-dom';
import { Home, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Home className="h-8 w-8 text-brand-500" />
              <span className="font-bold text-2xl tracking-tight">EliteEstate</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Discover your perfect home with EliteEstate. We provide the most accurate and up-to-date real estate listings to help you find your dream property.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-slate-400 hover:text-brand-500 transition-colors text-sm font-semibold">
                Facebook
              </a>
              <a href="#" className="text-slate-400 hover:text-brand-500 transition-colors text-sm font-semibold">
                Twitter
              </a>
              <a href="#" className="text-slate-400 hover:text-brand-500 transition-colors text-sm font-semibold">
                Instagram
              </a>
              <a href="#" className="text-slate-400 hover:text-brand-500 transition-colors text-sm font-semibold">
                LinkedIn
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-slate-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/listings" className="text-slate-400 hover:text-white transition-colors">Properties</Link></li>
              <li><Link to="/dashboard" className="text-slate-400 hover:text-white transition-colors">Agents</Link></li>
              <li><Link to="#" className="text-slate-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="#" className="text-slate-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Categories</h3>
            <ul className="space-y-3">
              <li><Link to="/listings?type=House" className="text-slate-400 hover:text-white transition-colors">Houses</Link></li>
              <li><Link to="/listings?type=Apartment" className="text-slate-400 hover:text-white transition-colors">Apartments</Link></li>
              <li><Link to="/listings?type=Commercial" className="text-slate-400 hover:text-white transition-colors">Commercial</Link></li>
              <li><Link to="/listings?type=Plot" className="text-slate-400 hover:text-white transition-colors">Plots</Link></li>
              <li><Link to="/listings?type=Villa" className="text-slate-400 hover:text-white transition-colors">Villas</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-brand-500 shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm">123 Real Estate Blvd, Suite 400<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-brand-500 shrink-0" />
                <span className="text-slate-400 text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-brand-500 shrink-0" />
                <span className="text-slate-400 text-sm">hello@eliteestate.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} EliteEstate. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
