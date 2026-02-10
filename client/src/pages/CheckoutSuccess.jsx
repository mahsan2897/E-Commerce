import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { motion } from 'framer-motion';

export default function CheckoutSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      // Redirect to login if not authenticated
      navigate('/login', { replace: true });
      return;
    }

    const user = JSON.parse(userStr);
    // Check if user is admin
    if (user.role === 'admin' || user.role === 'super-admin') {
      // Redirect admins to admin dashboard
      navigate('/admin', { replace: true });
      return;
    }

    // Clear cart after successful checkout
    localStorage.setItem('cart', JSON.stringify([]));
    // Dispatch event to update header cart badge
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart: [] } }));

    // Auto redirect after 10 seconds
    const timer = setTimeout(() => {
      navigate('/');
    }, 10000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center max-w-md w-full"
      >
        {/* Success Icon */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
          className="flex justify-center mb-6"
        >
          <CheckCircle className="w-24 h-24 text-green-500" />
        </motion.div>

        {/* Success Message */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold text-green-600">
            Success!
          </h1>
          
          <p className="text-2xl font-bold text-[var(--color-primary)] mt-4">
            Thank You for Shopping! 🎉
          </p>

          <div className="space-y-3 pt-6 text-gray-600">
            <p className="text-lg">
              Your order has been placed successfully
            </p>
            <p className="text-md">
              We appreciate your business and look forward to serving you again!
            </p>
            <p className="text-sm text-gray-500 pt-4">
              A confirmation email will be sent to you shortly.
            </p>
          </div>
        </motion.div>

        {/* Celebration Details */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-200"
        >
          <p className="text-sm text-gray-700">
            <span className="font-bold text-[var(--color-primary)]">Order ID:</span>
            <br />
            #{Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
        </motion.div>

        {/* Action Buttons */}
        <div className="space-y-3 mt-8">
          <Button 
            onClick={() => navigate('/')}
            size="lg" 
            className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-accent)] text-white font-bold rounded-lg transition-colors"
          >
            Continue Shopping
          </Button>
          
          <Button 
            onClick={() => navigate('/products')}
            variant="outline"
            size="lg" 
            className="w-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white font-bold rounded-lg transition-colors"
          >
            Browse Products
          </Button>
        </div>

        {/* Footer Message */}
        <p className="text-xs text-gray-500 mt-6">
          You will be redirected to home page in <span className="font-bold">10 seconds</span>...
        </p>
      </motion.div>
    </div>
  );
}
