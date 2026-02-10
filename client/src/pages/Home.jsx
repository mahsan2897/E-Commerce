import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { Heart, Truck, Shield, Clock } from 'lucide-react';
import api from '../lib/axios';

export default function Home() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoadingProducts(true);
      const response = await api.get('/products/getAllProducts');
      // Show first 6 products
      setProducts(response.data.products.slice(0, 6) || []);
    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts([]);
    } finally {
      setLoadingProducts(false);
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <div className="flex flex-col gap-0 pb-16">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full bg-gradient-to-br from-[var(--color-primary)] via-[var(--color-primary)] to-[#5a4a8a] text-[var(--color-primary-foreground)] overflow-hidden flex items-center justify-center">
         {/* Background Animated Pattern */}
         <div className="absolute inset-0 opacity-20 pointer-events-none" 
              style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
              }} 
         />
         
         {/* Floating shapes */}
         <div className="absolute top-20 right-10 w-72 h-72 bg-[var(--color-accent)] rounded-full opacity-10 blur-3xl"></div>
         <div className="absolute bottom-20 left-10 w-96 h-96 bg-[var(--color-accent)] rounded-full opacity-5 blur-3xl"></div>
         
         {/* Content */}
         <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
                <div className="inline-block px-4 py-2 bg-[var(--color-accent)] text-[var(--color-accent-foreground)] rounded-full text-xs font-bold uppercase tracking-widest">
                    Welcome to BAZAAR
                </div>
                <h1 className="text-6xl md:text-7xl font-bold font-display leading-tight">
                    Discover <br/> <span className="text-[var(--color-accent)]">Artisan</span><br/> Excellence
                </h1>
                <p className="text-lg md:text-xl opacity-90 max-w-lg leading-relaxed">
                    Experience the finest handcrafted products from skilled artisans. Each piece tells a story of tradition, quality, and dedication.
                </p>
                <div className="flex gap-4 pt-6">
                    <Link to="/products">
                        <Button size="lg" className="bg-[var(--color-accent)] text-[var(--color-accent-foreground)] hover:bg-white hover:text-[var(--color-primary)] text-lg px-10 py-7 rounded-lg font-bold transition-all duration-300 transform hover:scale-105">
                            Shop Collection
                        </Button>
                    </Link>
                    <Link to="/products">
                        <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[var(--color-primary)] text-lg px-10 py-7 rounded-lg font-bold transition-all duration-300">
                            Browse
                        </Button>
                    </Link>
                </div>
            </motion.div>

            {/* Hero Image */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               className="relative hidden md:block"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)] to-transparent rounded-3xl translate-x-8 translate-y-8 opacity-40"></div>
                <img 
                    src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop" 
                    alt="Artisan crafts" 
                    className="relative rounded-3xl shadow-2xl object-cover h-[550px] w-full border-4 border-white/20"
                />
            </motion.div>
         </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: 'Handcrafted', desc: 'Artisan made with care' },
              { icon: Shield, title: 'Quality Assured', desc: '100% authentic products' },
              { icon: Truck, title: 'Fast Delivery', desc: 'Quick and safe shipping' },
              { icon: Clock, title: '24/7 Support', desc: 'Always here to help' }
            ].map((feature, i) => {
              const IconComponent = feature.icon;
              return (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5 }}
                  className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all"
                >
                  <div className="w-16 h-16 bg-[var(--color-accent)] rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-[var(--color-primary)]">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section - Dynamic */}
      {products.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold mb-4 text-[var(--color-primary)]">Featured Collections</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">Discover our latest artisan-crafted products</p>
              <div className="h-1 w-20 bg-[var(--color-accent)] mx-auto mt-6"></div>
            </div>
            
            {loadingProducts ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Loading products...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <Link key={product._id} to={`/products/${product._id}`}>
                    <motion.div 
                      whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                      className="group relative h-80 overflow-hidden rounded-2xl cursor-pointer shadow-lg bg-white transition-all"
                    >
                      <img 
                        src={product.imageUrl} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-between p-6">
                        <div className="text-right">
                          <span className="inline-block bg-[var(--color-accent)] text-white px-3 py-1 rounded-full text-sm font-bold">
                            {product.category}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-white font-display text-xl font-bold mb-2">{product.name}</h3>
                          <p className="text-gray-200 text-sm mb-3 line-clamp-2">{product.description}</p>
                          <div className="flex justify-between items-center">
                            <span className="text-[var(--color-accent)] font-bold text-lg">Rs. {product.price?.toLocaleString()}</span>
                            <span className={`text-sm font-semibold ${product.inStock ? 'text-green-400' : 'text-red-400'}`}>
                              {product.inStock ? 'In Stock' : 'Out of Stock'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            )}
            
            <div className="text-center mt-12">
              <Link to="/products">
                <Button size="lg" className="bg-[var(--color-accent)] text-white hover:bg-[var(--color-primary)] px-10 py-6 font-bold rounded-lg transition-all">
                  View All Products
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="bg-[var(--color-primary)] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '500+', label: 'Products' },
              { number: '50+', label: 'Artisans' },
              { number: '10K+', label: 'Happy Customers' },
              { number: '4.9★', label: 'Rating' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="text-4xl font-bold text-[var(--color-accent)] mb-2">{stat.number}</div>
                <div className="text-gray-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-[var(--color-primary)] to-[#5a4a8a]">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold font-display text-white mb-4">Stay Updated</h2>
            <p className="text-white/90 mb-8 text-lg">Subscribe to our newsletter for exclusive offers and new collections</p>
            
            <form onSubmit={handleSubscribe} className="flex gap-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-6 py-4 rounded-lg text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
              />
              <Button 
                type="submit"
                className="bg-[var(--color-accent)] hover:bg-white text-[var(--color-accent-foreground)] px-8 py-4 font-bold rounded-lg transition-all"
              >
                Subscribe
              </Button>
            </form>
            
            {subscribed && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-white mt-4 text-sm"
              >
                ✓ Thank you for subscribing!
              </motion.p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
