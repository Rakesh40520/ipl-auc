import { Booking } from '../types';

const STORAGE_KEY = 'rahul_topper_bookings_v1';
const ADMIN_SLOTS_KEY = 'rahul_topper_slots_v1';

const SEED_BOOKINGS: Booking[] = [
  {
    id: 'RN-84192',
    studentName: 'Rohan Sharma',
    email: 'rohan.s@vitstudent.ac.in',
    whatsapp: '+91 98765 43210',
    college: 'VIT Vellore',
    subjectId: 'dsa',
    subjectName: 'Data Structures & Algorithms',
    conceptTopic: 'Dynamic Programming state reduction for 0/1 Knapsack & Grid paths',
    additionalNotes: 'Midterm is coming up in 2 days, need clear intuitive recurrence relation formula.',
    tierId: 'deepdive',
    tierName: 'Concept Master',
    durationMinutes: 45,
    date: '2026-11-28',
    timeSlot: '05:00 PM',
    amountPaid: 399,
    paymentMethod: 'gpay',
    paymentStatus: 'paid',
    meetingLink: 'https://meet.google.com/qam-wvsp-jnr',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
  },
  {
    id: 'RN-79201',
    studentName: 'Ananya Deshmukh',
    email: 'ananya.d@pes.edu',
    whatsapp: '+91 91234 56789',
    college: 'PES University Bengaluru',
    subjectId: 'os',
    subjectName: 'Operating Systems',
    conceptTopic: 'Producer-Consumer problem using Semaphores and Mutex locks',
    additionalNotes: 'Lab viva tomorrow, need to explain the code line by line.',
    tierId: 'doubt',
    tierName: 'Quick Doubt Buster',
    durationMinutes: 20,
    date: '2026-11-28',
    timeSlot: '07:30 PM',
    amountPaid: 199,
    paymentMethod: 'phonepe',
    paymentStatus: 'paid',
    meetingLink: 'https://meet.google.com/tuv-cxop-yzk',
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString()
  }
];

export function getBookings(): Booking[] {
  if (typeof window === 'undefined') return SEED_BOOKINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_BOOKINGS));
      return SEED_BOOKINGS;
    }
    return JSON.parse(raw);
  } catch {
    return SEED_BOOKINGS;
  }
}

export function saveBooking(booking: Booking): Booking[] {
  const current = getBookings();
  const updated = [booking, ...current];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {}
  return updated;
}

export function updateBookingStatus(id: string, status: Booking['paymentStatus']): Booking[] {
  const current = getBookings();
  const updated = current.map(b => b.id === id ? { ...b, paymentStatus: status } : b);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {}
  return updated;
}

export function deleteBooking(id: string): Booking[] {
  const current = getBookings();
  const updated = current.filter(b => b.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {}
  return updated;
}
