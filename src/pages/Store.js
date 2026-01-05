import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Store = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const products = [
    {
      id: 1,
      name: "Homeopathic First Aid Kit",
      description: "Essential homeopathic remedies for common first aid situations",
      price: 49.99,
      category: "Kits",
      image: "🩹",
      rating: 4.8,
      reviews: 24,
      inStock: true
    },
    {
      id: 2,
      name: "Arnica Montana 30C",
      description: "Natural remedy for bruises, sprains, and muscle pain",
      price: 12.99,
      category: "Remedies",
      image: "🌿",
      rating: 4.9,
      reviews: 18,
      inStock: true
    },
    {
      id: 3,
      name: "Chamomilla 30C",
      description: "Gentle remedy for teething, colic, and irritability",
      price: 12.99,
      category: "Remedies",
      image: "🌼",
      rating: 4.7,
      reviews: 15,
      inStock: true
    },
    {
      id: 4,
      name: "Stress Relief Kit",
      description: "Complete kit for managing stress and anxiety naturally",
      price: 39.99,
      category: "Kits",
      image: "🧘",
      rating: 4.6,
      reviews: 22,
      inStock: true
    },
    {
      id: 5,
      name: "Homeopathic Materia Medica",
      description: "Comprehensive guide to homeopathic remedies",
      price: 29.99,
      category: "Books",
      image: "📚",
      rating: 4.9,
      reviews: 31,
      inStock: true
    },
    {
      id: 6,
      name: "Belladonna 30C",
      description: "Remedy for fever, inflammation, and acute conditions",
      price: 12.99,
      category: "Remedies",
      image: "🌺",
      rating: 4.8,
      reviews: 12,
      inStock: false
    },
    {
      id: 7,
      name: "Children's Health Kit",
      description: "Safe remedies for common childhood illnesses",
      price: 34.99,
      category: "Kits",
      image: "👶",
      rating: 4.7,
      reviews: 19,
      inStock: true
    },
    {
      id: 8,
      name: "Case Taking Guide",
      description: "Step-by-step guide to effective case taking",
      price: 19.99,
      category: "Books",
      image: "📖",
      rating: 4.5,
      reviews: 8,
      inStock: true
    },
    {
      id: 9,
      name: "Nux Vomica 30C",
      description: "Remedy for digestive issues and overindulgence",
      price: 12.99,
      category: "Remedies",
      image: "🌰",
      rating: 4.6,
      reviews: 14,
      inStock: true
    }
  ];

  const categories = ['All', 'Kits', 'Remedies', 'Books', 'Accessories'];

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Homeopathic <span className="text-green-600">Store</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Shop for high-quality homeopathic remedies, educational materials, 
                and health kits to support your natural healing journey.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                  selectedCategory === category
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-green-100 hover:text-green-700'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="text-center mb-4">
                    <div className="text-3xl mb-4">{product.image}</div>
                    <div className="flex items-center justify-center mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-green-600">${product.price}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      product.inStock 
                        ? 'bg-green-100 text-green-600' 
                        : 'bg-red-100 text-red-600'
                    }`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                  
                  <button
                    disabled={!product.inStock}
                    className={`w-full py-2 px-4 rounded-lg font-semibold transition-colors duration-200 ${
                      product.inStock
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our most popular and highly-rated homeopathic products
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-2xl mb-4">{product.image}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                <div className="text-2xl font-bold text-green-600 mb-4">${product.price}</div>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200">
                  View Details
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Stay Updated</h2>
            <p className="text-xl text-green-100 mb-8">
              Subscribe to our newsletter for product updates, health tips, and special offers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Store;
