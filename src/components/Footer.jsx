import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="relative bg-[#8bb589] text-white py-20 max-xl:pt-[180px] max-md:pb-10 min-[768px]:max-[1280px]:pb-[400px] overflow-hidden">
      {/* Left Curve Shape */}
      <div className="absolute -top-[260px] -left-[5px] w-[500px] h-[500px] max-xl:-top-[125px] max-xl:left-1/2 max-xl:-translate-x-1/2 max-xl:w-[250px] max-xl:h-[250px] bg-[#F5FAF5] rounded-full flex items-center justify-center z-10">
        <Link to="/" className="mt-[260px] max-xl:mt-[140px] block cursor-pointer"> {/* Keeps the logo centered in the visible part */}
          <img
            src="/images/logo.png"
            alt="logo"
            className="h-90 xl:h-100 max-xl:h-auto max-xl:w-[180px] w-auto object-contain"
          />
        </Link>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 xl:px-12 flex justify-center xl:justify-end items-center min-h-[50px] max-xl:mt-4">
        <div className="w-full xl:w-auto flex flex-col md:flex-row justify-center xl:justify-start items-center md:items-start gap-10 md:gap-24 xl:gap-20">
          {/* Links */}
          <div className="flex flex-col gap-4 text-[24px] max-xl:text-[20px] font-normal text-center md:text-left" style={{ fontFamily: "'Poppins', sans-serif" }}>
            <Link to="/about" className="hover:text-green-900 transition-colors">About Us</Link>
            <Link to="/products" className="hover:text-green-900 transition-colors">Products</Link>
            <Link to="/global-presence" className="hover:text-green-900 transition-colors">Export Ready</Link>
            <Link to="/contact" className="hover:text-green-900 transition-colors">Contact</Link>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4 text-[24px] max-xl:text-[20px] font-normal text-center md:text-left" style={{ fontFamily: "'Poppins', sans-serif" }}>
            <div className="flex flex-col gap-1">
              <a href="tel:+919884713232" className="hover:text-green-700 transition-colors">+91 98847 13232</a>
              <a href="tel:+919841613232" className="text-[18px] opacity-80 hover:text-green-700 hover:opacity-100 transition-all">+91 98416 13232 (Alternate)</a>
            </div>
            <a href="mailto:info@anaviglobal.com" className="hover:text-green-700 transition-colors">info@anaviglobal.com</a>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Spencer+Plaza+Chennai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-green-700 transition-colors"
            >
              Spencer Plaza, Chennai, India
            </a>

            <div className="mt-2">
              <p className="text-[18px] mb-3 opacity-80">Follow Us</p>
              <div className="flex justify-center md:justify-start gap-4 max-xl:gap-6">
                <a href="https://www.instagram.com/anaviglobal?igsh=MW5rZWp2M2ZkNHBoMg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="cursor-pointer hover:scale-110 hover:text-green-900 transition-all">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="https://www.linkedin.com/in/anavi-global-95a461403?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer" className="cursor-pointer hover:scale-110 hover:text-green-900 transition-all">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom line + copyright */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 xl:px-12 mt-10 flex max-xl:justify-center items-center gap-4 text-[13px] opacity-90 text-left max-xl:text-center" style={{ fontFamily: "'Poppins', sans-serif" }}>
        <span className="shrink-0">Copyright © {new Date().getFullYear()} Anavi Global. All Rights Reserved.</span>
        <div
          className="flex-grow h-[1px] max-xl:hidden"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.5) 60%, transparent 40%)',
            backgroundSize: '24px 1px',
            backgroundRepeat: 'repeat-x',
            backgroundPosition: 'bottom'
          }}
        ></div>
      </div>
    </footer>
  );
};

export default Footer;