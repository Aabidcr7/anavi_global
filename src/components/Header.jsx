import React, { useState } from 'react';
import { Menu, ChevronDown, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-3 sm:px-6 md:px-10 py-3 md:py-4 flex justify-center">
      <nav className="w-full max-w-7xl min-h-14 md:h-20 bg-gradient-to-r from-white/20 via-white/10 to-white/20 backdrop-blur-xl rounded-2xl px-4 sm:px-6 md:px-10 shadow-[0_8px_32px_rgba(31,38,135,0.18)] border border-white/30 flex items-center justify-between gap-3">
        
        {/* Logo */}
        <Link to="/" className="flex items-center cursor-pointer">
          <img
            src="/images/logo.png"
            alt="logo"
            className="h-20 sm:h-24 md:h-28 lg:h-40 w-auto object-contain"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden xl:flex items-center gap-8 lg:gap-10 text-gray-900 font-normal text-[18px]" style={{ fontFamily: "'Poppins', sans-serif" }}>
          <Link to="/" className="hover:text-green-800 transition-colors">Home</Link>
          <div className="relative group">
            <div className="flex items-center gap-1.5 cursor-pointer hover:text-green-800 transition-colors py-2">
              Business <ChevronDown size={18} className="group-hover:rotate-180 transition-transform duration-300" />
            </div>
            {/* Dropdown Menu */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-64 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 overflow-hidden py-3">
              <Link to="/products" className="block px-6 py-3 text-gray-700 hover:bg-green-50 hover:text-green-800 transition-colors font-medium text-[15px] text-left">Our Products</Link>
              {/* Our Brand page — uncomment to show in nav again
              <Link to="/our-brand" className="block px-6 py-3 text-gray-700 hover:bg-green-50 hover:text-green-800 transition-colors font-medium text-[15px] text-left">Our Brand</Link>
              */}
              <Link to="/certificates" className="block px-6 py-3 text-gray-700 hover:bg-green-50 hover:text-green-800 transition-colors font-medium text-[15px] text-left">Certificates & Compliance</Link>
            </div>
          </div>
          <Link to="/about" className="hover:text-green-800 transition-colors">About Us</Link>
          <Link to="/global-presence" className="hover:text-green-800 transition-colors">Export Ready</Link>
          
          <Link to="/contact" className="ml-4 bg-[#388E3C] hover:bg-green-700 text-white px-8 py-2.5 rounded-2xl text-[18px] font-normal transition-all shadow-sm whitespace-nowrap">
            Contact Us
          </Link>
        </div>

        {/* Hamburger Icon */}
        <button className="xl:hidden text-gray-800 p-2" onClick={() => setIsMenuOpen(true)}>
          <Menu size={28} />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`xl:hidden fixed inset-0 bg-white z-[100] flex flex-col p-6 overflow-y-auto transition-all duration-500 ease-in-out ${isMenuOpen ? 'opacity-100 visible translate-x-0' : 'opacity-0 invisible translate-x-full'}`}>
        <div className="flex justify-between items-center mb-8">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>
            <img src="/images/logo.png" alt="logo" className="h-20 w-auto object-contain" />
          </Link>
          <button onClick={() => setIsMenuOpen(false)} className="p-2 text-gray-900 bg-gray-100 rounded-full">
            <X size={24} />
          </button>
        </div>
        
        <div className="flex flex-col gap-6 text-[18px] font-light text-gray-900 uppercase tracking-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-green-700 transition-colors">Home</Link>
          
          <div className="border-t border-gray-100 pt-6 flex flex-col gap-5">
            <span className="text-[14px] text-gray-400 font-bold tracking-widest uppercase mb-1">Business</span>
            <Link to="/products" onClick={() => setIsMenuOpen(false)} className="hover:text-green-700 transition-colors">Our Products</Link>
            {/* Our Brand page — uncomment to show in nav again
            <Link to="/our-brand" onClick={() => setIsMenuOpen(false)} className="hover:text-green-700 transition-colors">Our Brand</Link>
            */}
            <Link to="/certificates" onClick={() => setIsMenuOpen(false)} className="hover:text-green-700 transition-colors">Certificates & Compliance</Link>
          </div>

          <Link to="/about" onClick={() => setIsMenuOpen(false)} className="border-t border-gray-100 pt-6 hover:text-green-700 transition-colors">About Us</Link>
          <Link to="/global-presence" onClick={() => setIsMenuOpen(false)} className="border-t border-gray-100 pt-6 hover:text-green-700 transition-colors">Export Ready</Link>
        </div>

        <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="w-full mt-8 bg-[#4CAF50] text-center text-white py-4 rounded-2xl text-[18px] font-bold shadow-lg shadow-green-900/20 active:scale-95 transition-all">
          Contact Us
        </Link>
      </div>
    </header>
  );
};

export default Header;
