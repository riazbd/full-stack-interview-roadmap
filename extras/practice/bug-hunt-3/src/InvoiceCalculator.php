<?php

declare(strict_types=1);

final class InvoiceCalculator
{
    public function total(Invoice $invoice): int
    {
        $subtotal = 0;
        foreach ($invoice->lines() as $line) {
            $subtotal += Money::fromDecimal($line['price']) * $line['quantity'];
        }

        // Discount is rounded down, so the customer never pays less than agreed.
        $discount = intdiv($subtotal * $invoice->discountPercent(), 100);

        return $subtotal - $discount;
    }
}
