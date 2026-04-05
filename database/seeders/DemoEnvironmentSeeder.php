<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Enums\UserType;
use App\Models\City;
use App\Models\Company;
use App\Models\CompanyCategory;
use App\Models\Country;
use App\Models\CompanyMember;
use App\Models\Connection;
use App\Models\Deal;
use App\Models\Lifting;
use App\Models\Message;
use App\Models\NetworkPost;
use App\Models\Payment;
use App\Models\PaymentTransaction;
use App\Models\Stock;
use App\Models\StockTransaction;
use App\Models\User;
use App\Models\State;
use App\Models\Vessel;
use App\Repositories\ChatRepository;
use App\Repositories\DealChainRepository;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

/**
 * Full local demo dataset: two companies, users, vessel, stock, deal + chain, payment,
 * lifting, network posts, and a seeded chat thread.
 *
 * Run after base seeders (countries, cities, categories):
 *   php artisan db:seed --class=DemoEnvironmentSeeder
 *
 * Login (password `password`):
 *   demo.seller@example.test — seller / primary demo user
 *   demo.buyer@example.test — buyer company user
 */
class DemoEnvironmentSeeder extends Seeder
{
    public function run(): void
    {
        if (! app()->environment('local')) {
            $this->command?->warn('DemoEnvironmentSeeder is intended for local use only. Skipping.');

            return;
        }

        $india = Country::query()->where('iso3', 'IND')->first();
        if ($india === null) {
            $this->command?->error('Country IND not found. Run CountrySeeder / CitySeeder first.');

            return;
        }

        $state = State::query()->where('country_id', $india->id)->first();
        $city = $state
            ? City::query()->where('state_id', $state->id)->first()
            : null;
        $category = CompanyCategory::query()->first();

        if ($state === null || $city === null || $category === null) {
            $this->command?->error('Missing state, city, or company category. Run DatabaseSeeder first.');

            return;
        }

        DB::transaction(function () use ($india, $state, $city, $category) {
            $sellerCompany = Company::query()->updateOrCreate(
                ['gst_number' => '22AAAAA1111A1Z5'],
                [
                    'name' => 'Demo Logistics Seller Pvt Ltd',
                    'address' => '12 Industrial Area, Phase 2',
                    'city_id' => $city->id,
                    'state_id' => $state->id,
                    'country_id' => $india->id,
                    'postal_code' => '400001',
                    'phone' => '+919900000001',
                    'email' => 'company.seller@demo.local',
                    'website' => 'https://demo-seller.example.test',
                    'company_category_id' => $category->id,
                    'registration_type' => 'new',
                    'verification_status' => 'verified',
                ]
            );

            $buyerCompany = Company::query()->updateOrCreate(
                ['gst_number' => '22BBBBB2222B1Z5'],
                [
                    'name' => 'Demo Trading Buyer Pvt Ltd',
                    'address' => '88 Market Street',
                    'city_id' => $city->id,
                    'state_id' => $state->id,
                    'country_id' => $india->id,
                    'postal_code' => '400002',
                    'phone' => '+919900000002',
                    'email' => 'company.buyer@demo.local',
                    'website' => 'https://demo-buyer.example.test',
                    'company_category_id' => $category->id,
                    'registration_type' => 'new',
                    'verification_status' => 'verified',
                ]
            );

            $seller = User::query()->updateOrCreate(
                ['phone' => '+919876543210'],
                [
                    'name' => 'Demo Seller',
                    'email' => 'demo.seller@example.test',
                    'password' => Hash::make('password'),
                    'company_id' => $sellerCompany->id,
                    'user_type' => UserType::Trader,
                    'email_verified_at' => now(),
                    'phone_verified_at' => now(),
                ]
            );

            $buyer = User::query()->updateOrCreate(
                ['phone' => '+919876543211'],
                [
                    'name' => 'Demo Buyer',
                    'email' => 'demo.buyer@example.test',
                    'password' => Hash::make('password'),
                    'company_id' => $buyerCompany->id,
                    'user_type' => UserType::Trader,
                    'email_verified_at' => now(),
                    'phone_verified_at' => now(),
                ]
            );

            $sellerCompany->update([
                'created_by' => $seller->id,
                'admin_user_id' => $seller->id,
            ]);
            $buyerCompany->update([
                'created_by' => $buyer->id,
                'admin_user_id' => $buyer->id,
            ]);

            CompanyMember::query()->updateOrCreate(
                ['company_id' => $sellerCompany->id, 'user_id' => $seller->id],
                [
                    'role' => 'admin',
                    'designation' => 'Operations Head',
                    'status' => 'approved',
                    'requested_at' => now()->subDay(),
                    'approved_at' => now()->subDay(),
                    'approved_by' => $seller->id,
                ]
            );

            CompanyMember::query()->updateOrCreate(
                ['company_id' => $buyerCompany->id, 'user_id' => $buyer->id],
                [
                    'role' => 'admin',
                    'designation' => 'Procurement',
                    'status' => 'approved',
                    'requested_at' => now()->subDay(),
                    'approved_at' => now()->subDay(),
                    'approved_by' => $buyer->id,
                ]
            );

            Connection::query()->firstOrCreate(
                [
                    'company_id' => $sellerCompany->id,
                    'connected_company_id' => $buyerCompany->id,
                ],
                [
                    'connection_type' => 'both',
                    'status' => 'active',
                ]
            );

            $vessel = Vessel::query()->firstOrCreate(
                ['name' => 'Demo MV Bengal'],
                [
                    'arrival_date' => now()->toDateString(),
                    'port' => 'JNPT',
                    'unloading_location' => 'Yard A',
                    'total_capacity' => 25000,
                    'status' => 'arrived',
                    'created_by' => $seller->id,
                ]
            );

            Stock::query()->updateOrCreate(
                [
                    'vessel_id' => $vessel->id,
                    'company_id' => $sellerCompany->id,
                ],
                [
                    'total_quantity' => 10000,
                    'sold_quantity' => 1500,
                    'remaining_quantity' => 8500,
                ]
            );

            StockTransaction::query()->firstOrCreate(
                [
                    'vessel_id' => $vessel->id,
                    'company_id' => $sellerCompany->id,
                    'party_company_id' => $buyerCompany->id,
                    'date' => now()->toDateString(),
                    'transaction_type' => 'sale',
                ],
                [
                    'quantity' => 500,
                    'rate_per_mt' => 5200,
                    'total_amount' => 2600000,
                    'created_by' => $seller->id,
                ]
            );

            $deal = Deal::query()->firstOrCreate(
                ['truck_number' => 'DEMO-TRK-001'],
                [
                    'vessel_id' => $vessel->id,
                    'creator_id' => $seller->id,
                    'creator_company_id' => $sellerCompany->id,
                    'buyer_id' => $buyer->id,
                    'buyer_company_id' => $buyerCompany->id,
                    'seller_id' => $seller->id,
                    'seller_company_id' => $sellerCompany->id,
                    'sharing_status' => 'shared',
                    'confirmation_status' => 'confirmed',
                    'lr_number' => 'LR-DEMO-1001',
                    'remarks' => 'Seeded demo deal for UI testing.',
                    'loading_number' => 'LD-9001',
                ]
            );

            if ($deal->chain()->count() === 0) {
                app(DealChainRepository::class)->buildChain($deal);
            }

            $payment = Payment::query()->firstOrCreate(
                ['deal_id' => $deal->id],
                [
                    'buyer_company_id' => $buyerCompany->id,
                    'seller_company_id' => $sellerCompany->id,
                    'amount' => 500000,
                    'payment_status' => 'partial',
                    'due_date' => now()->addDays(7)->toDateString(),
                    'remaining_amount' => 200000,
                    'payment_date' => null,
                    'notes' => 'Demo partial payment against DEMO-TRK-001',
                    'created_by' => $buyer->id,
                ]
            );

            PaymentTransaction::query()->firstOrCreate(
                [
                    'payment_id' => $payment->id,
                    'reference_number' => 'DEMO-TXN-001',
                ],
                [
                    'amount' => 300000,
                    'transaction_type' => 'payment',
                    'transaction_date' => now()->toDateString(),
                    'payment_method' => 'NEFT',
                    'notes' => 'First instalment',
                    'created_by' => $buyer->id,
                ]
            );

            Lifting::query()->firstOrCreate(
                [
                    'vessel_id' => $vessel->id,
                    'company_id' => $sellerCompany->id,
                    'buyer_company_id' => $buyerCompany->id,
                    'date' => now()->subDays(2)->toDateString(),
                ],
                [
                    'quantity_lifted' => 120,
                    'remarks' => 'Demo lifting entry',
                    'created_by' => $seller->id,
                ]
            );

            $posts = [
                'Welcome to the demo logistics network — this post was seeded for local testing.',
                'Vessel MV Bengal stock update: remaining quantity visible under Stock.',
                'Tip: open Deals to inspect DEMO-TRK-001 and the payment timeline.',
            ];
            foreach ($posts as $i => $content) {
                NetworkPost::query()->firstOrCreate(
                    [
                        'company_id' => $sellerCompany->id,
                        'user_id' => $seller->id,
                        'content' => $content,
                    ],
                    [
                        'likes_count' => $i,
                        'comments_count' => 0,
                        'shares_count' => 0,
                    ]
                );
            }

            /** @var ChatRepository $chats */
            $chats = app(ChatRepository::class);
            $chat = $chats->getOrCreatePersonalChat($seller, $buyer);

            if ($chat->messages()->count() === 0) {
                Message::query()->create([
                    'chat_id' => $chat->id,
                    'user_id' => $seller->id,
                    'message_type' => 'text',
                    'content' => 'Hi — this is a seeded message. Try the chat widget in the corner.',
                ]);
                Message::query()->create([
                    'chat_id' => $chat->id,
                    'user_id' => $buyer->id,
                    'message_type' => 'text',
                    'content' => 'Got it. Demo buyer here — deals and payments are ready to explore.',
                ]);
            }

        });

        $this->command?->info('Demo environment ready.');
        $this->command?->info('  Login: demo.seller@example.test / password');
        $this->command?->info('         demo.buyer@example.test / password');
    }
}
