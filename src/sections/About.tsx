import { useEffect, useRef } from 'react';
import { CheckCircle } from 'lucide-react';

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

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

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const features = [
    'Ergonomic design for all-day comfort',
    'Adjustable fit for any body type',
    'Breathable, premium materials',
    'Discreet under clothing',
    'Doctor recommended',
    '30-day money-back guarantee'
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#ebe5dd]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="animate-on-scroll opacity-0">
            <div className="relative">
              {/* Background decoration */}
              <div className="absolute -top-4 -left-4 w-full h-full bg-[#f65215]/10 rounded-2xl"></div>
              
              {/* Main image */}
              <div className="relative bg-[#333] rounded-2xl overflow-hidden aspect-[4/3] flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-12 h-12 text-white" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 4v16M8 8c0-2 2-4 4-4s4 2 4 4-2 4-4 4" strokeLinecap="round" />
                      <path d="M8 16c0 2 2 4 4 4s4-2 4-4" strokeLinecap="round" />
                    </svg>
                  </div>
                  <p className="text-white/80">PostureCare</p>
                  <p className="text-white/60 text-sm mt-1">Better Posture, Better Life</p>
                </div>
              </div>

              {/* Stats overlay */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-6">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <p className="text-2xl font-bold text-[#f65215]">15K+</p>
                    <p className="text-xs text-gray-600">Customers</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#f65215]">500+</p>
                    <p className="text-xs text-gray-600">Products</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#f65215]">50+</p>
                    <p className="text-xs text-gray-600">Reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6 animate-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
            <div>
              <p className="text-[#f65215] font-semibold mb-2 uppercase tracking-wide text-sm">Our Story</p>
              <h2 className="text-4xl font-bold text-black mb-4">
                Supporting Better Posture Every Day
              </h2>
            </div>
            
            <div className="space-y-4 text-gray-700">
              <p>
                We believe good posture is more than just appearance—it's the foundation of confidence, comfort, and long-term health. Our products are designed to help you stand taller, sit better, and live pain-free.
              </p>
              <p>
                From thoughtful design to high-quality materials, we're committed to creating posture solutions that truly make a difference in your daily life.
              </p>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-3 pt-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#f65215] flex-shrink-0" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary mt-6"
            >
              Explore Our Products
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
