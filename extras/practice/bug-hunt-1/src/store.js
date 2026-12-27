export class BookingStore {
  #bookings = new Map();
  #nextId = 1;

  add(booking) {
    const saved = { ...booking, id: this.#nextId++ };
    this.#bookings.set(saved.id, saved);
    return saved;
  }

  remove(id) {
    return this.#bookings.delete(id);
  }

  forDay(doctorId, day) {
    return [...this.#bookings.values()].filter((b) => b.doctorId === doctorId && b.day === day);
  }
}
