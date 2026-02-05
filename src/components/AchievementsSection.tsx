import React from 'react';
import { Award, Users, TreePine, Heart } from 'lucide-react';

const AchievementsSection: React.FC = () => {
  const achievements = [
    {
      icon: <Users className="h-8 w-8 text-accent-yellow" />,
      title: "500+ Students Reached",
      description: "Through awareness programs and educational initiatives"
    },
    {
      icon: <TreePine className="h-8 w-8 text-accent-yellow" />,
      title: "1000+ Trees Planted",
      description: "Contributing to environmental conservation"
    },
    {
      icon: <Heart className="h-8 w-8 text-accent-red" />,
      title: "50+ Medical Camps",
      description: "Providing free healthcare services"
    },
    {
      icon: <Award className="h-8 w-8 text-accent-blue" />,
      title: "5000+ Lives Touched",
      description: "Making a positive impact in communities"
    }
  ];

  return (
    <section className="py-16 bg-primary/5">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary text-center mb-12">Our Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center border border-primary/10"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                {achievement.icon}
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2">{achievement.title}</h3>
              <p className="text-gray-600">{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
