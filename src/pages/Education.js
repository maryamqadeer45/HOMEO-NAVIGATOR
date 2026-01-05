import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Education = () => {
  const courses = [
    {
      title: "Introduction to Homeopathy",
      description: "Learn the basic principles of homeopathic medicine and how it works",
      duration: "2 hours",
      level: "Beginner",
      price: "Free",
      topics: ["History of Homeopathy", "Basic Principles", "Remedy Selection", "Case Taking"]
    },
    {
      title: "Homeopathic First Aid",
      description: "Essential homeopathic remedies for common first aid situations",
      duration: "3 hours",
      level: "Intermediate",
      price: "$49",
      topics: ["Injuries", "Burns", "Cuts", "Bruises", "Emergency Remedies"]
    },
    {
      title: "Chronic Disease Management",
      description: "Advanced techniques for managing chronic conditions with homeopathy",
      duration: "4 hours",
      level: "Advanced",
      price: "$99",
      topics: ["Diabetes", "Hypertension", "Arthritis", "Autoimmune Disorders"]
    },
    {
      title: "Pediatric Homeopathy",
      description: "Safe and effective homeopathic treatment for children",
      duration: "3 hours",
      level: "Intermediate",
      price: "$79",
      topics: ["Child Development", "Common Childhood Illnesses", "Dosage Guidelines", "Safety"]
    },
    {
      title: "Mental Health & Homeopathy",
      description: "Natural approaches to mental wellness and emotional healing",
      duration: "3.5 hours",
      level: "Intermediate",
      price: "$89",
      topics: ["Anxiety", "Depression", "Stress Management", "Emotional Trauma"]
    },
    {
      title: "Women's Health & Homeopathy",
      description: "Comprehensive care for women's health issues",
      duration: "4 hours",
      level: "Advanced",
      price: "$109",
      topics: ["Hormonal Balance", "Pregnancy", "Menopause", "Fertility"]
    }
  ];

  const resources = [
    {
      title: "Homeopathic Materia Medica",
      description: "Comprehensive guide to homeopathic remedies and their uses",
      type: "Reference Book",
      format: "PDF"
    },
    {
      title: "Case Taking Guidelines",
      description: "Step-by-step guide to effective case taking in homeopathy",
      type: "Guide",
      format: "PDF"
    },
    {
      title: "Remedy Selection Chart",
      description: "Quick reference chart for common conditions and remedies",
      type: "Chart",
      format: "PDF"
    },
    {
      title: "Dosage Guidelines",
      description: "Safe and effective dosage recommendations for different age groups",
      type: "Guide",
      format: "PDF"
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
                Health <span className="text-green-600">Education</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Learn about homeopathic medicine, natural healing, and wellness through 
                our comprehensive educational programs and resources.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Educational Courses</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive courses designed to educate you about homeopathic medicine and natural healing
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    course.level === 'Beginner' ? 'bg-green-100 text-green-600' :
                    course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-red-100 text-red-600'
                  }`}>
                    {course.level}
                  </span>
                  <span className="text-2xl font-bold text-green-600">{course.price}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
                
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {course.duration}
                </div>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Topics Covered:</h4>
                  <ul className="space-y-1">
                    {course.topics.map((topic, topicIndex) => (
                      <li key={topicIndex} className="flex items-center text-sm text-gray-600">
                        <svg className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200">
                  Enroll Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Educational Resources</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Free resources to help you learn more about homeopathic medicine and natural healing
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {resources.map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{resource.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{resource.description}</p>
                </div>
                
                <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                  <span>{resource.type}</span>
                  <span>{resource.format}</span>
                </div>
                
                <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200">
                  Download
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Webinar Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Upcoming Webinars</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our live educational sessions and learn from Dr. Haris directly
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Introduction to Homeopathic Medicine",
                date: "January 15, 2025",
                time: "7:00 PM EST",
                description: "Learn the basics of homeopathic medicine and how it can benefit your health"
              },
              {
                title: "Natural Approaches to Stress Management",
                date: "January 22, 2025",
                time: "7:00 PM EST",
                description: "Discover homeopathic remedies and techniques for managing stress naturally"
              }
            ].map((webinar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">{webinar.title}</h3>
                <div className="flex items-center text-sm text-gray-600 mb-3">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {webinar.date} at {webinar.time}
                </div>
                <p className="text-gray-600 mb-4">{webinar.description}</p>
                <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200">
                  Register Now
                </button>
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
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Learn More?</h2>
            <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              Start your journey into homeopathic medicine today. Enroll in our courses 
              or download our free resources to begin learning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/consultation"
                className="bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
              >
                Book Consultation
              </Link>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-green-600 transition-colors duration-200">
                View All Courses
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Education;
