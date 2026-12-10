export interface CalendarEventSpec {
  uid: string;
  title: string;
  description: string;
  location: string;
  startUtc: string;
  durationHours?: number;
}

function addHoursToUtcStamp(utcStamp: string, hoursToAdd: number): string {
  const year = Number(utcStamp.slice(0, 4));
  const month = Number(utcStamp.slice(4, 6)) - 1;
  const day = Number(utcStamp.slice(6, 8));
  const hour = Number(utcStamp.slice(9, 11));
  const minute = Number(utcStamp.slice(11, 13));
  const second = Number(utcStamp.slice(13, 15));

  const endDate = new Date(Date.UTC(year, month, day, hour + hoursToAdd, minute, second));
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${endDate.getUTCFullYear()}${pad(endDate.getUTCMonth() + 1)}${pad(endDate.getUTCDate())}T${pad(
    endDate.getUTCHours()
  )}${pad(endDate.getUTCMinutes())}${pad(endDate.getUTCSeconds())}Z`;
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

export function downloadIcsEvent(event: CalendarEventSpec): void {
  const endUtc = addHoursToUtcStamp(event.startUtc, event.durationHours ?? 3);
  const nowUtc = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ahad weds Maira//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.uid}@ahadwedsmaira.com`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART:${event.startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.uid}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
