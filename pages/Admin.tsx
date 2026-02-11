
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Lock, LogIn, LayoutDashboard, FileUp, Database, 
  Trash2, Globe, HardDrive, IndianRupee, 
  Crown, CheckCircle, Loader2, Plus, ChevronRight,
  Palette, ImageIcon, ShieldCheck, Users, Bell, 
  X, AlertCircle, Ban, Edit3, Shield, UserPlus, 
  UserCog, Save, Eye, EyeOff, History, CheckCircle2, 
  FileSearch, MessageSquare, Clock, Download, ExternalLink,
  ArrowLeft, Mail, Sparkles, Files, FileJson, List, Info, AlertTriangle, Zap, Copy, Image
} from 'lucide-react';
import { CourseType, AdminRole, AdminUser, TopicDetails, Notice, Student, AuditLog, SiteConfig, TopicStatus } from '../types';
import { SYLLABUS_INDEX, DEFAULT_SITE_CONFIG, GEMINI_PROMPTS } from '../constants';
import { auth, db, storage, USE_FIREBASE } from '../firebase';
import Papa from 'papaparse';

const Admin: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('Library');
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);

  const navItems = [
    { id: 'Library', icon: <Database size={18} /> },
    { id: 'Brand Assets', icon: <Palette size={18} /> },
    { id: 'Students', icon: <Users size={18} /> },
    { id: 'Notices', icon: <Bell size={18} /> },
  ];

  useEffect(() => {
    if (!USE_FIREBASE) {
      setCurrentUser({
        id: 'demo',
        name: 'Demo Admin',
        email: 'admin@demo.com',
        role: AdminRole.SUPER_ADMIN,
        isActive: true,
        createdAt: new Date().toISOString()
      });
      setIsLoggedIn(true);
    }
  }, []);

  const handleCopyPrompt = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Prompt code copied! Paste this into Gemini for image generation.');
  };

  const categorizedPrompts = {
    "Hero & Backgrounds": Object.entries(GEMINI_PROMPTS).filter(([k]) => k.includes('HERO') || k.includes('GRAPHIC')),
    "Buttons & Icons": Object.entries(GEMINI_PROMPTS).filter(([k]) => k.includes('ICON'))
  };

  if (!isLoggedIn) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <aside className="w-full md:w-80 bg-slate-900 text-white p-10 md:h-screen sticky top-0 z-30">
        <div className="flex items-center gap-4 mb-16 pb-10 border-b border-white/10">
          <Shield size={24} className="text-blue-500" />
          <span className="font-black text-2xl">CMS Hub</span>
        </div>
        <nav className="space-y-3">
          {navItems.map(item => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl font-bold text-sm transition-all ${
                activeTab === item.id ? 'bg-blue-600 text-white shadow-xl' : 'text-slate-400 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-4">
                {item.icon} {item.id}
              </div>
            </button>
          ))}
          <button onClick={() => setIsLoggedIn(false)} className="w-full mt-10 text-rose-400 font-bold text-sm px-6">Logout</button>
        </nav>
      </aside>

      <main className="flex-grow p-6 md:p-12 lg:p-16">
        <div className="max-w-7xl mx-auto">
          <header className="mb-16">
            <h1 className="text-5xl font-black text-slate-900 tracking-tighter">{activeTab}</h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Generate & Manage Portal Assets</p>
          </header>

          {activeTab === 'Brand Assets' && (
            <div className="space-y-12 animate-in fade-in duration-500">
              {Object.entries(categorizedPrompts).map(([category, prompts]) => (
                <div key={category} className="space-y-6">
                  <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                    <Image className="text-blue-500" size={24} /> {category}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {prompts.map(([key, prompt]) => (
                      <div key={key} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm group hover:border-blue-500 transition-all relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-125 transition-transform">
                          {key.includes('ICON') ? <Zap size={80} /> : <Globe size={80} />}
                        </div>
                        <h4 className="text-[9px] font-black text-blue-600 uppercase tracking-[0.2em] mb-3">{key.replace(/_/g, ' ')}</h4>
                        <p className="text-xs text-slate-700 font-bold leading-relaxed mb-6 line-clamp-3">{prompt}</p>
                        <button 
                          onClick={() => handleCopyPrompt(prompt)}
                          className="w-full bg-slate-50 hover:bg-blue-600 hover:text-white text-slate-500 font-black py-4 rounded-2xl text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                        >
                          <Copy size={14} /> Copy Prompt Code
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Library' && (
            <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-sm text-center">
              <Database className="mx-auto text-slate-200 mb-6" size={64} />
              <h3 className="text-2xl font-black text-slate-900 mb-2">Registry Management</h3>
              <p className="text-slate-500 font-medium">Connect Firebase to unlock cloud archive operations.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Admin;
