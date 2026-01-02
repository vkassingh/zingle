import React, { useState } from 'react';
import { 
  Phone, 
  ArrowRight, 
  Search, 
  UserPlus, 
  Laptop, 
  Sofa, 
  Bike, 
  Camera,
  CheckCircle2
} from 'lucide-react';

const Home = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (phoneNumber.length >= 10) {
      setIsOtpSent(true);
      // Logic for OTP API call would go here
      console.log("OTP Sent to:", phoneNumber);
    }
  };

  const categories = [
    { name: 'Study Gear', icon: <Laptop />, count: '120+ Items', color: 'bg-blue-100 text-blue-600' },
    { name: 'Furniture', icon: <Sofa />, count: '80+ Items', color: 'bg-purple-100 text-purple-600' },
    { name: 'Cycles', icon: <Bike />, count: '45+ Items', color: 'bg-green-100 text-green-600' },
    { name: 'Electronics', icon: <Camera />, count: '60+ Items', color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <header className="relative pt-16 pb-24 lg:pt-32">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Live in 50+ Campuses
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-tight">
              Rent Anything. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Own Nothing.
              </span>
            </h1>
            
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              Zingle makes campus life affordable. Rent furniture, gadgets, and gear 
              starting from just ₹99/month. Launched in 2025.
            </p>

            {/* Authentication Card */}
            <div className="bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 max-w-md">
              {!isOtpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-800">Get Started with Zingle</h3>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">+91</span>
                    <input 
                      type="tel" 
                      placeholder="Enter Mobile Number" 
                      className="w-full pl-14 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                      maxLength={10}
                      required
                    />
                  </div>
                  <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition flex items-center justify-center gap-2 group">
                    Send OTP <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                  </button>
                </form>
              ) : (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                  <div className="flex items-center gap-3 text-green-600 font-semibold mb-2">
                    <CheckCircle2 className="w-6 h-6" /> OTP sent to {phoneNumber}
                  </div>
                  <input 
                    type="text" 
                    placeholder="Enter 4-digit OTP" 
                    className="w-full px-4 py-4 bg-slate-50 border-none rounded-2xl text-center text-2xl tracking-[1em] focus:ring-2 focus:ring-blue-500 outline-none"
                    maxLength={4}
                  />
                  <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition">
                    Verify & Login
                  </button>
                  <button 
                    onClick={() => setIsOtpSent(false)} 
                    className="w-full text-slate-500 text-sm font-medium"
                  >
                    Change Number
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Content - Visual Elements */}
          <div className="hidden lg:block relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="h-64 bg-blue-100 rounded-[2rem] overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1517336712462-d409b7ed3442?auto=format&fit=crop&q=80&w=400" alt="Laptop" className="w-full h-full object-cover" />
                </div>
                <div className="h-48 bg-slate-900 rounded-[2rem] p-8 text-white flex flex-col justify-end">
                  <p className="text-3xl font-bold italic">Save 80%</p>
                  <p className="text-slate-400">vs Buying</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-48 bg-indigo-600 rounded-[2rem] p-8 text-white">
                  <UserPlus className="w-10 h-10 mb-4" />
                  <p className="font-bold">Create Profile</p>
                  <p className="text-indigo-100 text-sm">Join the student club</p>
                </div>
                <div className="h-64 bg-purple-100 rounded-[2rem] overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&q=80&w=400" alt="Home Decor" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Categories / Browse Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900">Explore Categories</h2>
              <p className="text-slate-500">Find exactly what you need for your dorm</p>
            </div>
            <button className="hidden md:flex items-center text-blue-600 font-bold gap-2">
              Browse All <Search className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all cursor-pointer group">
                <div className={`${cat.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800">{cat.name}</h3>
                <p className="text-slate-500 text-sm mt-1">{cat.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;