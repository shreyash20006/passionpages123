
import React from 'react';
import { Briefcase, Building, TrendingUp, Quote } from 'lucide-react';

const Placements: React.FC = () => {
  const stats = [
    { label: 'Placements Last Year', value: '92%', icon: <TrendingUp className="text-emerald-600" /> },
    { label: 'Highest Package', value: '8.5 LPA', icon: <Briefcase className="text-blue-600" /> },
    { label: 'Hospital Tie-ups', value: '15+', icon: <Building className="text-amber-600" /> },
  ];

  const companies = ['Pfizer', 'Novartis', 'Sun Pharma', 'Cipla', 'Apollo Hospitals', 'Max Healthcare', 'Reddy\'s Lab', 'Abbott'];

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Training & Placement</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Bridging the gap between academia and the pharmaceutical industry.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {stats.map(stat => (
            <div key={stat.label} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center">
              <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                {stat.icon}
              </div>
              <p className="text-3xl font-black text-slate-900 mb-1">{stat.value}</p>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Major Partners */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Our Major Recruiting Partners</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {companies.map(company => (
              <div key={company} className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center justify-center font-bold text-slate-400 grayscale hover:grayscale-0 hover:text-blue-600 transition-all cursor-default">
                {company}
              </div>
            ))}
          </div>
        </div>

        {/* Alumni Testimonial */}
        <div className="bg-blue-600 rounded-3xl p-12 text-white relative overflow-hidden">
          <Quote className="absolute -top-10 -left-10 w-40 h-40 text-white/10" />
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-6">Alumni Spotlight</h3>
            <p className="text-xl md:text-2xl italic mb-8 leading-relaxed">
              "The hands-on practical experience in Pharmaceutics labs at Passion Pages gave me a massive head start when I joined Pfizer as a Research Associate. The placement cell was instrumental in preparing me for the interviews."
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/50">
                <img src="https://picsum.photos/seed/alumni/200/200" alt="Alumni" />
              </div>
              <div className="text-left">
                <p className="font-bold">Rahul Mehta</p>
                <p className="text-blue-200 text-sm">Class of 2021, Now at Pfizer India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Placements;
