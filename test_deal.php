<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

try {
    $u = App\Models\User::where('email', 'test1234@example.com')->first();
    $c = $u->company;

    // Simulate CreateDealRequest
    $data = [
        'truck_number' => 'MH12AB1234',
        'vessel_name' => 'Test Vessel',
        'seller_id' => null,
        'seller_company_uuid' => $c->uuid,
        'buyer_id' => null,
        'buyer_company_uuid' => null,
        'remarks' => 'Test remark',
    ];

    // Simulate DealController logic
    $seller = App\Models\Company::query()->where('uuid', $data['seller_company_uuid'])->firstOrFail();
    $data['seller_company_id'] = $seller->id;
    unset($data['seller_company_uuid']);

    if (! empty($data['buyer_company_uuid'] ?? null)) {
        $buyer = App\Models\Company::query()->where('uuid', $data['buyer_company_uuid'])->firstOrFail();
        $data['buyer_company_id'] = $buyer->id;
    }
    unset($data['buyer_company_uuid']);

    // Call Action
    $action = app(\App\Actions\CreateDealAction::class);
    $deal = $action->execute($u, $data);

    echo "Deal Created: " . $deal->uuid . "\n";
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n" . $e->getTraceAsString();
}
