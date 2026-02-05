import React from 'react';
import { Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const ContactPage: React.FC = () => {
  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6 text-accent-yellow" />,
      title: "Our Location",
      details: [
        "City Dibai, Anupshahr to Jahangirabad Road,",
        "Shikarpur, Uttar Pradesh"
      ]
    },
    {
      icon: <Phone className="h-6 w-6 text-accent-yellow" />,
      title: "Phone Numbers",
      details: [
        "9069827618",
        "9870738973"
      ]
    },
    {
      icon: <Mail className="h-6 w-6 text-accent-yellow" />,
      title: "Email Address",
      details: [
        "info@sabkashahyoggafoundation.org"
      ]
    },
    {
      icon: <Clock className="h-6 w-6 text-accent-yellow" />,
      title: "Office Hours",
      details: [
        "Monday - Friday: 9:00 AM - 5:00 PM",
        "Saturday: 9:00 AM - 1:00 PM",
        "Sunday: Closed"
      ]
    }
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Contact Us</h1>
          <p className="text-white/90 max-w-3xl mx-auto text-lg">
            Have questions or want to get involved? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                  {info.icon}
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">{info.title}</h3>
                <div className="text-gray-600">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="mb-1">{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Get in Touch</h2>
              <p className="text-gray-600 mb-8">
                Whether you want to volunteer, donate, or collaborate with us, please reach out. 
                We welcome your questions, suggestions, and interest in our work.
              </p>
              
              <ContactForm />
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Our Location</h2>
              <div className="bg-gray-200 rounded-lg overflow-hidden h-96 shadow-md">
                <iframe
                  src="https://maps.google.com/maps?q=Shikarpur,+Uttar+Pradesh,+India&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                  title="Sabka Shah Yogga Foundation Location"
                ></iframe>
              </div>
              <p className="mt-4 text-gray-600 text-sm">
                City Dibai, Anupshahr to Jahangirabad Road, Shikarpur, Uttar Pradesh
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-primary mb-6">Volunteer With Us</h2>
            <p className="text-gray-600 mb-8">
              Join our team of dedicated volunteers and contribute your skills and time 
              to make a positive impact in communities that need it most.
            </p>
            <Link 
              to="/contact"
              className="inline-block bg-primary hover:bg-primary-dark text-white font-medium py-3 px-8 rounded-md transition-all"
            >
              Join as Volunteer
            </Link>
            
            <div className="mt-12 p-8 bg-white rounded-lg shadow-md text-left">
              <h3 className="text-xl font-semibold text-primary mb-4">Current Volunteer Opportunities</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm mr-3 mt-0.5">1</div>
                  <div>
                    <h4 className="font-medium text-primary">Education Volunteers</h4>
                    <p className="text-gray-600 text-sm">Help conduct student awareness programs and educational workshops.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm mr-3 mt-0.5">2</div>
                  <div>
                    <h4 className="font-medium text-primary">Environmental Stewards</h4>
                    <p className="text-gray-600 text-sm">Participate in plantation drives and environmental conservation projects.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm mr-3 mt-0.5">3</div>
                  <div>
                    <h4 className="font-medium text-primary">Medical Camp Assistants</h4>
                    <p className="text-gray-600 text-sm">Support free medical camps and healthcare awareness programs.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-primary mb-3">How can I donate to Sabka Shah Yogga Foundation?</h3>
                <p className="text-gray-600">
                  You can donate through our website, bank transfer, or in person at our office. 
                  All donations are used to support our programs and initiatives.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-primary mb-3">Can I visit your programs?</h3>
                <p className="text-gray-600">
                  Yes, we welcome visitors who are interested in our work. Please contact us in advance 
                  to arrange a visit to any of our program sites.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-primary mb-3">How can organizations collaborate with you?</h3>
                <p className="text-gray-600">
                  We're open to partnerships with organizations that share our values and goals. 
                  Please reach out to discuss potential collaboration opportunities.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-primary mb-3">What percentage of donations go directly to programs?</h3>
                <p className="text-gray-600">
                  We ensure that at least 85% of all donations go directly to our programs and 
                  beneficiaries, with the remainder covering essential administrative costs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
