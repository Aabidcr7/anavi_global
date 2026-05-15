import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Lightbulb, Rocket, CheckCircle2, Mail, Phone, MapPin } from 'lucide-react';

const About = () => {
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
    <div className="font-['Poppins']">
      {/* --- Hero Section --- */}
      <section className="relative min-h-[55vh] md:min-h-[80vh] flex items-center justify-start md:justify-center overflow-hidden px-6 md:px-0 pt-20 md:pt-24">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("/images/hero-about.png")',
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        <h1 className="relative z-10 text-white text-[48px] md:text-[80px] font-bold tracking-tight reveal reveal-fade text-left md:text-center" style={{ fontFamily: "'Poppins', sans-serif" }}>
          About Us
        </h1>
      </section>

      {/* --- First Section: Anavi Global --- */}
      <section className="py-16 md:py-24 px-6 md:px-16 max-w-7xl mx-auto overflow-visible">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center overflow-visible">
          <div className="space-y-6 reveal reveal-slide-left">
            <p className="text-gray-800 text-[16px] md:text-[18px] leading-relaxed font-light" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Anavi Global is a Chennai, India-based company focused on building a portfolio of premium food products sourced directly from their regions of origin.
            </p>
            <p className="text-gray-800 text-[16px] md:text-[18px] leading-relaxed font-light" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Founded by a husband-and-wife team with over 17 years of corporate experience, our journey is driven by a deep appreciation for quality food and authentic sourcing. Having travelled extensively and experienced diverse culinary traditions and premium hospitality, we have developed a strong understanding of what defines truly exceptional ingredients.
            </p>
            <p className="text-gray-800 text-[16px] md:text-[18px] leading-relaxed font-light" style={{ fontFamily: "'Poppins', sans-serif" }}>
              With roots in a farming background, we bring both a personal connection and a practical understanding of agricultural produce. This foundation led to the creation of our flagship brand, Padmavathi, built on the principles of quality, trust, and authenticity.
            </p>
          </div>
          <div className="relative overflow-visible order-1 lg:order-2 pb-16 lg:pb-0 reveal reveal-slide-right">
            {/* Top Image (Large, aligned left) */}
            <div className="relative z-10 w-[85%] lg:w-[80%] mr-auto aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
              <img src="/images/about-ship-actual.png" alt="Shipping" className="w-full h-full object-cover" />
            </div>
            {/* Bottom Overlapping Image (Small, aligned right and pushed down) */}
            <div className="absolute -bottom-12 lg:-bottom-32 -right-2 lg:-right-4 z-20 w-[65%] lg:w-[60%] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500 border-4 border-white">
              <img src="/images/about-port-actual.png" alt="Port" className="w-full h-full object-cover" />
            </div>
            {/* Decorative Stalk (Hidden on small mobile to prevent overflow) */}
            <img
              src="/images/about-rice-stalk.png"
              className="absolute -top-16 -right-12 lg:-right-48 w-48 lg:w-72 h-auto z-30 pointer-events-none opacity-90 hidden sm:block"
              alt=""
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-6 md:px-16 max-w-7xl mx-auto overflow-visible relative">
        {/* Decorative Stalk 2 (Moved even further UP) */}
        <img
          src="/images/about-rice-stalk-2.png"
          className="absolute -bottom-8 lg:bottom-4 -left-8 lg:-left-12 w-48 lg:w-64 h-auto z-30 pointer-events-none hidden sm:block"
          alt=""
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center overflow-visible relative z-10">
          <div className="relative overflow-visible order-2 lg:order-1 pb-16 lg:pb-0 reveal reveal-slide-left">
            {/* Top Image (Large, aligned left) */}
            <div className="relative z-10 w-[85%] lg:w-[80%] mr-auto aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
              <img src="/images/about-farmers-actual.png" alt="Farmers" className="w-full h-full object-cover" />
            </div>
            {/* Bottom Overlapping Image (Small, aligned right and pushed SIGNIFICANTLY down) */}
            <div className="absolute -bottom-12 lg:-bottom-40 -right-2 lg:-right-4 z-20 w-[65%] lg:w-[60%] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500 border-4 border-white">
              <img src="/images/about-water-actual.png" alt="Irrigation" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="space-y-6 order-1 lg:order-2 reveal reveal-slide-right">
            <p className="text-gray-800 text-[16px] md:text-[18px] leading-relaxed font-light" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Our journey began with rice — a staple that connects households across cultures — where basmati stands out as a globally recognized premium variety, known for its aroma, grain length, and cooking excellence. Under our flagship brand, Padmavathi, we focus on supplying carefully selected basmati rice that ensures consistency, purity, and superior quality for global markets.
            </p>
            <p className="text-gray-800 text-[16px] md:text-[18px] leading-relaxed font-light" style={{ fontFamily: "'Poppins', sans-serif" }}>
              As a company, Anavi Global is committed to expanding across multiple food categories, including tea and other origin-based offerings. Our approach remains consistent — sourcing directly, maintaining quality standards, and delivering value without compromise.
            </p>
            <p className="text-gray-800 text-[16px] md:text-[18px] leading-relaxed font-light" style={{ fontFamily: "'Poppins', sans-serif" }}>
              We are building our presence in international markets while strengthening our sourcing capabilities across categories. Our goal is to develop trusted brands that reflect authenticity, reliability, and long-term value.
            </p>
            <p className="text-gray-800 text-[16px] md:text-[18px] leading-relaxed font-light italic" style={{ fontFamily: "'Poppins', sans-serif" }}>
              At Anavi Global, we believe that great food begins at the source — and through our brands, we are committed to bringing that authenticity to every market we serve.
            </p>
          </div>
        </div>
      </section>

      {/* --- Vision & Mission Section --- */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("/images/Rectangle 92 (2).png")',
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 py-8 lg:py-4">
          {/* Vision */}
          <div className="space-y-4 md:space-y-6 reveal reveal-scale">
            <div className="flex flex-col items-start gap-3 md:gap-4">
              <Lightbulb className="w-12 h-12 md:w-16 md:h-16 text-white stroke-[1.5]" />
              <h2 className="text-white text-3xl md:text-[40px] font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>Vision</h2>
            </div>
            <p className="text-white text-base md:text-xl leading-relaxed font-normal max-w-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
              To build a trusted global food brand that delivers authentic, high-quality products sourced from their origins — bringing consistency, reliability, and value to customers worldwide.
            </p>
          </div>

          {/* Mission */}
          <div className="space-y-4 md:space-y-6 reveal reveal-scale" style={{ transitionDelay: '0.2s' }}>
            <div className="flex flex-col items-start gap-3 md:gap-4">
              <Rocket className="w-12 h-12 md:w-16 md:h-16 text-white stroke-[1.5]" />
              <h2 className="text-white text-3xl md:text-[40px] font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>Mission</h2>
            </div>
            <p className="text-white text-base md:text-xl leading-relaxed font-normal max-w-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
              To source and supply carefully selected food products from trusted origins, ensuring consistent quality, authenticity, and dependable delivery, while building long-term relationships with our customers.
            </p>
          </div>
        </div>
      </section>

      {/* --- Quality Control Section --- */}
      <section className="py-16 md:py-32 px-6 md:px-16 max-w-7xl mx-auto reveal reveal-slide-up">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="rounded-2xl overflow-hidden shadow-2xl order-2 lg:order-1">
            <img src="/images/about-quality-actual.png" alt="Quality Control" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-8 lg:space-y-10 order-1 lg:order-2">
            <h2 className="text-3xl md:text-[48px] font-bold text-gray-900 leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Quality Control
            </h2>
            <ul className="space-y-5 md:space-y-6">
              {[
                "We have experience supplying to institutional buyers, including hotels and bulk consumers, maintaining consistent quality and dependable supply.",
                "At Anavi Global, we maintain a focused approach to ensure consistency and reliability in every batch.",
                "Each lot of rice is carefully evaluated for grain quality, aroma, and overall performance before selection. We work with trusted partners who follow clean handling and proper storage practices to preserve freshness and purity.",
                "Our packaging is designed to protect the product from moisture and external factors, ensuring it reaches customers in optimal condition.",
                "At Padmavathi, quality is a continuous commitment ensuring every pack delivers the same trusted experience."
              ].map((text, i) => (
                <li key={i} className="flex gap-4 items-start reveal reveal-fade" style={{ transitionDelay: `${i * 0.1}s` }}>
                  <div className="w-6 h-6 shrink-0 mt-1">
                    <img src="/images/icon-rice-1.png" className="w-full h-full object-contain" alt="" />
                  </div>
                  <p className="text-[16px] md:text-lg leading-relaxed" style={{ fontFamily: "'Satoshi', sans-serif", color: "#97918B" }}>
                    {text}
                  </p>
                </li>
              ))}
            </ul>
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

export default About;
