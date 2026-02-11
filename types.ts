
export enum CourseType {
  B_PHARM = 'bpharm',
  D_PHARM = 'dpharm'
}

export enum AdminRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  CONTENT_ADMIN = 'CONTENT_ADMIN',
  NOTICE_ADMIN = 'NOTICE_ADMIN'
}

export type TopicStatus = 'PUBLISHED' | 'ARCHIVED';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  isActive: boolean;
  createdAt: string;
  password?: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  logoUrl: string;
  bannerUrl: string;
  bannerHeading: string;
  bannerDesc: string;
  disclaimer: string;
  contactEmail: string;
  contactPhone: string;
  footerText: string;
  aboutContent: string;
}

export interface TopicDetails {
  id: string;
  name: string;
  slug: string;
  fileUrl: string;
  accessType: 'free' | 'premium';
  price?: number;
  uploadDate: string;
  subjectId: string;
  semester?: number;
  year?: number;
  course: CourseType;
  uploadedBy: string; // Admin ID
  uploadedByName?: string;
  status: TopicStatus;
  uploadMethod: 'firebase' | 'drive';
}

export interface AuditLog {
  id: string;
  action: string;
  performedBy: string;
  role: AdminRole;
  description: string;
  timestamp: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'Exam' | 'Update' | 'General' | 'Holiday' | 'Event';
  isNew?: boolean;
}

export interface Student {
  id: string; // PRN
  name: string;
  email: string;
  phone: string;
  password?: string;
  course: CourseType;
  year: number;
  semester: number;
  photo: string;
  isVerified: boolean;
  isBlocked: boolean;
  purchasedTopicIds: string[];
  purchasedMaterialIds?: string[];
  joinedDate: string;
  points?: number;
  isPremium?: boolean;
  premiumExpiry?: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  course: CourseType;
  year: number;
  isPremium: boolean;
  price?: number;
}
