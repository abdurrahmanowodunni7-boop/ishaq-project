import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Product, CartItem, ChatMessage, ChatSession } from '@/types';

interface StoreContextType {
  // Products
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  editProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  
  // Chat
  chatSessions: Record<string, ChatSession>;
  currentCustomerName: string | null;
  setCurrentCustomerName: (name: string | null) => void;
  sendMessage: (message: string, isAdmin?: boolean) => void;
  getCustomerMessages: (customerName: string) => ChatMessage[];
  getAllSessions: () => ChatSession[];
  
  // Admin
  isAdminLoggedIn: boolean;
  adminLogin: (email: string, password: string) => boolean;
  adminLogout: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const ADMIN_EMAIL = 'admin@shopchat.com';
const ADMIN_PASSWORD = 'admin123';

const generateId = () => Math.random().toString(36).substring(2, 9);

export function StoreProvider({ children }: { children: ReactNode }) {
  // Products state with localStorage
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('posturecare_products');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: '1',
        name: 'Premium Posture Corrector',
        price: 120,
        image: 'images/product1.jpg',
        description: 'Adjustable back support for daily wear'
      },
      {
        id: '2',
        name: 'Smart Posture Trainer',
        price: 180,
        image: 'images/product2.jpg',
        description: 'Digital posture monitoring device'
      },
      {
        id: '3',
        name: 'Lumbar Support Belt',
        price: 85,
        image: 'images/product3.jpg',
        description: 'Lower back pain relief support'
      },
      {
        id: '4',
        name: 'Shoulder Support Brace',
        price: 95,
        image: 'images/product4.jpg',
        description: 'Upper back and shoulder alignment'
      }
    ];
  });

  // Cart state with localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('posturecare_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Chat state with localStorage
  const [chatSessions, setChatSessions] = useState<Record<string, ChatSession>>(() => {
    const saved = localStorage.getItem('posturecare_chat');
    return saved ? JSON.parse(saved) : {};
  });

  const [currentCustomerName, setCurrentCustomerName] = useState<string | null>(null);

  // Admin state
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem('posturecare_admin') === 'true';
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('posturecare_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('posturecare_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('posturecare_chat', JSON.stringify(chatSessions));
  }, [chatSessions]);

  useEffect(() => {
    localStorage.setItem('posturecare_admin', isAdminLoggedIn.toString());
  }, [isAdminLoggedIn]);

  // Product functions
  const addProduct = (product: Omit<Product, 'id'>) => {
    setProducts(prev => [...prev, { ...product, id: generateId() }]);
  };

  const editProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  // Cart functions
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => 
      prev.map(item => 
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Chat functions
  const sendMessage = (message: string, isAdmin = false) => {
    const customerName = isAdmin ? currentCustomerName : (currentCustomerName || 'Guest');
    if (!customerName) return;

    const newMessage: ChatMessage = {
      id: generateId(),
      customerName,
      message,
      isAdmin,
      timestamp: Date.now()
    };

    setChatSessions(prev => {
      const session = prev[customerName] || { 
        customerName, 
        messages: [], 
        lastActive: Date.now() 
      };
      return {
        ...prev,
        [customerName]: {
          ...session,
          messages: [...session.messages, newMessage],
          lastActive: Date.now()
        }
      };
    });
  };

  const getCustomerMessages = (customerName: string) => {
    return chatSessions[customerName]?.messages || [];
  };

  const getAllSessions = () => {
    return Object.values(chatSessions).sort((a, b) => b.lastActive - a.lastActive);
  };

  // Admin functions
  const adminLogin = (email: string, password: string) => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setIsAdminLoggedIn(true);
      return true;
    }
    return false;
  };

  const adminLogout = () => {
    setIsAdminLoggedIn(false);
  };

  return (
    <StoreContext.Provider value={{
      products,
      addProduct,
      editProduct,
      deleteProduct,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount,
      chatSessions,
      currentCustomerName,
      setCurrentCustomerName,
      sendMessage,
      getCustomerMessages,
      getAllSessions,
      isAdminLoggedIn,
      adminLogin,
      adminLogout
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
}
