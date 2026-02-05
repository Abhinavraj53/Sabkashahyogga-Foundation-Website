import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import medicalCamp1 from '../assets/freemedicalcamp1.jpeg';
import plantation1 from '../assets/Plantation.jpeg';
import studentAwareness from '../assets/StudentAwarness.jpeg';

const NewsSection: React.FC = () => {
  const news = [
    {
      date: "March 15, 2025",
      title: "Free Medical Camp Organized in Shikarpur",
      description: "Providing healthcare services to over 200 community members",
      image: medicalCamp1
    },
    {
      date: "March 10, 2025",
      title: "Massive Plantation Drive in Dibai",
      description: "500+ saplings planted with community participation",
      image: plantation1
    },
    {
      date: "March 5, 2025",
      title: "Student Awareness Program Success",
      description: "Educating 300+ students about career opportunities and life skills",
      image: studentAwareness
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold text-primary">Latest Updates</h2>
          <button className="text-accent-red font-medium flex items-center group">
            View All News
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <Calendar className="h-4 w-4 mr-2" />
                  {item.date}
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <button className="text-accent-red font-medium flex items-center group">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
