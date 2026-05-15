import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const Products = () => {
  const [activeTab, setActiveTab] = useState('BASMATI RICE');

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
  }, [activeTab]); // Re-observe when activeTab changes

  const tabs = [
    'BASMATI RICE',
    'NON-BASMATI RICE',
    'SPECIFICATIONS'
  ];

  const getProductsForTab = () => {
    if (activeTab === 'NON-BASMATI RICE') {
      return [
        { name: 'SEERAGA SAMBA (Kaima and Govind Bhog) RICE', img: '/images/prod-non-basmati.png' },
        { name: 'IR64 LONG GRAIN RICE', img: '/images/ir64.jpeg' }
      ];
    }
    if (activeTab === 'SPECIFICATIONS') {
      return [];
    }
    return [
      { name: '1121 CREAM SELLA', img: '/images/prod-1121-cream-sella.png' },
      { name: '1509 CREAM SELLA', img: '/images/prod-1509-cream-sella.png' },
      { name: '1121 RAW BASMATI RICE', img: '/images/prod-1121-raw.png' },
      { name: '1121 STEAM BASMATI RICE', img: '/images/prod-1121-steam.png' },
      { name: '1509 GOLDEN SELLA', img: '/images/prod-1509-golden-sella.png' },
      { name: '1121 GOLDEN SELLA', img: '/images/prod-1121-golden-sella.png' },
      { name: '1509 STEAM BASMATI RICE', img: '/images/prod-1509-steam.png' },
      { name: '1401 STEAM BASMATI RICE', img: '/images/prod-1401-steam.png' },
    ];
  };

  const displayedProducts = getProductsForTab();

  return (
    <div className="font-['Poppins']">
      {/* --- Hero Section --- */}
      <section className="relative min-h-[75svh] md:min-h-[80svh] lg:min-h-[100svh] flex items-center px-6 md:px-16 pt-24 md:pt-28 overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("/images/hero-products.png")',
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat'
          }}
        >
        </div>

        <div className="relative z-10 w-full max-w-5xl pt-10 md:pt-16 reveal reveal-fade">
          <h1 className="font-['Poppins'] font-bold text-[40px] sm:text-[50px] md:text-[60px] lg:text-[80px] text-[#117822] tracking-tight leading-tight text-left drop-shadow-sm">
            Explore our Business
          </h1>
        </div>

        {/* Scroll down chevron */}
        <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-10 h-10 md:w-[54px] md:h-[54px] text-[#117822]" strokeWidth={2.5} />
        </div>
      </section>

      {/* --- Main Products Section --- */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          
          {/* Title */}
          <div className="flex flex-wrap items-center justify-start md:justify-center mb-10 md:mb-16 gap-2 md:gap-3 reveal reveal-slide-up w-full">
             <div className="relative flex items-center justify-center min-w-[90px] h-[55px] md:min-w-[130px] md:h-[75px]">
               <svg 
                  className="absolute inset-0 w-full h-full text-[#388E3C]" 
                  preserveAspectRatio="none" 
                  viewBox="0 0 100 100" 
                  fill="currentColor"
               >
                 <path d="M 12 4 L 92 14 C 97 14.5 100 18 100 24 L 100 76 C 100 82 97 85.5 92 86 L 12 96 C 5 96.5 0 91 0 82 L 0 18 C 0 9 5 3.5 12 4 Z" />
               </svg>
               <span className="relative z-10 text-white text-[32px] md:text-[48px] lg:text-[54px] font-bold tracking-tight leading-none pb-1">
                 Our
               </span>
             </div>
             <div className="text-[#1A1A1A] text-[32px] md:text-[48px] lg:text-[54px] font-bold tracking-tight leading-tight text-center">
               {activeTab === 'SPECIFICATIONS' ? 'Specifications' : 'Products'}
             </div>
          </div>

          <div className="flex flex-col lg:flex-row w-full gap-10 lg:gap-16">
            
            {/* Sidebar */}
            <div className="w-full lg:w-[280px] shrink-0 reveal reveal-slide-left">
              <div className="bg-[#F6FAF6] py-3 lg:py-12 px-3 lg:px-6 rounded-2xl lg:rounded-md flex flex-row lg:flex-col overflow-x-auto items-center lg:items-start gap-3 lg:gap-8 lg:pl-8 no-scrollbar scroll-smooth max-lg:bg-white max-lg:border max-lg:border-gray-100 max-lg:shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`transition-all duration-300 text-[13px] sm:text-[15px] md:text-[18px] uppercase tracking-[0.05em] whitespace-nowrap shrink-0 font-medium
                      ${activeTab === tab 
                        ? 'bg-[#3A8D3E] text-white px-6 lg:px-5 py-2.5 lg:py-2 rounded-full lg:rounded-[4px] shadow-lg shadow-green-900/20' 
                        : 'text-[#666666] hover:text-[#3A8D3E] px-4 lg:px-0'
                      }
                    `}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Grid or Specifications */}
            <div className="flex-1">
              {activeTab === 'SPECIFICATIONS' ? (
                <div className="flex flex-col gap-12 w-full max-w-3xl">
                  
                  {/* Table 1: 1121 */}
                  <div className="flex flex-col w-full group hover:translate-y-[-2px] transition-transform duration-300 reveal reveal-slide-up">
                    <div className="flex items-center gap-3 mb-6">
                      <img src="/images/icon-rice-1.png" alt="rice" className="w-8 h-8 object-contain" />
                      <h3 className="text-[18px] md:text-[24px] font-medium text-gray-900 tracking-[-0.03em] break-words">
                        1121 Basmati Rice (Steam / Sella / Raw)
                      </h3>
                    </div>

                    <div className="w-full flex flex-col">
                      {[
                        { label: 'Grain Length:', value: '8.3 mm+ (average)' },
                        { label: 'Moisture', value: 'Max 12%' },
                        { label: 'Broken', value: 'Max 1%' },
                        { label: 'Purity', value: 'High (minimal foreign matter)' },
                        { label: 'Features', value: 'Extra-long grain, excellent elongation' },
                      ].map((row, i, arr) => (
                        <div key={i} className="flex w-full gap-2 md:gap-5">
                          <div className={`w-[38%] md:w-[30%] py-3 md:py-4 px-3 md:px-5 border-x border-[#b5b5b5] ${i === 0 ? 'border-t' : ''} border-b flex items-center bg-transparent`}>
                            <span className="text-[#3A8D3E] text-[14px] md:text-[16px] font-medium tracking-[-0.03em] break-words">
                              {row.label}
                            </span>
                          </div>
                          <div className={`w-[62%] md:w-[70%] py-3 md:py-4 px-3 md:px-5 border-x border-[#b5b5b5] ${i === 0 ? 'border-t' : ''} border-b flex items-center bg-transparent`}>
                            <span className="text-gray-900 text-[14px] md:text-[16px] font-medium tracking-[-0.03em] break-words">
                              {row.value}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Table 2: 1509 */}
                  <div className="flex flex-col w-full group hover:translate-y-[-2px] transition-transform duration-300 reveal reveal-slide-up" style={{ transitionDelay: '0.2s' }}>
                    <div className="flex items-center gap-3 mb-6">
                      <img src="/images/icon-rice-2.png" alt="rice" className="w-8 h-8 object-contain" />
                      <h3 className="text-[18px] md:text-[24px] font-medium text-gray-900 tracking-[-0.03em] break-words">
                        1509 Basmati Rice (Steam / Sella / Raw)
                      </h3>
                    </div>

                    <div className="w-full flex flex-col">
                      {[
                        { label: 'Grain Length:', value: '8.4 mm+ (average)' },
                        { label: 'Moisture', value: 'Max 12%' },
                        { label: 'Broken', value: 'Max 1%' },
                        { label: 'Features', value: 'Long grain, cost-effective premium option' },
                      ].map((row, i, arr) => (
                        <div key={i} className="flex w-full gap-2 md:gap-5">
                          <div className={`w-[38%] md:w-[30%] py-3 md:py-4 px-3 md:px-5 border-x border-[#b5b5b5] ${i === 0 ? 'border-t' : ''} border-b flex items-center bg-transparent`}>
                            <span className="text-[#3A8D3E] text-[14px] md:text-[16px] font-medium tracking-[-0.03em] break-words">
                              {row.label}
                            </span>
                          </div>
                          <div className={`w-[62%] md:w-[70%] py-3 md:py-4 px-3 md:px-5 border-x border-[#b5b5b5] ${i === 0 ? 'border-t' : ''} border-b flex items-center bg-transparent`}>
                            <span className="text-gray-900 text-[14px] md:text-[16px] font-medium tracking-[-0.03em] break-words">
                              {row.value}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footnote */}
                  <div className="mt-4 flex flex-col gap-2 reveal reveal-fade" style={{ transitionDelay: '0.4s' }}>
                    <p className="text-[#FF3333] text-[14px] md:text-[15px] font-normal tracking-wide">NOTE*</p>
                    <p className="text-[#222222] text-[14px] md:text-[15px] font-normal leading-relaxed">
                      "Specifications may vary slightly based on crop and lot selection."<br/>
                      Detailed specifications and lab test reports are available upon request.
                    </p>
                  </div>

                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10 transition-all duration-500">
                  {displayedProducts.map((product, idx) => (
                    <div key={idx} className="flex flex-col items-center group cursor-pointer hover:scale-[1.02] transition-transform duration-300 reveal reveal-fade" style={{ transitionDelay: `${idx * 0.1}s` }}>
                      {/* Image Container with Label Overlay */}
                      <div className="relative w-full aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden shadow-sm group-hover:shadow-xl transition-all duration-300 border border-gray-100">
                        <img 
                          src={product.img} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                        />
                      </div>
                      {/* Bottom Label */}
                      <p className="mt-5 text-[14px] md:text-[15px] font-medium text-gray-900 uppercase tracking-[-0.03em] text-center">
                        {product.name}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- Connect With Us --- */}
      <section className="py-16 md:py-24 px-6 bg-[#FAFAFA] text-center flex flex-col items-center border-t border-gray-100 overflow-hidden reveal reveal-fade">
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

export default Products;
