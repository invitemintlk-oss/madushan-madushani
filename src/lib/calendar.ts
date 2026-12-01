import { WEDDING, coupleNames } from '../config/wedding';

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

const title = `${coupleNames} · Wedding`;
// Keep the location to a plain, searchable address so Google/Apple Calendar
// pin the right place (extra text like the hall name made Google match a different hotel).
const location = WEDDING.venue.query;
const details = `Poruwa ceremony at 9:24 AM
${WEDDING.venue.name} · ${WEDDING.venue.hall}, ${WEDDING.venue.town}

Map: ${WEDDING.venue.mapUrl}`;

export const googleCalendarUrl = () =>
  `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${stamp(WEDDING.start)}/${stamp(WEDDING.end)}`,
    location,
    details,
    ctz: 'Asia/Colombo',
  })}`;

const icsEscape = (s: string) => s.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');

export function downloadIcs() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    `UID:madushan-madushani-20270303@invitation`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(WEDDING.start)}`,
    `DTEND:${stamp(WEDDING.end)}`,
    `SUMMARY:${icsEscape(title)}`,
    `LOCATION:${icsEscape(location)}`,
    `DESCRIPTION:${icsEscape(details)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${icsEscape(title)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'madushan-madushani-wedding.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
