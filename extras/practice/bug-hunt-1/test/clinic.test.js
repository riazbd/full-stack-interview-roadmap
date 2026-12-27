import assert from 'node:assert/strict';
import { test } from 'node:test';
import { book } from '../src/booking.js';
import { freeSlots } from '../src/slots.js';
import { BookingStore } from '../src/store.js';

const MONDAY = '2026-03-02';
const FRIDAY = '2026-03-06';
const base = { doctorId: 7, day: MONDAY, service: 'consultation', patient: 'Rahim' };

test('a booked slot is no longer free', () => {
  const store = new BookingStore();
  book(store, { ...base, at: '10:00' });
  assert.ok(!freeSlots(store, base).includes('10:00'));
});

test('two patients cannot take the same time', () => {
  const store = new BookingStore();
  book(store, { ...base, at: '10:00' });
  assert.throws(() => book(store, { ...base, at: '10:15' }), /SLOT_TAKEN/);
});

test('cancelling gives the slot back', () => {
  const store = new BookingStore();
  const saved = book(store, { ...base, at: '10:00' });
  store.remove(saved.id);
  assert.ok(freeSlots(store, base).includes('10:00'));
});

test('nothing is offered inside the Friday break', () => {
  const slots = freeSlots(new BookingStore(), { ...base, day: FRIDAY });
  assert.ok(!slots.includes('13:00'));
  assert.ok(!slots.includes('14:00'));
});

test('the next patient can start when the last one ends', () => {
  const store = new BookingStore();
  book(store, { ...base, at: '10:00' });
  const next = book(store, { ...base, at: '10:30', patient: 'Karim' });
  assert.equal(next.start, 630);
});
