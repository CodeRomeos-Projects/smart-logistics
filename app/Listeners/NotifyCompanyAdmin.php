<?php

namespace App\Listeners;

use App\Events\CompanyMemberRequested;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class NotifyCompanyAdmin
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(CompanyMemberRequested $event): void
    {
        // TODO: Send notification to company admin
        // Create in-app notification
        // Optionally send email/WhatsApp notification
    }
}
