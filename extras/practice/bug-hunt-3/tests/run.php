<?php

declare(strict_types=1);

foreach (['Money', 'Invoice', 'InvoiceCalculator', 'PaymentEvents'] as $class) {
    require __DIR__ . "/../src/{$class}.php";
}

$failed = 0;

function check(string $name, mixed $expected, mixed $actual): void
{
    global $failed;
    if ($expected === $actual) {
        echo "ok    {$name}\n";
        return;
    }
    $failed++;
    echo "FAIL  {$name}\n      expected " . var_export($expected, true) . ', got ' . var_export($actual, true) . "\n";
}

$calculator = new InvoiceCalculator();

$round = new Invoice('INV-1');
$round->addLine('Notebook', '20.00', 3);
check('round prices add up', '60.00', Money::format($calculator->total($round)));

$discounted = new Invoice('INV-2', discountPercent: 10);
$discounted->addLine('Bag', '1500.00', 1);
check('ten percent discount', '1350.00', Money::format($calculator->total($discounted)));

$odd = new Invoice('INV-3');
$odd->addLine('Pen', '19.99', 1);
check('one pen at 19.99', '19.99', Money::format($calculator->total($odd)));

$events = new PaymentEvents();
$paid = new Invoice('INV-4');
$events->apply($paid, ['id' => 'evt_1', 'status' => 'pending']);
$events->apply($paid, ['id' => 'evt_2', 'status' => 'paid']);
$events->apply($paid, ['id' => 'evt_1', 'status' => 'pending']);
check('a repeated event changes nothing', 'paid', $paid->status);

echo $failed === 0 ? "\nAll passed\n" : "\n{$failed} failed\n";
exit($failed === 0 ? 0 : 1);
