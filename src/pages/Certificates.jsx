import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Certificates = () => {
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

  const certificates = [
    { id: 1, title: 'UDYAM REGISTRATION', img: '/images/cert-udyam.png' },
    { id: 2, title: 'RCMC Certificate', img: '/images/cert-rcmc.png' },
    { id: 3, title: 'IEC', img: '/images/cert-iec.png' },
    { id: 4, title: 'GST REGISTRATION', img: '/images/cert-gst.png' }
  ];

  const logos = [
    { id: 1, img: '/images/logo-apeda.png', alt: 'APEDA' },
    { id: 2, img: '/images/logo-iec.png', alt: 'IEC' },
    { id: 3, img: '/images/logo-gst.png', alt: 'GST' }
  ];

  return (
    <div className="bg-white font-poppins">
      {/* --- Hero Section --- */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-24 px-6 text-center max-w-7xl mx-auto reveal reveal-slide-up">
        <div className="flex flex-wrap items-center justify-center mb-6 gap-2 md:gap-3">
          <div className="relative flex items-center justify-center min-w-[170px] h-[58px] md:min-w-[360px] md:h-[90px]">
            <svg
              className="absolute inset-0 w-full h-full text-[#388E3C]"
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
              fill="currentColor"
            >
              <path d="M 12 4 L 92 14 C 97 14.5 100 18 100 24 L 100 76 C 100 82 97 85.5 92 86 L 12 96 C 5 96.5 0 91 0 82 L 0 18 C 0 9 5 3.5 12 4 Z" />
            </svg>
            <span className="relative z-10 text-white text-[24px] sm:text-[32px] md:text-[48px] lg:text-[54px] font-bold tracking-tight leading-none pb-1" style={{ fontFamily: "'Satoshi', sans-serif" }}>
              Certificates
            </span>
          </div>
          <div className="text-[#1A1A1A] text-[24px] sm:text-[32px] md:text-[48px] lg:text-[54px] font-bold tracking-tight leading-tight text-center" style={{ fontFamily: "'Satoshi', sans-serif" }}>
            & Compliance
          </div>
        </div>
        <p className="text-[#666666] text-[15px] md:text-[18px] max-w-3xl mx-0 md:mx-auto leading-relaxed font-light text-left md:text-center" style={{ fontFamily: "'Poppins', sans-serif" }}>
          We are a registered exporter of basmati rice from India, complying with applicable food safety and international trade regulations.
        </p>
      </section>

      {/* --- Certificates Grid --- */}
      <section className="pb-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16 lg:gap-20">
          {certificates.map((cert, idx) => (
            <div 
              key={cert.id} 
              className={`flex flex-col items-center group reveal reveal-fade ${idx === 3 ? 'lg:col-start-2' : ''}`} 
              style={{ transitionDelay: `${idx * 0.15}s` }}
            >
              <div className="flex-grow flex items-center justify-center w-full min-h-[300px] md:min-h-[400px]">
                <div className={`transition-all duration-500 overflow-hidden ${idx === 1 ? 'w-full aspect-[16/11]' : 'w-full aspect-[3/4]'}`}>
                  <img 
                    src={cert.img} 
                    alt={cert.title} 
                    className="w-full h-full object-contain grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>
              <h3 className="mt-6 text-[15px] md:text-[17px] font-bold text-gray-900 uppercase tracking-wide text-center">{cert.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* --- Certifications & Registrations Logo Section --- */}
      <section className="pt-10 md:pt-16 pb-20 md:pb-32 px-4 md:px-6 bg-[#F6FAF6] reveal reveal-scale">
        <div className="max-w-[1400px] mx-auto flex flex-col items-center">
          {/* Arched Heading using SVG textPath */}
          <div className="relative w-full max-w-[1000px] h-[70px] sm:h-[120px] md:h-[180px] mb-8 md:mb-20 overflow-hidden sm:overflow-visible">
            <svg viewBox="0 0 1000 200" className="w-full h-full overflow-hidden sm:overflow-visible scale-110 sm:scale-100 origin-center">
              <path 
                id="textCurve" 
                d="M 50,180 Q 500,20 950,180" 
                fill="none" 
              />
              <text className="font-bold fill-gray-900 tracking-tight font-['Poppins']">
                <textPath 
                  xlinkHref="#textCurve" 
                  startOffset="50%" 
                  textAnchor="middle"
                  className="text-[46px] sm:text-[50px] md:text-[54px]"
                >
                  Certifications & Registrations
                </textPath>
              </text>
            </svg>
          </div>
          
          <div className="grid grid-cols-3 items-center justify-items-center gap-4 sm:gap-8 md:gap-12 lg:gap-16 w-full max-w-5xl mx-auto px-2 md:px-6 mt-10 md:mt-0">
            {logos.map((logo, idx) => (
              <div
                key={logo.id}
                className="flex h-24 sm:h-28 md:h-36 lg:h-40 w-full max-w-[220px] items-center justify-center transition-all duration-700 reveal reveal-fade"
                style={{ transitionDelay: `${idx * 0.1}s` }}
              >
                <img
                  src={logo.img}
                  alt={logo.alt}
                  className="max-h-full max-w-full w-auto object-contain hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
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

export default Certificates;
