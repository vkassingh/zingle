import React, { useState } from 'react';
import { 
  Phone, ArrowRight, Search, UserPlus, Laptop, Sofa, 
  Bike, Camera, CheckCircle2, Book, Microwave, Music, Coffee
} from 'lucide-react';

const Home = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (phoneNumber.length >= 10) {
      setIsOtpSent(true);
      console.log("OTP Sent to:", phoneNumber);
    }
  };

  // Expanded Categories for a complete student ecosystem
  const categories = [
    { name: 'Study Gear', icon: <Laptop />, count: '120+ Items', color: 'bg-blue-100 text-blue-600' },
    { name: 'Furniture', icon: <Sofa />, count: '80+ Items', color: 'bg-purple-100 text-purple-600' },
    { name: 'Cycles', icon: <Bike />, count: '45+ Items', color: 'bg-emerald-100 text-emerald-600' },
    { name: 'Gadgets', icon: <Camera />, count: '60+ Items', color: 'bg-orange-100 text-orange-600' },
    { name: 'Textbooks', icon: <Book />, count: '500+ Items', color: 'bg-rose-100 text-rose-600' },
    { name: 'Appliances', icon: <Microwave />, count: '30+ Items', color: 'bg-cyan-100 text-cyan-600' },
    { name: 'Music', icon: <Music />, count: '15+ Items', color: 'bg-indigo-100 text-indigo-600' },
    { name: 'Kitchen', icon: <Coffee />, count: '40+ Items', color: 'bg-amber-100 text-amber-600' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Brand Header */}
      <nav className="pt-8 px-6 bg-white">
        <div className="container mx-auto flex justify-center md:justify-start">
          <h1 className="text-4xl font-black tracking-tighter text-slate-900">
            ZINGLE<span className="text-blue-600">.</span>
          </h1>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-12 pb-24 lg:pt-20">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              India's #1 Student Rental App
            </div>
            
            <h2 className="text-5xl lg:text-7xl font-black text-slate-900 leading-[1.1]">
              Smart Living <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Starts Here.
              </span>
            </h2>
            
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              Why buy when you can rent? Join 10,000+ students using Zingle to get 
              premium gear on a student budget.
            </p>

            {/* OTP Authentication Card */}
            <div className="bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 max-w-md">
              {!isOtpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-800">Login / Signup</h3>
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
                    Get OTP <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                  </button>
                </form>
              ) : (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                  <div className="flex items-center gap-3 text-green-600 font-semibold">
                    <CheckCircle2 className="w-6 h-6" /> OTP sent to {phoneNumber}
                  </div>
                  <input 
                    type="text" 
                    placeholder="0000" 
                    className="w-full px-4 py-4 bg-slate-50 border-none rounded-2xl text-center text-2xl tracking-[0.5em] font-mono focus:ring-2 focus:ring-blue-500 outline-none"
                    maxLength={4}
                  />
                  <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition">
                    Verify & Explore
                  </button>
                  <button onClick={() => setIsOtpSent(false)} className="w-full text-slate-500 text-sm font-medium hover:text-slate-700">
                    Use a different number
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Visuals */}
          <div className="hidden lg:block relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="h-64 bg-blue-100 rounded-[2.5rem] overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400" alt="Tech" className="w-full h-full object-cover" />
                </div>
                <div className="h-48 bg-slate-900 rounded-[2.5rem] p-8 text-white flex flex-col justify-end">
                  <p className="text-3xl font-bold">₹99/mo</p>
                  <p className="text-slate-400">Starting Price</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-48 bg-indigo-600 rounded-[2.5rem] p-8 text-white">
                  <UserPlus className="w-10 h-10 mb-4" />
                  <p className="text-xl font-bold leading-tight">Create Your <br />Profile</p>
                </div>
                <div className="h-64 bg-purple-100 rounded-[2.5rem] overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=400" alt="Furniture" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Expanded Categories Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <h2 className="text-4xl font-black text-slate-900 mb-4">The Student Catalog</h2>
              <p className="text-slate-500 text-lg">Pick a category and start browsing verified items.</p>
            </div>
            <button className="inline-flex items-center text-blue-600 font-bold gap-2 text-lg hover:gap-4 transition-all">
              View Entire Collection <ArrowRight className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {categories.map((cat, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2rem] border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer group">
                <div className={`${cat.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-sm`}>
                  {React.cloneElement(cat.icon, { size: 32 })}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{cat.name}</h3>
                <p className="text-slate-400 font-medium">{cat.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-12 opacity-40 grayscale">
            <span className="text-2xl font-bold">DU Campus</span>
            <span className="text-2xl font-bold">IIT Bombay</span>
            <span className="text-2xl font-bold">VIT Vellore</span>
            <span className="text-2xl font-bold">MU Mumbai</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;