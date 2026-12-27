<?php

declare(strict_types=1);

/** Amounts are integers in poisha. 100 poisha = 1 taka. */
final class Money
{
    public static function fromDecimal(string $amount): int
    {
        return (int) ((float) $amount * 100);
    }

    public static function format(int $poisha): string
    {
        return sprintf('%d.%02d', intdiv($poisha, 100), $poisha % 100);
    }
}
