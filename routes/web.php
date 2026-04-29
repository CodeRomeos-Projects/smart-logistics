<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [\App\Http\Controllers\DashboardController::class, 'index'])
        ->name('dashboard.index');
    Route::get('dashboard/analytics', [\App\Http\Controllers\DashboardController::class, 'analytics'])
        ->name('dashboard.analytics');

    // Guide
    Route::get('guide', function () {
        return Inertia::render('Guide/Index');
    })->name('guide.index');

    // Network Posts
    Route::post('network/posts', [\App\Http\Controllers\NetworkPostController::class, 'store'])->name('network.posts.store');
    Route::post('network/posts/{post}/like', [\App\Http\Controllers\NetworkPostController::class, 'like'])->name('network.posts.like');
    Route::post('network/posts/{post}/comment', [\App\Http\Controllers\NetworkPostController::class, 'comment'])->name('network.posts.comment');
    Route::post('network/posts/{post}/share', [\App\Http\Controllers\NetworkPostController::class, 'share'])->name('network.posts.share');

    // Profile & Following
    Route::get('profile', [\App\Http\Controllers\ProfileController::class, 'me'])->name('profile.me');
    Route::get('profile/{user}', [\App\Http\Controllers\ProfileController::class, 'show'])->name('profile.show');
    Route::post('profile/update', [\App\Http\Controllers\ProfileController::class, 'update'])->name('profile.update');
    Route::post('users/{user}/follow', [\App\Http\Controllers\FollowController::class, 'toggle'])->name('users.follow');

    // Deals
    Route::resource('deals', \App\Http\Controllers\DealController::class);
    Route::get('deals/{deal}/chain', [\App\Http\Controllers\DealController::class, 'chain'])->name('deals.chain');
    Route::put('deals/{deal}/confirmation-status', [\App\Http\Controllers\DealController::class, 'updateConfirmationStatus'])->name('deals.confirmation-status');

    // Documents
    Route::post('deals/{deal}/documents/gatepass', [\App\Http\Controllers\DocumentController::class, 'uploadGatePass'])->name('documents.gatepass');
    Route::post('deals/{deal}/documents/sale-bill', [\App\Http\Controllers\DocumentController::class, 'uploadSaleBill'])->name('documents.sale-bill');
    Route::post('deals/{deal}/documents/purchase-bill', [\App\Http\Controllers\DocumentController::class, 'uploadPurchaseBill'])->name('documents.purchase-bill');
    Route::post('documents/lpr', [\App\Http\Controllers\DocumentController::class, 'uploadLPR'])->name('documents.lpr');

    // Payments
    Route::get('payments', [\App\Http\Controllers\PaymentController::class, 'index'])->name('payments.index');
    Route::post('payments/{payment}/transactions', [\App\Http\Controllers\PaymentController::class, 'storeTransaction'])
        ->name('payments.transactions.store');
    Route::put('deals/{deal}/payment-status', [\App\Http\Controllers\PaymentController::class, 'updateStatus'])->name('payments.update-status');

    // Stock
    Route::get('stock', [\App\Http\Controllers\StockController::class, 'index'])->name('stock.index');
    Route::post('stock/adjust', [\App\Http\Controllers\StockController::class, 'adjust'])->name('stock.adjust');
    Route::get('stock/vessels/{vessel}', [\App\Http\Controllers\StockController::class, 'show'])->name('stock.vessels.show');
    Route::get('stock/lifting', [\App\Http\Controllers\StockController::class, 'lifting'])->name('stock.lifting');
    Route::post('stock/lifting/adjust', [\App\Http\Controllers\StockController::class, 'adjustLifting'])->name('stock.lifting.adjust');

    // Vessels
    Route::get('vessels', [\App\Http\Controllers\VesselController::class, 'index'])->name('vessels.index');
    Route::post('vessels', [\App\Http\Controllers\VesselController::class, 'store'])->name('vessels.store');

    // Chat (specific routes before chat/{chat})
    Route::get('chat', [\App\Http\Controllers\ChatController::class, 'index'])->name('chat.index');
    Route::post('chat', [\App\Http\Controllers\ChatController::class, 'store'])->name('chat.store');
    Route::get('chat/widget/data', [\App\Http\Controllers\ChatController::class, 'widgetData'])->name('chat.widget.data');
    Route::get('chat/{chat}/messages', [\App\Http\Controllers\ChatController::class, 'messagesJson'])->name('chat.messages.json');
    Route::get('chat/{chat}/search', [\App\Http\Controllers\ChatController::class, 'search'])->name('chat.search');
    Route::get('chat/{chat}', [\App\Http\Controllers\ChatController::class, 'show'])->name('chat.show');
    Route::post('chat/{chat}/messages', [\App\Http\Controllers\ChatController::class, 'sendMessage'])->name('chat.messages.store');
    Route::post('chat/messages/{message}/pin', [\App\Http\Controllers\ChatController::class, 'pinMessage'])->name('chat.messages.pin');
    Route::post('chat/messages/{message}/reminder', [\App\Http\Controllers\ChatController::class, 'setReminder'])->name('chat.messages.reminder');

    // Team Management
    Route::get('team', [\App\Http\Controllers\TeamController::class, 'index'])->name('team.index');
    Route::post('team/ownership-transfer', [\App\Http\Controllers\TeamController::class, 'requestOwnershipTransfer'])->name('team.ownership-transfer');
    Route::post('team/ownership-transfer/{ownershipTransfer}/approve', [\App\Http\Controllers\TeamController::class, 'approveOwnershipTransfer'])->name('team.ownership-transfer.approve');
    Route::post('team/members/{member}/approve', [\App\Http\Controllers\TeamController::class, 'approveMember'])->name('team.members.approve');
    Route::put('team/members/{member}', [\App\Http\Controllers\TeamController::class, 'updateMember'])->name('team.members.update');
    Route::delete('team/members/{member}', [\App\Http\Controllers\TeamController::class, 'removeMember'])->name('team.members.remove');
});

// Company search (public for registration)
Route::get('api/companies/search', [\App\Http\Controllers\CompanyController::class, 'search'])
    ->name('companies.search');
Route::post('api/companies', [\App\Http\Controllers\CompanyController::class, 'store'])
    ->name('companies.store');

// Vessel search (authenticated)
Route::middleware('auth')->get('api/vessels/search', [\App\Http\Controllers\VesselController::class, 'search'])
    ->name('vessels.search');

// User search (authenticated)
Route::middleware('auth')->get('api/users/search', [\App\Http\Controllers\UserController::class, 'search'])
    ->name('users.search');
Route::middleware('auth')->get('api/companies/{company}/users/search', [\App\Http\Controllers\UserController::class, 'searchByCompany'])
    ->name('companies.users.search');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
