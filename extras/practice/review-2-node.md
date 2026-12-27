# Code review 2: customer search and export (Node + TypeScript, 45 min, AI off)

> 🇧🇩 **সহজ বাংলায়:** Customer খোঁজা আর CSV export-এর code। দেখতে পরিষ্কার, চলেও। কিন্তু ভেতরে data চুরি যাওয়ার মতো ভুল আছে। বড় ভুল আগে, সাজসজ্জার কথা শেষে এক লাইনে।

**The pull request says:** "Adds customer search with sorting, and a CSV export that emails the file to the team. Unit test included."

**About the app:** Express 5 and PostgreSQL. `req.user` is set by a login middleware and has `id`, `tenantId` and `role`. Only `admin` users may export customers. One tenant has 400,000 customers.

**Your job in 45 minutes:** the same three steps as review 1.

**Pass:** at least 4 of the 5 serious problems; security problems come first; each comment gives the harm and a suggestion; a clear decision; style in one line only.

## `src/customers/routes.ts`

```ts
import { Router } from 'express';
import { requireLogin } from '../auth/requireLogin.js';
import { exportCustomers } from './export.js';
import { searchCustomers } from './search.js';

export const customerRoutes = Router();

customerRoutes.use(requireLogin);

customerRoutes.get('/', async (req, res) => {
  const term = String(req.query.q ?? '');
  const sort = String(req.query.sort ?? 'name');
  const page = Number(req.query.page ?? 1);
  res.json(await searchCustomers(req.user.tenantId, term, sort, page));
});

customerRoutes.post('/export', async (req, res) => {
  const data = await exportCustomers(req.user.tenantId, req.body.emails);
  res.json({ sent: data });
});
```

## `src/customers/search.ts`

```ts
import { pool } from '../db.js';

const PAGE_SIZE = 25;

export async function searchCustomers(tenantId: number, term: string, sort: string, page: number) {
  const { rows } = await pool.query(
    `SELECT id, name, phone, city
       FROM customers
      WHERE tenant_id = $1 AND name ILIKE $2
      ORDER BY ${sort}
      LIMIT ${PAGE_SIZE} OFFSET $3`,
    [tenantId, `%${term}%`, (page - 1) * PAGE_SIZE],
  );
  return rows;
}
```

## `src/customers/export.ts`

```ts
import { pool } from '../db.js';
import { logger } from '../logger.js';
import { sendMail } from '../mail.js';

export async function exportCustomers(tenantId: number, emails: string[]) {
  const { rows } = await pool.query(
    'SELECT name, phone, email, national_id, city FROM customers WHERE tenant_id = $1',
    [tenantId],
  );

  let csv = 'name,phone,email,national_id,city\n';
  for (const r of rows) {
    csv += `${r.name},${r.phone},${r.email},${r.national_id},${r.city}\n`;
  }

  logger.info('customer export', { tenantId, emails, csv });

  let sent = 0;
  emails.forEach(async (email) => {
    await sendMail({ to: email, subject: 'Customers', attachment: csv });
    sent++;
  });

  return sent;
}
```

## `src/customers/export.test.ts`

```ts
import { expect, test, vi } from 'vitest';
import { exportCustomers } from './export.js';

vi.mock('../db.js', () => ({ pool: { query: vi.fn().mockResolvedValue({ rows: [] }) } }));
vi.mock('../mail.js', () => ({ sendMail: vi.fn().mockResolvedValue(undefined) }));
vi.mock('../logger.js', () => ({ logger: { info: vi.fn() } }));

test('export works', async () => {
  const result = await exportCustomers(1, ['boss@example.com']);
  expect(result).toBeDefined();
});
```

When the timer ends: [answers.md](answers.md).
