import { FORMAT_OPTIONS } from '../constants/performance';

// Lightweight replacement for heavy date libraries such as moment.
// Intl.DateTimeFormat is built into JavaScript and does not increase bundle size.
export function formatEventDate(eventId) {
  const id = Number(eventId) || 1;
  const date = new Date(Date.now() + id * 86400000);
  return new Intl.DateTimeFormat('en-US', FORMAT_OPTIONS.eventDate).format(date);
}
