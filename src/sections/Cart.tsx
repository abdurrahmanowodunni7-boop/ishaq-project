import { useState } from 'react';
import { Minus, Plus, Trash2, ArrowLeft, Send, ShoppingBag } from 'lucide-react';
import { useStore } from '@/hooks/useStore';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface CartProps {
  onContinueShopping: () => void;
}

export default function Cart({ onContinueShopping }: CartProps) {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useStore();
  const [showCheckoutDialog, setShowCheckoutDialog] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: ''
  });

  const handleSendToWhatsApp = () => {
    let message = `*New Order from PostureCare*%0A%0A`;
    message += `*Customer:* ${customerInfo.name}%0A`;
    message += `*Phone:* ${customerInfo.phone}%0A`;
    message += `*Address:* ${customerInfo.address}%0A%0A`;
    message += `*Order Items:*%0A`;
    
    cart.forEach(item => {
      message += `• ${item.name} x${item.quantity} - ₵${item.price * item.quantity}%0A`;
    });
    
    message += `%0A*Total: ₵${cartTotal}*%0A%0A`;
    message += `Thank you for choosing PostureCare!`;

    window.open(`https://wa.me/233256980660?text=${message}`, '_blank');
    setShowCheckoutDialog(false);
    clearCart();
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <button 
            onClick={onContinueShopping}
            className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Continue Shopping
          </button>

          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-black mb-2">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-6">Add some products to get started</p>
            <Button 
              onClick={onContinueShopping}
              className="bg-[#f65215] hover:bg-[#e04a0f] text-white"
            >
              Start Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onContinueShopping}
          className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Continue Shopping
        </button>

        <h1 className="text-3xl font-bold text-black mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div 
                key={item.id}
                className="bg-white rounded-xl p-4 shadow-sm flex gap-4"
              >
                {/* Image */}
                <div className="w-24 h-24 bg-[#333] rounded-lg flex-shrink-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="%23666" stroke-width="1"%3E%3Crect x="3" y="3" width="18" height="18" rx="2"/%3E%3Ccircle cx="8.5" cy="8.5" r="1.5"/%3E%3Cpath d="M21 15l-5-5L5 21"/%3E%3C/svg%3E';
                    }}
                  />
                </div>

                {/* Details */}
                <div className="flex-1">
                  <h3 className="font-semibold text-black">{item.name}</h3>
                  <p className="text-[#f65215] font-bold mt-1">₵{item.price}</p>
                  
                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Item Total */}
                <div className="text-right">
                  <p className="font-bold text-black">₵{item.price * item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold text-black mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₵{cartTotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between">
                    <span className="font-bold text-black">Total</span>
                    <span className="font-bold text-[#f65215] text-xl">₵{cartTotal}</span>
                  </div>
                </div>
              </div>

              <Button 
                onClick={() => setShowCheckoutDialog(true)}
                className="w-full bg-[#f65215] hover:bg-[#e04a0f] text-white py-6 text-lg"
              >
                <Send className="w-5 h-5 mr-2" />
                Send to WhatsApp
              </Button>

              <p className="text-xs text-gray-500 text-center mt-4">
                Your order will be sent via WhatsApp to our team
              </p>
            </div>
          </div>
        </div>

        {/* Checkout Dialog */}
        <Dialog open={showCheckoutDialog} onOpenChange={setShowCheckoutDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Complete Your Order</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <label className="block text-sm font-medium mb-1">Your Name</label>
                <input
                  type="text"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-[#f65215] focus:ring-2 focus:ring-[#f65215]/20 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  placeholder="e.g., 0256980660"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-[#f65215] focus:ring-2 focus:ring-[#f65215]/20 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Delivery Address</label>
                <textarea
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                  placeholder="Enter your delivery address"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-[#f65215] focus:ring-2 focus:ring-[#f65215]/20 outline-none resize-none"
                />
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="font-semibold text-black mb-2">Order Total: ₵{cartTotal}</p>
                <p className="text-sm text-gray-600">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)} items
                </p>
              </div>

              <Button 
                onClick={handleSendToWhatsApp}
                disabled={!customerInfo.name || !customerInfo.phone || !customerInfo.address}
                className="w-full bg-[#f65215] hover:bg-[#e04a0f] text-white disabled:opacity-50"
              >
                <Send className="w-5 h-5 mr-2" />
                Send Order via WhatsApp
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
