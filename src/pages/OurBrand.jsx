import React, { useEffect } from 'react';
import { Package, Layers, Briefcase, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const OurBrand = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="font-['Poppins'] pt-28 md:pt-36">
      {/* --- Main Content Section --- */}
      <section className="px-4 md:px-8 max-w-[1440px] mx-auto mb-20 md:mb-32">
        {/* Heading */}
        <div className="text-left md:text-center space-y-4 mb-12 md:mb-20 reveal reveal-fade">
          <h1 className="text-[32px] md:text-[48px] font-semibold text-gray-900 leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Private Labelling & Packaging Solutions
          </h1>
          <p className="text-lg md:text-xl font-normal" style={{ fontFamily: "'Satoshi', sans-serif", color: "#97918B" }}>
            Build your own rice brand, we handle everything from sourcing to packaging.
          </p>
        </div>

        {/* Feature Box Container */}
        <div className="relative bg-[#E5DACE] rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row min-h-fit lg:min-h-[750px] reveal reveal-scale">
          
          {/* Background Image (Absolute on Desktop, Relative on Mobile) */}
          <div className="lg:absolute lg:inset-0 w-full h-auto lg:h-full z-0 order-2 lg:order-none bg-[#E5DACE] reveal reveal-slide-right" style={{ transitionDelay: '0.3s' }}>
            <img 
              src="/images/our-brand-bags.png" 
              alt="Branded Rice Bags" 
              className="w-full h-auto lg:h-full object-contain lg:object-cover lg:object-right transform hover:scale-[1.02] transition-transform duration-1000" 
            />
          </div>

          {/* Feature Cards Layer */}
          <div className="relative z-10 w-full lg:w-[45%] p-6 md:p-10 lg:p-16 flex flex-col gap-4 order-1 lg:order-none">
            {[
              { 
                icon: (
                  <div className="w-12 h-12 flex items-center justify-center bg-black rounded-xl">
                    <img src="/images/icon-bulk.png" className="w-8 h-8 object-contain invert" alt="Bulk" />
                  </div>
                ), 
                title: "Bulk Packaging", 
                desc: "White PP Bags (25kg / 50kg)", 
                sub: "Ideal for wholesalers & institutional buyers" 
              },
              { 
                icon: <img src="/images/icon-box.png" className="w-12 h-12 object-contain" alt="Box" />, 
                title: "Flexible Orders", 
                desc: "1kg / 5kg / 10kg packs", 
                sub: "Fully customized with your brand identity" 
              },
              { 
                icon: <img src="/images/icon-suitcase.png" className="w-12 h-12 object-contain" alt="Suitcase" />, 
                title: "Flexible Orders", 
                desc: "Low to high volume support", 
                sub: "Built for growing businesses" 
              }
            ].map((card, i) => (
              <div key={i} className="bg-white/60 backdrop-blur-md p-7 md:p-9 rounded-[2rem] space-y-4 flex flex-col justify-center border border-white/40 shadow-sm transition-all duration-300 hover:bg-white/80 reveal reveal-slide-up" style={{ transitionDelay: `${0.2 + i * 0.15}s` }}>
                <div className="mb-1">
                  {card.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="text-[20px] md:text-[23px] font-bold text-gray-900 leading-tight" style={{ fontFamily: "'Satoshi', sans-serif" }}>{card.title}</h3>
                  <p className="text-gray-800 text-[15px] font-normal opacity-90" style={{ fontFamily: "'Satoshi', sans-serif" }}>{card.desc}</p>
                  <p className="text-[14px] font-medium pt-1" style={{ fontFamily: "'Satoshi', sans-serif", color: '#793B00', lineHeight: '1.3' }}>{card.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Connect With Us --- */}
      <section className="py-16 md:py-24 px-6 bg-[#FAFAFA] text-center flex flex-col items-center border-t border-gray-100 overflow-hidden reveal reveal-slide-up">
        <h2 
          className="text-[28px] sm:text-[40px] md:text-[60px] mb-4 md:mb-6 tracking-wide uppercase leading-tight text-center"
          style={{
            fontFamily: '"Porter Sans Block", sans-serif',
            color: '#1A1A1A'
          }}
        >
          Connect With Us
        </h2>
        <p className="text-gray-800 text-[16px] sm:text-lg md:text-[22px] font-light mb-8 md:mb-10 max-w-2xl text-center" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Expand Your Business Globally with Reliable Rice Supply
        </p>
        <Link to="/contact">
          <button className="bg-[#388E3C] hover:bg-green-700 text-white px-8 py-2.5 rounded-2xl text-[18px] font-normal transition-all shadow-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Contact Us
          </button>
        </Link>
      </section>
    </div>
  );
};

export default OurBrand;
