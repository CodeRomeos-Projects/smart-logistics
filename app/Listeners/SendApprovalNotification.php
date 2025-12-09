<?php

namespace App\Listeners;

use App\Events\CompanyMemberApproved;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class SendApprovalNotification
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
    public function handle(CompanyMemberApproved $event): void
    {
        // TODO: Send notification to approved member
        // Create in-app notification
        // Optionally send email/WhatsApp notification
    }
}
