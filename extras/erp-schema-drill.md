# ERP schema drill: 30 minutes on paper

**Nav:** [README](../README.md) · [The plan](study-calendar-90.md) · [Company prep](company-prep-template.md) · [Schema design](../topics/schema-design.md)

> 🇧🇩 **সহজ বাংলায়:** ERP company-তে সবচেয়ে সম্ভাব্য কাজ: inventory আর invoice-এর schema ৩০ মিনিটে, ৩টা report query, stock যেন শূন্যের নিচে না যায়, আর এক branch অন্য branch-এর data যেন না দেখে। Company-র নাম না জেনেও এটা আজই করা যায়।

Design this timed, on paper, 30 minutes, speaking aloud. This is the highest-probability technical exercise at an ERP firm.

**Core entities (minimum viable, then extend):**

```text
branches(id, name)
warehouses(id, branch_id FK, name)
products(id, sku UNIQUE, name, unit, reorder_level)
stock_movements(id, product_id FK, warehouse_id FK, qty_delta,
                movement_type [purchase/sale/adjustment/transfer],
                ref_type, ref_id, created_by, created_at)
  -- current stock = SUM(qty_delta) per product+warehouse;
  -- or a stock_balances cache table updated in the same transaction
customers(id, name, phone, credit_limit)
sales_invoices(id, branch_id FK, customer_id FK, invoice_no UNIQUE,
               status [draft/posted/returned], total, paid_amount,
               created_by, posted_at)
invoice_items(id, invoice_id FK, product_id FK, qty, unit_price,
              UNIQUE(invoice_id, product_id))
payments(id, invoice_id FK, amount, method, received_at, received_by)
accounts(id, code UNIQUE, name, type [asset/liability/income/expense])
journal_entries(id, date, narration, ref_type, ref_id, created_by)
journal_lines(id, entry_id FK, account_id FK, debit, credit)
  -- rule: SUM(debit) = SUM(credit) per entry, enforced in transaction
users / roles / permissions (RBAC) + audit_logs(id, user_id, action,
  entity, entity_id, before_json, after_json, created_at)
```

**Three queries to be able to write live** (PostgreSQL syntax; MySQL equivalent of `DATE_TRUNC('month', CURRENT_DATE)` is `DATE_FORMAT(CURRENT_DATE, '%Y-%m-01')`):

```sql
-- 1. Current stock per product in one warehouse (LEFT JOIN so
--    zero-stock products still appear in the report)
SELECT p.sku, p.name, COALESCE(SUM(sm.qty_delta), 0) AS stock
FROM products p
LEFT JOIN stock_movements sm
  ON sm.product_id = p.id AND sm.warehouse_id = ?
GROUP BY p.id, p.sku, p.name;

-- 2. Customers with dues above their credit limit
SELECT c.name, c.credit_limit,
       SUM(si.total - si.paid_amount) AS due
FROM customers c
JOIN sales_invoices si
  ON si.customer_id = c.id AND si.status = 'posted'
GROUP BY c.id, c.name, c.credit_limit
HAVING SUM(si.total - si.paid_amount) > c.credit_limit;

-- 3. Top 10 products by sales value this month, one branch
SELECT p.name, SUM(ii.qty * ii.unit_price) AS sales_value
FROM invoice_items ii
JOIN sales_invoices si ON si.id = ii.invoice_id
JOIN products p ON p.id = ii.product_id
WHERE si.branch_id = ? AND si.status = 'posted'
  AND si.posted_at >= DATE_TRUNC('month', CURRENT_DATE)
GROUP BY p.id, p.name
ORDER BY sales_value DESC
LIMIT 10;
```

**Indexes and constraints to propose (with the cost stated):**

- `stock_movements(product_id, warehouse_id, created_at)`: stock and history queries; costs write speed on every movement, acceptable because reads/reports dominate.
- `sales_invoices(branch_id, status, posted_at)`: branch reports; `invoice_no UNIQUE`: duplicate invoice numbers are a data-integrity bug, not a UI problem.
- Foreign keys on every `*_id`; `CHECK (qty > 0)` on invoice items; money as `NUMERIC(14,2)`, never float.
- Tenant/branch isolation: `branch_id` on every operational table + enforced in every query/service layer, tested with a cross-branch access test.

**The concurrency trap (expect this question):** two salespeople sell the last unit simultaneously. Answer structure: check-and-decrement inside one transaction; `SELECT … FOR UPDATE` on the stock balance row (or an atomic `UPDATE … SET qty = qty - ? WHERE qty >= ?` and check affected rows); if zero rows updated, reject with "insufficient stock". Idempotency key on invoice creation so a double-click/retry does not create two invoices.

**Excel/CSV import (ERP firms always ask):** validate all rows first, report errors per row number, import in one transaction or chunked with a job queue for large files, never partial silent success; duplicate SKU handling rule stated before coding.

## Questions to ask an ERP firm

> 🇧🇩 **সহজ বাংলায়:** এখান থেকে তিনটা বেছে নাও।

1. "Which modules would I work on first: inventory, accounting, or HR/payroll?"
2. "How many client branches/tenants run on the system, and what is the largest table size you deal with?" (Their answer tells you the real scale.)
3. "How are client customisations handled: configuration, or separate code per client?" (Separate code per client = maintenance trap; ask how they manage it.)
4. "What does go-live/support duty look like for developers: rotation, hours, compensation?"
5. "Is there automated testing and CI, or is QA manual?" (Ask neutrally; the answer is culture data.)
