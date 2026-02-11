
import { CourseType, SiteConfig, Notice } from './types';

export const RAZORPAY_KEY_ID = "rzp_live_SBQzgtjNOo2Bes";

/**
 * MASTER PROMPT LIBRARY FOR GOOGLE GEMINI
 * "Codes" for every element in the Pharma Portal.
 */
export const GEMINI_PROMPTS = {
  // CORE BRANDING
  HERO_PHARMA_FUTURE: "A cinematic, ultra-wide 16:9 shot of a futuristic pharmaceutical laboratory. Holographic 3D chemical structures floating above sleek glass tables. Soft blue and teal ambient lighting, hyper-realistic 8k render.",
  LOGO_MINIMAL_PILL: "A minimalist vector logo of a pharmaceutical pill merging with a digital circuit board. Teal and white color palette, flat design, white background.",

  // NAVIGATION & BUTTONS (3D ASSETS)
  ICON_AI_BOT: "A friendly 3D robot head floating in a glass sphere, medical cross on forehead, soft blue glow, white background, 1:1.",
  ICON_STUDY_MATERIALS: "A 3D stack of glowing glass books with a floating DNA helix. Translucent materials, laboratory teal lighting, 1:1.",
  ICON_SYLLABUS: "A 3D isometric folder icon with neon blue chemical formula patterns. High-tech clinical style, white background, 1:1.",
  ICON_PREMIUM_UPGRADE: "A 3D golden pharmaceutical mortar and pestle with a glowing crown above it. Luxury aesthetic, amber lighting, 1:1.",
  ICON_NOTICE_BELL: "A 3D glass bell icon with a pulsing blue light inside. High-tech notification style, 1:1.",

  // SECTION SPECIFIC ELEMENTS
  GRAPHIC_BPHARM_DASHBOARD: "A futuristic digital dashboard showing chemical reaction progress and molecular stability charts. Dark mode, teal accents, 16:9.",
  GRAPHIC_DPHARM_DISPENSING: "A 3D render of a futuristic pharmacy counter with holographic medicine labels and robotic dispensing arms. Sterile, clean, professional, 16:9.",
  GRAPHIC_CLOUD_VERCEL: "A high-tech 3D data cloud floating over a pharmaceutical facility, representing global digital deployment. Metallic silver and neon blue, 16:9.",
  GRAPHIC_SECURITY_VAULT: "A heavy 3D vault door made of blue tinted glass with a glowing medical caduceus lock. Representing student data protection, 16:9.",
  
  // PAGE BACKGROUNDS
  BG_CONTACT_SUPPORT: "A soft-focus background of a high-tech lab equipment rack with bubbling teal liquids in glass tubes. Calming, professional, wide-angle.",
  BG_ABOUT_MISSION: "A double exposure image of a pharmaceutical researcher and a microscopic view of a medicinal crystal structure. Inspiring, intellectual, teal tones."
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  name: "Passion Pages",
  tagline: "Unofficial Pharmacy Hub",
  logoUrl: "https://i.ibb.co/fD2Gz6x/Logo.png",
  bannerUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1920",
  bannerHeading: "Your Ultimate Pharmacy Archive",
  bannerDesc: "Access unit-wise B.Pharmacy & D.Pharmacy notes, previous year papers, and practical manuals in one centralized unofficial hub.",
  disclaimer: "Passion Pages is a student-led platform. This is an unofficial resource library. We are not affiliated with PCI or any official university administration.",
  contactEmail: "passionpagesshop@gmail.com",
  contactPhone: "8530258654",
  footerText: "Empowering pharmacy students with organized digital resources since 2024.",
  aboutContent: "Passion Pages was born from a simple observation: finding high-quality Pharmacy study resources shouldn't be a struggle."
};

export const COLLEGE_DETAILS = {
  ...DEFAULT_SITE_CONFIG,
  contact: {
    email: DEFAULT_SITE_CONFIG.contactEmail,
    phone: DEFAULT_SITE_CONFIG.contactPhone
  }
};

export const NAV_LINKS = [
  { name: 'Home' },
  { name: 'Study Materials' },
  { name: 'Courses' },
  { name: 'Notices' },
  { name: 'About Us' },
  { name: 'Contact' }
];

export const MOCK_NOTICES: Notice[] = [
  { id: '1', title: 'Internal Exam Schedule', content: 'The sessional exams for B.Pharm 1st Year start from Oct 15th.', date: '2024-10-01', category: 'Exam', isNew: true },
  { id: '2', title: 'Annual Sports Meet', content: 'Join us for the annual sports meet on Nov 5th.', date: '2024-10-05', category: 'General' },
  { id: '3', title: 'Holiday Notice', content: 'College will remain closed on Oct 2nd for Gandhi Jayanti.', date: '2024-09-30', category: 'Holiday' }
];

export const SYLLABUS_INDEX: any = {
  [CourseType.B_PHARM]: {
    1: { 
      1: [
        { id: 'bp101t', name: 'Human Anatomy and Physiology – I', code: 'BP101T', topics: ['Introduction to human body', 'Cellular level of organization', 'Tissue level of organization'] },
        { id: 'bp103t', name: 'Pharmaceutics – I', code: 'BP103T', topics: ['Historical background', 'Dosage forms', 'Prescription'] }
      ],
      2: [
        { id: 'bp201t', name: 'Human Anatomy and Physiology – II', code: 'BP201T', topics: ['Nervous system', 'Digestive system'] }
      ]
    },
    2: {
      3: [
        { id: 'bp304t', name: 'Pharmacology – I', code: 'BP304T', topics: ['Introduction', 'Pharmacokinetics'] }
      ],
      4: []
    },
    3: { 5: [], 6: [] },
    4: { 7: [], 8: [] }
  },
  [CourseType.D_PHARM]: {
    1: {
      1: [
        { id: 'dp101t', name: 'Pharmaceutics – I', code: 'DP101T', topics: ['Introduction', 'Dosage forms'] }
      ]
    },
    2: {
      1: []
    }
  }
};

export const SEMESTER_DATA = SYLLABUS_INDEX;

export const MOCK_MATERIALS = [
  { id: 'm1', title: 'Advanced Pharmacology Notes', course: CourseType.B_PHARM, year: 2, isPremium: true, price: 49 }
];

export const MOCK_QUIZZES = [
  { id: 'q1', title: 'HAP Basics', subject: 'HAP', difficulty: 'Easy' },
  { id: 'q2', title: 'Pharmacokinetics II', subject: 'Pharmacology', difficulty: 'Hard' }
];

export const MOCK_FACULTY = [
  {
    id: 'f1',
    name: 'Dr. Sarah Wilson',
    designation: 'Professor & Head',
    qualification: 'Ph.D. in Pharmaceutics',
    specialization: 'Novel Drug Delivery Systems',
    experience: '15 Years',
    imageUrl: 'https://picsum.photos/seed/faculty1/400/300'
  },
  {
    id: 'f2',
    name: 'Dr. James Miller',
    designation: 'Associate Professor',
    qualification: 'Ph.D. in Pharmacology',
    specialization: 'Neuropharmacology',
    experience: '10 Years',
    imageUrl: 'https://picsum.photos/seed/faculty2/400/300'
  }
];

export const DAILY_DRUG = {
  name: 'Metformin',
  class: 'Biguanide Antidiabetic',
  mechanism: 'Decreases hepatic glucose production and improves insulin sensitivity.',
  clinicalUse: 'First-line medication for the treatment of type 2 diabetes.'
};

export const LEADERBOARD = [
  { id: '1', name: 'Aditya Kulkarni', points: 1200, course: CourseType.B_PHARM },
  { id: '2', name: 'Sneha Patil', points: 1150, course: CourseType.B_PHARM }
];

export const PREMIUM_CONFIG = {
  semesterPrice: 199,
  yearPrice: 499
};
