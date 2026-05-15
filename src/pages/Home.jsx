import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {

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

  // Custom Leaf Icon for separators
  const LeafIcon = () => (
    <img 
      src="https://via.placeholder.com/24x24?text=Leaf" 
      alt="Leaf" 
      className="inline-block mx-2 w-5 h-5 object-contain opacity-90" 
    />
  );

  return (
    <>

      {/* --- Hero Section --- */}
      <section className="relative min-h-[100svh] flex items-center px-6 md:px-16 pt-24 md:pt-28 pb-10 overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("/images/main.png")',
            backgroundPosition: 'center top',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat'
          }}
        ></div>

        <div className="relative z-10 w-full max-w-5xl pt-20 md:pt-16 text-left reveal reveal-fade">
          <h1 className="text-[2.35rem] sm:text-[3.2rem] md:text-[3.8rem] lg:text-[5rem] font-bold text-white mb-4 md:mb-5 tracking-tight leading-[1.1] md:leading-[1.04] text-left drop-shadow-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Premium Food Products from Origin
          </h1>
          <div className="hidden md:flex flex-wrap items-center justify-start text-[0.95rem] sm:text-[1.2rem] md:text-[32px] text-white mb-6 md:mb-8 font-medium drop-shadow-md gap-2 md:gap-3" style={{ fontFamily: "'Satoshi', sans-serif" }}>
            <span className="font-normal">Authentic Origins</span>
            <img
              src="/images/herologo.png"
              alt="leaf"
              className="w-3 h-3 md:w-5 md:h-5 object-contain"
            />            
            <span className="font-normal">Premium Quality</span>
            <img
              src="/images/herologo.png"
              alt="leaf"
              className="w-3 h-3 md:w-5 md:h-5 object-contain"
            />
            <span className="font-normal">Trusted Globally</span>
          </div>
          <div className="flex flex-col sm:flex-row justify-start gap-3 md:gap-4">
            <Link to="/contact">
              <button className="bg-[#388E3C] hover:bg-green-700 text-white px-8 py-2.5 rounded-2xl text-[18px] font-normal transition-all shadow-sm w-full sm:w-auto" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Contact Us
              </button>
            </Link>
            <Link to="/products">
              <button className="bg-black/40 backdrop-blur-sm text-white px-8 py-2.5 rounded-2xl text-[18px] font-normal hover:bg-black/60 transition-all w-full sm:w-auto" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Explore Products
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* --- About Section --- */}
      <section className="relative pt-10 md:pt-14 pb-24 md:pb-14 px-6 md:px-16 max-w-7xl mx-auto overflow-hidden md:min-h-[84vh] flex items-center">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-14 items-center relative z-10 w-full">
          
          {/* Text Content */}
          <div className="space-y-6 text-left reveal reveal-slide-left lg:pr-8">
            <h2 className="text-[2rem] sm:text-[2.5rem] md:text-[2.8rem] lg:text-[3.5rem] font-semibold text-gray-900 leading-[1.1] md:leading-[1.08] mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>About Anavi Global</h2>
            <p className="leading-[1.7] md:leading-[1.85] text-[15px] md:text-[16px] font-normal max-w-[640px] mx-0" style={{ fontFamily: "'Satoshi', sans-serif", color: "#97918B" }}>
              Anavi Global is a Chennai, India-based company building premium food products sourced directly from their regions of origin. Under our flagship brand Padmavathi, we specialize in supplying premium basmati rice for global markets, focusing on consistent quality, authenticity, and trust through direct sourcing and careful selection.
            </p>
            <p className="leading-[1.7] md:leading-[1.85] text-[15px] md:text-[16px] font-normal max-w-[620px] pb-1 mx-0" style={{ fontFamily: "'Satoshi', sans-serif", color: "#97918B" }}>
              With a strong foundation in sourcing and quality, we are expanding across multiple food categories, including tea and other origin-based offerings, to build trusted products for everyday consumption.
            </p>
            
            {/* Custom Slanted Button */}
            <Link to="/about" className="relative inline-block cursor-pointer group mt-2">
              {/* Slanted part */}
              <div className="absolute inset-y-0 right-0 left-8 bg-[#388E3C] rounded-r-xl -skew-x-[15deg] group-hover:bg-green-700 transition-all duration-300"></div>
              {/* Straight part */}
              <div className="absolute inset-y-0 left-0 w-12 bg-[#388E3C] rounded-l-xl group-hover:bg-green-700 transition-all duration-300"></div>
              
              <button 
                className="relative z-10 text-white px-10 py-4 font-normal text-[17px] md:text-[19px] tracking-widest uppercase transition-colors"
                style={{ fontFamily: "'Poppins', sans-serif", letterSpacing: "-0.03em" }}
              >
                EXPLORE MORE
              </button>
            </Link>
          </div>

          {/* Image Collage */}
          <div className="relative w-full mt-12 md:mt-0 flex flex-col items-center md:items-end scale-100 reveal reveal-slide-right">
             <div className="w-[90%] md:w-[96%] h-[180px] sm:h-[220px] md:h-[280px] lg:h-[300px] rounded-[2rem] overflow-hidden shadow-sm mb-5">
                <img src="/images/about1.png" className="w-full h-full object-cover" alt="Grains with scoop" />
             </div>
             
             <div className="w-[90%] md:w-[96%] h-[240px] sm:h-[300px] md:h-[380px] lg:h-[420px] rounded-[2rem] overflow-hidden shadow-sm">
                <img src="/images/about2.png" className="w-full h-full object-cover" alt="Rice Field" />
             </div>
             
             <div className="absolute bottom-[-30px] sm:bottom-[-60px] md:bottom-[-40px] lg:bottom-[-68px] left-[5%] sm:left-[0%] md:left-[-5%] lg:left-[-12%] w-[160px] sm:w-[240px] md:w-[260px] lg:w-[320px] aspect-square rounded-[2rem] overflow-hidden shadow-xl border-[8px] md:border-[10px] lg:border-[14px] border-white z-10 bg-white">
                <img src="/images/about3.png" className="w-full h-full object-cover" alt="Processing" />
             </div>
          </div>
        </div>
        
      </section>

      {/* --- Alternating Divider Row --- */}
      <section className="w-full px-0 pt-0 pb-3 md:pb-4 -mt-3 md:-mt-4 overflow-hidden">
        <div className="w-full flex flex-nowrap items-center justify-between gap-2 md:gap-3">
          {Array.from({ length: 10 }).map((_, idx) => (
            <img
              key={idx}
              src="/images/about-divider-leaf.svg"
              alt="decorative leaf"
              className={`w-[110px] md:w-[150px] h-auto object-contain shrink-0 ${
                idx % 2 === 0 ? 'rotate-0' : 'rotate-180'
              }`}
            />
          ))}
        </div>
      </section>

      {/* --- Sourcing Section --- */}
      <section className="relative bg-[#F5FAF5] py-14 md:py-16 px-6 md:px-16 flex items-center reveal reveal-slide-up">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-14 items-center w-full">
          
          <div className="space-y-8 lg:pr-10">
            <h2 className="text-[2.2rem] sm:text-[2.8rem] md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-gray-900 leading-tight text-left" style={{ fontFamily: "'Poppins', sans-serif" }}>Sourcing & Origin</h2>
            <p className="text-[#9A9A9A] leading-[1.7] md:leading-[1.85] text-[15px] md:text-[16px] font-normal max-w-2xl mx-0 text-justify" style={{ fontFamily: "'Satoshi', sans-serif" }}>
              We source premium basmati rice directly from trusted mills in the Himalayan foothills, ensuring authentic origin, consistent quality, and full traceability in every batch. We are also expanding into other origin-based food products as part of our growing portfolio.
            </p>
            
            <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl py-3 mx-0">
              <div className="flex flex-col items-center gap-2 sm:gap-4">
                 <img src="/images/sourcelogo1.png" alt="Authentic Origin" className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain" />
                 <span className="text-[12px] sm:text-[15px] md:text-[18px] text-gray-800 font-normal text-center leading-tight" style={{ fontFamily: "'Satoshi', sans-serif" }}>Authentic Origin</span>
              </div>
              <div className="flex flex-col items-center gap-2 sm:gap-4">
                 <img src="/images/sourcelogo2.png" alt="Direct Partnerships" className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain" />
                 <span className="text-[12px] sm:text-[15px] md:text-[18px] text-gray-800 font-normal text-center leading-tight" style={{ fontFamily: "'Satoshi', sans-serif" }}>Direct Partnerships</span>
              </div>
              <div className="flex flex-col items-center gap-2 sm:gap-4">
                 <img src="/images/sourcelogo3.png" alt="Quality Assured" className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain" />
                 <span className="text-[12px] sm:text-[15px] md:text-[18px] text-gray-800 font-normal text-center leading-tight" style={{ fontFamily: "'Satoshi', sans-serif" }}>Quality Assured</span>
              </div>
            </div>

            <div className="flex justify-start">
              <Link to="/products" className="relative inline-block cursor-pointer group mt-2">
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
          </div>

          <div className="w-full h-[300px] sm:h-[400px] md:h-[620px] rounded-2xl overflow-hidden shadow-xl mt-6 md:mt-0">
             <img src="/images/sourcemain.png" className="w-full h-full object-cover" alt="Farmer hands planting" />
          </div>
        </div>
      </section>

      {/* --- Our Processes --- */}
      <section className="pt-20 md:pt-24 pb-32 md:pb-40 px-6 text-center relative overflow-hidden">
        <img
          src="/images/corner-element.svg"
          alt=""
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-[120px] md:w-[180px] lg:w-[220px] h-auto pointer-events-none select-none opacity-90 z-0"
        />
        <img
          src="/images/corner-element.svg"
          alt=""
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-[120px] md:w-[180px] lg:w-[220px] h-auto pointer-events-none select-none opacity-90 -scale-x-100 z-0"
        />

        <div className="w-full max-w-7xl mx-auto relative z-10">
          <h2 className="text-[2.2rem] sm:text-[3rem] md:text-5xl lg:text-6xl font-medium mb-10 md:mb-16 text-gray-900 text-center" style={{ fontFamily: "'Poppins', sans-serif" }}>Our Processes</h2>
          
          <div className="grid grid-cols-2 lg:flex lg:flex-nowrap lg:justify-center items-start gap-4 sm:gap-8 md:gap-10 relative max-w-full lg:max-w-[1200px] mx-auto w-full py-2">
            {[
              { id: 1, label: "Authentic Mills",img: "/images/processlogo1.png" },
              { id: 2, label: "Quality Testing",img: "/images/processlogo2.png" },
              { id: 3, label: "Packaging",img: "/images/processlogo3.png" },
              { id: 4, label: "Delivery",img: "/images/processlogo4.png" }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center gap-4 sm:gap-5 py-5 sm:py-6 w-full lg:w-[280px] reveal reveal-fade" style={{ transitionDelay: `${idx * 0.15}s` }}>
                <div className="w-24 h-24 sm:w-36 sm:h-36 lg:w-44 lg:h-44 flex items-center justify-center">
                  <img src={item.img} 
                  alt={item.label} className="w-20 h-20 sm:w-32 sm:h-32 lg:w-40 lg:h-40 object-contain" />
                </div>
                <p className="font-normal text-gray-900 text-[14px] sm:text-[18px] md:text-[20px] lg:text-[22px] whitespace-nowrap text-center" style={{ fontFamily: "'Poppins', sans-serif", letterSpacing: "-0.03em" }}>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Brand Section --- */}
      <section className="py-10 md:py-12 px-6 bg-[#F6FCF6] relative z-10 flex items-center reveal reveal-scale">
        <div className="max-w-7xl mx-auto flex flex-col items-center w-full">
          
          <div className="flex flex-wrap items-center justify-center mb-10 md:mb-12 gap-2 md:gap-3 w-full">
             <div className="relative flex items-center justify-center min-w-[110px] md:min-w-[140px] h-[60px] md:h-[75px]">
               <svg 
                 className="absolute inset-0 w-full h-full text-[#388E3C]" 
                 preserveAspectRatio="none" 
                 viewBox="0 0 100 100" 
                 fill="currentColor"
               >
                 <path d="M 12 4 L 92 14 C 97 14.5 100 18 100 24 L 100 76 C 100 82 97 85.5 92 86 L 12 96 C 5 96.5 0 91 0 82 L 0 18 C 0 9 5 3.5 12 4 Z" />
               </svg>
               <span className="relative z-10 text-white text-[36px] md:text-[48px] lg:text-[54px] font-bold tracking-tight leading-none pb-1" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                 Our
               </span>
             </div>
             <div className="text-[#1A1A1A] text-[36px] md:text-[48px] lg:text-[54px] font-bold tracking-tight leading-none" style={{ fontFamily: "'Satoshi', sans-serif" }}>
               Brand
             </div>
          </div>

          <div className="w-full max-w-5xl mx-auto">
            <div className="w-full bg-white p-5 sm:p-8 md:p-10 rounded-[2rem] shadow-[0_8px_30px_rgba(0,0,0,0.03)] transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
              <div className="grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-center gap-4 md:gap-6">
                <div className="w-full h-[240px] sm:h-[300px] md:h-[360px] rounded-[2rem] flex items-center justify-center overflow-hidden">
                  <img src="/images/padmavathi.jpeg" className="h-full w-full object-contain" alt="PADMAVATHI BASMATI RICE" />
                </div>
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                  <h3 className="text-[20px] sm:text-2xl md:text-3xl font-semibold text-gray-900 mb-3 uppercase tracking-wide" style={{ fontFamily: "'Poppins', sans-serif", letterSpacing: "-0.02em" }}>
                    PADMAVATHI BASMATI RICE
                  </h3>
                  <p className="text-[15px] sm:text-[17px] text-[#6E6E6E] leading-relaxed mb-5 max-w-md" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                    Premium basmati rice selected for consistency, aroma, and export-grade quality.
                  </p>
                  <Link to="/products" className="text-[#408499] font-light text-[15px] sm:text-[17px] underline decoration-1 underline-offset-4 hover:text-[#2d6171] transition-colors" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    View Varieties
                  </Link>
                </div>
              </div>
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
        <p className="text-gray-800 text-[16px] sm:text-lg md:text-[22px] font-light mb-8 md:mb-10 max-w-2xl text-center" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Expand Your Business Globally with Reliable Rice Supply
        </p>
        <Link to="/contact">
          <button className="bg-[#388E3C] hover:bg-green-700 text-white px-8 py-2.5 rounded-2xl text-[18px] font-normal transition-all shadow-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Contact Us
          </button>
        </Link>
      </section>

    </>
  );
};

export default Home;