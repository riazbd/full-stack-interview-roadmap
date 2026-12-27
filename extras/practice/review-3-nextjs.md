# Code review 3: booking form with live slots (Next.js, 45 min, AI off)

> 🇧🇩 **সহজ বাংলায়:** Booking form: দিন বদলালে খালি slot আসে, button চাপলে booking হয়। ধীর network আর চালাক user, এই দুইজনের কথা ভেবে code পড়ো।

**The pull request says:** "New booking form. Loads free slots when the date changes. The button feels instant because we update the screen first. Works great on my machine."

**About the app:** Next.js App Router. `auth()` returns the logged-in user or `null`. A user may only book for a business they belong to. `db.booking.create` throws if the slot is already taken.

**Your job in 45 minutes:** the same three steps as review 1.

**Pass:** at least 4 of the 5 serious problems; the server problem comes first; each comment gives the harm and a suggestion; a clear decision; style in one line only.

## `app/booking/actions.ts`

```ts
'use server';

import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';

export async function createBooking(businessId: string, slotId: string, price: number) {
  await db.booking.create({ data: { businessId, slotId, price } });
  revalidatePath('/booking');
}
```

## `app/booking/BookingForm.tsx`

```tsx
'use client';

import { useEffect, useState } from 'react';
import { createBooking } from './actions';

type Slot = { id: string; time: string; price: number };

export function BookingForm({ businessId }: { businessId: string }) {
  const [day, setDay] = useState('2026-03-02');
  const [slots, setSlots] = useState<Slot[]>([]);
  const [booked, setBooked] = useState<string[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch(`https://slots.example.com/v1/${businessId}?day=${day}`, {
      headers: { Authorization: `Bearer ${process.env.NEXT_PUBLIC_SLOTS_SECRET_KEY}` },
    })
      .then((r) => r.json())
      .then((data) => setSlots(data));
  }, [day]);

  function handleClick(slot: Slot) {
    setBooked([...booked, slot.id]);
    setMessage('Booked!');
    createBooking(businessId, slot.id, slot.price);
  }

  return (
    <section>
      <input type="date" value={day} onChange={(e) => setDay(e.target.value)} />

      {slots.map((slot, i) => (
        <div
          key={i}
          style={{ cursor: 'pointer', opacity: booked.includes(slot.id) ? 0.4 : 1 }}
          onClick={() => handleClick(slot)}
        >
          {slot.time} ({slot.price} BDT)
        </div>
      ))}

      <p>{message}</p>
    </section>
  );
}
```

## `app/booking/BookingForm.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { BookingForm } from './BookingForm';

vi.mock('./actions', () => ({ createBooking: vi.fn() }));
globalThis.fetch = vi.fn().mockResolvedValue({ json: async () => [] }) as never;

test('renders', () => {
  const { container } = render(<BookingForm businessId="b1" />);
  expect(container).toBeTruthy();
});
```

When the timer ends: [answers.md](answers.md).
