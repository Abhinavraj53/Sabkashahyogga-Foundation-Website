import React from 'react';
import { Quote } from 'lucide-react';

const TestimonialSection: React.FC = () => {
  const testimonials = [
    {
      quote: "The student awareness programs organized by Sabka Shah Yogga Foundation have opened new horizons for our children. They now understand the importance of education and have better career guidance.",
      author: "Rajesh Kumar",
      role: "School Principal, Shikarpur"
    },
    {
      quote: "The plantation drives have not only beautified our area but also created awareness about environmental conservation. Our community is now more conscious about protecting nature.",
      author: "Priya Sharma",
      role: "Community Member, Dibai"
    },
    {
      quote: "The free medical camps have been a blessing for our village. Many people who couldn't afford healthcare have received proper treatment and medical advice.",
      author: "Amit Singh",
      role: "Village Head, Anupshahr"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary text-center mb-12">Community Voices</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg relative">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/10" />
              <p className="text-gray-600 mb-6 italic">"{testimonial.quote}"</p>
              <div className="mt-4">
                <p className="font-semibold text-primary">{testimonial.author}</p>
                <p className="text-sm text-accent-red">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
