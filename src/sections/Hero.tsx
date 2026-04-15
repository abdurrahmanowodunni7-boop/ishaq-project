import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeIn');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      ref={heroRef}
      className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-on-scroll opacity-0">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-black leading-tight">
                Stand Tall.
                <br />
                <span className="text-[#f65215]">Feel Confident.</span>
                <br />
                Live Better.
              </h1>
              <p className="text-lg sm:text-xl text-gray-700 max-w-lg">
                Upgrade your posture with our premium support solutions. Designed for comfort and effectiveness—perfect for work, home, or everyday wear.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={scrollToProducts}
                className="btn-primary flex items-center gap-2 text-lg"
              >
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <a 
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 border-2 border-black text-black rounded-lg font-semibold hover:bg-black hover:text-white transition-all"
              >
                Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-gray-300">
              <div>
                <p className="text-3xl font-bold text-black">15K+</p>
                <p className="text-sm text-gray-600">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-black">500+</p>
                <p className="text-sm text-gray-600">Products Sold</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-black">50+</p>
                <p className="text-sm text-gray-600">5-Star Reviews</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-[#ebe5dd] rounded-3xl transform rotate-6"></div>
              <div className="absolute inset-0 bg-[#f65215]/10 rounded-3xl transform -rotate-3"></div>
              
              {/* Main image placeholder */}
              <div className="relative bg-[#333] rounded-3xl overflow-hidden shadow-2xl h-full flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto mb-6 bg-white/10 rounded-full flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-16 h-16 text-white" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 4v16M8 8c0-2 2-4 4-4s4 2 4 4-2 4-4 4" strokeLinecap="round" />
                      <path d="M8 16c0 2 2 4 4 4s4-2 4-4" strokeLinecap="round" />
                    </svg>
                  </div>
                  <p className="text-white/80 text-lg">Posture Corrector</p>
                  <p className="text-white/60 text-sm mt-2">Premium Quality</p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 animate-pulse-slow">
                <p className="text-2xl font-bold text-[#f65215]">₵120</p>
                <p className="text-sm text-gray-600">Starting Price</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
