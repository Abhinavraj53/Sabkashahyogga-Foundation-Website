import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, TreePine, Heart } from 'lucide-react';
import studentAwareness from '../assets/StudentAwarness.jpeg';
import plantation from '../assets/Plantation.jpeg';
import medicalCamp from '../assets/freemedicalcamp1.jpeg';

const WhatWeDo: React.FC = () => {
  const services = [
    {
      icon: BookOpen,
      title: 'Student Awareness Programs',
      description: 'Empowering students through awareness programs, career guidance, and life skills education to help them make informed decisions about their future and achieve their goals.',
      image: studentAwareness
    },
    {
      icon: TreePine,
      title: 'Plantation & Environmental Conservation',
      description: 'Organizing plantation drives and environmental awareness programs to protect our planet and create a greener future for generations to come in Uttar Pradesh.',
      image: plantation
    },
    {
      icon: Heart,
      title: 'Free Medical Camps',
      description: 'Providing free medical check-ups, consultations, and healthcare services to underserved communities in rural areas, ensuring access to quality healthcare for all.',
      image: medicalCamp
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1] as const
      }
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Our Focus Areas
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Sabka Shah Yogga Foundation works across three core areas that create lasting positive change in communities across Uttar Pradesh.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-primary/10"
            >
              <div className="mb-6 overflow-hidden rounded-lg">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-300 group-hover:scale-110 transform"></div>
                  <service.icon className="h-16 w-16 text-primary relative z-10 group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4 text-center group-hover:text-accent-red transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhatWeDo;
