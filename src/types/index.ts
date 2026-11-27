export interface Subject {
  id: string;
  name: string;
  category: 'cs' | 'core' | 'math' | 'placement';
  icon: string;
  badge: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Hardcore';
  description: string;
  keyConcepts: string[];
  recommendedDuration: string;
  basePrice: number;
  sessionsCompleted: number;
}

export interface PricingTier {
  id: 'doubt' | 'deepdive' | 'blitz' | 'squad';
  name: string;
  tagline: string;
  durationMinutes: number;
  priceInr: number;
  originalPriceInr: number;
  popular?: boolean;
  features: string[];
  bestFor: string;
}

export interface TimeSlot {
  id: string;
  time: string;
  period: 'morning' | 'afternoon' | 'evening';
  isAvailable: boolean;
  fillingFast?: boolean;
}

export interface Booking {
  id: string;
  studentName: string;
  email: string;
  whatsapp: string;
  college: string;
  subjectId: string;
  subjectName: string;
  conceptTopic: string;
  additionalNotes?: string;
  tierId: string;
  tierName: string;
  durationMinutes: number;
  date: string;
  timeSlot: string;
  amountPaid: number;
  discountApplied?: number;
  promoCode?: string;
  paymentMethod: 'upi_qr' | 'gpay' | 'phonepe' | 'card';
  paymentStatus: 'paid' | 'pending' | 'completed';
  meetingLink: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  college: string;
  subject: string;
  gradeBefore: string;
  gradeAfter: string;
  review: string;
  rating: number;
  date: string;
  avatarSeed: string;
}

export interface Eli5Sample {
  id: string;
  title: string;
  subject: string;
  oneLiner: string;
  analogy: string;
  technicalBreakdown: string;
  rahulTakeaway: string;
}

export interface CheatSheet {
  id: string;
  title: string;
  subject: string;
  pages: number;
  downloads: number;
  topics: string[];
}
