import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Star, Truck, ShieldCheck, Heart, Plus, Minus } from 'lucide-react';
import api from '../lib/axios';
import { Button } from '../components/ui/button';
import { motion } from 'framer-motion';

const fetchProduct = async (id) => {
  const { data } = await api.get(`/products/getProduct/${id}`);
  return data.product;
};

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  
  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProduct(id),
  });

  const handleAddToCart = () => {
    // Get existing cart from localStorage
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      // Add new item to cart
      cart.push({
        id: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        category: product.category,
        quantity: quantity
      });
    }
    
    // Save updated cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Dispatch event to notify other components
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart } }));
    
    // Show success message
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
    
    // Reset quantity
    setQuantity(1);
  };

  if (isLoading) return <div className="min-h-[50vh] flex items-center justify-center">Loading...</div>;
  if (isError) return <div className="min-h-[50vh] flex items-center justify-center text-red-500">Error loading product</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Gallery */}
        <div className="space-y-4">
             <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden relative group">
                <img 
                    src={product.imageUrl || "https://placehold.co/600x600?text=No+Image"} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
             </div>
        </div>

        {/* Details */}
        <div className="space-y-6">
             <div>
                <h1 className="text-3xl md:text-4xl font-bold font-display text-[var(--color-primary)] mb-2">{product.name}</h1>
                <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-yellow-400">
                        {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <span className="text-sm text-gray-500">(24 reviews)</span>
                </div>
                <p className="text-2xl font-bold text-[var(--color-neutral-900)]">
                  Rs. {product.price?.toLocaleString()}
                </p>
                <div className="mt-3">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${product.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {product.inStock ? '✓ In Stock' : 'Out of Stock'}
                  </span>
                </div>
             </div>

             <div className="prose prose-sm text-gray-600">
                <p>{product.description}</p>
             </div>

             <div className="space-y-4 pt-6 border-t border-gray-100">
                 {/* Quantity Selector */}
                 <div className="flex items-center gap-4">
                    <span className="text-lg font-semibold text-gray-700">Quantity:</span>
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-2 hover:bg-gray-100 transition-colors"
                        disabled={quantity <= 1}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <input 
                        type="number" 
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-12 text-center border-0 focus:outline-none font-bold"
                        min="1"
                      />
                      <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-2 hover:bg-gray-100 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                 </div>

                 {/* Add to Cart Button */}
                 <div className="flex items-center gap-4">
                     <motion.div whileTap={{ scale: 0.95 }} className="flex-1">
                        <Button 
                          onClick={handleAddToCart}
                          disabled={!product.inStock}
                          className={`w-full h-12 text-lg shadow-lg hover:shadow-xl transition-all font-bold ${addedToCart ? 'bg-green-500' : 'bg-[var(--color-primary)]'} ${!product.inStock && 'opacity-50 cursor-not-allowed'}`}
                        >
                          {addedToCart ? '✓ Added to Cart!' : 'Add to Cart'}
                        </Button>
                     </motion.div>
                     <Button variant="outline" size="icon" className="h-12 w-12 text-gray-400 hover:text-red-500 hover:border-red-500">
                         <Heart className="w-6 h-6" />
                     </Button>
                 </div>
             </div>

             <div className="grid grid-cols-2 gap-4 pt-6 text-sm text-gray-600">
                 <div className="flex items-center gap-2">
                     <Truck className="w-5 h-5 text-[var(--color-accent)]" />
                     <span>Free delivery in major cities</span>
                 </div>
                 <div className="flex items-center gap-2">
                     <ShieldCheck className="w-5 h-5 text-[var(--color-accent)]" />
                     <span>Authenticity Guaranteed</span>
                 </div>
             </div>
        </div>
      </div>
    </div>
  );
}
