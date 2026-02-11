
import React, { useState } from 'react';
import { 
  ArrowRight, FileText, Microscope, GraduationCap, 
  Zap, ShieldAlert, Globe, MessageSquare, BookOpen, Clock,
  FileDown, Book, Share2, ChevronRight, Brain, Star, CheckSquare, Crown
} from 'lucide-react';
import { COLLEGE_DETAILS, MOCK_NOTICES, GEMINI_PROMPTS } from '../constants';

const Home: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
  const [activePack, setActivePack] = useState<'Sem1' | 'Sem2' | 'Sem3' | 'Premium'>('Sem1');

  const getSubjects = () => {
    switch(activePack) {
      case 'Sem1': return ['H.A.P - I', 'Pharm. Analysis', 'Pharmaceutics', 'Inorganic Chemistry'];
      case 'Sem2': return ['H.A.P - II', 'Organic Chem I', 'Biochemistry', 'Pathophysiology'];
      case 'Sem3': return ['Organic Chem II', 'Physical Pharm', 'Microbiology', 'Engineering'];
      case 'Premium': return ['GPAT Guides', 'Advanced Viva Bank', 'Premium MCQs', 'Expert Notes'];
      default: return [];
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="hero-background text-white py-32 md:py-56 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hex-grid" width="120" height="120" patternUnits="userSpaceOnUse">
                <path d="M60 0 L120 30 L120 90 L60 120 L0 90 L0 30 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex-grid)" className="text-blue-400/20" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-300 px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-[0.25em] mb-12 border border-blue-500/30 backdrop-blur-md">
            <Zap size={14} className="fill-blue-400" /> Digital Hub v2.0
          </div>
          
          <div className="max-w-5xl mx-auto">
            <h1 className="text-6xl md:text-[10rem] font-black mb-8 tracking-tighter leading-[0.8] animate-in fade-in slide-in-from-bottom-6 duration-700">
              Future of <span className="text-blue-500">Pharma.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-16 font-medium leading-relaxed opacity-90 animate-in fade-in duration-1000 delay-200">
              The ultimate centralized digital library for pharmacy students. Access high-quality PCI syllabus resources and academic guidance.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 animate-in fade-in duration-1000 delay-500">
              <button 
                onClick={() => setActiveTab('Study Materials')}
                className="bg-blue-600 text-white px-12 py-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/20 flex items-center gap-3 active:scale-95"
              >
                Access Archives <ArrowRight size={18} />
              </button>
              <button 
                onClick={() => setActiveTab('Student Login')}
                className="bg-white/10 text-white border border-white/20 px-12 py-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all flex items-center gap-2 backdrop-blur-md active:scale-95"
              >
                <Crown className="text-amber-400" size={18} /> Unlock Premium
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-24">
             <div className="bg-slate-50 p-2.5 rounded-[2.5rem] border border-slate-100 shadow-sm inline-flex flex-wrap justify-center gap-2">
                {(['Sem1', 'Sem2', 'Sem3', 'Premium'] as const).map(pack => (
                  <button 
                    key={pack}
                    onClick={() => setActivePack(pack)}
                    className={`px-10 py-4 rounded-[1.8rem] text-[11px] font-black uppercase tracking-widest transition-all ${
                        activePack === pack ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:text-slate-900'
                    }`}>
                    {pack === 'Sem1' ? 'Semester 1' : pack === 'Sem2' ? 'Semester 2' : pack === 'Sem3' ? 'Semester 3' : '★ Premium'}
                  </button>
                ))}
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="animate-in fade-in slide-in-from-left-4 duration-500">
              <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter leading-tight">
                Academic Mastery <br/>
                <span className="text-blue-600">Archives</span>
              </h2>
              
              <div className="grid grid-cols-2 gap-8 mb-16">
                {getSubjects().map((sub, i) => (
                  <div key={i} className="flex items-center gap-4 text-slate-700 font-bold text-sm group">
                    <div className="w-3 h-3 rounded-full bg-blue-600 transition-transform group-hover:scale-125"></div>
                    {sub}
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setActiveTab('Study Materials')}
                className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-2xl transition-all flex items-center gap-3"
              >
                View Full Library <ArrowRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-8">
                  <div className="bg-slate-50 p-10 rounded-[3.5rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group">
                     <FileText className="text-blue-600 mb-6 group-hover:rotate-6 transition-transform" size={40} />
                     <h4 className="font-black text-slate-900 text-base mb-3">Unit Notes</h4>
                     <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest leading-none">PDF Repository</p>
                  </div>
                  <div className="bg-blue-50 p-10 rounded-[3.5rem] border border-blue-100 shadow-sm hover:shadow-2xl transition-all group">
                     <Microscope className="text-blue-700 mb-6 group-hover:scale-110 transition-transform" size={40} />
                     <h4 className="font-black text-slate-900 text-base mb-3">Lab Guides</h4>
                     <p className="text-[11px] text-slate-500 font-bold uppercase tracking-widest leading-none">Manual Archive</p>
                  </div>
               </div>
               <div className="space-y-8 pt-16">
                  <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl group">
                     <GraduationCap className="text-blue-400 mb-6 group-hover:-rotate-12 transition-transform" size={40} />
                     <h4 className="font-black text-white text-base mb-3">PYQ Vault</h4>
                     <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest leading-none">Last 5 Years</p>
                  </div>
                  <div className="bg-amber-50 p-10 rounded-[3.5rem] border border-amber-100 shadow-sm group">
                     <Crown className="text-amber-500 mb-6 group-hover:animate-bounce" size={40} />
                     <h4 className="font-black text-slate-900 text-base mb-3">Pharma Elite</h4>
                     <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest leading-none">Premium Perks</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
