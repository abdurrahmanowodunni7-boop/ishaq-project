import { useState } from 'react';
import { StoreProvider } from '@/hooks/useStore';
import Navbar from '@/sections/Navbar';
import Hero from '@/sections/Hero';
import Products from '@/sections/Products';
import About from '@/sections/About';
import Footer from '@/sections/Footer';
import Cart from '@/sections/Cart';
import ChatWidget from '@/sections/ChatWidget';
import WhatsAppButton from '@/sections/WhatsAppButton';
import AdminDashboard from '@/sections/AdminDashboard';
import AdminLogin from '@/sections/AdminLogin';
import { useStore } from '@/hooks/useStore';

type View = 'home' | 'cart' | 'admin-login' | 'admin-dashboard';

function AppContent() {
  const [currentView, setCurrentView] = useState<View>('home');
  const { isAdminLoggedIn } = useStore();

  const navigateTo = (view: View) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const handleAdminClick = () => {
    if (isAdminLoggedIn) {
      navigateTo('admin-dashboard');
    } else {
      navigateTo('admin-login');
    }
  };

  return (
    <div className="min-h-screen bg-[#f3efe9]">
      {currentView === 'home' && (
        <>
          <Navbar 
            onCartClick={() => navigateTo('cart')} 
            onAdminClick={handleAdminClick}
            onHomeClick={() => navigateTo('home')}
          />
          <main>
            <Hero />
            <Products />
            <About />
          </main>
          <Footer />
          <ChatWidget />
          <WhatsAppButton />
        </>
      )}

      {currentView === 'cart' && (
        <>
          <Navbar 
            onCartClick={() => navigateTo('cart')} 
            onAdminClick={handleAdminClick}
            onHomeClick={() => navigateTo('home')}
          />
          <Cart onContinueShopping={() => navigateTo('home')} />
          <Footer />
        </>
      )}

      {currentView === 'admin-login' && (
        <AdminLogin 
          onLoginSuccess={() => navigateTo('admin-dashboard')}
          onCancel={() => navigateTo('home')}
        />
      )}

      {currentView === 'admin-dashboard' && (
        <AdminDashboard 
          onLogout={() => navigateTo('home')}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}

export default App;
