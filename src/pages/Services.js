import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      title: "Homeopathic Consultation",
      description: "Comprehensive health assessment and personalized treatment plans using natural homeopathic remedies.",
      icon: "🩺",
      features: ["Detailed case taking", "Individualized treatment", "Follow-up care", "Health monitoring"],
      duration: "60-90 minutes",
      price: "Starting from $80"
    },
    {
      title: "Chronic Disease Management",
      description: "Specialized care for long-term health conditions with gentle, effective homeopathic treatments.",
      icon: "💉",
      features: ["Diabetes management", "Hypertension care", "Arthritis treatment", "Autoimmune disorders"],
      duration: "Ongoing treatment",
      price: "Starting from $100"
    },
    {
      title: "Pediatric Care",
      description: "Safe and gentle homeopathic treatments specifically designed for children and infants. To ensure the prevention of side effects .",
      icon: "👶",
      features: ["Child-friendly approach", "Safe remedies", "Growth monitoring", "Developmental support"],
      duration: "30-45 minutes",
      price: "Starting from $60"
    },
    {
      title: "Women's Health",
      description: "Comprehensive care for women's health issues including hormonal balance and reproductive health.",
      icon: "👩",
      features: ["Hormonal disorders", "Pregnancy care", "Menopause support", "Fertility issues"],
      duration: "45-60 minutes",
      price: "Starting from $90"
    },
    {
      title: "Mental Health Support",
      description: "Natural approaches to mental wellness including anxiety, depression, and stress management.",
      icon: "🧠",
      features: ["Anxiety treatment", "Depression care", "Stress management", "Sleep disorders"],
      duration: "60-75 minutes",
      price: "Starting from $85"
    },
    {
      title: "Acute Care",
      description: "Immediate relief for acute conditions like colds, flu, injuries, and sudden health issues.",
      icon: "🚑",
      features: ["Quick relief", "Emergency care", "Pain management", "Injury treatment"],
      duration: "30-45 minutes",
      price: "Starting from $70"
    },
    {
      title: "Allergy Treatment",
      description: "Natural solutions for seasonal allergies, food sensitivities, and environmental allergies.",
      icon: "🤧",
      features: ["Seasonal allergies", "Food sensitivities", "Environmental allergies", "Skin reactions"],
      duration: "45-60 minutes",
      price: "Starting from $75"
    },
    {
      title: "Digestive Health",
      description: "Comprehensive care for digestive issues including IBS, acid reflux, and gut health.",
      icon: "🫀",
      features: ["IBS treatment", "Acid reflux", "Gut health", "Food intolerances"],
      duration: "45-60 minutes",
      price: "Starting from $80"
    },
    {
      title: "Skin Conditions",
      description: "Natural treatment for eczema, psoriasis, acne, and other skin-related conditions.",
      icon: "✨",
      features: ["Eczema treatment", "Psoriasis care", "Acne solutions", "Skin allergies"],
      duration: "45-60 minutes",
      price: "Starting from $85"
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Initial Consultation",
      description: "Comprehensive health assessment including detailed case taking, medical history, and current symptoms.",
      icon: "📋"
    },
    {
      step: "2",
      title: "Analysis & Diagnosis",
      description: "Thorough analysis of your case to identify the root cause and develop a personalized treatment plan.",
      icon: "🔍"
    },
    {
      step: "3",
      title: "Treatment Plan",
      description: "Prescription of appropriate homeopathic remedies and lifestyle recommendations tailored to your needs.",
      icon: "💊"
    },
    {
      step: "4",
      title: "Follow-up Care",
      description: "Regular follow-up appointments to monitor progress and adjust treatment as needed.",
      icon: "📈"
    }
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
                Our <span className="text-green-600">Services</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive homeopathic care tailored to your individual health needs. 
                We offer a wide range of services to help you achieve optimal wellness.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Treatment Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional homeopathic treatment for various health conditions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100"
              >
                <div className="text-center mb-6">
                  <div className="text-lg mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                </div>
                
                <div className="space-y-4">
                  <div className="border-t pt-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">Key Features</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium text-gray-900">{service.duration}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm mt-2">
                      <span className="text-gray-600">Price:</span>
                      <span className="font-bold text-green-600">{service.price}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Treatment Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach to ensure the best possible outcomes for your health
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">{step.step}</span>
                  </div>
                  <div className="text-lg mb-4">{step.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Specializations</h2>
              <p className="text-lg text-gray-600 mb-8">
                Dr.  specializes in treating a wide range of health conditions using 
                evidence-based homeopathic principles and personalized care approaches.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">Chronic Diseases</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">Pediatric Care</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">Women's Health</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">Mental Health</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">Allergies</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">Digestive Issues</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">Skin Conditions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">Acute Care</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-green-100 to-blue-100 p-8 rounded-2xl"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Our Services?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Personalized Treatment</h4>
                    <p className="text-gray-600 text-sm">Every treatment plan is tailored to your specific needs and health history.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Natural & Safe</h4>
                    <p className="text-gray-600 text-sm">All treatments use natural remedies with minimal side effects.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Expert Care</h4>
                    <p className="text-gray-600 text-sm">26+ years of experience in homeopathic medicine and patient care.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Holistic Approach</h4>
                    <p className="text-gray-600 text-sm">We treat the whole person, not just symptoms.</p>
                  </div>
                </div>
              </div>
            </motion.div>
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
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Your Treatment?</h2>
            <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              Book your consultation today and take the first step towards better health with our expert homeopathic care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/consultation"
                className="bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
              >
                Book Consultation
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

export default Services;
