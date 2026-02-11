
import React from 'react';
import { Send, MessageSquare, HelpCircle, UploadCloud, Heart } from 'lucide-react';
import { COLLEGE_DETAILS } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Let's Connect</h1>
          <p className="text-slate-500 font-medium max-w-xl mx-auto">
            Need a specific note? Found a bug? Or want to contribute your own study material? We're all ears.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Side */}
          <div className="space-y-8">
            <div className="bg-slate-900 text-white p-12 rounded-[3rem] relative overflow-hidden group shadow-2xl">
               <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform">
                  <Heart size={150} />
               </div>
               <h3 className="text-2xl font-black mb-4">Request a Resource</h3>
               <p className="text-slate-400 text-sm font-medium leading-relaxed mb-8">
                 If you can't find a particular unit or previous year paper, let us know. Our team will scour our archives or ask other students to contribute.
               </p>
               <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                    <div className="bg-blue-600 p-3 rounded-xl">
                      <MessageSquare size={20} />
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">WhatsApp Group</p>
                       <p className="text-sm font-bold">{COLLEGE_DETAILS.contact.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                    <div className="bg-emerald-600 p-3 rounded-xl">
                      <UploadCloud size={20} />
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Email Support</p>
                       <p className="text-sm font-bold">{COLLEGE_DETAILS.contact.email}</p>
                    </div>
                  </div>
               </div>
            </div>

            <div className="bg-white p-10 rounded-[3rem] border border-slate-100">
               <h4 className="font-black text-slate-900 mb-4 flex items-center gap-2">
                 <HelpCircle className="text-blue-600" /> FAQs
               </h4>
               <div className="space-y-4">
                  <div className="pb-4 border-b border-slate-50">
                    <p className="font-bold text-sm text-slate-800">Are the notes free?</p>
                    <p className="text-xs text-slate-500 mt-1">Yes, 100% of our student-curated notes are free of cost.</p>
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-800">Who writes these notes?</p>
                    <p className="text-xs text-slate-500 mt-1">Primarily toppers and senior students from various pharmacy colleges.</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white rounded-[3rem] shadow-xl border border-slate-100 p-10 md:p-12">
            <h3 className="text-2xl font-black text-slate-900 mb-8">Feedback & Requests</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600 text-sm font-bold" placeholder="Your Name" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mobile / WA</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600 text-sm font-bold" placeholder="For updates" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Request Category</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600 text-sm font-bold">
                  <option>Request Specific Note</option>
                  <option>Submit Material (Contribute)</option>
                  <option>Report Content Issue</option>
                  <option>General Suggestion</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Message Details</label>
                <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600 text-sm font-bold" placeholder="Tell us exactly what you need..."></textarea>
              </div>
              <button className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl active:scale-95">
                Submit Request <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
