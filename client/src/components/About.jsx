import React from 'react';
import { 
  ShoppingBag, 
  Users, 
  Leaf, 
  Rocket, 
  ShieldCheck, 
  HeartHandshake 
} from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Founded', value: '2025' },
    { label: 'Students Helped', value: '10,000+' },
    { label: 'Items Available', value: '500+' },
    { label: 'Cities', value: '15+' },
  ];

  const values = [
    {
      icon: <Leaf className="w-6 h-6 text-green-600" />,
      title: "Sustainability",
      description: "Reducing waste by promoting a circular economy within campus life."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-blue-600" />,
      title: "Trust & Safety",
      description: "Every item is quality-checked and every user is verified for your peace of mind."
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-purple-600" />,
      title: "Student-First",
      description: "Affordable pricing models designed specifically for a student's budget."
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-50 to-indigo-50 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
              Making Student Life <span className="text-blue-600">Lighter</span> & Smarter.
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Zingle was born in 2025 with a simple mission: to ensure that no student has to choose between their budget and their needs. We provide high-quality items on rent, from study desks to projectors.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
                Browse Items
              </button>
              <button className="px-8 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-white transition">
                How it Works
              </button>
            </div>
          </div>
        </div>
        {/* Decorative Element */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-50"></div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-b">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-gray-500 text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" 
                alt="Students collaborating" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">The Zingle Story</h2>
              <p className="text-gray-600 mb-4">
                In 2025, our founders noticed a recurring problem in college hostels: students were buying expensive equipment like cameras, furniture, and appliances, only to sell them for pennies or discard them after a year.
              </p>
              <p className="text-gray-600 mb-6">
                <strong>Zingle</strong> was created to bridge this gap. We believe in access over ownership. By providing a platform where students can rent exactly what they need for a semester or a weekend, we help them save money and live more sustainably.
              </p>
              <div className="flex items-center gap-3 text-blue-600 font-medium">
                <Rocket className="w-5 h-5" />
                <span>Empowering 50+ campuses across the country.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Drives Us</h2>
            <p className="text-gray-600">Our values are the foundation of every rental agreement we facilitate.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100">
                <div className="mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="bg-blue-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl font-bold mb-6">Ready to Zingle?</h2>
              <p className="text-blue-100 text-xl mb-8 max-w-xl mx-auto">
                Join thousands of students who are saving money and space by renting.
              </p>
              <button className="bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-lg">
                Get Started Now
              </button>
            </div>
            {/* Abstract Background circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-700 rounded-full translate-x-1/3 translate-y-1/3"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;