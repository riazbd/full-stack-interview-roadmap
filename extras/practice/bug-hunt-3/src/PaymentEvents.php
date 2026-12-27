<?php

declare(strict_types=1);

/** Applies events sent by the payment gateway. */
final class PaymentEvents
{
    /** @var array<string, true> */
    private array $seen = [];

    /** @param array{id: string, status: string} $event */
    public function apply(Invoice $invoice, array $event): void
    {
        // The gateway may send the same event more than once.
        if (isset($this->seen[$event['id']])) {
            return;
        }
        $this->seen[$event['id']] = true;

        $invoice->status = $event['status'];
    }
}
