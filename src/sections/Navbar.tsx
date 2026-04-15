import { useState, useEffect } from 'react';
import { ShoppingCart, User, Menu, X } from 'lucide-react';
import { useStore } from '@/hooks/useStore';

interface NavbarProps {
  onCartClick: () => void;
  onAdminClick: () => void;
  onHomeClick: () => void;
}

export default function Navbar({ onCartClick, onAdminClick, onHomeClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'glass-nav py-3 shadow-sm' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={onHomeClick}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 4v16M8 8c0-2 2-4 4-4s4 2 4 4-2 4-4 4" strokeLinecap="round" />
                <path d="M8 16c0 2 2 4 4 4s4-2 4-4" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-xl font-bold text-black">PostureCare</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={onHomeClick}
              className="text-black hover:text-[#f65215] transition-colors font-medium"
            >
              Home
            </button>
            <a 
              href="#products" 
              onClick={(e) => {
                e.preventDefault();
                onHomeClick();
                setTimeout(() => {
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-black hover:text-[#f65215] transition-colors font-medium"
            >
              Products
            </a>
            <a 
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onHomeClick();
                setTimeout(() => {
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-black hover:text-[#f65215] transition-colors font-medium"
            >
              About
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={onCartClick}
              className="relative p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <ShoppingCart className="w-6 h-6 text-black" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#f65215] text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button 
              onClick={onAdminClick}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              <User className="w-4 h-4" />
              <span className="text-sm font-medium">Admin</span>
            </button>

            {/* Mobile menu button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-black" />
              ) : (
                <Menu className="w-6 h-6 text-black" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4 animate-fadeIn">
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => {
                  onHomeClick();
                  setIsMobileMenuOpen(false);
                }}
                className="text-left text-black hover:text-[#f65215] transition-colors font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => {
                  onHomeClick();
                  setIsMobileMenuOpen(false);
                  setTimeout(() => {
                    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="text-left text-black hover:text-[#f65215] transition-colors font-medium"
              >
                Products
              </button>
              <button 
                onClick={() => {
                  onHomeClick();
                  setIsMobileMenuOpen(false);
                  setTimeout(() => {
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="text-left text-black hover:text-[#f65215] transition-colors font-medium"
              >
                About
              </button>
              <button 
                onClick={() => {
                  onAdminClick();
                  setIsMobileMenuOpen(false);
                }}
                className="text-left text-black hover:text-[#f65215] transition-colors font-medium"
              >
                Admin
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
