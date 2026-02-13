import React from 'react';
import { Calendar, Landmark, Facebook, Twitter } from 'lucide-react';
import AchievementsSection from '../components/AchievementsSection';
import DonationSection from '../components/DonationSection';
import studentAwareness from '../assets/StudentAwarness.jpeg';
import logo from '../assets/logo.jpeg';

const AboutPage: React.FC = () => {
  const milestones = [
    {
      year: "2024",
      title: "Foundation Established",
      description: "Sabka Shah Yogga Foundation was established with a vision to serve communities in Uttar Pradesh."
    },
    {
      year: "2024",
      title: "First Student Awareness Program",
      description: "Launched comprehensive awareness programs for students focusing on career guidance and life skills."
    },
    {
      year: "2024",
      title: "Plantation Drive Initiative",
      description: "Organized first large-scale plantation drive, planting 500+ trees across multiple locations."
    },
    {
      year: "2024",
      title: "Free Medical Camp Launch",
      description: "Conducted first free medical camp, serving over 200 community members."
    }
  ];

  const team = [
    {
      name: "Foundation Team",
      role: "Leadership",
      imageUrl: studentAwareness
    },
    {
      name: "Volunteers",
      role: "Community Support",
      imageUrl: studentAwareness
    },
    {
      name: "Medical Team",
      role: "Healthcare Services",
      imageUrl: studentAwareness
    },
    {
      name: "Education Team",
      role: "Student Programs",
      imageUrl: studentAwareness
    }
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">About Us</h1>
          <p className="text-white/90 max-w-3xl mx-auto text-lg">
            Learn about our journey, mission, and the dedicated team behind 
            Sabka Shah Yogga Foundation.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <img 
                src={logo} 
                alt="Sabka Shah Yogga Foundation" 
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-primary mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Sabka Shah Yogga Foundation was established with a vision to create positive change 
                in communities across Uttar Pradesh through education, environmental conservation, and healthcare.
              </p>
              <p className="text-gray-600 mb-4">
                Based in Shikarpur, Uttar Pradesh, our organization focuses on three key areas: 
                student awareness programs, plantation and environmental conservation, and free medical camps.
              </p>
              <p className="text-gray-600">
                We believe in empowering communities through knowledge, protecting our environment 
                for future generations, and ensuring access to healthcare for all. Our holistic approach 
                ensures that we address the interconnected needs of the communities we serve.
              </p>
              
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="flex items-start">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary">Established</h3>
                    <p className="text-gray-600">2024</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <Landmark className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary">Location</h3>
                    <p className="text-gray-600">Uttar Pradesh</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AchievementsSection />

      {/* Directors Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          {/* Founding President */}
          <div className="max-w-5xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2" style={{ fontFamily: 'Georgia, serif' }}>
              Founding President
            </h2>
            <div className="w-20 h-1 bg-red-800 rounded mb-10" />
            <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
              <div className="md:w-72 flex-shrink-0">
                <div className="aspect-square rounded-lg overflow-hidden bg-gray-200 mb-4">
                  <img
                    src={studentAwareness}
                    alt="Founding President"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-primary uppercase tracking-wide">[Director Name]</h3>
                <p className="text-accent-red font-medium mb-4">Founder</p>
                <div className="flex gap-2">
                  <a href="#" className="w-9 h-9 rounded-full bg-gray-300 hover:bg-primary flex items-center justify-center text-white transition-colors" aria-label="Facebook">
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-9 h-9 rounded-full bg-gray-300 hover:bg-primary flex items-center justify-center text-white transition-colors" aria-label="Twitter">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-gray-600 leading-relaxed">
                  [Founding President bio placeholder – to be filled from NGO Darpan / records. Example: Leading the foundation since its establishment, with a focus on student awareness, environmental conservation, and free medical camps in Uttar Pradesh. Experience in community development and public health.]
                </p>
              </div>
            </div>
          </div>

          {/* Current President */}
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2" style={{ fontFamily: 'Georgia, serif' }}>
              Current President
            </h2>
            <div className="w-20 h-1 bg-red-800 rounded mb-10" />
            <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
              <div className="md:w-72 flex-shrink-0">
                <div className="aspect-square rounded-lg overflow-hidden bg-gray-200 mb-4">
                  <img
                    src={logo}
                    alt="Current President"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-primary uppercase tracking-wide">[Director Name]</h3>
                <p className="text-accent-red font-medium mb-4">President – Sabka Shah Yogga Foundation</p>
                <div className="flex gap-2">
                  <a href="#" className="w-9 h-9 rounded-full bg-gray-300 hover:bg-primary flex items-center justify-center text-white transition-colors" aria-label="Facebook">
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-9 h-9 rounded-full bg-gray-300 hover:bg-primary flex items-center justify-center text-white transition-colors" aria-label="Twitter">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-gray-600 leading-relaxed">
                  [Current President bio placeholder – to be filled from NGO Darpan PDF. Example: Serving as President, steering the foundation’s programs in education, plantation, and healthcare. Committed to empowering communities in Uttar Pradesh and expanding outreach to underserved areas.]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-6">Our Mission & Vision</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To empower communities through student awareness programs, environmental conservation 
                through plantation, and accessible healthcare services, creating a sustainable and 
                healthy future for all in Uttar Pradesh.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-gray-600">
                A world where every student has access to quality education and career guidance, 
                where communities live in harmony with nature through environmental conservation, 
                and where healthcare is accessible to all, regardless of their economic status.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      {/* <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Our Team</h2>
            <p className="text-gray-600">
              Meet the dedicated individuals working to fulfill our mission
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={member.imageUrl} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-center transition-transform hover:scale-105 duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary mb-1">{member.name}</h3>
                  <p className="text-accent-red mb-4">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Donation Section */}
      <DonationSection />
    </main>
  );
};

export default AboutPage;
