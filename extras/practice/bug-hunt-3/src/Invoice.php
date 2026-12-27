<?php

declare(strict_types=1);

final class Invoice
{
    public string $status = 'draft';

    /** @var list<array{name: string, price: string, quantity: int}> */
    private array $lines = [];

    public function __construct(public readonly string $number, private readonly int $discountPercent = 0)
    {
    }

    public function addLine(string $name, string $price, int $quantity): void
    {
        $this->lines[] = compact('name', 'price', 'quantity');
    }

    /** @return list<array{name: string, price: string, quantity: int}> */
    public function lines(): array
    {
        return $this->lines;
    }

    public function discountPercent(): int
    {
        return $this->discountPercent;
    }
}
