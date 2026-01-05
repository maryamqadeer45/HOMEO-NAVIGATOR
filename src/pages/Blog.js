import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Understanding Homeopathy: A Natural Approach to Healing",
      excerpt: "Discover the principles behind homeopathic medicine and how it can help restore your body's natural balance.",
      author: "Dr.Abdul Qadeer",
      date: "December 15, 2024",
      category: "Education",
      readTime: "5 min read",
      image: "🌿"
    },
    {
      id: 2,
      title: "Managing Chronic Pain with Homeopathic Remedies",
      excerpt: "Learn about natural approaches to chronic pain management and how homeopathy can provide lasting relief.",
      author: "Dr.Abdul Qadeer",
      date: "December 10, 2024",
      category: "Treatment",
      readTime: "7 min read",
      image: "💊"
    },
    {
      id: 3,
      title: "Homeopathic Care for Children: Safe and Effective",
      excerpt: "Why homeopathy is an excellent choice for pediatric care and how it can help your child's health naturally.",
      author: "Dr. Abdul Qadeer",
      date: "December 5, 2024",
      category: "Pediatric",
      readTime: "6 min read",
      image: "👶"
    },
    {
      id: 4,
      title: "Stress and Anxiety: Natural Solutions for Mental Wellness",
      excerpt: "Explore homeopathic approaches to managing stress and anxiety for better mental health and overall well-being.",
      author: "Dr.Abdul Qadeer",
      date: "November 28, 2024",
      category: "Mental Health",
      readTime: "8 min read",
      image: "🧘"
    },
    {
      id: 5,
      title: "Seasonal Allergies: Homeopathic Prevention and Treatment",
      excerpt: "How to prepare for allergy season and manage symptoms naturally with homeopathic remedies.",
      author: "Dr.Abdul Qadeer",
      date: "November 20, 2024",
      category: "Allergies",
      readTime: "5 min read",
      image: "🤧"
    },
    {
      id: 6,
      title: "Women's Health: Hormonal Balance Through Homeopathy",
      excerpt: "Understanding hormonal imbalances and how homeopathic treatment can restore natural balance.",
      author: "Dr. Abdul Qadeer",
      date: "November 15, 2024",
      category: "Women's Health",
      readTime: "6 min read",
      image: "🌸"
    }
  ];

  const categories = [
    "All", "Education", "Treatment", "Pediatric", "Mental Health", "Allergies", "Women's Health"
  ];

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
                Health <span className="text-green-600">Blog</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Stay informed about homeopathic health, wellness tips, and natural healing approaches. 
                Learn from our expert insights and patient success stories.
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
                className={`px-6 py-2 rounded-full font-medium transition-colors duration-200 ${
                  category === "All" 
                    ? "bg-green-600 text-white" 
                    : "bg-gray-100 text-gray-700 hover:bg-green-100 hover:text-green-700"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </span>
                  <span className="text-gray-600">{blogPosts[0].category}</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  {blogPosts[0].title}
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-6">
                  <span>By {blogPosts[0].author}</span>
                  <span>•</span>
                  <span>{blogPosts[0].date}</span>
                  <span>•</span>
                  <span>{blogPosts[0].readTime}</span>
                </div>
                <Link
                  to={`/blog/${blogPosts[0].id}`}
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
                >
                  Read Full Article
                </Link>
              </div>
              <div className="text-center">
                <div className="text-8xl mb-4">{blogPosts[0].image}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest Articles</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our collection of health articles, treatment guides, and wellness tips
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                    <span className="text-gray-500 text-sm">{post.readTime}</span>
                  </div>
                  
                  <div className="text-2xl mb-4 text-center">{post.image}</div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>By {post.author}</span>
                    <span>{post.date}</span>
                  </div>
                  
                  <Link
                    to={`/blog/${post.id}`}
                    className="text-green-600 font-semibold hover:text-green-700 transition-colors duration-200"
                  >
                    Read More →
                  </Link>
                </div>
              </motion.article>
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
            <h2 className="text-4xl font-bold text-white mb-6">Stay Updated with Health Tips</h2>
            <p className="text-xl text-green-100 mb-8">
              Subscribe to our newsletter for the latest health articles, treatment updates, and wellness tips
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

export default Blog;
