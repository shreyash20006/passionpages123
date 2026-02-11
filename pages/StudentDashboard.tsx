
import React, { useState, useEffect } from 'react';
import { 
  User, BookOpen, Calendar, Award, FileText, 
  Download, LogOut, Layout, ClipboardList, 
  TrendingUp, Activity, CheckCircle, GraduationCap, Clock,
  Search, Bookmark, Star, Send, MessageSquare, ListTodo,
  Trophy, Zap, HelpCircle, Pill, Heart, Share2, UploadCloud,
  Edit2, Save, X, Phone, Mail, ShieldAlert, Crown, CreditCard, ShieldCheck, Info,
  Loader2, ExternalLink, Lock, Eye, EyeOff
} from 'lucide-react';
import { DAILY_DRUG, LEADERBOARD, MOCK_QUIZZES, SEMESTER_DATA, MOCK_MATERIALS, PREMIUM_CONFIG, COLLEGE_DETAILS } from '../constants';
import { CourseType, Student, StudyMaterial } from '../types';

interface StudentDashboardProps {
  student: Student;
  onLogout: () => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ student, onLogout }) => {
  const [activeView, setActiveView] = useState<'Overview' | 'Quizzes' | 'Library' | 'Tracker' | 'Profile' | 'Premium'>('Overview');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [profileForm, setProfileForm] = useState({
    email: student.email,
    phone: student.phone,
    password: '',
    confirmPassword: ''
  });

  const [bookmarkedQuizzes, setBookmarkedQuizzes] = useState<string[]>([]);
  const [quizFilter, setQuizFilter] = useState<'all' | 'bookmarked'>('all');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isProcessingItem, setIsProcessingItem] = useState<string | null>(null);

  const [completedUnits, setCompletedUnits] = useState<Record<string, string[]>>({
    'bp101t': ['I', 'II'],
    'bp103t': ['I']
  });

  useEffect(() => {
    const savedBookmarks = localStorage.getItem('passion_quiz_bookmarks');
    if (savedBookmarks) {
      setBookmarkedQuizzes(JSON.parse(savedBookmarks));
    }
  }, []);

  const handleRazorpayPayment = (amount: number, type: 'Semester' | 'Year') => {
    setIsProcessingPayment(true);
    
    const options = {
      key: "rzp_test_placeholder",
      amount: amount * 100,
      currency: "INR",
      name: "Passion Pages Premium",
      description: `${type} Study Pass`,
      image: COLLEGE_DETAILS.logoUrl,
      handler: function(response: any) {
        setIsProcessingPayment(false);
        alert(`Payment Successful! Your account is now Premium.`);
        
        const allUsers = JSON.parse(localStorage.getItem('passion_students') || '[]');
        const updatedUsers = allUsers.map((u: any) => {
            if (u.id === student.id) {
                return { ...u, isPremium: true, premiumExpiry: type === 'Year' ? '2025-05-20' : '2024-12-31' };
            }
            return u;
        });
        localStorage.setItem('passion_students', JSON.stringify(updatedUsers));
        
        const updatedUser = updatedUsers.find((u: any) => u.id === student.id);
        Object.assign(student, updatedUser);
        sessionStorage.setItem('passion_logged_in_user', JSON.stringify(updatedUser));
        
        setActiveView('Overview');
      },
      prefill: {
        name: student.name,
        email: student.email,
        contact: student.phone
      },
      theme: { color: "#1e293b" }
    };

    if ((window as any).Razorpay) {
      const rzp1 = new (window as any).Razorpay(options);
      rzp1.open();
    } else {
      alert("Payment gateway offline.");
      setIsProcessingPayment(false);
    }
  };

  const handleUnlockNote = (material: StudyMaterial) => {
    setIsProcessingItem(material.id);
    const options = {
      key: "rzp_test_placeholder",
      amount: (material.price || 49) * 100,
      currency: "INR",
      name: "Unlock Resource",
      description: material.title,
      image: COLLEGE_DETAILS.logoUrl,
      handler: function(response: any) {
        setIsProcessingItem(null);
        alert(`Resource Unlocked!`);
        
        const allUsers = JSON.parse(localStorage.getItem('passion_students') || '[]');
        const updatedUsers = allUsers.map((u: any) => {
            if (u.id === student.id) {
                const purchased = u.purchasedMaterialIds || [];
                return { ...u, purchasedMaterialIds: [...purchased, material.id] };
            }
            return u;
        });
        localStorage.setItem('passion_students', JSON.stringify(updatedUsers));
        
        const updatedUser = updatedUsers.find((u: any) => u.id === student.id);
        Object.assign(student, updatedUser);
        sessionStorage.setItem('passion_logged_in_user', JSON.stringify(updatedUser));
      },
      prefill: { name: student.name, email: student.email, contact: student.phone },
      theme: { color: "#1e293b" }
    };
    if ((window as any).Razorpay) {
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } else {
      setIsProcessingItem(null);
    }
  };

  const toggleQuizBookmark = (id: string) => {
    const updated = bookmarkedQuizzes.includes(id) 
      ? bookmarkedQuizzes.filter(qid => qid !== id) 
      : [...bookmarkedQuizzes, id];
    setBookmarkedQuizzes(updated);
    localStorage.setItem('passion_quiz_bookmarks', JSON.stringify(updated));
  };

  const toggleUnit = (subjId: string, unitNum: string) => {
    setCompletedUnits(prev => {
      const current = prev[subjId] || [];
      if (current.includes(unitNum)) {
        return { ...prev, [subjId]: current.filter(u => u !== unitNum) };
      } else {
        return { ...prev, [subjId]: [...current, unitNum] };
      }
    });
  };

  const handleProfileSave = () => {
    if (profileForm.password && profileForm.password !== profileForm.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const allUsers = JSON.parse(localStorage.getItem('passion_students') || '[]');
    const updatedUsers = allUsers.map((u: any) => {
      if (u.id === student.id) {
        const updated = { 
          ...u, 
          email: profileForm.email, 
          phone: profileForm.phone 
        };
        if (profileForm.password) {
          updated.password = profileForm.password;
        }
        return updated;
      }
      return u;
    });
    
    localStorage.setItem('passion_students', JSON.stringify(updatedUsers));
    
    // Update local student object
    student.email = profileForm.email;
    student.phone = profileForm.phone;
    if (profileForm.password) student.password = profileForm.password;

    setIsEditingProfile(false);
    setProfileForm(prev => ({ ...prev, password: '', confirmPassword: '' }));
    alert("Profile and Security settings updated successfully.");
  };

  const currentSubjects = SEMESTER_DATA[student.course]?.[student.year]?.[student.semester] || [];
  const yearLockedMaterials = MOCK_MATERIALS.filter(m => m.course === student.course && m.year === student.year);
  const displayedQuizzes = quizFilter === 'all' ? MOCK_QUIZZES : MOCK_QUIZZES.filter(q => bookmarkedQuizzes.includes(q.id));

  const hasAccess = (material: StudyMaterial) => {
    if (!material.isPremium) return true;
    if (student.isPremium) return true;
    if (student.purchasedMaterialIds?.includes(material.id)) return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-72 bg-slate-900 text-white flex flex-col p-8 sticky top-0 h-auto md:h-screen z-30 shadow-2xl">
        <div className="flex items-center gap-3 mb-12 pb-8 border-b border-slate-800">
          <div className="bg-emerald-500 p-2 rounded-xl shadow-lg">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="font-bold text-xl block leading-none">Pharma Hub</span>
            <span className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.2em] mt-1 block">Study Portal</span>
          </div>
        </div>

        <nav className="space-y-3 flex-grow">
          {[
            { id: 'Overview', icon: <Layout className="w-5 h-5" /> },
            { id: 'Tracker', icon: <ListTodo className="w-5 h-5" /> },
            { id: 'Quizzes', icon: <HelpCircle className="w-5 h-5" /> },
            { id: 'Library', icon: <BookOpen className="w-5 h-5" /> },
            { id: 'Premium', icon: <Crown className={`w-5 h-5 ${student.isPremium ? 'text-amber-400' : 'text-slate-400'}`} /> },
            { id: 'Profile', icon: <User className="w-5 h-5" /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as any)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold transition-all ${
                activeView === item.id ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-500/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {item.icon} {item.id}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-8 border-t border-slate-800">
          <div className="flex items-center gap-4 mb-6 cursor-pointer group" onClick={() => setActiveView('Profile')}>
             <div className="w-10 h-10 rounded-full bg-emerald-100 overflow-hidden border-2 border-emerald-500 group-hover:scale-110 transition-transform">
                <img src={student.photo} alt="Profile" className="w-full h-full object-cover" />
             </div>
             <div className="flex-grow">
                <p className="text-xs font-bold">{student.name.split(' ')[0]}</p>
                <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">{student.course} • Yr {student.year}</p>
             </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-bold text-rose-400 hover:bg-rose-400/10 transition-all"
          >
            <LogOut className="w-5 h-5" /> Secure Logout
          </button>
        </div>
      </aside>

      {/* Main Dashboard Area */}
      <main className="flex-grow p-4 md:p-10 lg:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          
          {activeView === 'Overview' && (
            <div className="space-y-12 animate-in fade-in duration-500">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
                <div>
                  <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-2 tracking-tight flex items-center gap-3">
                    Hey, {student.name.split(' ')[0]}! {student.isPremium && <Crown className="text-amber-500" size={32} />}
                  </h1>
                  <p className="text-slate-500 font-medium uppercase text-[10px] tracking-widest">
                    Studying {student.course} Year {student.year} • {student.points} XP Earned
                  </p>
                </div>
                {!student.isPremium && (
                  <button onClick={() => setActiveView('Premium')} className="bg-amber-100 text-amber-700 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest border border-amber-200 hover:bg-amber-200 transition-all flex items-center gap-2">
                    <Crown size={14} /> Upgrade to Premium
                  </button>
                )}
              </div>

              {/* Drug of the Day Card */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform">
                    <Pill size={150} />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                       <span className="bg-blue-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-2">
                          <Heart size={12} className="fill-white" /> Drug of the Day
                       </span>
                    </div>
                    <h2 className="text-4xl font-black mb-1">{DAILY_DRUG.name}</h2>
                    <p className="text-blue-400 font-bold mb-8 uppercase tracking-widest text-sm">{DAILY_DRUG.class}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Mechanism</h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-medium">{DAILY_DRUG.mechanism}</p>
                      </div>
                      <div>
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Clinical Use</h4>
                        <p className="text-xs text-slate-300 leading-relaxed font-medium">{DAILY_DRUG.clinicalUse}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-600 rounded-[2.5rem] p-10 text-white shadow-xl shadow-emerald-200 flex flex-col justify-between">
                   <div>
                      <h4 className="text-[10px] font-black text-emerald-100 uppercase tracking-widest mb-4">Quick Practice</h4>
                      <h3 className="text-xl font-bold leading-snug mb-6">What is the shelf life of a reconstituted antibiotic syrup?</h3>
                      <div className="space-y-3">
                         <button className="w-full text-left bg-white/10 hover:bg-white/20 p-3 rounded-xl text-xs font-bold transition-all border border-white/10">A. 7-14 Days</button>
                         <button className="w-full text-left bg-white/10 hover:bg-white/20 p-3 rounded-xl text-xs font-bold transition-all border border-white/10">B. 30 Days</button>
                         <button className="w-full text-left bg-white/10 hover:bg-white/20 p-3 rounded-xl text-xs font-bold transition-all border border-white/10">C. 2 Months</button>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'Profile' && (
            <div className="max-w-2xl mx-auto animate-in fade-in duration-500">
               <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
                  <div className="bg-slate-900 h-32 relative">
                     <div className="absolute -bottom-12 left-12">
                        <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden bg-white shadow-xl">
                           <img src={student.photo} alt="Profile" className="w-full h-full object-cover" />
                        </div>
                     </div>
                  </div>
                  <div className="pt-16 p-12">
                     <div className="flex justify-between items-start mb-10">
                        <div>
                           <h2 className="text-2xl font-black text-slate-900">{student.name}</h2>
                           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{student.id} • {student.course} Yr {student.year}</p>
                        </div>
                        {!isEditingProfile && (
                           <button onClick={() => setIsEditingProfile(true)} className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase hover:underline">
                              <Edit2 size={14} /> Edit Profile
                           </button>
                        )}
                     </div>

                     <form onSubmit={(e) => { e.preventDefault(); handleProfileSave(); }} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <div className="space-y-1">
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                              <input 
                                 disabled={!isEditingProfile} 
                                 value={profileForm.email}
                                 onChange={e => setProfileForm({...profileForm, email: e.target.value})}
                                 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-600 disabled:opacity-50" 
                              />
                           </div>
                           <div className="space-y-1">
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone Number</label>
                              <input 
                                 disabled={!isEditingProfile} 
                                 value={profileForm.phone}
                                 onChange={e => setProfileForm({...profileForm, phone: e.target.value})}
                                 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-600 disabled:opacity-50" 
                              />
                           </div>
                        </div>

                        {isEditingProfile && (
                           <div className="pt-6 border-t border-slate-100 space-y-6 animate-in slide-in-from-top-4">
                              <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                                 <Lock size={16} /> Security Settings
                              </h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                 <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">New Password</label>
                                    <div className="relative">
                                       <input 
                                          type={showPassword ? "text" : "password"}
                                          value={profileForm.password}
                                          onChange={e => setProfileForm({...profileForm, password: e.target.value})}
                                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-600" 
                                          placeholder="Leave blank to keep current"
                                       />
                                       <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                       </button>
                                    </div>
                                 </div>
                                 <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Confirm Password</label>
                                    <input 
                                       type={showPassword ? "text" : "password"}
                                       value={profileForm.confirmPassword}
                                       onChange={e => setProfileForm({...profileForm, confirmPassword: e.target.value})}
                                       className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-600" 
                                       placeholder="Repeat new password"
                                    />
                                 </div>
                              </div>
                           </div>
                        )}

                        {isEditingProfile && (
                           <div className="flex gap-4 pt-6">
                              <button type="submit" className="flex-1 bg-slate-900 text-white py-4 rounded-xl font-black uppercase text-xs tracking-widest shadow-xl flex items-center justify-center gap-2">
                                 <Save size={16} /> Save Changes
                              </button>
                              <button type="button" onClick={() => setIsEditingProfile(false)} className="flex-1 bg-slate-100 text-slate-500 py-4 rounded-xl font-black uppercase text-xs tracking-widest flex items-center justify-center gap-2">
                                 <X size={16} /> Cancel
                              </button>
                           </div>
                        )}
                     </form>
                  </div>
               </div>
            </div>
          )}

          {activeView === 'Tracker' && (
            <div className="space-y-8 animate-in slide-in-from-left-5 duration-500">
               <div>
                  <h1 className="text-3xl font-black text-slate-900 mb-2">My Study Tracker</h1>
                  <p className="text-slate-500 font-medium uppercase text-[10px] tracking-widest">Showing Semester {student.semester} Subjects</p>
               </div>
               
               <div className="grid grid-cols-1 gap-6">
                  {currentSubjects.length > 0 ? currentSubjects.map(subject => (
                    <div key={subject.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm group hover:border-emerald-500 transition-all">
                       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                          <div className="flex items-center gap-4">
                             <div className="bg-emerald-100 p-4 rounded-2xl text-emerald-600 group-hover:scale-110 transition-transform">
                                <BookOpen className="w-6 h-6" />
                             </div>
                             <div>
                                <h3 className="text-lg font-black text-slate-900 leading-none">{subject.name}</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{subject.code}</p>
                             </div>
                          </div>
                          <div className="text-right">
                             <p className="text-2xl font-black text-slate-900">
                                {Math.round(((completedUnits[subject.id]?.length || 0) / 5) * 100)}%
                             </p>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Syllabus Complete</p>
                          </div>
                       </div>
                       
                       <div className="flex flex-wrap gap-3">
                          {['I', 'II', 'III', 'IV', 'V'].map(unit => (
                            <button
                              key={unit}
                              onClick={() => toggleUnit(subject.id, unit)}
                              className={`px-6 py-3 rounded-xl text-xs font-bold transition-all border ${
                                (completedUnits[subject.id] || []).includes(unit)
                                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-100'
                                  : 'bg-slate-50 text-slate-400 border-slate-100 hover:border-emerald-200'
                              }`}
                            >
                              Unit {unit}
                            </button>
                          ))}
                       </div>
                    </div>
                  )) : (
                    <div className="py-20 text-center bg-white rounded-[2.5rem] border border-dashed border-slate-200">
                       <ClipboardList size={40} className="mx-auto text-slate-200 mb-4" />
                       <h3 className="text-xl font-black text-slate-800">No Subjects Mapped</h3>
                    </div>
                  )}
               </div>
            </div>
          )}

          {activeView === 'Quizzes' && (
            <div className="space-y-8 animate-in slide-in-from-right-5 duration-500">
               <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                 <div>
                   <h1 className="text-3xl font-black text-slate-900 mb-2">Self-Assessment</h1>
                   <p className="text-slate-500 font-medium uppercase text-[10px] tracking-widest">Self-Study Quizzes</p>
                 </div>
                 
                 <div className="bg-white p-2 rounded-2xl border border-slate-100 shadow-sm inline-flex gap-2">
                    <button 
                      onClick={() => setQuizFilter('all')}
                      className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${quizFilter === 'all' ? 'bg-slate-900 text-white' : 'text-slate-400'}`}>
                        All Quizzes
                    </button>
                    <button 
                      onClick={() => setQuizFilter('bookmarked')}
                      className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${quizFilter === 'bookmarked' ? 'bg-slate-900 text-white' : 'text-slate-400'}`}>
                        <Bookmark size={12} fill={quizFilter === 'bookmarked' ? 'white' : 'none'} /> Bookmarked
                    </button>
                 </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedQuizzes.length > 0 ? displayedQuizzes.map(quiz => (
                    <div key={quiz.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col group hover:shadow-xl hover:translate-y-[-4px] transition-all relative">
                       <div className="flex justify-between items-start mb-6">
                          <span className="bg-slate-100 text-slate-500 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">{quiz.subject}</span>
                          <div className="flex gap-2 items-center">
                            <span className={`text-[10px] font-bold ${quiz.difficulty === 'Hard' ? 'text-rose-500' : quiz.difficulty === 'Medium' ? 'text-amber-500' : 'text-emerald-500'}`}>{quiz.difficulty}</span>
                            <button 
                              onClick={() => toggleQuizBookmark(quiz.id)}
                              className={`p-2 rounded-xl transition-all ${bookmarkedQuizzes.includes(quiz.id) ? 'bg-emerald-100 text-emerald-600 shadow-sm' : 'bg-slate-50 text-slate-300 hover:text-emerald-500'}`}
                            >
                               <Bookmark size={16} fill={bookmarkedQuizzes.includes(quiz.id) ? 'currentColor' : 'none'} />
                            </button>
                          </div>
                       </div>
                       <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight">{quiz.title}</h3>
                       <button className="mt-auto w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-emerald-600 transition-all shadow-lg">
                          Start Practice
                       </button>
                    </div>
                  )) : (
                    <div className="col-span-full py-24 text-center bg-white rounded-[2.5rem] border border-dashed border-slate-200">
                       <h3 className="text-xl font-black text-slate-800">No Quizzes Found</h3>
                    </div>
                  )}
               </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
