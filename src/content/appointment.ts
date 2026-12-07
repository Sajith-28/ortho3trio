const chennaiParts = (date: Date) => Object.fromEntries(new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
}).formatToParts(date).map((part) => [part.type, part.value]));

export function todayInKolkata(date = new Date()) {
  const parts = chennaiParts(date);
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function isOpenDay(dateValue: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) return false;
  const [year, month, day] = dateValue.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay() !== 0;
}

export const appointmentTimeSlots = [
  '9:00 AM–10:00 AM', '10:00 AM–11:00 AM', '11:00 AM–12:00 PM', '12:00 PM–1:00 PM',
  '1:00 PM–2:00 PM', '2:00 PM–3:00 PM', '3:00 PM–4:00 PM', '4:00 PM–5:00 PM',
  '5:00 PM–6:00 PM', '6:00 PM–7:00 PM', '7:00 PM–8:00 PM',
] as const;

export function clinicOpeningStatus(date = new Date()) {
  const parts = chennaiParts(date);
  const hour = Number(parts.hour);
  const minute = Number(parts.minute);
  const dayIndex = new Date(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day))).getUTCDay();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  if (dayIndex !== 0 && (hour > 9 || (hour === 9 && minute >= 0)) && hour < 20) return 'Open now · closes 8:00 PM';
  if (dayIndex !== 0 && hour < 9) return `Closed · opens ${days[dayIndex]} 9:00 AM`;
  const next = dayIndex === 6 ? 1 : dayIndex === 0 ? 1 : dayIndex + 1;
  return `Closed · opens ${days[next]} 9:00 AM`;
}
