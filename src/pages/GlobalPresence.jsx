import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Factory, Package, Globe, Building2, Briefcase, CheckCircle2, MessageSquare } from 'lucide-react';

const GlobalPresence = () => {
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
    <div className="font-['Poppins'] pt-24 md:pt-28">
      {/* --- Hero Section --- */}
      <section className="relative bg-[#f8fbf8] overflow-hidden">
        {/* Desktop layout (xl+): absolute positioned map */}
        <div className="hidden xl:block relative min-h-[90vh]">
          <div className="absolute top-8 right-8 w-[60%] z-10 flex justify-end pointer-events-none">
            <img
              src="/images/export-hero-world-map.png"
              alt="World Map Export"
              className="w-full h-auto max-h-[75vh] object-contain object-right"
            />
          </div>
          <div className="relative z-20 w-full px-20 h-full flex items-end min-h-[90vh] pb-32">
            <div className="max-w-2xl space-y-8">
              <h1 className="text-[64px] font-bold text-[#37903B] leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Bulk Supply & Export
              </h1>
              <p className="text-gray-600 text-[20px] leading-relaxed font-normal max-w-[650px]" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                We supply premium basmati rice from India, sourced from the Himalayan foothill regions of Punjab and Haryana, ensuring authentic quality and consistency for global markets.
              </p>
            </div>
          </div>
        </div>

        {/* Tablet layout (md → xl): stacked column */}
        <div className="hidden md:flex xl:hidden flex-col items-center pt-8 pb-16 px-12 gap-8 reveal reveal-fade">
          <img
            src="/images/export-hero-world-map.png"
            alt="World Map Export"
            className="w-full max-w-[600px] h-auto object-contain"
          />
          <div className="w-full max-w-2xl space-y-5">
            <h1 className="text-[48px] font-bold text-[#37903B] leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Bulk Supply & Export
            </h1>
            <p className="text-gray-600 text-[17px] leading-relaxed font-normal" style={{ fontFamily: "'Satoshi', sans-serif" }}>
              We supply premium basmati rice from India, sourced from the Himalayan foothill regions of Punjab and Haryana, ensuring authentic quality and consistency for global markets.
            </p>
          </div>
        </div>

        {/* Mobile layout (below md): stacked column */}
        <div className="flex md:hidden flex-col items-start pt-6 pb-12 px-6 gap-6 reveal reveal-fade">
          <img
            src="/images/export-hero-world-map.png"
            alt="World Map Export"
            className="w-full h-auto object-contain max-h-[50vh]"
          />
          <div className="space-y-4">
            <h1 className="text-[32px] sm:text-[40px] font-bold text-[#37903B] leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Bulk Supply & Export
            </h1>
            <p className="text-gray-600 text-[15px] leading-relaxed font-normal" style={{ fontFamily: "'Satoshi', sans-serif" }}>
              We supply premium basmati rice from India, sourced from the Himalayan foothill regions of Punjab and Haryana, ensuring authentic quality and consistency for global markets.
            </p>
          </div>
        </div>
      </section>

      {/* --- Export Capability Section --- */}
      <section className="py-16 md:py-24 bg-[#F8FFF8] text-center px-6 reveal reveal-slide-up">
        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-3xl md:text-[48px] font-semibold text-gray-900" style={{ fontFamily: "'Poppins', sans-serif" }}>Export Capability</h2>
          <p className="text-[16px] md:text-xl leading-relaxed" style={{ fontFamily: "'Satoshi', sans-serif", color: "#97918B" }}>
            As an export-focused supplier, we provide bulk quantities with consistent quality, competitive pricing, and dependable shipment support — ensuring smooth and timely delivery across international markets.
          </p>
          <Link to="/products" className="relative inline-block cursor-pointer group">
            {/* Slanted part */}
            <div className="absolute inset-y-0 right-0 left-8 bg-[#388E3C] rounded-r-xl -skew-x-[15deg] group-hover:bg-green-700 transition-all duration-300"></div>
            {/* Straight part */}
            <div className="absolute inset-y-0 left-0 w-12 bg-[#388E3C] rounded-l-xl group-hover:bg-green-700 transition-all duration-300"></div>

            <button
              className="relative z-10 text-white px-10 py-4 font-normal text-[17px] md:text-[19px] tracking-widest uppercase transition-colors"
              style={{ fontFamily: "'Poppins', sans-serif", letterSpacing: "-0.03em" }}
            >
              EXPLORE OUR PRODUCTS
            </button>
          </Link>
        </div>
      </section>

      {/* --- What We Offer Section --- */}
      <section className="py-20 md:py-32 px-6 md:px-16 max-w-7xl mx-auto">
        <h2 className="text-center text-3xl md:text-[48px] font-semibold text-gray-900 mb-16 md:mb-24 reveal reveal-fade" style={{ fontFamily: "'Poppins', sans-serif" }}>What We Offer</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {[
            { icon: "/images/Factory-Building-1--Streamline-Ultimate.png", title: <>Reliable sourcing from <br className="hidden md:block" /> trusted mills in North India</> },
            { icon: "/images/Bag--Streamline-Ionic-Filled (1).png", title: <>Packaging options: <br className="hidden md:block" /> 25kg / 50kg bags</> },
            { icon: "/images/Network-Users--Streamline-Ultimate.png", title: <>Responsive communication <br className="hidden md:block" /> and export support</> }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-6 reveal reveal-slide-up" style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="w-20 h-20 bg-[#37903B] p-5 rounded-full flex items-center justify-center shadow-lg">
                <img src={item.icon} alt="" className="w-full h-full object-contain brightness-0 invert" />
              </div>
              <p className="text-xl md:text-[22px] font-normal text-gray-800 leading-tight px-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
                {item.title}
              </p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mt-16 md:mt-24 max-w-4xl mx-auto">
          {[
            { icon: "/images/Shipment--Streamline-Ultimate.png", title: <>Consistent quality <br className="hidden md:block" /> across shipments</> },
            { icon: "/images/Bag-Suitcase-1--Streamline-Core (1).png", title: <>Private labeling and <br className="hidden md:block" /> custom branding available</> }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-6 reveal reveal-slide-up" style={{ transitionDelay: `${(i + 3) * 0.15}s` }}>
              <div className="w-20 h-20 bg-[#37903B] p-5 rounded-full flex items-center justify-center shadow-lg">
                <img src={item.icon} alt="" className="w-full h-full object-contain brightness-0 invert" />
              </div>
              <p className="text-xl md:text-[22px] font-normal text-gray-800 leading-tight px-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* --- MOQ & Pricing Section --- */}
      <section className="py-20 md:py-24 bg-[#F8FFF8] px-6 reveal reveal-fade">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-[48px] font-bold text-gray-900 mb-12 md:mb-16" style={{ fontFamily: "'Poppins', sans-serif" }}>MOQ & Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 md:p-14 rounded-2xl shadow-sm border border-green-50 flex flex-col items-start md:items-center justify-center space-y-4 reveal reveal-scale">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800">Minimum Order Quantity (MOQ):</h3>
              <p className="text-2xl md:text-3xl font-black text-[#005a32]">1 x 20FT Container</p>
            </div>
            <div className="bg-white p-10 md:p-14 rounded-2xl shadow-sm border border-green-50 flex flex-col items-start md:items-center justify-center space-y-4 reveal reveal-scale" style={{ transitionDelay: '0.2s' }}>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800">Pricing:</h3>
              <p className="text-lg md:text-xl font-bold text-gray-700 leading-relaxed italic">
                Competitive FOB pricing offered based on specifications, packaging, and destination
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Connect With Us --- */}
      <section className="py-16 md:py-24 px-6 bg-[#FAFAFA] text-center flex flex-col items-center border-t border-gray-100 overflow-hidden reveal reveal-slide-up">
        <h2
          className="text-[28px] sm:text-[40px] md:text-[50px] lg:text-[60px] mb-4 md:mb-6 tracking-wide uppercase leading-tight text-center"
          style={{
            fontFamily: '"Porter Sans Block", sans-serif',
            color: '#1A1A1A'
          }}
        >
          Connect With Us
        </h2>
        <p className="text-gray-800 text-[16px] sm:text-lg md:text-[22px] font-light mb-8 md:mb-10 max-w-2xl text-left md:text-center" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 300 }}>
          Contact us to receive specifications, lab reports, <br className="hidden md:block" /> and a customized FOB quotation based on your requirement.
        </p>
        <Link to="/contact">
          <button className="bg-[#388E3C] hover:bg-green-700 text-white px-8 py-2.5 rounded-2xl text-[18px] font-normal transition-all shadow-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Contact Us
          </button>
        </Link>
      </section>

      {/* --- Quality & Documentation Section --- */}
      <section className="py-16 md:py-32 px-6 md:px-16 max-w-7xl mx-auto reveal reveal-slide-up">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500 reveal reveal-slide-left">
            <img src="/images/about-quality-actual.png" alt="Quality Control" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-8 lg:space-y-10 reveal reveal-slide-right">
            <h2 className="text-3xl md:text-[48px] font-semibold text-gray-900 leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Quality & Documentation
            </h2>
            <ul className="space-y-6 md:space-y-8">
              {[
                "Our basmati rice is sourced from trusted mills in the Himalayan foothill regions of Punjab and Haryana, ensuring consistent export-grade quality.",
                "Our partner mills follow international standards such as ISO, HACCP, and Halal, where applicable.",
                "Lab test reports and detailed specifications are available upon request."
              ].map((text, i) => (
                <li key={i} className="flex gap-4 items-start group reveal reveal-fade" style={{ transitionDelay: `${i * 0.1}s` }}>
                  <div className="w-8 h-8 shrink-0 mt-1">
                    <img src="/images/icon-rice-1.png" className="w-full h-full object-contain opacity-80 group-hover:opacity-100 transition-opacity" alt="" />
                  </div>
                  <p className="text-[16px] md:text-xl leading-relaxed" style={{ fontFamily: "'Satoshi', sans-serif", color: "#97918B" }}>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GlobalPresence;
