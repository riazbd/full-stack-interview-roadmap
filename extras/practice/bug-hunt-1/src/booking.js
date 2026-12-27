import { hoursFor } from './calendar.js';
import { SERVICES } from './services.js';
import { overlaps, toMinutes } from './time.js';

export function book(store, { doctorId, day, service, at, patient }) {
  const start = toMinutes(at);
  const wanted = { start, end: start + SERVICES[service].minutes };
  const { open, breaks } = hoursFor(day);

  if (wanted.start < open) throw new Error('CLOSED');

  const busy = [...breaks, ...store.forDay(doctorId, day)];
  if (busy.some((b) => overlaps(wanted, b))) throw new Error('SLOT_TAKEN');

  return store.add({ doctorId, day, service, patient, ...wanted });
}
