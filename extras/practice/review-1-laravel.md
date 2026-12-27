# Code review 1: retry failed payments (Laravel, 45 min, AI off)

> 🇧🇩 **সহজ বাংলায়:** একজন সহকর্মী এই code merge করতে চায়। তোমার কাজ: সবচেয়ে বড় সমস্যা আগে বলা। প্রতিটা মন্তব্যে তিনটা জিনিস: কী ভাঙবে, কার ক্ষতি, কীভাবে ঠিক করা যায়। শেষে সিদ্ধান্ত: merge হবে, নাকি আটকাবে।

**The pull request says:** "Staff can now retry a failed card payment from the invoice page. Also adds a list of unpaid invoices. Tested locally, works."

**About the app:** one database for many companies (tenants). Every `invoices` and `payments` row has a `tenant_id`. There is no global tenant scope, so each query must filter by itself. `$gateway->charge()` calls a payment company over the internet and can time out after 30 seconds.

**Your job in 45 minutes**

1. Read everything once (10 min).
2. Write your comments, worst first (25 min).
3. Say your decision and top three problems aloud in 2 minutes (10 min for writing and saying it).

**Pass:** at least 4 of the 5 serious problems; the tenant and payment problems come first; each comment gives the harm and a suggestion; a clear decision; style in one line only.

## `routes/api.php`

```php
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/invoices/unpaid', [InvoicePaymentController::class, 'unpaid']);
    Route::post('/invoices/{id}/retry', [InvoicePaymentController::class, 'retry']);
});
```

## `app/Http/Controllers/InvoicePaymentController.php`

```php
<?php

namespace App\Http\Controllers;

use App\Jobs\RetryPayment;
use App\Models\Invoice;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InvoicePaymentController extends Controller
{
    public function unpaid(Request $request): JsonResponse
    {
        $invoices = Invoice::where('tenant_id', $request->user()->tenant_id)
            ->where('status', 'unpaid')
            ->orderBy('due_date')
            ->paginate(50);

        $rows = [];
        foreach ($invoices as $inv) {
            $rows[] = [
                'number' => $inv->number,
                'customer' => $inv->customer->name,
                'last_error' => $inv->payments()->latest()->first()?->error,
                'total' => $inv->total,
            ];
        }

        return response()->json(['data' => $rows]);
    }

    public function retry(Request $request, int $id): JsonResponse
    {
        $invoice = Invoice::findOrFail($id);

        if ($invoice->status == 'paid') {
            return response()->json(['message' => 'Already paid'], 409);
        }

        RetryPayment::dispatch($invoice->id);

        return response()->json(['message' => 'Retry started'], 202);
    }
}
```

## `app/Jobs/RetryPayment.php`

```php
<?php

namespace App\Jobs;

use App\Models\Invoice;
use App\Models\Payment;
use App\Services\PaymentGateway;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class RetryPayment implements ShouldQueue
{
    use Queueable;

    public int $tries = 3;

    public function __construct(private int $invoiceId)
    {
    }

    public function handle(PaymentGateway $gateway): void
    {
        $invoice = Invoice::find($this->invoiceId);

        if ($invoice->status === 'paid') {
            return;
        }

        $result = $gateway->charge($invoice->customer->card_token, $invoice->total);

        Payment::create([
            'tenant_id' => $invoice->tenant_id,
            'invoice_id' => $invoice->id,
            'amount' => $invoice->total,
            'gateway_id' => $result->id,
            'status' => $result->status,
        ]);

        try {
            if ($result->status === 'succeeded') {
                $invoice->update(['status' => 'paid', 'paid_at' => now()]);
            }
        } catch (\Throwable $e) {
            // ignore, we will fix it by hand
        }
    }
}
```

## `tests/Feature/RetryPaymentTest.php`

```php
<?php

namespace Tests\Feature;

use App\Jobs\RetryPayment;
use App\Models\Invoice;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Queue;
use Tests\TestCase;

class RetryPaymentTest extends TestCase
{
    use RefreshDatabase;

    public function test_retry_works(): void
    {
        Queue::fake();
        $user = User::factory()->create();
        $x = Invoice::factory()->create(['tenant_id' => $user->tenant_id, 'status' => 'unpaid']);

        $response = $this->actingAs($user)->postJson("/api/invoices/{$x->id}/retry");

        $response->assertStatus(202);
        Queue::assertPushed(RetryPayment::class);
    }
}
```

When the timer ends: [answers.md](answers.md).
