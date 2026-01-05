import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import TestimonialCard from '../components/TestimonialCard';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      condition: "Chronic Migraine",
      feedback: "After years of conventional treatment, homeopathy finally gave me relief from my migraines. Dr. Abdul Qadeer's approach is truly holistic and the results speak for themselves.",
      rating: 5,
      treatment: "6 months",
      age: "34"
    },
    {
      name: "Michael Chen",
      condition: "Seasonal Allergies",
      feedback: "My seasonal allergies are completely under control now. The treatment was gentle and effective, and I haven't had a severe reaction in over a year.",
      rating: 5,
      treatment: "4 months",
      age: "28"
    },
    {
      name: "Emma Williams",
      condition: "Anxiety & Depression",
      feedback: "The homeopathic treatment for my anxiety has been life-changing. I feel more balanced and calm, and my overall quality of life has improved significantly.",
      rating: 5,
      treatment: "8 months",
      age: "42"
    },
    {
      name: "David Rodriguez",
      condition: "Arthritis",
      feedback: "The pain in my joints has reduced dramatically. Dr. Abdul Qadeer's personalized approach and natural remedies have given me my mobility back.",
      rating: 5,
      treatment: "10 months",
      age: "56"
    },
    {
      name: "Lisa Thompson",
      condition: "Eczema",
      feedback: "My skin condition has improved beyond my expectations. The treatment was gentle on my skin and the results are long-lasting.",
      rating: 5,
      treatment: "5 months",
      age: "29"
    },
    {
      name: "James Wilson",
      condition: "Digestive Issues",
      feedback: "IBS symptoms that plagued me for years are now under control. The holistic approach addressed not just the symptoms but the root cause.",
      rating: 5,
      treatment: "7 months",
      age: "38"
    },
    {
      name: "Maria Garcia",
      condition: "Insomnia",
      feedback: "I can finally sleep through the night. The natural remedies helped me establish a healthy sleep pattern without any side effects.",
      rating: 5,
      treatment: "3 months",
      age: "45"
    },
    {
      name: "Robert Brown",
      condition: "High Blood Pressure",
      feedback: "My blood pressure is now stable and within normal range. The treatment was gentle and effective, and I feel more energetic than ever.",
      rating: 5,
      treatment: "9 months",
      age: "52"
    },
    {
      name: "Jennifer Davis",
      condition: "Hormonal Imbalance",
      feedback: "My hormonal issues have been resolved naturally. Dr. Abdul Qadeer's understanding of women's health is exceptional, and I feel like myself again.",
      rating: 5,
      treatment: "6 months",
      age: "31"
    }
  ];

  const successStats = [
    { number: "95%", label: "Patient Satisfaction Rate" },
    { number: "5000+", label: "Successful Treatments" },
    { number: "26+", label: "Years of Experience" },
    { number: "24/7", label: "Follow-up Support" }
  ];

  const conditions = [
    "Chronic Diseases", "Mental Health", "Skin Conditions", "Digestive Issues",
    "Allergies", "Hormonal Disorders", "Sleep Problems", "Pain Management"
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
                Patient <span className="text-green-600">Testimonials</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Real stories from our patients who have experienced the healing power of homeopathy. 
                Discover how we've helped transform lives through natural, personalized care.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Success Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {successStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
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

      {/* Testimonials Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Patients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from patients who have found healing and wellness through our personalized homeopathic care
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

      {/* Conditions Treated */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Conditions We Successfully Treat</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our patients have found relief from a wide range of health conditions through homeopathic treatment
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {conditions.map((condition, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-4 text-center hover:shadow-md transition-shadow duration-300"
              >
                <div className="text-green-600 font-semibold">{condition}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials Placeholder */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Video Testimonials</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Watch our patients share their healing journeys in their own words
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="bg-gray-200 h-48 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <div className="text-4xl mb-2">🎥</div>
                    <p>Video Testimonial</p>
                    <p className="text-sm">Coming Soon</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Patient Success Story</h3>
                  <p className="text-gray-600 text-sm">Watch how homeopathy transformed this patient's life</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Your Healing Journey?</h2>
            <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              Join hundreds of patients who have found relief and wellness through our personalized homeopathic care. 
              Your success story could be next.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/consultation"
                className="bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
              >
                Book Your Consultation
              </Link>
              <Link
                to="/about"
                className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-green-600 transition-colors duration-200"
              >
                Learn More About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
