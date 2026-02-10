import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Trash2, Plus, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadCartItems();
    
    // Listen for changes from other tabs/windows
    const handleStorageChange = () => {
      loadCartItems();
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const loadCartItems = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartItems(cart);
  };

  const updateQuantity = (productId, quantity) => {
    const updatedCart = cartItems.map(item =>
      item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    // Dispatch event for header to update
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart: updatedCart } }));
  };

  const removeItem = (productId) => {
    const updatedCart = cartItems.filter(item => item.id !== productId);
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    // Dispatch event for header to update
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart: updatedCart } }));
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
      return (
          <div className="container mx-auto px-4 py-20 text-center space-y-6">
              <h2 className="text-3xl font-display font-bold">Your cart is empty</h2>
              <p className="text-gray-500">Looks like you haven't added any treasures yet.</p>
              <Link to="/products">
                  <Button size="lg" className="bg-[var(--color-primary)]">Start Shopping</Button>
              </Link>
          </div>
      )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-display font-bold mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white border border-gray-200 rounded-lg p-6 flex gap-6 hover:shadow-lg transition-shadow"
            >
              {/* Product Image */}
              <img 
                src={item.imageUrl} 
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg cursor-pointer hover:opacity-80"
                onClick={() => navigate(`/products/${item.id}`)}
              />

              {/* Product Details */}
              <div className="flex-1">
                <h3 className="font-bold text-lg text-[var(--color-primary)] cursor-pointer hover:text-[var(--color-accent)]"
                    onClick={() => navigate(`/products/${item.id}`)}>
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500 mb-2">{item.category}</p>
                <p className="text-xl font-bold text-[var(--color-accent)]">Rs. {item.price.toLocaleString()}</p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2 border border-gray-300 rounded-lg p-2">
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-bold">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Subtotal */}
              <div className="text-right min-w-[100px]">
                <p className="text-sm text-gray-500 mb-2">Subtotal</p>
                <p className="font-bold text-lg">₹{(item.price * item.quantity).toLocaleString()}</p>
              </div>

              {/* Delete Button */}
              <button 
                onClick={() => removeItem(item.id)}
                className="text-red-500 hover:text-red-700 transition-colors p-2"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="bg-slate-50 rounded-lg p-6 h-fit sticky top-4">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>
          
          <div className="space-y-4 mb-6 pb-6 border-b border-gray-300">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold">₹{totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Shipping</span>
              <span className="font-semibold text-green-600">Free</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tax (0%)</span>
              <span className="font-semibold">₹0</span>
            </div>
          </div>

          <div className="flex justify-between mb-6">
            <span className="text-lg font-bold">Total</span>
            <span className="text-2xl font-bold text-[var(--color-accent)]">₹{totalPrice.toLocaleString()}</span>
          </div>

          <Button 
            size="lg" 
            onClick={() => {
              // Check if user is logged in
              const userStr = localStorage.getItem('user');
              if (!userStr) {
                // Redirect to login with cart page as return path
                navigate('/login', { state: { from: { pathname: '/cart' } } });
              } else {
                const user = JSON.parse(userStr);
                // Check if user is admin
                if (user.role === 'admin' || user.role === 'super-admin') {
                  alert('Admins cannot checkout. Please use a regular customer account.');
                  return;
                }
                // Clear cart and redirect to success page
                navigate('/checkout-success');
              }
            }}
            className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-accent)] text-white font-bold py-3 rounded-lg transition-colors"
          >
            Proceed to Checkout
          </Button>

          <Link to="/products" className="block mt-4 text-center text-[var(--color-primary)] hover:underline font-medium">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
