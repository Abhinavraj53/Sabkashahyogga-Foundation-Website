import React from 'react';
import { Link } from 'react-router-dom';
import ProgramCard from '../components/ProgramCard';
import { BookOpen, TreePine, Heart } from 'lucide-react';
import studentAwareness from '../assets/StudentAwarness.jpeg';
import plantation1 from '../assets/Plantation.jpeg';
import plantation2 from '../assets/Plantation2.jpeg';
import medicalCamp1 from '../assets/freemedicalcamp1.jpeg';
import medicalCamp2 from '../assets/freemedicalcamp2.jpeg';

const ProgramsPage: React.FC = () => {
  const programs = [
    {
      id: "students",
      icon: <BookOpen className="h-6 w-6 text-primary" />,
      title: "Student Awareness Programs",
      description: "Sabka Shah Yogga Foundation conducts comprehensive awareness programs for students across Uttar Pradesh, focusing on career guidance, life skills development, health awareness, and environmental consciousness. Our programs are designed to help students make informed decisions about their future and develop essential skills for personal and professional growth. We organize interactive workshops, seminars, and educational sessions in schools and colleges throughout the region. Our initiatives include career counseling sessions, personality development workshops, digital literacy programs, and awareness campaigns on important social issues. Through these programs, we aim to empower the next generation with knowledge, skills, and confidence to succeed in their chosen paths. We have successfully reached hundreds of students, helping them understand various career options, develop critical thinking skills, and become responsible citizens who contribute positively to society.",
      imageUrl: studentAwareness
    },
    {
      id: "plantation",
      icon: <TreePine className="h-6 w-6 text-primary" />,
      title: "Plantation & Environmental Conservation",
      description: "Our environmental conservation initiatives focus on large-scale plantation drives, creating green spaces, and raising awareness about environmental protection across Uttar Pradesh. We organize community plantation events where volunteers from local communities come together to plant trees and create sustainable green environments. Our foundation maintains nurseries to grow native plant species that are well-suited to the local climate and soil conditions. We educate communities about the importance of trees, environmental conservation, and sustainable living practices. Our plantation drives have successfully planted thousands of trees in various locations including schools, public spaces, and community areas. We also conduct awareness programs about climate change, water conservation, and the importance of maintaining ecological balance. Our goal is to create a greener, healthier environment for current and future generations while fostering a sense of environmental responsibility among community members.",
      imageUrl: plantation1
    },
    {
      id: "medical",
      icon: <Heart className="h-6 w-6 text-primary" />,
      title: "Free Medical Camps",
      description: "Sabka Shah Yogga Foundation organizes free medical camps in rural and underserved areas of Uttar Pradesh, providing essential healthcare services to those who lack access to proper medical facilities. Our medical camps offer comprehensive healthcare services including general health check-ups, consultations with qualified doctors, basic diagnostic tests, and distribution of essential medicines. We collaborate with medical professionals, including doctors, nurses, and paramedical staff, who volunteer their time and expertise to serve the community. Our camps address various health issues including common ailments, preventive healthcare, maternal and child health, and chronic disease management. We also conduct health education sessions to raise awareness about hygiene, nutrition, disease prevention, and healthy lifestyle practices. Through these camps, we have served thousands of people, providing them with timely medical attention, health screenings, and necessary medications. Our medical camps are organized regularly in different locations to ensure maximum reach and impact, helping to bridge the gap in healthcare accessibility for underserved communities.",
      imageUrl: medicalCamp1
    }
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Programs</h1>
          <p className="text-white/90 max-w-3xl mx-auto text-lg">
            Explore the diverse initiatives we undertake to create positive change 
            in communities across Uttar Pradesh.
          </p>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">How We Make an Impact</h2>
            <p className="text-gray-600">
              Our holistic approach addresses the interconnected challenges facing 
              communities through education, environment, and healthcare.
            </p>
          </div>
          
          <div className="space-y-12">
            {programs.map((program, index) => (
              <ProgramCard 
                key={index}
                id={program.id}
                icon={program.icon}
                title={program.title}
                description={program.description}
                imageUrl={program.imageUrl}
                isReversed={index % 2 !== 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Program Highlights</h2>
            <p className="text-gray-600">
              A glimpse of our programs in action
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src={studentAwareness} 
                alt="Student Awareness Program" 
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src={plantation1} 
                alt="Plantation Drive" 
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src={plantation2} 
                alt="Plantation Drive" 
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src={medicalCamp1} 
                alt="Free Medical Camp" 
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src={medicalCamp2} 
                alt="Free Medical Camp" 
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src={studentAwareness} 
                alt="Student Awareness Program" 
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-6">Support Our Cause</h2>
            <p className="text-white/90 mb-8">
              Your contribution can help us expand our programs and create a meaningful 
              impact in more communities. Join us in our mission to build a better world.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/contact"
                className="inline-block bg-white hover:bg-gray-100 text-primary font-medium py-3 px-8 rounded-md transition-all text-center"
              >
                Volunteer With Us
              </Link>
              <Link 
                to="/about#donate"
                className="inline-block bg-accent-yellow hover:bg-accent-yellow/90 text-primary-dark font-medium py-3 px-8 rounded-md transition-all text-center"
              >
                Donate Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProgramsPage;
