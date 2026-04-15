import { useState } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  MessageSquare, 
  LogOut, 
  Plus, 
  Trash2, 
  Edit2,
  Send,
  User
} from 'lucide-react';
import { useStore } from '@/hooks/useStore';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import type { Product } from '@/types';

interface AdminDashboardProps {
  onLogout: () => void;
}

type Tab = 'products' | 'chat';

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('products');
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  
  const { 
    products, 
    addProduct, 
    editProduct, 
    deleteProduct, 
    getAllSessions, 
    getCustomerMessages,
    setCurrentCustomerName,
    sendMessage,
    adminLogout
  } = useStore();

  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    image: '',
    description: ''
  });

  const chatSessions = getAllSessions();
  const selectedMessages = selectedCustomer ? getCustomerMessages(selectedCustomer) : [];

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.price && newProduct.image) {
      addProduct({
        name: newProduct.name,
        price: parseFloat(newProduct.price),
        image: newProduct.image,
        description: newProduct.description
      });
      setNewProduct({ name: '', price: '', image: '', description: '' });
      setIsAddDialogOpen(false);
    }
  };

  const handleEditProduct = () => {
    if (editingProduct) {
      editProduct(editingProduct.id, editingProduct);
      setIsEditDialogOpen(false);
      setEditingProduct(null);
    }
  };

  const startEdit = (product: Product) => {
    setEditingProduct({ ...product });
    setIsEditDialogOpen(true);
  };

  const handleSelectCustomer = (customerName: string) => {
    setSelectedCustomer(customerName);
    setCurrentCustomerName(customerName);
  };

  const handleSendReply = () => {
    if (replyMessage.trim() && selectedCustomer) {
      setCurrentCustomerName(selectedCustomer);
      sendMessage(replyMessage.trim(), true);
      setReplyMessage('');
    }
  };

  const handleLogout = () => {
    adminLogout();
    onLogout();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1a1a1a] text-white flex-shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-[#f65215] rounded-full flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold">Admin</span>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'products' 
                  ? 'bg-[#f65215] text-white' 
                  : 'text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Package className="w-5 h-5" />
              Products
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === 'chat' 
                  ? 'bg-[#f65215] text-white' 
                  : 'text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              Chat
              {chatSessions.length > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {chatSessions.length}
                </span>
              )}
            </button>
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-white shadow-sm px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-black">
            {activeTab === 'products' ? 'Product Management' : 'Chat Management'}
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">admin@shopchat.com</span>
            <div className="w-10 h-10 bg-[#f65215] rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'products' ? (
            <div className="space-y-6">
              {/* Add Product Button */}
              <div className="flex justify-end">
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-[#f65215] hover:bg-[#e04a0f] text-white">
                      <Plus className="w-5 h-5 mr-2" />
                      Add Product
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Add New Product</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 mt-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Product Name</label>
                        <Input
                          value={newProduct.name}
                          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                          placeholder="e.g., Premium Posture Corrector"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Price (₵)</label>
                        <Input
                          type="number"
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                          placeholder="e.g., 120"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Image Path</label>
                        <Input
                          value={newProduct.image}
                          onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                          placeholder="e.g., images/product1.jpg"
                        />
                        <p className="text-xs text-gray-500 mt-1">Place image in images/ folder</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <Input
                          value={newProduct.description}
                          onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                          placeholder="Brief product description"
                        />
                      </div>
                      <Button 
                        onClick={handleAddProduct}
                        className="w-full bg-[#f65215] hover:bg-[#e04a0f] text-white"
                      >
                        Add Product
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              {/* Products Table */}
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Image</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Price</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="w-16 h-16 bg-[#333] rounded-lg overflow-hidden">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="%23666" stroke-width="1"%3E%3Crect x="3" y="3" width="18" height="18" rx="2"/%3E%3Ccircle cx="8.5" cy="8.5" r="1.5"/%3E%3Cpath d="M21 15l-5-5L5 21"/%3E%3C/svg%3E';
                              }}
                            />
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-medium text-black">{product.name}</p>
                          {product.description && (
                            <p className="text-sm text-gray-500">{product.description}</p>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-semibold text-[#f65215]">₵{product.price}</p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => startEdit(product)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              <Edit2 className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => deleteProduct(product.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Edit Dialog */}
              <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Edit Product</DialogTitle>
                  </DialogHeader>
                  {editingProduct && (
                    <div className="space-y-4 mt-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Product Name</label>
                        <Input
                          value={editingProduct.name}
                          onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Price (₵)</label>
                        <Input
                          type="number"
                          value={editingProduct.price}
                          onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) })}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Image Path</label>
                        <Input
                          value={editingProduct.image}
                          onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <Input
                          value={editingProduct.description || ''}
                          onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                        />
                      </div>
                      <Button 
                        onClick={handleEditProduct}
                        className="w-full bg-[#f65215] hover:bg-[#e04a0f] text-white"
                      >
                        Save Changes
                      </Button>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
              {/* Chat Sessions List */}
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-200">
                  <h2 className="font-semibold text-black">Chat Sessions</h2>
                </div>
                <div className="overflow-y-auto h-[calc(100%-60px)]">
                  {chatSessions.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                      <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p>No chat sessions yet</p>
                    </div>
                  ) : (
                    chatSessions.map((session) => (
                      <button
                        key={session.customerName}
                        onClick={() => handleSelectCustomer(session.customerName)}
                        className={`w-full p-4 text-left border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                          selectedCustomer === session.customerName ? 'bg-[#f65215]/10 border-l-4 border-l-[#f65215]' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-gray-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-black truncate">{session.customerName}</p>
                            <p className="text-sm text-gray-500 truncate">
                              {session.messages[session.messages.length - 1]?.message || 'No messages'}
                            </p>
                          </div>
                          <span className="text-xs text-gray-400">
                            {new Date(session.lastActive).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>

              {/* Chat Messages */}
              <div className="lg:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden flex flex-col">
                {selectedCustomer ? (
                  <>
                    <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#f65215] rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-black">{selectedCustomer}</p>
                          <p className="text-xs text-green-600">Online</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                      {selectedMessages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex ${msg.isAdmin ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[70%] px-4 py-2 rounded-lg ${
                              msg.isAdmin
                                ? 'bg-[#f65215] text-white rounded-br-none'
                                : 'bg-gray-100 text-black rounded-bl-none'
                            }`}
                          >
                            <p className="text-sm">{msg.message}</p>
                            <span className="text-xs opacity-70 mt-1 block">
                              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 border-t border-gray-200">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={replyMessage}
                          onChange={(e) => setReplyMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSendReply()}
                          placeholder="Type your reply..."
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:border-[#f65215] focus:ring-2 focus:ring-[#f65215]/20 outline-none"
                        />
                        <button
                          onClick={handleSendReply}
                          disabled={!replyMessage.trim()}
                          className="p-2 bg-[#f65215] text-white rounded-lg hover:bg-[#e04a0f] transition-colors disabled:opacity-50"
                        >
                          <Send className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="h-full flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                      <p>Select a chat session to view messages</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
