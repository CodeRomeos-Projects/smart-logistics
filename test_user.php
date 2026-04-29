<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$c = App\Models\Company::create(['name'=>'Test Company 123']);
$u = App\Models\User::factory()->create([
    'email'=>'test1234@example.com',
    'password'=>bcrypt('password'),
    'company_id'=>$c->id
]);
echo "User: " . $u->email . " Company: " . $c->uuid . "\n";
