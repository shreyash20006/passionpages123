
import React from 'react';
import { Users, Zap, ShieldAlert, Heart, BookOpen, Microscope } from 'lucide-react';
import { COLLEGE_DETAILS } from '../constants';

const About: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-32">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            Our Mission
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter">The Passion Project</h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto">
            Passion Pages was born from a simple observation: finding high-quality Pharmacy study resources shouldn't be a struggle.
          </p>
        </div>

        <div className="space-y-16">
          <div className="bg-white p-12 md:p-16 rounded-[4rem] border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:scale-110 transition-transform">
              <Users size={200} />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl font-black text-slate-900 mb-8 flex items-center gap-4">
                <Users className="text-blue-600" size={32} /> By Students, For Students
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium mb-12">
                We are a team of Pharmacy seniors and enthusiasts who curate the best available study materials for the current PCI syllabus. This isn't just a website; it's a growing digital archive of collective knowledge.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
                  <h4 className="font-black text-slate-900 text-[10px] uppercase tracking-widest mb-3">Our Mission</h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">To ensure that no pharmacy student fails due to lack of study resources or guidance.</p>
                </div>
                <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
                  <h4 className="font-black text-slate-900 text-[10px] uppercase tracking-widest mb-3">Our Vision</h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">A completely free, peer-verified education ecosystem for every semester.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-rose-50 p-12 md:p-16 rounded-[4rem] border border-rose-100 shadow-sm">
            <h2 className="text-3xl font-black text-rose-900 mb-6 flex items-center gap-4">
              <ShieldAlert size={32} /> Important Note
            </h2>
            <p className="text-lg text-rose-700 font-bold leading-relaxed">
              {COLLEGE_DETAILS.disclaimer} We do not hold official records of attendance, fees, or university marks. For those, please contact the college administration office directly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
