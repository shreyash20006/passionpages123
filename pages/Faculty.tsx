
import React from 'react';
import { MOCK_FACULTY } from '../constants';
import { Mail, Award, BookOpen } from 'lucide-react';

const Faculty: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Meet Our Faculty</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Learn from industry experts and veteran researchers dedicated to your professional growth.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {MOCK_FACULTY.map(faculty => (
            <div key={faculty.id} className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all group">
              <div className="h-64 relative overflow-hidden">
                <img src={faculty.imageUrl} alt={faculty.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-white text-xl font-bold">{faculty.name}</h3>
                  <p className="text-blue-300 text-sm font-semibold">{faculty.designation}</p>
                </div>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <Award className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Qualification</p>
                      <p className="text-sm font-semibold text-slate-700">{faculty.qualification}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <BookOpen className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Specialization</p>
                      <p className="text-sm font-semibold text-slate-700">{faculty.specialization}</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold bg-slate-100 px-3 py-1 rounded-full text-slate-500">{faculty.experience} Experience</span>
                  <button className="text-blue-600">
                    <Mail className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Faculty;
