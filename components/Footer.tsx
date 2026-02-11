
import React, { useState, useEffect } from 'react';
import { Phone, Mail, Facebook, Twitter, Linkedin, Instagram, ShieldCheck, AlertTriangle, Lock, Pill } from 'lucide-react';
import { COLLEGE_DETAILS } from '../constants';

const Footer: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
  const [logoError, setLogoError] = useState(false);
  const [logoUrl, setLogoUrl] = useState(localStorage.getItem('passion_custom_logo') || COLLEGE_DETAILS.logoUrl);

  useEffect(() => {
    const handleStorageChange = () => {
      setLogoUrl(localStorage.getItem('passion_custom_logo') || COLLEGE_DETAILS.logoUrl);
      setLogoError(false);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <footer className="bg-slate-950 text-slate-300 pt-32 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
          <div className="col-span-1 md:col-span-1">
            <div className="flex flex-col gap-8 mb-10">
              <div className="w-24 h-24 rounded-[2rem] bg-white p-3 flex items-center justify-center shadow-2xl shadow-white/5"> {/* Increased size from w-16 to w-24 */}
                {!logoError ? (
                  <img 
                    src={logoUrl} 
                    alt="Logo" 
                    className="w-full h-full object-contain" 
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <Pill className="text-blue-600 w-12 h-12" />
                )}
              </div>
              <span className="text-4xl font-black text-white tracking-tighter leading-none">{COLLEGE_DETAILS.name}</span>
            </div>
            {/* Fixed: motto does not exist on COLLEGE_DETAILS, using tagline instead */}
            <p className="text-sm font-medium leading-relaxed text-slate-500 mb-10">
              {COLLEGE_DETAILS.tagline}
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all text-slate-400">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 col-span-1 md:col-span-2 gap-12">
            <div>
              <h4 className="text-white font-black mb-10 text-[10px] uppercase tracking-[0.2em]">Navigation</h4>
              <ul className="space-y-5 text-xs font-black uppercase tracking-widest">
                <li><button onClick={() => setActiveTab('Study Materials')} className="hover:text-blue-500 transition-colors">Library Archive</button></li>
                <li><button onClick={() => setActiveTab('Courses')} className="hover:text-blue-500 transition-colors">PCI Syllabus</button></li>
                <li><button onClick={() => setActiveTab('Notices')} className="hover:text-blue-500 transition-colors">Latest Bulletins</button></li>
                <li><button onClick={() => setActiveTab('About Us')} className="hover:text-blue-500 transition-colors">Our Mission</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black mb-10 text-[10px] uppercase tracking-[0.2em]">Material Types</h4>
              <ul className="space-y-5 text-xs font-black uppercase tracking-widest text-slate-500">
                <li>Theoretical Notes</li>
                <li>Practical Manuals</li>
                <li>Viva Voce Banks</li>
                <li>Semester PYQs</li>
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black mb-10 text-[10px] uppercase tracking-[0.2em]">The Hub Analytics</h4>
            <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5">
              <div className="flex items-center gap-3 text-emerald-400 mb-5">
                 <ShieldCheck size={20} />
                 <span className="text-[10px] font-black uppercase tracking-[0.2em]">PCI Verified Portal</span>
              </div>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-loose">
                Empowering <span className="text-white">2000+</span> pharmacy students with centralized digital access.
              </p>
            </div>
          </div>
        </div>

        <div className="p-10 rounded-[3rem] bg-amber-500/5 border border-amber-500/10 mb-16">
          <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="p-6 bg-amber-500/10 text-amber-500 rounded-2xl">
              <AlertTriangle size={28} />
            </div>
            <div className="flex-grow">
              <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em] mb-2 leading-none">Unofficial Community Portal</p>
              <p className="text-[10px] text-slate-500 font-bold leading-relaxed uppercase tracking-widest">
                {COLLEGE_DETAILS.disclaimer} Always verify official business with administration.
              </p>
            </div>
            <div className="flex-shrink-0">
               <button onClick={() => setActiveTab('Admin')} className="flex items-center gap-3 text-[10px] font-black text-slate-500 hover:text-white transition-colors uppercase tracking-[0.2em] bg-white/5 px-6 py-3 rounded-xl border border-white/5">
                  <Lock size={12} /> Admin Gateway
               </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">
           <p>&copy; {new Date().getFullYear()} {COLLEGE_DETAILS.name} • Education Archive</p>
           <div className="flex gap-8">
              <span className="hover:text-slate-400 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-slate-400 cursor-pointer transition-colors">Terms of Use</span>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;