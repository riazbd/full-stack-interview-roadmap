import { toMinutes } from './time.js';

const DEFAULT_HOURS = { open: '09:00', close: '17:00', breaks: [['13:00', '14:00']] };

// 0 = Sunday. Friday hours changed on 1 March: longer prayer break.
const SPECIAL_HOURS = {
  5: { open: '09:00', close: '17:00', breaks: [['12:30', '14:30']] },
};

export function hoursFor(day) {
  const weekday = new Date(`${day}T00:00:00Z`).getUTCDay();
  const hours = SPECIAL_HOURS[weekday] ?? DEFAULT_HOURS;
  return {
    open: toMinutes(hours.open),
    close: toMinutes(hours.close),
    breaks: hours.breaks.map(([start, end]) => ({ start: toMinutes(start), end: toMinutes(end) })),
  };
}
