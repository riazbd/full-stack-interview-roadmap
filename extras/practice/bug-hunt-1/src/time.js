// All times inside one day are minutes after midnight.
export function toMinutes(clock) {
  const [hours, minutes] = clock.split(':').map(Number);
  return hours * 60 + minutes;
}

export function toClock(total) {
  const hours = String(Math.floor(total / 60)).padStart(2, '0');
  const minutes = String(total % 60).padStart(2, '0');
  return `${hours}:${minutes}`;
}

export function overlaps(a, b) {
  return a.start <= b.end && b.start <= a.end;
}
