import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: "General Questions",
      questions: [
        {
          question: "What is homeopathy?",
          answer: "Homeopathy is a natural system of medicine that uses highly diluted substances to stimulate the body's own healing mechanisms. It's based on the principle of 'like cures like' - substances that cause symptoms in healthy people can cure similar symptoms in sick people when given in very small doses."
        },
        {
          question: "Is homeopathy safe?",
          answer: "Yes, homeopathy is extremely safe. The remedies are highly diluted and have no toxic side effects. They are safe for people of all ages, including infants, children, pregnant women, and the elderly. Homeopathic remedies do not interact with conventional medications."
        },
        {
          question: "How long does homeopathic treatment take?",
          answer: "The duration of treatment varies depending on the condition and individual response. Acute conditions may improve within hours or days, while chronic conditions may require several months of treatment. The key is consistency and following the prescribed treatment plan."
        },
        {
          question: "Can homeopathy be used alongside conventional medicine?",
          answer: "Yes, homeopathy can be safely used alongside conventional medicine. However, it's important to inform your homeopath about any medications you're taking so they can provide the best treatment plan for your specific situation."
        }
      ]
    },
    {
      category: "Treatment Process",
      questions: [
        {
          question: "What happens during a homeopathic consultation?",
          answer: "A homeopathic consultation involves detailed case taking, where the practitioner asks about your physical, mental, and emotional symptoms, medical history, lifestyle, and preferences. This comprehensive approach helps identify the most appropriate remedy for your individual needs."
        },
        {
          question: "How are homeopathic remedies selected?",
          answer: "Remedies are selected based on your complete symptom picture, including physical symptoms, emotional state, and individual characteristics. The practitioner matches your symptoms to the known effects of various homeopathic remedies to find the best match."
        },
        {
          question: "Do I need to stop taking my current medications?",
          answer: "No, you should not stop taking prescribed medications without consulting your doctor. Homeopathic treatment can often be used alongside conventional medicine, and your homeopath will work with you to create a safe and effective treatment plan."
        },
        {
          question: "How often do I need follow-up appointments?",
          answer: "Follow-up frequency depends on your condition and response to treatment. Acute conditions may require weekly follow-ups, while chronic conditions might need monthly appointments. Your homeopath will recommend the appropriate schedule for your specific case."
        }
      ]
    },
    {
      category: "Conditions & Treatment",
      questions: [
        {
          question: "What conditions can homeopathy treat?",
          answer: "Homeopathy can treat a wide range of conditions including chronic diseases, acute illnesses, mental health issues, skin conditions, digestive problems, respiratory issues, hormonal imbalances, and more. It's particularly effective for conditions that haven't responded well to conventional treatment."
        },
        {
          question: "Is homeopathy effective for chronic conditions?",
          answer: "Yes, homeopathy is often very effective for chronic conditions. It addresses the root cause of illness rather than just suppressing symptoms, which can lead to lasting improvement and better overall health."
        },
        {
          question: "Can children receive homeopathic treatment?",
          answer: "Absolutely! Homeopathy is very safe and effective for children. In fact, children often respond more quickly to homeopathic treatment than adults. The remedies are gentle and have no side effects, making them ideal for pediatric care."
        },
        {
          question: "What about emergency situations?",
          answer: "While homeopathy can be helpful in some acute situations, serious emergencies should always be treated by conventional medicine first. Homeopathy can then be used as a complementary treatment during recovery."
        }
      ]
    },
    {
      category: "Appointments & Costs",
      questions: [
        {
          question: "How do I book an appointment?",
          answer: "You can book an appointment by calling our clinic, using our online booking form, or visiting us in person. We recommend calling ahead to ensure availability and to discuss your specific needs."
        },
        {
          question: "What should I bring to my first appointment?",
          answer: "Please bring your medical history, current medications, any recent lab reports, and a list of your current symptoms. This information helps us provide the most effective treatment for your specific situation."
        },
        {
          question: "Do you accept insurance?",
          answer: "We accept most major insurance plans. Please contact us to verify your coverage and discuss payment options. We also offer flexible payment plans for those without insurance coverage."
        },
        {
          question: "What are your consultation fees?",
          answer: "Consultation fees vary depending on the type of appointment. Initial consultations are typically $80-100, while follow-up appointments are $60-80. We offer package deals for multiple visits and have special rates for students and seniors."
        }
      ]
    }
  ];

  const toggleFAQ = (categoryIndex, questionIndex) => {
    const index = `${categoryIndex}-${questionIndex}`;
    setOpenIndex(openIndex === index ? null : index);
  };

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
                Frequently Asked <span className="text-green-600">Questions</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Find answers to common questions about homeopathic medicine, our services, 
                and what to expect during your treatment journey.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="mb-16"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                {category.category}
              </h2>
              
              <div className="space-y-4">
                {category.questions.map((faq, questionIndex) => {
                  const isOpen = openIndex === `${categoryIndex}-${questionIndex}`;
                  return (
                    <motion.div
                      key={questionIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: questionIndex * 0.1 }}
                      className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                    >
                      <button
                        onClick={() => toggleFAQ(categoryIndex, questionIndex)}
                        className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-inset"
                      >
                        <span className="text-lg font-semibold text-gray-900 pr-4">
                          {faq.question}
                        </span>
                        <svg
                          className={`w-5 h-5 text-green-600 transform transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      
                      <motion.div
                        initial={false}
                        animate={{
                          height: isOpen ? 'auto' : 0,
                          opacity: isOpen ? 1 : 0
                        }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-4">
                          <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Still Have Questions?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              If you didn't find the answer you were looking for, don't hesitate to contact us. 
              We're here to help and answer any questions you may have.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl shadow-lg p-6 text-center"
            >
              <div className="text-2xl mb-4">📞</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600 mb-4">Speak directly with our staff</p>
              <a href="tel:+15551234567" className="text-green-600 font-semibold text-lg">
                03006620186
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 text-center"
            >
              <div className="text-2xl mb-4">✉️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600 mb-4">Send us your questions</p>
              <a href="mailto:info@harisclinic.com" className="text-green-600 font-semibold">
                info@harisclinic.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6 text-center"
            >
              <div className="text-2xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Live Chat</h3>
              <p className="text-gray-600 mb-4">Chat with us online</p>
              <button className="text-green-600 font-semibold hover:text-green-700">
                Start Chat
              </button>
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
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              Don't let unanswered questions hold you back. Book your consultation today 
              and start your journey to better health with homeopathic care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/consultation"
                className="bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
              >
                Book Consultation
              </a>
              <a
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-green-600 transition-colors duration-200"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
