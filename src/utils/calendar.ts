import { Booking } from '../types';

export function createGoogleCalendarUrl(booking: Booking): string {
  const title = encodeURIComponent(`1-on-1 Concept Session: ${booking.subjectName} with Rahul N`);
  const details = encodeURIComponent(
    `Concept Doubt Topic: ${booking.conceptTopic}\n` +
    `Student: ${booking.studentName} (${booking.college})\n` +
    `Session Tier: ${booking.tierName} (${booking.durationMinutes} mins)\n` +
    `Google Meet Room: ${booking.meetingLink}\n\n` +
    `Please join 2 minutes before the scheduled time with your notepad and questions!`
  );
  const location = encodeURIComponent(booking.meetingLink);

  // Parse date and time into ISO format (mock/approximation based on selected date & slot)
  const dateParts = booking.date.split('-');
  const year = dateParts[0] || '2026';
  const month = (dateParts[1] || '11').padStart(2, '0');
  const day = (dateParts[2] || '28').padStart(2, '0');

  // Parse time slot, e.g., "05:00 PM"
  let hours = 17;
  let minutes = 0;
  if (booking.timeSlot.includes(':')) {
    const [h, rest] = booking.timeSlot.split(':');
    const m = rest.split(' ')[0];
    const isPm = booking.timeSlot.toLowerCase().includes('pm');
    hours = parseInt(h, 10);
    if (isPm && hours < 12) hours += 12;
    if (!isPm && hours === 12) hours = 0;
    minutes = parseInt(m, 10) || 0;
  }

  const startUtc = `${year}${month}${day}T${String(hours).padStart(2, '0')}${String(minutes).padStart(2, '0')}00Z`;
  const endHours = hours + Math.floor((minutes + booking.durationMinutes) / 60);
  const endMinutes = (minutes + booking.durationMinutes) % 60;
  const endUtc = `${year}${month}${day}T${String(endHours).padStart(2, '0')}${String(endMinutes).padStart(2, '0')}00Z`;

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&dates=${startUtc}/${endUtc}`;
}

export function downloadIcsFile(booking: Booking) {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Concept With Rahul N//Student Mentorship//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `SUMMARY:Concept Session: ${booking.subjectName} with Rahul N`,
    `DESCRIPTION:Topic: ${booking.conceptTopic}\\nTier: ${booking.tierName}\\nGoogle Meet: ${booking.meetingLink}`,
    `LOCATION:${booking.meetingLink}`,
    `URL:${booking.meetingLink}`,
    `UID:rahul-topper-${booking.id}@conceptwithrahul.com`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Rahul-N-Session-${booking.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}
