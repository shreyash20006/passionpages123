
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import StudyMaterials from './pages/StudyMaterials';
import Placements from './pages/Placements';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import Notices from './pages/Notices';
import StudentLogin from './pages/StudentLogin';
import StudentDashboard from './pages/StudentDashboard';
import { Bot, X, Send, Sparkles, FileText, ExternalLink } from 'lucide-react';
import { getAcademicAssistance } from './services/gemini';
import { CourseType } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatQuery, setChatQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'bot', text: string}[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [loggedInStudent, setLoggedInStudent] = useState<any>(null);

  // Listen for global chat open events from Navbar or Home
  useEffect(() => {
    const handleOpenChat = () => setIsChatOpen(true);
    window.addEventListener('openPharmacyChat', handleOpenChat);
    return () => window.removeEventListener('openPharmacyChat', handleOpenChat);
  }, []);

  const handleLoginSuccess = (studentData: any) => {
    setLoggedInStudent(studentData);
    setActiveTab('Dashboard');
  };

  const handleLogout = () => {
    setLoggedInStudent(null);
    setActiveTab('Home');
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'Home': return <Home setActiveTab={setActiveTab} />;
      case 'About Us': return <About />;
      case 'Courses': return <Courses />;
      case 'Study Materials': return <StudyMaterials />;
      case 'Notices': return <Notices />;
      case 'Placements': return <Placements />;
      case 'Contact': return <Contact />;
      case 'Admin': return <Admin />;
      case 'Student Login': return <StudentLogin onLoginSuccess={handleLoginSuccess} />;
      case 'Dashboard': return <StudentDashboard student={loggedInStudent} onLogout={handleLogout} />;
      default: return <Home setActiveTab={setActiveTab} />;
    }
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatQuery.trim()) return;
    
    const userMsg = chatQuery;
    setChatQuery('');
    setChatHistory(prev => [...prev, {role: 'user', text: userMsg}]);
    
    setIsTyping(true);
    const res = await getAcademicAssistance(userMsg);
    setChatHistory(prev => [...prev, {role: 'bot', text: res || "I'm not sure about that. Let me check with the department."}]);
    setIsTyping(false);
  };

  const hideChrome = activeTab === 'Admin' || activeTab === 'Dashboard';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {!hideChrome && <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />}
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      {!hideChrome && <Footer setActiveTab={setActiveTab} />}

      {/* Enhanced AI Assistant Button */}
      {!hideChrome && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
          {!isChatOpen && (
            <div className="bg-white px-4 py-2 rounded-2xl shadow-xl border border-blue-100 animate-bounce flex items-center gap-2 text-xs font-bold text-blue-600">
               Need a PDF? Ask me! <Sparkles className="w-3 h-3" />
            </div>
          )}
          
          {!isChatOpen ? (
            <button 
              onClick={() => setIsChatOpen(true)}
              className="bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:bg-blue-700 transition-all hover:scale-110 flex items-center gap-2 group relative overflow-hidden"
            >
               <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <Bot className="w-6 h-6" />
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap font-bold">Assistant</span>
            </button>
          ) : (
            <div className="bg-white w-[350px] md:w-[400px] rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in slide-in-from-bottom-5 duration-300">
              <div className="bg-slate-900 p-5 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-600 p-2 rounded-xl">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="font-bold block text-sm">Passion AI Assistant</span>
                    <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Online & Ready</span>
                  </div>
                </div>
                <button onClick={() => setIsChatOpen(false)} className="hover:bg-slate-800 p-2 rounded-lg transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="h-[400px] p-4 overflow-y-auto bg-slate-50 flex flex-col gap-4">
                {chatHistory.length === 0 && (
                  <div className="bg-blue-600 p-5 rounded-2xl text-white shadow-lg shadow-blue-200">
                    <h4 className="font-bold mb-2 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" /> Need a PDF or Note?
                    </h4>
                    <p className="text-xs text-blue-100 mb-4 leading-relaxed">I can help you find specific notes, syllabus units, or academic guides in seconds.</p>
                    <div className="grid grid-cols-1 gap-2">
                       <button onClick={() => setChatQuery('Find Pharmaceutics Unit 1 notes')} className="bg-white/10 hover:bg-white/20 p-2 rounded-lg text-left text-[10px] font-bold border border-white/20">"Find Pharmaceutics Unit 1 notes"</button>
                       <button onClick={() => setChatQuery('What are the premium courses?')} className="bg-white/10 hover:bg-white/20 p-2 rounded-lg text-left text-[10px] font-bold border border-white/20">"What are the premium courses?"</button>
                    </div>
                  </div>
                )}
                
                {chatHistory.map((msg, idx) => (
                  <div key={idx} className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white self-end rounded-tr-none' 
                      : 'bg-white border border-slate-200 text-slate-800 self-start rounded-tl-none'
                  }`}>
                    {msg.text}
                    {msg.role === 'bot' && msg.text.toLowerCase().includes('materials') && (
                       <div className="mt-3 pt-3 border-t border-slate-100">
                          <button 
                            onClick={() => { setActiveTab('Study Materials'); setIsChatOpen(false); }}
                            className="flex items-center gap-2 text-blue-600 font-bold text-xs hover:underline"
                          >
                            <FileText className="w-4 h-4" /> Go to Study Materials <ExternalLink className="w-3 h-3" />
                          </button>
                       </div>
                    )}
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex gap-1 animate-pulse p-3 bg-white border border-slate-100 rounded-2xl self-start">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  </div>
                )}
              </div>
              
              <form onSubmit={handleChatSubmit} className="p-4 bg-white border-t border-slate-100 flex gap-2">
                <input 
                  value={chatQuery}
                  onChange={(e) => setChatQuery(e.target.value)}
                  placeholder="Ask for a PDF, unit info, or course..." 
                  className="flex-grow bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 rounded-xl px-4 py-3 text-sm outline-none transition-all"
                />
                <button type="submit" className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95">
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default App;
