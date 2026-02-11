
import React, { useState, useEffect } from 'react';
import { 
  Lock, LogIn, User, ShieldCheck, HelpCircle, Phone, 
  Mail, GraduationCap, ChevronRight, X, Smartphone, 
  CheckCircle2, AlertTriangle, ArrowLeft, Loader2
} from 'lucide-react';
import { CourseType, Student } from '../types';

interface StudentLoginProps {
  onLoginSuccess: (student: Student) => void;
}

type AuthMode = 'login' | 'register' | 'forgot' | 'otp-verify';

const StudentLogin: React.FC<StudentLoginProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [prevMode, setPrevMode] = useState<AuthMode>('login');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  
  // Form States
  const [formData, setFormData] = useState({
    prn: '',
    name: '',
    email: '',
    phone: '',
    course: CourseType.B_PHARM,
    year: '1',
    password: '',
    confirmPassword: '',
    otp: ''
  });

  // Simulated OTP logic
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpExpiry, setOtpExpiry] = useState(0);

  useEffect(() => {
    let timer: any;
    if (otpExpiry > 0) {
      timer = setInterval(() => setOtpExpiry(prev => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [otpExpiry]);

  const handleModeSwitch = (newMode: AuthMode) => {
    setError('');
    setPrevMode(mode);
    setMode(newMode);
  };

  const sendSimulatedOtp = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpExpiry(120); // 2 minutes
    console.log(`[SIMULATED SMS] Your OTP for Passion Pages is: ${code}`);
    alert(`[SIMULATED SMS] Your OTP is: ${code}`);
    handleModeSwitch('otp-verify');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!showDisclaimer) {
      setError('You must accept the unofficial portal disclaimer.');
      return;
    }

    // Check uniqueness (simulated with localStorage)
    const existingUsers = JSON.parse(localStorage.getItem('passion_students') || '[]');
    if (existingUsers.find((u: any) => u.id === formData.prn)) {
      setError('A student with this PRN already exists.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      sendSimulatedOtp();
    }, 1000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('passion_students') || '[]');
      const user = users.find((u: any) => u.id === formData.prn && u.password === formData.password);
      
      if (user) {
        onLoginSuccess(user);
      } else {
        // Fallback for demo PRN 12345678 / student123
        if (formData.prn === '12345678' && formData.password === 'student123') {
          // Fix: Added missing properties 'isBlocked' and 'purchasedTopicIds' to satisfy Student type definition
           onLoginSuccess({
            id: '12345678',
            name: 'Aditya Kulkarni',
            course: CourseType.B_PHARM,
            year: 1,
            semester: 1,
            email: 'aditya.k@passionpages.edu',
            phone: '8530258654',
            photo: 'https://picsum.photos/seed/student1/200/200',
            isVerified: true,
            isBlocked: false,
            purchasedTopicIds: [],
            points: 1200,
            joinedDate: '2024-05-20'
          });
        } else {
          setError('Invalid PRN or Password.');
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.otp === generatedOtp) {
      if (mode === 'otp-verify' && prevMode === 'register') {
        // Fix: Added missing properties 'isBlocked' and 'purchasedTopicIds' to satisfy Student type definition
        const newUser: Student = {
          id: formData.prn,
          name: formData.name,
          course: formData.course,
          year: parseInt(formData.year),
          semester: parseInt(formData.year) * 2 - 1,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          photo: `https://picsum.photos/seed/${formData.prn}/200/200`,
          isVerified: true,
          isBlocked: false,
          purchasedTopicIds: [],
          points: 500,
          joinedDate: new Date().toISOString().split('T')[0]
        };
        const users = JSON.parse(localStorage.getItem('passion_students') || '[]');
        localStorage.setItem('passion_students', JSON.stringify([...users, newUser]));
        onLoginSuccess(newUser);
      } else if (mode === 'otp-verify' && prevMode === 'forgot') {
        alert("Verification successful. Please set a new password.");
        handleModeSwitch('login');
      }
    } else {
      setError('Invalid OTP code.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 flex items-center justify-center">
      <div className="max-w-xl w-full bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col md:flex-row min-h-[600px]">
        {/* Left Visual Panel */}
        <div className="md:w-5/12 bg-emerald-600 p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <GraduationCap size={150} />
          </div>
          <div className="relative z-10">
            <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-black leading-tight mb-4">Student Study Portal</h2>
            <p className="text-emerald-100 text-xs font-medium leading-relaxed">
              Join the unofficial hub for unit-wise notes, quick quizzes, and pharmacy peer learning.
            </p>
          </div>
          <div className="relative z-10 pt-10 border-t border-emerald-500/50">
             <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 size={14} className="text-emerald-300" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Self-Study Focused</span>
             </div>
             <div className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-300" />
                <span className="text-[10px] font-bold uppercase tracking-widest">PCI Curriculum</span>
             </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:w-7/12 p-8 md:p-12">
          {error && (
            <div className="bg-rose-50 text-rose-600 p-4 rounded-2xl text-xs font-bold mb-6 flex items-center gap-2 border border-rose-100 animate-in shake duration-500">
              <AlertTriangle className="w-4 h-4" /> {error}
            </div>
          )}

          {mode === 'login' && (
            <div className="animate-in fade-in duration-300">
              <h3 className="text-2xl font-black text-slate-900 mb-2">Welcome Back</h3>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-8">Login to your dashboard</p>
              
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">PRN Number</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      value={formData.prn}
                      onChange={e => setFormData({...formData, prn: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" 
                      placeholder="8-digit enrollment"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Password</label>
                    <button type="button" onClick={() => handleModeSwitch('forgot')} className="text-[10px] font-black text-emerald-600 uppercase hover:underline">Forgot?</button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="password" 
                      value={formData.password}
                      onChange={e => setFormData({...formData, password: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" 
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <button 
                  disabled={isLoading}
                  className="w-full bg-slate-900 text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 disabled:opacity-50"
                >
                  {isLoading ? <Loader2 className="animate-spin" /> : <LogIn className="w-5 h-5" />} Secure Login
                </button>
              </form>

              <div className="mt-10 pt-8 border-t border-slate-100 text-center">
                 <p className="text-xs text-slate-500 font-medium">New to Passion Pages?</p>
                 <button onClick={() => handleModeSwitch('register')} className="text-emerald-600 font-black text-sm mt-1 uppercase hover:underline">Create Student Account</button>
              </div>
            </div>
          )}

          {mode === 'register' && (
            <div className="animate-in slide-in-from-right-4 duration-300">
              <button onClick={() => handleModeSwitch('login')} className="mb-6 text-slate-400 hover:text-slate-900 transition-colors flex items-center gap-2 text-xs font-bold uppercase">
                <ArrowLeft size={14} /> Back to Login
              </button>
              <h3 className="text-2xl font-black text-slate-900 mb-2">Registration</h3>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-8">Official Enrollment Required</p>

              <form onSubmit={handleRegister} className="space-y-4 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" 
                      placeholder="As per Clg records"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">PRN Number</label>
                    <input 
                      type="text" 
                      value={formData.prn}
                      onChange={e => setFormData({...formData, prn: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" 
                      placeholder="Enrollment #"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Course</label>
                    <select 
                      value={formData.course}
                      onChange={e => setFormData({...formData, course: e.target.value as CourseType})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value={CourseType.B_PHARM}>B. Pharmacy</option>
                      <option value={CourseType.D_PHARM}>D. Pharmacy</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Current Year</label>
                    <select 
                      value={formData.year}
                      onChange={e => setFormData({...formData, year: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="1">1st Year</option>
                      <option value="2">2nd Year</option>
                      <option value="3">3rd Year</option>
                      <option value="4">4th Year</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Mobile Number</label>
                  <div className="relative">
                    <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" 
                      placeholder="10-digit mobile"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" 
                      placeholder="personal@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Password</label>
                    <input 
                      type="password" 
                      value={formData.password}
                      onChange={e => setFormData({...formData, password: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" 
                      placeholder="Min 8 chars"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Confirm</label>
                    <input 
                      type="password" 
                      value={formData.confirmPassword}
                      onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" 
                      placeholder="Repeat password"
                      required
                    />
                  </div>
                </div>

                <div className="py-2">
                   <label className="flex items-start gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={showDisclaimer}
                        onChange={() => setShowDisclaimer(!showDisclaimer)}
                        className="mt-1 rounded text-emerald-600 focus:ring-emerald-500" 
                      />
                      <span className="text-[10px] text-slate-500 leading-relaxed font-medium group-hover:text-slate-700">
                        I acknowledge that this is an <strong>Unofficial Student Portal</strong> and is not managed by the college administration for official marks or records.
                      </span>
                   </label>
                </div>

                <button 
                  disabled={isLoading}
                  className="w-full bg-emerald-600 text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 active:scale-95 disabled:opacity-50"
                >
                  {isLoading ? <Loader2 className="animate-spin" /> : <Smartphone className="w-5 h-5" />} Verify Mobile & Register
                </button>
              </form>
            </div>
          )}

          {mode === 'otp-verify' && (
            <div className="animate-in zoom-in duration-300">
              <h3 className="text-2xl font-black text-slate-900 mb-2">Verify OTP</h3>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-8">SMS sent to {formData.phone.replace(/.(?=.{4})/g, '*')}</p>
              
              <form onSubmit={handleVerifyOtp} className="space-y-8">
                <div className="space-y-4">
                  <div className="flex gap-2 justify-center">
                    <input 
                      type="text" 
                      maxLength={6}
                      value={formData.otp}
                      onChange={e => setFormData({...formData, otp: e.target.value})}
                      className="w-full bg-slate-100 border border-slate-200 rounded-2xl text-center py-5 text-3xl font-black tracking-[0.5em] outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="000000"
                    />
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                    <span className="text-slate-400">Code Expires In: {Math.floor(otpExpiry/60)}:{(otpExpiry%60).toString().padStart(2, '0')}</span>
                    {otpExpiry === 0 ? (
                      <button type="button" onClick={sendSimulatedOtp} className="text-emerald-600 hover:underline">Resend Code</button>
                    ) : (
                      <span className="text-slate-300">Resend in {otpExpiry}s</span>
                    )}
                  </div>
                </div>

                <button className="w-full bg-emerald-600 text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200">
                  Verify & Complete Hub Setup
                </button>
                
                <button type="button" onClick={() => handleModeSwitch(prevMode)} className="w-full text-slate-400 font-bold text-xs uppercase hover:underline">Change Mobile Number</button>
              </form>
            </div>
          )}

          {mode === 'forgot' && (
            <div className="animate-in fade-in duration-300">
              <button onClick={() => handleModeSwitch('login')} className="mb-6 text-slate-400 hover:text-slate-900 transition-colors flex items-center gap-2 text-xs font-bold uppercase">
                <ArrowLeft size={14} /> Back
              </button>
              <h3 className="text-2xl font-black text-slate-900 mb-2">Reset Password</h3>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-8">Identity Verification Required</p>

              <form onSubmit={(e) => { e.preventDefault(); sendSimulatedOtp(); }} className="space-y-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Enrollment / PRN</label>
                  <input 
                    type="text" 
                    value={formData.prn}
                    onChange={e => setFormData({...formData, prn: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500" 
                    placeholder="8-digit enrollment"
                    required
                  />
                </div>
                <button className="w-full bg-slate-900 text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-slate-200">
                   Send Reset OTP
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;
