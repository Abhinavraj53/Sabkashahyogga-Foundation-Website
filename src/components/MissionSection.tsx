import React from 'react';
import { BookOpen, TreePine, Heart, Users } from 'lucide-react';

const MissionSection: React.FC = () => {
  const values = [
    {
      icon: <BookOpen className="h-8 w-8 text-accent-yellow" />,
      title: 'Education',
      description: 'Empowering students through awareness programs and educational initiatives.',
    },
    {
      icon: <TreePine className="h-8 w-8 text-accent-yellow" />,
      title: 'Environment',
      description: 'Protecting our planet through plantation drives and environmental conservation.',
    },
    {
      icon: <Heart className="h-8 w-8 text-accent-red" />,
      title: 'Healthcare',
      description: 'Providing free medical camps to serve underserved communities.',
    },
    {
      icon: <Users className="h-8 w-8 text-accent-blue" />,
      title: 'Community',
      description: 'Building stronger communities through collective action and support.',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">Our Mission & Values</h2>
          <p className="text-gray-600">
            Sabka Shah Yogga Foundation is committed to empowering communities through 
            education, environmental conservation, and accessible healthcare services 
            in Uttar Pradesh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="bg-primary/5 p-6 rounded-lg text-center hover:shadow-md transition-shadow border border-primary/10"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                {value.icon}
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
