import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import TestimonialCard from '../components/TestimonialCard';

const Home = () => {
  const services = [
    {
      title: "Homeopathic Consultation",
      description: "Comprehensive health assessment and personalized treatment plans using natural homeopathic remedies.",
      icon: "🩺",
      features: ["Detailed case taking", "Individualized treatment", "Follow-up care"]
    },
    {
      title: "Chronic Disease Management",
      description: "Specialized care for long-term health conditions with gentle, effective homeopathic treatments.",
      icon: "💉",
      features: ["Diabetes management", "Hypertension care", "Arthritis treatment"]
    },
    {
      title: "Pediatric Care",
      description: "Safe and gentle homeopathic treatments specifically designed for children and infants.",
      icon: "👶",
      features: ["Child-friendly approach", "Safe remedies", "Growth monitoring"]
    },
    {
      title: "Women's Health",
      description: "Comprehensive care for women's health issues including hormonal balance and reproductive health.",
      icon: "👩",
      features: ["Hormonal disorders", "Pregnancy care", "Menopause support"]
    },
    {
      title: "Mental Health Support",
      description: "Natural approaches to mental wellness including anxiety, depression, and stress management.",
      icon: "🧠",
      features: ["Anxiety treatment", "Depression care", "Stress management"]
    },
    {
      title: "Acute Care",
      description: "Immediate relief for acute conditions like colds, flu, injuries, and sudden health issues.",
      icon: "🚑",
      features: ["Quick relief", "Emergency care", "Pain management"]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      condition: "Chronic Migraine",
      feedback: "After years of conventional treatment, homeopathy finally gave me relief from my migraines. Dr. Abdul Qadeer's approach is truly holistic.",
      rating: 5
    },
    {
      name: "Michael Chen",
      condition: "Allergies",
      feedback: "My seasonal allergies are completely under control now. The treatment was gentle and effective.",
      rating: 5
    },
    {
      name: "Emma Williams",
      condition: "Anxiety",
      feedback: "The homeopathic treatment for my anxiety has been life-changing. I feel more balanced and calm.",
      rating: 5
    }
  ];

  const stats = [
    { number: "5000+", label: "Patients Treated" },
    { number: "26+", label: "Years Experience" },
    { number: "95%", label: "Success Rate" },
    { number: "24/7", label: "Emergency Support" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32" style={{
        backgroundImage: 'linear-gradient(rgba(254, 252, 232, 0.9), rgba(255, 237, 213, 0.9)), url(/src/assets/images/hero-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-5xl md:text-6xl font-bold text-amber-800 mb-6 leading-tight">
                  Natural
                  <br />
                  <span className="text-amber-900">Remedies</span>
                </h1>
                <p className="text-lg text-amber-700 mb-2 font-arabic" dir="rtl">
                  وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ
                </p>
                <p className="text-sm text-amber-600 mb-4">
                  "And when I am ill, He heals me" (Quran 80:26)
                </p>
                <p className="text-lg font-semibold text-amber-800 mb-6">
                  Dr. Abdul Qadeer - Homeopathic Specialist
                </p>
                <p className="text-lg text-amber-700 leading-relaxed mb-8">
                  Experience the power of natural healing with our professional homeopathic treatment and consultation services. 
                  Your journey to better health starts here with gentle, effective remedies.
                </p>
                <Link
                  to="/consultation"
                  className="inline-block bg-orange-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-orange-600 transition-colors duration-200 shadow-lg"
                >
                  Book Your appointment
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-amber-200 to-orange-300 rounded-2xl p-8 relative overflow-hidden">
                {/* Watercolor Background Elements */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-4 left-4 w-16 h-16 bg-yellow-300 rounded-full"></div>
                  <div className="absolute top-8 right-8 w-12 h-12 bg-orange-300 rounded-full"></div>
                  <div className="absolute bottom-6 left-8 w-20 h-20 bg-amber-300 rounded-full"></div>
                  <div className="absolute bottom-4 right-4 w-14 h-14 bg-yellow-400 rounded-full"></div>
                </div>
                
                <div className="relative z-10">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-amber-800 mb-2">Natural Remedies</h3>
                    <p className="text-amber-700">Traditional Homeopathic Care</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    {/* Homeopathic Products */}
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 shadow-md">
                        <div className="w-8 h-8 bg-amber-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                          <span className="text-sm">💊</span>
                        </div>
                        <p className="text-xs text-amber-800 text-center">Globules</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 shadow-md">
                        <div className="w-8 h-8 bg-amber-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                          <span className="text-sm">🌿</span>
                        </div>
                        <p className="text-xs text-amber-800 text-center">Herbs</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 shadow-md">
                        <div className="w-8 h-8 bg-amber-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                          <span className="text-sm">🧴</span>
                        </div>
                        <p className="text-xs text-amber-800 text-center">Tinctures</p>
                      </div>
                      
                      <div className="bg-white rounded-lg p-4 shadow-md">
                        <div className="w-8 h-8 bg-amber-100 rounded-full mx-auto mb-2 flex items-center justify-center">
                          <span className="text-sm">🥄</span>
                        </div>
                        <p className="text-xs text-amber-800 text-center">Remedies</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center bg-gray-50 rounded-lg p-6 hover:bg-green-50 transition-colors duration-300"
              >
                <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive homeopathic care tailored to your individual health needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8"
              >
                <div className="text-center mb-6">
                <div className="w-8 h-8 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-sm">{service.icon}</span>
                </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
                
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Haris Homeopathic Clinic?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide exceptional care with a personal touch, ensuring every patient receives the best possible treatment.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-xs">✓</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Care</h3>
                    <p className="text-gray-600">26+ years of experience in homeopathic medicine with specialized training and certifications.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-xs">✓</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Personalized Treatment</h3>
                    <p className="text-gray-600">Every patient receives individualized care based on their unique symptoms and health history.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-xs">✓</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Natural & Safe</h3>
                    <p className="text-gray-600">All treatments use natural remedies that are safe for all ages with minimal side effects.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-xs">✓</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Holistic Approach</h3>
                    <p className="text-gray-600">We treat the whole person, not just symptoms, addressing physical, mental, and emotional health.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-2xl"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Ready to Start Your Healing Journey?</h3>
                <p className="text-gray-600 mb-6">
                  Book your consultation today and take the first step towards better health with our expert homeopathic care.
                </p>
                <Link
                  to="/consultation"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
                >
                  Schedule Consultation
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Patients Say</h2>
            <p className="text-xl text-gray-600">Real stories from patients who have experienced the healing power of homeopathy</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <TestimonialCard
                  name={testimonial.name}
                  condition={testimonial.condition}
                  feedback={testimonial.feedback}
                  rating={testimonial.rating}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Experience Natural Healing?</h2>
            <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              Don't wait to start your journey to better health. Book your consultation today and discover the power of homeopathic medicine.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/consultation"
                className="bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
              >
                Book Your Consultation
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-green-600 transition-colors duration-200"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;