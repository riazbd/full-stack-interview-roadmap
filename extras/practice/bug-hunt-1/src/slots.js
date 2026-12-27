import { hoursFor } from './calendar.js';
import { SERVICES } from './services.js';
import { overlaps, toClock } from './time.js';

const STEP = 30;

export function freeSlots(store, { doctorId, day, service }) {
  const { open, close, breaks } = hoursFor(day);
  const { minutes } = SERVICES[service];
  const busy = [...breaks, ...store.forDay(doctorId, day)];
  const slots = [];

  for (let start = open; start < close; start += STEP) {
    const slot = { start, end: start + minutes };
    if (!busy.some((b) => overlaps(slot, b))) slots.push(toClock(start));
  }
  return slots;
}
