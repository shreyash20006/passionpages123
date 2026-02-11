
import React, { useState } from 'react';
import { Bell, Calendar, Search, Filter, Megaphone, ChevronRight, Pin } from 'lucide-react';
import { MOCK_NOTICES } from '../constants';

const Notices: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Exam', 'Event', 'Holiday', 'General'];

  const filteredNotices = activeCategory === 'All' 
    ? MOCK_NOTICES 
    : MOCK_NOTICES.filter(n => n.category === activeCategory);

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="bg-rose-100 w-16 h-16 rounded-3xl flex items-center justify-center text-rose-600 mx-auto mb-4">
            <Bell className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">College Bulletin</h1>
          <p className="text-slate-600">Official updates, exam circulars, and college event announcements.</p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-xs font-bold transition-all border ${
                activeCategory === cat 
                  ? 'bg-slate-900 text-white border-slate-900 shadow-lg' 
                  : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Notices List */}
        <div className="space-y-6">
          {filteredNotices.map((notice, idx) => (
            <div key={notice.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group overflow-hidden animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${idx * 50}ms` }}>
              <div className="p-8 flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0 flex flex-col items-center justify-center bg-slate-50 w-full md:w-24 h-24 rounded-2xl border border-slate-100">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Date</span>
                  <span className="text-lg font-black text-slate-900">{notice.date.split('-')[2]}</span>
                  <span className="text-[10px] font-bold text-slate-500 uppercase">{new Date(notice.date).toLocaleString('default', { month: 'short' })}</span>
                </div>
                
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${
                      notice.category === 'Exam' ? 'bg-amber-100 text-amber-700' :
                      notice.category === 'Event' ? 'bg-blue-100 text-blue-700' :
                      notice.category === 'Holiday' ? 'bg-rose-100 text-rose-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {notice.category}
                    </span>
                    {notice.isNew && (
                      <span className="flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full animate-pulse">
                        <Pin className="w-2 h-2" /> RECENT
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{notice.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {notice.content}
                  </p>
                  <div className="flex items-center justify-between">
                     <button className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline">
                        View Full Details <ChevronRight className="w-3 h-3" />
                     </button>
                     <span className="text-[10px] text-slate-400 font-medium">Ref: PP/NOT/{notice.id.padStart(4, '0')}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filteredNotices.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
              <Megaphone className="w-12 h-12 text-slate-200 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800">No notices in this category</h3>
              <p className="text-slate-500">Check back later for updates or view all notices.</p>
            </div>
          )}
        </div>

        {/* Footer Support */}
        <div className="mt-16 bg-blue-600 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-blue-200">
           <div className="flex items-center gap-4">
              <div className="bg-white/20 p-4 rounded-2xl">
                 <Megaphone className="w-6 h-6" />
              </div>
              <div>
                 <h4 className="font-bold text-lg">Official Notice Inquiries</h4>
                 <p className="text-blue-100 text-xs">Directly chat with the admin office for verification.</p>
              </div>
           </div>
           <a 
              href="https://wa.me/918530258654" 
              target="_blank" 
              rel="noreferrer"
              className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-blue-50 transition-all flex items-center gap-2"
           >
              Chat on WhatsApp
           </a>
        </div>
      </div>
    </div>
  );
};

export default Notices;
