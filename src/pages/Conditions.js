import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Conditions = () => {
  const conditions = [
    {
      category: "Chronic Diseases",
      icon: "💊",
      conditions: [
        {
          name: "Diabetes",
          description: "Natural management of blood sugar levels and diabetic complications",
          symptoms: ["High blood sugar", "Frequent urination", "Excessive thirst", "Fatigue"]
        },
        {
          name: "Hypertension",
          description: "Gentle approach to managing high blood pressure naturally",
          symptoms: ["High blood pressure", "Headaches", "Dizziness", "Chest pain"]
        },
        {
          name: "Arthritis",
          description: "Pain relief and joint mobility improvement through homeopathy",
          symptoms: ["Joint pain", "Stiffness", "Swelling", "Reduced mobility"]
        }
      ]
    },
    {
      category: "Mental Health",
      icon: "🧘",
      conditions: [
        {
          name: "Anxiety",
          description: "Natural treatment for anxiety disorders and panic attacks",
          symptoms: ["Excessive worry", "Restlessness", "Panic attacks", "Sleep problems"]
        },
        {
          name: "Depression",
          description: "Holistic approach to managing depression and mood disorders",
          symptoms: ["Persistent sadness", "Loss of interest", "Fatigue", "Concentration issues"]
        },
        {
          name: "Stress",
          description: "Effective stress management and relaxation techniques",
          symptoms: ["Chronic stress", "Irritability", "Headaches", "Sleep disturbances"]
        }
      ]
    },
    {
      category: "Skin Conditions",
      icon: "✨",
      conditions: [
        {
          name: "Eczema",
          description: "Natural treatment for eczema and atopic dermatitis",
          symptoms: ["Dry, itchy skin", "Redness", "Inflammation", "Scaling"]
        },
        {
          name: "Psoriasis",
          description: "Homeopathic management of psoriasis symptoms",
          symptoms: ["Scaly patches", "Red skin", "Itching", "Burning sensation"]
        },
        {
          name: "Acne",
          description: "Clear skin through natural homeopathic remedies",
          symptoms: ["Pimples", "Blackheads", "Whiteheads", "Cysts"]
        }
      ]
    },
    {
      category: "Digestive Health",
      icon: "🍃",
      conditions: [
        {
          name: "IBS",
          description: "Irritable Bowel Syndrome management with homeopathy",
          symptoms: ["Abdominal pain", "Bloating", "Diarrhea", "Constipation"]
        },
        {
          name: "Acid Reflux",
          description: "Natural relief from acid reflux and GERD",
          symptoms: ["Heartburn", "Chest pain", "Difficulty swallowing", "Regurgitation"]
        },
        {
          name: "Food Allergies",
          description: "Identification and treatment of food sensitivities",
          symptoms: ["Digestive upset", "Skin reactions", "Respiratory issues", "Headaches"]
        }
      ]
    },
    {
      category: "Respiratory Issues",
      icon: "🫁",
      conditions: [
        {
          name: "Asthma",
          description: "Natural asthma management and prevention",
          symptoms: ["Wheezing", "Shortness of breath", "Chest tightness", "Coughing"]
        },
        {
          name: "Allergies",
          description: "Seasonal and environmental allergy treatment",
          symptoms: ["Sneezing", "Runny nose", "Itchy eyes", "Congestion"]
        },
        {
          name: "Chronic Cough",
          description: "Persistent cough relief through homeopathy",
          symptoms: ["Persistent coughing", "Throat irritation", "Chest discomfort"]
        }
      ]
    },
    {
      category: "Women's Health",
      icon: "🌸",
      conditions: [
        {
          name: "Hormonal Imbalance",
          description: "Natural hormone regulation and balance",
          symptoms: ["Irregular periods", "Mood swings", "Weight gain", "Fatigue"]
        },
        {
          name: "Menopause",
          description: "Comfortable transition through menopause",
          symptoms: ["Hot flashes", "Night sweats", "Mood changes", "Sleep issues"]
        },
        {
          name: "PMS",
          description: "Premenstrual syndrome relief and management",
          symptoms: ["Mood swings", "Bloating", "Cramps", "Headaches"]
        }
      ]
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
                Conditions We <span className="text-green-600">Treat</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive homeopathic treatment for a wide range of health conditions. 
                Our natural approach addresses the root cause of illness for lasting healing.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Conditions by Category */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {conditions.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="mb-16"
            >
              <div className="text-center mb-12">
                <div className="text-3xl mb-4">{category.icon}</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{category.category}</h2>
                <div className="w-24 h-1 bg-green-600 mx-auto"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.conditions.map((condition, conditionIndex) => (
                  <motion.div
                    key={conditionIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: (categoryIndex * 0.1) + (conditionIndex * 0.1) }}
                    className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100"
                  >
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{condition.name}</h3>
                    <p className="text-gray-600 mb-4">{condition.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Common Symptoms:</h4>
                      <ul className="space-y-1">
                        {condition.symptoms.map((symptom, symptomIndex) => (
                          <li key={symptomIndex} className="flex items-center text-sm text-gray-600">
                            <svg className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            {symptom}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Link
                      to="/consultation"
                      className="inline-block w-full text-center bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
                    >
                      Book Consultation
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Treatment Approach */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Treatment Approach</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We use a holistic approach to treat the root cause of illness, not just symptoms
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Comprehensive Assessment",
                description: "Detailed case taking and health history analysis"
              },
              {
                step: "2",
                title: "Root Cause Analysis",
                description: "Identifying the underlying cause of your condition"
              },
              {
                step: "3",
                title: "Personalized Treatment",
                description: "Customized homeopathic remedy selection"
              },
              {
                step: "4",
                title: "Ongoing Support",
                description: "Regular follow-up and treatment adjustments"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">{step.step}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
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
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Your Healing Journey?</h2>
            <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              Don't let your condition hold you back. Book a consultation today and discover 
              how homeopathy can help you achieve better health naturally.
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

export default Conditions;
