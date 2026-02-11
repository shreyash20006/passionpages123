
import React, { useState } from 'react';
// Removed non-existent and unused SubjectDetails import
import { CourseType } from '../types';
import { 
  Book, Download, Calendar, ChevronDown, ChevronUp, FileText, 
  CheckCircle, Users, ChevronRight, FlaskConical, Pill, 
  Activity, ClipboardList, ShieldAlert, GraduationCap, Microscope, FileDown, Layers
} from 'lucide-react';
/* Fixed: PCI_SYLLABUS_DATA does not exist in constants.tsx, using SEMESTER_DATA alias */
import { SEMESTER_DATA } from '../constants';

const Courses: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<CourseType>(CourseType.B_PHARM);
  const [selectedYear, setSelectedYear] = useState(1);
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);

  const bPharmYears = [1, 2, 3, 4];
  const dPharmYears = [1, 2];

  // Helper to get semesters for a year
  const getSemestersForYear = () => {
    if (selectedCourse === CourseType.D_PHARM) return [];
    return [
      { num: selectedYear * 2 - 1, label: `Semester ${selectedYear * 2 - 1}` },
      { num: selectedYear * 2, label: `Semester ${selectedYear * 2}` }
    ];
  };

  const courseDetails = {
    [CourseType.B_PHARM]: {
      title: "Bachelor of Pharmacy",
      overview: "A comprehensive 4-year professional program (8 Semesters) masterfully designed for prepare and dispensing medicines. All data follows PCI guidelines.",
      structure: "8 Semesters • PCI Curriculum",
      focus: ["Industrial Formulation", "Clinical Pharmacology", "Drug Action Basics", "Social & Preventive Pharmacy"],
      skills: "Drug synthesis, natural sources, pharmaceutical laws, and community health services.",
      syllabusLink: "#"
    },
    [CourseType.D_PHARM]: {
      title: "Diploma in Pharmacy",
      overview: "A foundational 2-year program providing essential knowledge for professional pharmacy practice.",
      structure: "Annual Pattern (Year-wise)",
      focus: ["Dispensing Pharmacy", "Hospital Practice", "Pharma Chemistry", "Health Education"],
      skills: "Prescription reading, storage management, and first-aid basics.",
      syllabusLink: "#"
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-24">
          <div className="inline-block px-5 py-2 bg-blue-100 text-blue-700 text-[10px] font-black uppercase tracking-widest rounded-full mb-6">
            PCI Academic Guide
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter">Academic Curriculums</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
            Download full B Pharma Syllabus and view detailed subject outlines for every semester.
          </p>
        </div>

        {/* Course Selector Tabs */}
        <div className="flex flex-col md:flex-row gap-8 mb-20">
          {Object.values(CourseType).map((type) => (
            <button 
              key={type} 
              onClick={() => { setSelectedCourse(type); setSelectedYear(1); setExpandedSubject(null); }}
              className={`flex-1 p-10 rounded-[3rem] text-left transition-all relative overflow-hidden group border-2 ${
                selectedCourse === type 
                  ? 'bg-white border-blue-600 shadow-2xl shadow-blue-50' 
                  : 'bg-white/50 border-transparent hover:border-slate-200'
              }`}
            >
              <div className="relative z-10 flex justify-between items-start mb-8">
                <div className={`p-5 rounded-2xl transition-colors ${selectedCourse === type ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600'}`}>
                  {type === CourseType.B_PHARM ? <GraduationCap size={28} /> : <ClipboardList size={28} />}
                </div>
                <ChevronRight className={`transition-transform ${selectedCourse === type ? 'text-blue-600 rotate-90' : 'text-slate-300'}`} />
              </div>
              <div className="relative z-10">
                <h3 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">{courseDetails[type].title}</h3>
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">{courseDetails[type].structure}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Syllabus Download Action */}
        <div className="mb-20">
          <a 
            href={courseDetails[selectedCourse].syllabusLink}
            className="w-full bg-slate-900 text-white p-10 rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-8 hover:bg-blue-600 transition-all shadow-xl"
          >
            <div className="flex items-center gap-6">
              <div className="bg-white/10 p-5 rounded-2xl">
                <FileDown size={32} />
              </div>
              <div className="text-left">
                <h4 className="text-2xl font-black tracking-tight">Download Full PCI Syllabus</h4>
                <p className="text-slate-400 text-sm font-medium">Get the latest prescribed {selectedCourse} curriculum PDF.</p>
              </div>
            </div>
            <div className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-3">
              Download PDF <ChevronRight size={16} />
            </div>
          </a>
        </div>

        {/* Course Overview & Year Selection */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Sidebar: Program Breakdown */}
          <div className="lg:col-span-1 space-y-10">
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
               <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Skills Focus</h4>
               <div className="space-y-5">
                  {courseDetails[selectedCourse].focus.map((item, i) => (
                    <div key={i} className="flex gap-4 text-sm font-bold text-slate-700">
                       <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                       {item}
                    </div>
                  ))}
               </div>
            </div>

            <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-xl">
               <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Select Academic Year</h4>
               <div className="space-y-3">
                 {(selectedCourse === CourseType.B_PHARM ? bPharmYears : dPharmYears).map(year => (
                    <button
                      key={year}
                      onClick={() => { setSelectedYear(year); setExpandedSubject(null); }}
                      className={`w-full flex items-center justify-between px-7 py-5 rounded-2xl font-black text-sm transition-all ${
                        selectedYear === year ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      Year {year} <ChevronRight size={16} className={selectedYear === year ? 'rotate-90' : ''} />
                    </button>
                  ))}
               </div>
            </div>
          </div>

          {/* Main Content: Academic Content */}
          <div className="lg:col-span-3 space-y-12">
            {selectedCourse === CourseType.B_PHARM ? getSemestersForYear().map(sem => {
              // Fix: Access subjects using the mapped semester number from SEMESTER_DATA
              const semSubjects = SEMESTER_DATA[selectedCourse]?.[selectedYear]?.[sem.num] || [];
              return (
                <div key={sem.num} className="bg-white p-12 md:p-16 rounded-[4rem] border border-slate-100 shadow-sm mb-10">
                  <div className="flex items-center gap-4 mb-8">
                     <div className="bg-blue-600 p-3 rounded-2xl text-white">
                        <Layers size={24} />
                     </div>
                     <h2 className="text-4xl font-black text-slate-900 tracking-tight">{sem.label}</h2>
                  </div>

                  <div className="space-y-6">
                    {semSubjects.map((subject: any) => (
                      <div key={subject.id} className="border border-slate-100 rounded-[2.5rem] overflow-hidden hover:border-blue-200 transition-all shadow-sm bg-white">
                        <button 
                          onClick={() => setExpandedSubject(expandedSubject === subject.id ? null : subject.id)}
                          className={`w-full p-8 flex justify-between items-center text-left transition-colors ${expandedSubject === subject.id ? 'bg-blue-50' : 'bg-white'}`}
                        >
                           <div className="flex items-center gap-6">
                              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xs shadow-sm ${expandedSubject === subject.id ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-400'}`}>
                                 {subject.code.slice(-3)}
                              </div>
                              <div>
                                 <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1.5">{subject.code}</p>
                                 <h5 className="text-lg font-black text-slate-900 leading-none">{subject.name}</h5>
                              </div>
                           </div>
                           <ChevronDown className={`text-slate-400 transition-transform ${expandedSubject === subject.id ? 'rotate-180 text-blue-600' : ''}`} size={24} />
                        </button>
                        
                        {expandedSubject === subject.id && (
                          <div className="p-10 bg-white border-t border-slate-100 animate-in slide-in-from-top-2 duration-300">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                {subject.topics?.map((topic: string, index: number) => (
                                  <div key={index} className="flex gap-5">
                                     <span className="text-blue-600 font-black text-sm mt-0.5">U{index + 1}</span>
                                     <div>
                                        <h6 className="text-base font-bold text-slate-800 mb-2">{topic}</h6>
                                        <p className="text-sm text-slate-500 font-medium leading-relaxed">Detailed unit material following latest PCI guidelines.</p>
                                     </div>
                                  </div>
                                ))}
                             </div>
                             <div className="mt-12 pt-10 border-t border-slate-50 flex flex-wrap gap-5">
                                <button className="bg-slate-900 text-white px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-lg">
                                   <FileText size={16} /> Semester Notes
                                </button>
                                <button className="bg-white border border-slate-200 text-slate-600 px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-slate-50 transition-colors">
                                   <Microscope size={16} /> Practical Manual
                                </button>
                             </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            }) : (
              // Handle Annual pattern for D.Pharm
              <div className="bg-white p-12 md:p-16 rounded-[4rem] border border-slate-100 shadow-sm mb-10">
                  <div className="flex items-center gap-4 mb-8">
                     <div className="bg-blue-600 p-3 rounded-2xl text-white">
                        <Layers size={24} />
                     </div>
                     <h2 className="text-4xl font-black text-slate-900 tracking-tight">Year {selectedYear} Annual Subjects</h2>
                  </div>

                  <div className="space-y-6">
                    {/* D.Pharm annual subjects are stored under semester 1 in our mock index */}
                    {(SEMESTER_DATA[selectedCourse]?.[selectedYear]?.[1] || []).map((subject: any) => (
                      <div key={subject.id} className="border border-slate-100 rounded-[2.5rem] overflow-hidden hover:border-blue-200 transition-all shadow-sm bg-white">
                        <button 
                          onClick={() => setExpandedSubject(expandedSubject === subject.id ? null : subject.id)}
                          className={`w-full p-8 flex justify-between items-center text-left transition-colors ${expandedSubject === subject.id ? 'bg-blue-50' : 'bg-white'}`}
                        >
                           <div className="flex items-center gap-6">
                              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xs shadow-sm ${expandedSubject === subject.id ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-400'}`}>
                                 {subject.code.slice(-3)}
                              </div>
                              <div>
                                 <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1.5">{subject.code}</p>
                                 <h5 className="text-lg font-black text-slate-900 leading-none">{subject.name}</h5>
                              </div>
                           </div>
                           <ChevronDown className={`text-slate-400 transition-transform ${expandedSubject === subject.id ? 'rotate-180 text-blue-600' : ''}`} size={24} />
                        </button>
                        
                        {expandedSubject === subject.id && (
                          <div className="p-10 bg-white border-t border-slate-100 animate-in slide-in-from-top-2 duration-300">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                {subject.topics?.map((topic: string, index: number) => (
                                  <div key={index} className="flex gap-5">
                                     <span className="text-blue-600 font-black text-sm mt-0.5">U{index + 1}</span>
                                     <div>
                                        <h6 className="text-base font-bold text-slate-800 mb-2">{topic}</h6>
                                        <p className="text-sm text-slate-500 font-medium leading-relaxed">Detailed unit material following latest PCI guidelines.</p>
                                     </div>
                                  </div>
                                ))}
                             </div>
                             <div className="mt-12 pt-10 border-t border-slate-50 flex flex-wrap gap-5">
                                <button className="bg-slate-900 text-white px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-blue-600 transition-colors shadow-lg">
                                   <FileText size={16} /> Annual Notes
                                </button>
                                <button className="bg-white border border-slate-200 text-slate-600 px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-slate-50 transition-colors">
                                   <Microscope size={16} /> Practical Manual
                                </button>
                             </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Courses;
