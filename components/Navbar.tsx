
import React, { useState, useEffect } from 'react';
import { Menu, X, Bot, User, Pill } from 'lucide-react';
import { NAV_LINKS, DEFAULT_SITE_CONFIG } from '../constants';
import { SiteConfig } from '../types';

const Navbar: React.FC<{ activeTab: string, setActiveTab: (tab: string) => void }> = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);

  useEffect(() => {
    const saved = localStorage.getItem('passion_site_config');
    if (saved) setSiteConfig(JSON.parse(saved));

    const handleStorage = () => {
      const updated = localStorage.getItem('passion_site_config');
      if (updated) setSiteConfig(JSON.parse(updated));
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const openChat = () => {
    window.dispatchEvent(new CustomEvent('openPharmacyChat'));
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-6 cursor-pointer group" onClick={() => setActiveTab('Home')}>
            <div className="w-20 h-20 rounded-[2rem] overflow-hidden bg-white flex items-center justify-center border border-slate-100 shadow-md">
              <img src={siteConfig.logoUrl} alt="Logo" className="w-full h-full object-contain p-2" onError={(e) => (e.currentTarget.src = DEFAULT_SITE_CONFIG.logoUrl)} />
            </div>
            <div className="flex flex-col">
              <span className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter leading-none">{siteConfig.name}</span>
              <p className="text-[10px] md:text-[11px] text-blue-600 font-bold uppercase tracking-[0.3em] mt-2">{siteConfig.tagline}</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button onClick={openChat} className="flex items-center gap-2 bg-blue-50 text-blue-600 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-blue-100 hover:bg-blue-100 transition-all">
              <Bot size={18} /> AI Assistant
            </button>
            <button onClick={() => setActiveTab('Student Login')} className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl flex items-center gap-2 ${activeTab === 'Student Login' ? 'bg-slate-900 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
              <User size={18} /> Student Login
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <div className="hidden md:block bg-slate-50/50 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.name}
              onClick={() => setActiveTab(link.name)}
              className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${activeTab === link.name ? 'text-blue-600 bg-white shadow-sm border border-slate-100' : 'text-slate-500 hover:text-blue-600'}`}
            >
              {link.name}
            </button>
          ))}
        </div>
      </div>
      
      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t p-4 space-y-4">
          {NAV_LINKS.map(link => (
            <button key={link.name} onClick={() => { setActiveTab(link.name); setIsOpen(false); }} className="w-full text-left p-4 font-black uppercase text-xs text-slate-600">{link.name}</button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
