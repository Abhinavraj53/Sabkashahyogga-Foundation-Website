import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ProgramCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  imageUrl: string;
  isReversed?: boolean;
  id?: string;
}

const ProgramCard: React.FC<ProgramCardProps> = ({ 
  icon, 
  title, 
  description, 
  imageUrl, 
  isReversed = false,
  id
}) => {
  return (
    <div 
      id={id}
      className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} 
                  rounded-lg overflow-hidden shadow-lg bg-white mb-12 hover:shadow-xl transition-shadow gap-6`}
    >
      <div className="md:w-1/3 flex-shrink-0">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full aspect-square object-cover rounded-lg" 
        />
      </div>
      <div className="md:w-2/3 p-6 md:p-8 flex flex-col justify-center">
        <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center mb-4">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-primary mb-3">{title}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
        <button className="text-accent-red font-medium flex items-center group self-start">
          Learn more 
          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default ProgramCard;
