import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About = () => {
  const achievements = [
    {
      title: "26+ Years Experience",
      description: "Extensive experience in homeopathic medicine and patient care",
      icon: "🏆"
    },
    {
      title: "5000+ Patients Treated",
      description: "Successfully treated hundreds of patients with various conditions",
      icon: "👥"
    },
    {
      title: "95% Success Rate",
      description: "High success rate in treating chronic and acute conditions",
      icon: "📈"
    },
    {
      title: "Continuous Learning",
      description: "Regular participation in homeopathic conferences and workshops",
      icon: "🎓"
    }
  ];

  const values = [
    {
      title: "Patient-Centered Care",
      description: "Every treatment plan is tailored to the individual patient's needs, symptoms, and health history.",
      icon: "❤️"
    },
    {
      title: "Natural Healing",
      description: "We believe in the body's natural ability to heal when given the right support and remedies.",
      icon: "🌿"
    },
    {
      title: "Holistic Approach",
      description: "We treat the whole person, considering physical, mental, and emotional aspects of health.",
      icon: "🧘"
    },
    {
      title: "Evidence-Based Practice",
      description: "Our treatments are based on proven homeopathic principles and clinical experience.",
      icon: "🔬"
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
                About <span className="text-green-600">Haris Homeopathic Clinic</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Dedicated to providing exceptional homeopathic care with a personal touch, 
                helping patients achieve optimal health through natural healing.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Doctor Profile Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-gradient-to-br from-green-100 to-blue-100 p-8 rounded-2xl">
                <div className="w-32 h-32 bg-green-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">AQ</span>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Dr. Abdul Qadeer</h2>
                <p className="text-lg text-gray-600 mb-6 text-center">Licensed Homeopathic Physician</p>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Education & Training</h3>
                      <p className="text-gray-600">Master's in Homeopathic Medicine from prestigious institutions with specialized training in chronic disease management.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Specializations</h3>
                      <p className="text-gray-600">Chronic diseases, pediatric care, women's health, mental health, and acute conditions.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Philosophy</h3>
                      <p className="text-gray-600">Believes in treating the root cause of illness rather than just symptoms, using gentle and natural remedies.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Haris Homeopathic Clinic was founded with a simple yet powerful vision: to provide 
                  accessible, effective, and natural healthcare solutions to our community. Dr. Abdul Qadeer 
                  established this clinic after witnessing the transformative power of homeopathic 
                  medicine in his own family and patients.
                </p>
                <p>
                  With over 26+ years of experience in homeopathic medicine, Dr. Abdul Qadeer has dedicated 
                  his career to helping patients achieve optimal health through personalized treatment 
                  plans that address not just symptoms, but the underlying causes of illness.
                </p>
                <p>
                  Our clinic has grown from a small practice to a trusted healthcare provider, 
                  serving hundreds of patients with various health conditions. We pride ourselves 
                  on our patient-centered approach, where every individual receives the attention 
                  and care they deserve.
                </p>
                <p>
                  Today, we continue to uphold our founding principles while embracing modern 
                  practices and continuous learning to provide the best possible care to our patients.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Years of dedication and commitment to excellence in homeopathic care
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-lg mb-4">{achievement.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at Haris Homeopathic Clinic
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="text-lg flex-shrink-0">{value.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-xl">🎯</span>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                To provide compassionate, effective, and personalized homeopathic care that empowers 
                patients to achieve optimal health and wellness. We are committed to treating each 
                patient as a unique individual and addressing the root causes of illness through 
                natural, gentle, and holistic approaches.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-xl">👁️</span>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                To be the leading homeopathic clinic in our community, recognized for excellence 
                in patient care, innovation in treatment approaches, and commitment to advancing 
                the practice of homeopathic medicine. We envision a future where natural healing 
                is accessible to all and where patients can achieve lasting health and vitality.
              </p>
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
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Experience Our Care?</h2>
            <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              Join hundreds of patients who have found healing and wellness through our personalized homeopathic care.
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
                Contact Us Today
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
