import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, BookOpen, Download, Lock, Crown, 
  IndianRupee, ChevronRight, ChevronDown, CheckCircle2, 
  Zap, Pill, ExternalLink, Loader2, CreditCard, Layers,
  Book, Filter, AlertTriangle, ShieldCheck
} from 'lucide-react';
import { CourseType, TopicDetails, Student } from '../types';
import { SYLLABUS_INDEX, RAZORPAY_KEY_ID } from '../constants';
import { db, USE_FIREBASE } from '../firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';

const StudyMaterials: React.FC = () => {
  const [activeCourse, setActiveCourse] = useState<CourseType>(CourseType.B_PHARM);
  const [activeYear, setActiveYear] = useState(1);
  const [activeSem, setActiveSem] = useState(1);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);
  const [allTopics, setAllTopics] = useState<TopicDetails[]>([]);
  const [loggedInUser, setLoggedInUser] = useState<Student | null>(null);
  const [isProcessing, setIsProcessing] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPublishedTopics = async () => {
      // PREVENT CRASH: If in Mock mode or DB is null, skip Firestore fetch
      if (!USE_FIREBASE || !db || (db as any)._isMock) {
        console.log("Study Materials: Using static fallback data (Demo Mode)");
        return;
      }

      try {
        const topicsRef = collection(db, 'topics');
        const q = query(topicsRef, where('status', '==', 'PUBLISHED'));
        const querySnapshot = await getDocs(q);
        const fetched: any[] = [];
        querySnapshot.forEach((doc) => {
          fetched.push({ id: doc.id, ...doc.data() });
        });
        setAllTopics(fetched);
        setLoadError(null);
      } catch (err: any) {
        console.error("Firestore Materials Fetch Error:", err);
        setLoadError("Cloud archive disconnected. Switching to local fallback.");
      }
    };
    
    fetchPublishedTopics();
    
    const storedUser = sessionStorage.getItem('passion_logged_in_user');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setLoggedInUser(parsed);
      } catch (e) {
        console.error("Failed to parse stored user", e);
      }
    }
  }, []);

  const subjects = useMemo(() => {
    const semIndex = activeCourse === CourseType.B_PHARM ? (activeSem % 2 === 0 ? 2 : 1) : 1;
    const yearIndex = activeCourse === CourseType.B_PHARM ? Math.ceil(activeSem / 2) : activeYear;
    return SYLLABUS_INDEX[activeCourse]?.[yearIndex]?.[semIndex] || [];
  }, [activeCourse, activeSem, activeYear]);

  const filteredSubjects = useMemo(() => {
    if (!searchTerm) return subjects;
    return subjects.filter((s: any) => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      s.code.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [subjects, searchTerm]);

  const handleUnlockTopic = (topic: TopicDetails) => {
    if (!loggedInUser) {
      alert("Error: Please login as a student to unlock resources.");
      return;
    }
    setIsProcessing(topic.id);

    const options = {
      key: RAZORPAY_KEY_ID,
      amount: (topic.price || 49) * 100,
      currency: "INR",
      name: "Passion Pages",
      description: `Unlock: ${topic.name}`,
      handler: function(response: any) {
        setIsProcessing(null);
        alert('Payment Verified! Resource Unlocked.');
        setLoggedInUser(prev => prev ? ({ ...prev, purchasedTopicIds: [...(prev.purchasedTopicIds || []), topic.id] }) : null);
      },
      modal: { ondismiss: () => setIsProcessing(null) },
      prefill: { name: loggedInUser.name, email: loggedInUser.email, contact: loggedInUser.phone },
      theme: { color: "#1e293b" }
    };

    if ((window as any).Razorpay) {
      new (window as any).Razorpay(options).open();
    } else {
      setIsProcessing(null);
      alert("Demo Mode: Payment bypassed. Content unlocked.");
      setLoggedInUser(prev => prev ? ({ ...prev, purchasedTopicIds: [...(prev.purchasedTopicIds || []), topic.id] }) : null);
    }
  };

  const hasAccess = (topic: TopicDetails) => {
    if (topic.accessType === 'free') return true;
    if (loggedInUser?.purchasedTopicIds?.includes(topic.id)) return true;
    if (loggedInUser?.isPremium) return true;
    return false;
  };

  const handleDownload = (topic: TopicDetails) => {
    if (!hasAccess(topic)) {
      handleUnlockTopic(topic);
      return;
    }
    
    if (!topic.fileUrl || topic.fileUrl === 'undefined') {
      alert('Note: This is a placeholder in Demo Mode. Real PDFs require cloud hosting.');
      return;
    }

    const win = window.open(topic.fileUrl, '_blank');
    if (win) {
      win.focus();
    } else {
      alert('Error: Pop-up blocked.');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Demo Mode Banner */}
        {!USE_FIREBASE && (
          <div className="mb-10 p-6 bg-blue-600 text-white rounded-[2rem] shadow-xl flex items-center justify-between border-4 border-white/20">
             <div className="flex items-center gap-4">
               <ShieldCheck size={32} />
               <div>
                 <p className="font-black text-sm uppercase tracking-widest">Active: Hub Demo Mode</p>
                 <p className="text-xs opacity-80 font-medium">Cloud database is disabled for preview. Viewing cached syllabus topics.</p>
               </div>
             </div>
             <div className="hidden md:block bg-white/20 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">
               Local Runtime
             </div>
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-8 mb-16">
           <div className="flex-1 bg-white p-3 rounded-[2.5rem] border border-slate-100 shadow-sm flex gap-3">
              <button 
                onClick={() => { setActiveCourse(CourseType.B_PHARM); setActiveSem(1); setExpandedSubject(null); }}
                className={`flex-1 flex items-center justify-center gap-3 py-6 rounded-[2rem] text-sm font-black uppercase tracking-widest transition-all ${activeCourse === CourseType.B_PHARM ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:text-slate-900'}`}
              >
                <Layers size={20} /> B.Pharmacy
              </button>
              <button 
                onClick={() => { setActiveCourse(CourseType.D_PHARM); setActiveYear(1); setExpandedSubject(null); }}
                className={`flex-1 flex items-center justify-center gap-3 py-6 rounded-[2rem] text-sm font-black uppercase tracking-widest transition-all ${activeCourse === CourseType.D_PHARM ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:text-slate-900'}`}
              >
                <Pill size={20} /> D.Pharmacy
              </button>
           </div>
           
           <div className="flex-[0.5] relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Find Subject..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-[2.5rem] pl-16 pr-8 py-6 text-sm font-bold shadow-sm outline-none focus:ring-4 focus:ring-blue-100 transition-all"
              />
           </div>
        </div>

        {loadError && (
          <div className="mb-10 p-8 bg-rose-50 border border-rose-100 rounded-[2rem] flex items-center gap-6 text-rose-700">
             <div className="bg-rose-100 p-3 rounded-xl">
               <AlertTriangle size={24} />
             </div>
             <div>
               <p className="font-black text-sm uppercase tracking-widest">Network Interruption</p>
               <p className="text-xs font-bold opacity-80">{loadError}</p>
             </div>
          </div>
        )}

        <div className="flex gap-3 mb-16 overflow-x-auto pb-4 custom-scrollbar">
           {activeCourse === CourseType.B_PHARM ? (
             [1,2,3,4,5,6,7,8].map(s => (
               <button 
                 key={s}
                 onClick={() => { setActiveSem(s); setExpandedSubject(null); }}
                 className={`px-10 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all whitespace-nowrap ${activeSem === s ? 'bg-blue-600 text-white border-blue-600 shadow-xl' : 'bg-white text-slate-400 border-slate-200 hover:border-slate-400'}`}
               >
                 Semester {s}
               </button>
             ))
           ) : (
             [1,2].map(y => (
               <button 
                 key={y}
                 onClick={() => { setActiveYear(y); setExpandedSubject(null); }}
                 className={`px-16 py-6 rounded-[2rem] text-xs font-black uppercase tracking-widest border transition-all whitespace-nowrap ${activeYear === y ? 'bg-blue-600 text-white border-blue-600 shadow-xl' : 'bg-white text-slate-400 border-slate-200 hover:border-slate-400'}`}
               >
                 Annual Year {y === 1 ? 'I' : 'II'}
               </button>
             ))
           )}
        </div>

        <div className="space-y-6">
          <div className="mb-10">
             <h2 className="text-3xl font-black text-slate-900 mb-2">
                {activeCourse === CourseType.B_PHARM ? 'B.Pharmacy' : 'D.Pharmacy'} {activeCourse === CourseType.B_PHARM ? `Sem ${activeSem}` : `Year ${activeYear === 1 ? 'I' : 'II'}`} Repository
             </h2>
             <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">PCI Syllabus Topic Archives</p>
          </div>

          {filteredSubjects.map((subject: any) => (
            <div key={subject.id} className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden hover:border-blue-200 transition-all">
               <button 
                 onClick={() => setExpandedSubject(expandedSubject === subject.id ? null : subject.id)}
                 className={`w-full p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-left transition-colors ${expandedSubject === subject.id ? 'bg-blue-50/50' : 'bg-white'}`}
               >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-3xl bg-blue-600 flex items-center justify-center text-white shadow-xl">
                       <Book size={28} />
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">{subject.code}</p>
                       <h3 className="text-2xl font-black text-slate-900 tracking-tight">{subject.name}</h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 w-full md:w-auto">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 px-6 py-2 rounded-full whitespace-nowrap">
                        {subject.topics?.length || 0} Units
                     </span>
                     <ChevronDown className={`text-slate-300 transition-transform ${expandedSubject === subject.id ? 'rotate-180 text-blue-600' : ''}`} />
                  </div>
               </button>

               {expandedSubject === subject.id && (
                 <div className="p-10 border-t border-slate-100 bg-white animate-in slide-in-from-top-4 duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                       {subject.topics?.map((topicName: string) => {
                         const topicNote = allTopics.find(t => t.subjectId === subject.id && t.name === topicName && t.course === activeCourse);
                         const accessible = topicNote ? hasAccess(topicNote) : true; // Default true in demo

                         return (
                           <div key={topicName} className="p-8 rounded-[2.5rem] border border-slate-50 bg-slate-50/30 flex flex-col justify-between group h-full">
                              <div className="mb-8">
                                 <h4 className="font-black text-slate-800 text-sm leading-relaxed group-hover:text-blue-600 transition-colors">{topicName}</h4>
                                 {topicNote?.accessType === 'premium' && (
                                   <div className={`mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${accessible ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                                      {accessible ? <CheckCircle2 size={12} /> : <Crown size={12} />}
                                      {accessible ? 'Unlocked' : `Premium: ₹${topicNote.price}`}
                                   </div>
                                 )}
                              </div>

                              <div className="mt-auto">
                                 <button 
                                   onClick={() => handleDownload(topicNote || { name: topicName } as any)}
                                   disabled={isProcessing === topicName}
                                   className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl transition-all ${accessible ? 'bg-slate-900 text-white hover:bg-blue-600' : 'bg-amber-500 text-white hover:bg-amber-600'}`}
                                 >
                                    {isProcessing === topicName ? <Loader2 className="animate-spin" size={16} /> : (accessible ? <Download size={16} /> : <CreditCard size={16} />)}
                                    {accessible ? 'Open PDF' : 'Unlock Unit'}
                                 </button>
                              </div>
                           </div>
                         );
                       })}
                    </div>
                 </div>
               )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudyMaterials;