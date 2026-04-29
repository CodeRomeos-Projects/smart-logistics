<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$deal = App\Models\Deal::first();
$deal->load([
    'vessel',
    'buyer',
    'seller',
    'creator',
    'documents',
    'payments.transactions.createdBy',
]);

$resource = new App\Http\Resources\DealResource($deal);
echo json_encode($resource->resolve(), JSON_PRETTY_PRINT);
