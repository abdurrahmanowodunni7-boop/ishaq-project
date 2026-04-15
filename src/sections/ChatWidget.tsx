import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, User } from 'lucide-react';
import { useStore } from '@/hooks/useStore';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [message, setMessage] = useState('');
  const { currentCustomerName, setCurrentCustomerName, sendMessage, getCustomerMessages } = useStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const messages = currentCustomerName ? getCustomerMessages(currentCustomerName) : [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleStartChat = () => {
    if (customerName.trim()) {
      setCurrentCustomerName(customerName.trim());
      setHasStarted(true);
    }
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      sendMessage(message.trim(), false);
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-[#f65215] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#e04a0f] transition-all hover:scale-110 z-50"
        >
          <MessageCircle className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></span>
        </button>
      )}

      {/* Chat Widget */}
      {isOpen && (
        <div className="chat-widget animate-fadeIn">
          {/* Header */}
          <div className="bg-[#f65215] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">Live Chat</h3>
                <p className="text-xs text-white/80">We typically reply in minutes</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="h-80 overflow-y-auto p-4 bg-gray-50">
            {!hasStarted ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-[#f65215]/10 rounded-full flex items-center justify-center mb-4">
                  <User className="w-8 h-8 text-[#f65215]" />
                </div>
                <h4 className="font-semibold text-black mb-2">Start a Conversation</h4>
                <p className="text-gray-600 text-sm mb-4">Enter your name to chat with us</p>
                <div className="w-full max-w-xs space-y-3">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-[#f65215] focus:ring-2 focus:ring-[#f65215]/20 outline-none"
                    onKeyPress={(e) => e.key === 'Enter' && handleStartChat()}
                  />
                  <button
                    onClick={handleStartChat}
                    disabled={!customerName.trim()}
                    className="w-full bg-[#f65215] text-white py-2 rounded-lg font-medium hover:bg-[#e04a0f] transition-colors disabled:opacity-50"
                  >
                    Start Chat
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="text-center text-xs text-gray-500 mb-4">
                  Chat started as {currentCustomerName}
                </div>
                
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.isAdmin ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`chat-message ${msg.isAdmin ? 'customer' : 'admin'}`}
                    >
                      <p className="text-sm">{msg.message}</p>
                      <span className="text-xs opacity-70 mt-1 block">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input */}
          {hasStarted && (
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:border-[#f65215] focus:ring-2 focus:ring-[#f65215]/20 outline-none"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  className="p-2 bg-[#f65215] text-white rounded-lg hover:bg-[#e04a0f] transition-colors disabled:opacity-50"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
