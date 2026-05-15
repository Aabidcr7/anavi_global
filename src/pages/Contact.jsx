import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle, XCircle, Loader2 } from 'lucide-react';

const Contact = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(form.current);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus('success');
        form.current.reset();
      } else {
        console.error('Contact API error:', response.status, await response.text().catch(() => ''));
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <div className="font-['Poppins'] pt-28 md:pt-36">
      {/* --- Hero Section --- */}
      <section className="px-6 md:px-16 max-w-7xl mx-auto mb-16 md:mb-24 reveal reveal-slide-left">
        <div className="flex flex-col gap-6 md:gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-[2px] bg-[#388E3C]"></div>
            <span className="text-[#388E3C] font-bold text-[14px] md:text-[16px] tracking-[0.2em] uppercase" style={{ fontFamily: "'Poppins', sans-serif" }}>Get in Touch</span>
          </div>
          <div className="space-y-4">
            <h1 className="text-[48px] md:text-[64px] font-bold text-gray-900 leading-[1.05] tracking-tight" style={{ fontFamily: "'Satoshi', sans-serif" }}>
              Connect with Us.
            </h1>
            <p className="text-[16px] md:text-[20px] text-gray-500 font-light max-w-3xl leading-relaxed" style={{ fontFamily: "'Satoshi', sans-serif" }}>
              Reliable sourcing. <span className="text-[#388E3C] font-normal">Consistent quality.</span> Global delivery.
            </p>
          </div>
        </div>
      </section>

      {/* --- Form Section --- */}
      <section className="px-6 md:px-16 max-w-7xl mx-auto mb-12 md:mb-16">
        <form ref={form} onSubmit={handleSubmit} className="space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            <div className="relative reveal reveal-fade" style={{ transitionDelay: '0.1s' }}>
              <label className="block text-sm font-medium text-gray-900 mb-2" style={{ fontFamily: "'Satoshi', sans-serif" }}>Your Name</label>
              <input 
                name="user_name"
                type="text" 
                required
                className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-[#388E3C] transition-colors bg-transparent" 
              />
            </div>
            <div className="relative reveal reveal-fade" style={{ transitionDelay: '0.2s' }}>
              <label className="block text-sm font-medium text-gray-900 mb-2" style={{ fontFamily: "'Satoshi', sans-serif" }}>Email Address</label>
              <input 
                name="user_email"
                type="email" 
                required
                className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-[#388E3C] transition-colors bg-transparent" 
              />
            </div>
            <div className="relative reveal reveal-fade" style={{ transitionDelay: '0.3s' }}>
              <label className="block text-sm font-medium text-gray-900 mb-2" style={{ fontFamily: "'Satoshi', sans-serif" }}>Phone Number (optional)</label>
              <input 
                name="user_phone"
                type="tel" 
                className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-[#388E3C] transition-colors bg-transparent" 
              />
            </div>
          </div>
          
          <div className="relative">
            <label className="block text-sm font-medium text-gray-900 mb-2" style={{ fontFamily: "'Satoshi', sans-serif" }}>Message</label>
            <textarea 
              name="message"
              rows="1" 
              required
              className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-[#388E3C] transition-colors bg-transparent resize-none" 
            />
          </div>

          <div className="flex flex-col items-start gap-6 relative">
            <button 
              type="submit"
              disabled={isSubmitting}
              className={`group bg-[#388E3C] hover:bg-green-700 text-white px-10 py-5 rounded-[1.5rem] font-semibold text-[16px] transition-all flex items-center gap-3 shadow-[0_10px_30px_rgba(56,142,60,0.3)] hover:translate-y-[-4px] active:translate-y-[-1px] ${isSubmitting ? 'w-[180px] opacity-80 cursor-not-allowed' : 'w-auto'}`} 
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center w-full gap-3">
                  <Loader2 size={22} className="animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                <>
                  Leave us a Message
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            {/* Error Message */}
            {submitStatus === 'error' && (
              <div className="flex items-center gap-2 text-red-600 font-medium animate-in fade-in slide-in-from-top-4 duration-300 mt-4">
                <XCircle size={20} />
                <span>Something went wrong. Please try again.</span>
              </div>
            )}
          </div>
        </form>

        {/* Premium Success Modal */}
        {submitStatus === 'success' && (
          <div className="fixed inset-0 bg-white/80 backdrop-blur-md z-[100] flex items-center justify-center p-6 animate-in fade-in duration-500">
            <div className="bg-white max-w-lg w-full rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-green-50 p-10 md:p-16 text-center relative overflow-hidden animate-in zoom-in slide-in-from-bottom-8 duration-500">
              {/* Decorative Background Elements */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-green-50 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-green-50 rounded-full blur-3xl opacity-50"></div>
              
              <div className="relative z-10">
                <div className="w-24 h-24 bg-[#388E3C] rounded-full flex items-center justify-center mb-8 mx-auto shadow-[0_10px_20px_rgba(56,142,60,0.4)]">
                  <CheckCircle size={48} className="text-white" />
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                  Message Received!
                </h3>
                
                <p className="text-gray-600 text-lg leading-relaxed mb-10" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                  Thank you for reaching out to Anavi Global. Our export team has received your inquiry and will contact you shortly.
                </p>
                
                <button 
                  onClick={() => window.location.reload()}
                  className="bg-gray-900 hover:bg-black text-white px-10 py-4 rounded-full font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Return to Page
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* --- Contact Info Section --- */}
      <section 
        className="relative py-8 md:py-12 overflow-hidden reveal reveal-slide-up bg-cover bg-center"
        style={{ backgroundImage: "url('/images/Contact Info (1).png')" }}
      >
        <div className="absolute inset-0 bg-black/5 md:bg-transparent"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 relative z-10">
          <div className="reveal reveal-slide-left">
            <p className="text-[#388E3C] font-bold text-sm tracking-widest uppercase mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>Contact Info</p>
            <h2 className="text-[32px] md:text-[46px] lg:text-[54px] font-bold text-gray-900 leading-[1.1]" style={{ fontFamily: "'Inter', sans-serif" }}>
              Speak with Our<br />Export Team
            </h2>
            <div className="space-y-2 mt-6">
              <p className="text-gray-600 font-medium italic">"Bulk Basmati Rice Supplier | Export from India"</p>
              <p className="text-gray-500 text-sm font-light">"We typically respond within 24 hours."</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12 md:gap-x-12 lg:gap-x-16 pt-4 md:pt-12">
            <div className="space-y-4 reveal reveal-fade flex flex-col items-center text-center" style={{ transitionDelay: '0.2s' }}>
              <h3 className="font-bold text-gray-900 text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>Email Address</h3>
              <div className="w-8 h-[2px] bg-[#388E3C]"></div>
              <a href="mailto:info@anaviglobal.com" className="text-gray-700 text-base md:text-lg font-medium hover:text-[#388E3C] transition-colors block" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                info@anaviglobal.com
              </a>
            </div>
            <div className="space-y-4 reveal reveal-fade flex flex-col items-center text-center" style={{ transitionDelay: '0.3s' }}>
              <h3 className="font-bold text-gray-900 text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>Number</h3>
              <div className="w-8 h-[2px] bg-[#388E3C]"></div>
              <div className="space-y-2">
                <a href="tel:+919884713232" className="text-gray-700 text-base md:text-lg font-medium hover:text-[#388E3C] transition-colors block" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                  +91 98847 13232
                </a>
                <a href="tel:+919841613232" className="text-gray-700 text-sm opacity-75 font-normal hover:text-[#388E3C] transition-colors block" style={{ fontFamily: "'Satoshi', sans-serif" }}>
                  +91 98416 13232 (Alternate)
                </a>
              </div>
            </div>
            <div className="space-y-4 reveal reveal-fade sm:col-span-2 flex flex-col items-center text-center" style={{ transitionDelay: '0.4s' }}>
              <h3 className="font-bold text-gray-900 text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>Office</h3>
              <div className="w-8 h-[2px] bg-[#388E3C]"></div>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Spencer+Plaza+Chennai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-700 text-base md:text-lg font-medium leading-relaxed hover:text-[#388E3C] transition-colors block" 
                style={{ fontFamily: "'Satoshi', sans-serif" }}
              >
                Spencer Plaza, Chennai, India
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
