import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Zap, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Quality First",
      description: "We carefully curate every item to ensure it meets our high standards of craftsmanship."
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "We believe in supporting local artisans and preserving cultural heritage."
    },
    {
      icon: Zap,
      title: "Fast & Reliable",
      description: "Quick shipping and excellent customer service are our priorities."
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Bringing heritage crafts from around the world right to your doorstep."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-neutral-50)]">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-white py-20"
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">About Us</h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
            Preserving heritage, celebrating craftsmanship, and bringing authentic cultural treasures to your home.
          </p>
        </div>
      </motion.section>

      {/* Company Story */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-16 md:py-24 container mx-auto px-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-display font-bold text-[var(--color-primary)] mb-6">
              Our Story
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed text-lg">
              Founded with a passion for preserving traditional craftmanship, our platform connects artisans and heritage makers with customers who appreciate authentic, handcrafted goods.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed text-lg">
              Every product in our collection tells a story of dedication, skill, and cultural heritage. We work directly with artisans to ensure fair compensation and sustainable practices.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              Our mission is simple: to celebrate the beauty of handmade crafts and keep traditional arts alive for generations to come.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl p-8"
          >
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-5xl font-bold text-[var(--color-primary)] mb-2">500+</h3>
                <p className="text-gray-700 font-semibold">Artisans Supported</p>
              </div>
              <div className="text-center">
                <h3 className="text-5xl font-bold text-[var(--color-accent)] mb-2">10K+</h3>
                <p className="text-gray-700 font-semibold">Happy Customers</p>
              </div>
              <div className="text-center">
                <h3 className="text-5xl font-bold text-[var(--color-primary)] mb-2">50+</h3>
                <p className="text-gray-700 font-semibold">Countries Reached</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Values Section */}
      <motion.section 
        className="py-16 md:py-24 bg-white"
      >
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-display font-bold text-center text-[var(--color-primary)] mb-16"
          >
            Our Values
          </motion.h2>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 hover:shadow-xl transition-shadow"
                >
                  <IconComponent className="w-12 h-12 text-[var(--color-primary)] mb-4" />
                  <h3 className="text-xl font-bold text-[var(--color-primary)] mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* Why Choose Us */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-16 md:py-24 container mx-auto px-4"
      >
        <h2 className="text-4xl font-display font-bold text-center text-[var(--color-primary)] mb-16">
          Why Choose Us?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-md p-8 border-l-4 border-[var(--color-primary)]"
          >
            <h3 className="text-2xl font-bold text-[var(--color-primary)] mb-4">Authentic</h3>
            <p className="text-gray-700">
              Every product is genuine and directly sourced from skilled artisans who pour their heart into their craft.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-lg shadow-md p-8 border-l-4 border-[var(--color-accent)]"
          >
            <h3 className="text-2xl font-bold text-[var(--color-accent)] mb-4">Fair Trade</h3>
            <p className="text-gray-700">
              We ensure artisans receive fair compensation and work under ethical conditions, supporting sustainable livelihoods.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg shadow-md p-8 border-l-4 border-[var(--color-primary)]"
          >
            <h3 className="text-2xl font-bold text-[var(--color-primary)] mb-4">Trusted</h3>
            <p className="text-gray-700">
              With excellent customer reviews and a commitment to quality, we've built trust with thousands of happy customers worldwide.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-16 md:py-24 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-white"
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-display font-bold mb-4">Ready to Discover?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Browse our collection of authentic, handcrafted treasures and support artisans around the world.
          </p>
          <Link to="/products">
            <Button 
              size="lg" 
              className="bg-white text-[var(--color-primary)] hover:bg-gray-100 font-bold text-lg px-8 py-6 rounded-lg transition-colors"
            >
              Explore Collection
            </Button>
          </Link>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-16 md:py-24 container mx-auto px-4"
      >
        <h2 className="text-4xl font-display font-bold text-center text-[var(--color-primary)] mb-12">
          Get in Touch
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <h3 className="font-bold text-[var(--color-primary)] mb-2 text-lg">Email</h3>
            <p className="text-gray-700">hello@heritage.com</p>
          </div>
          <div className="text-center">
            <h3 className="font-bold text-[var(--color-primary)] mb-2 text-lg">Phone</h3>
            <p className="text-gray-700">+1 (555) 123-4567</p>
          </div>
          <div className="text-center">
            <h3 className="font-bold text-[var(--color-primary)] mb-2 text-lg">Location</h3>
            <p className="text-gray-700">Global Community</p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
