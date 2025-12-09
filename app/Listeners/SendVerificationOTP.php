<?php

namespace App\Listeners;

use App\Events\UserRegistered;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class SendVerificationOTP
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
	public function handle(UserRegistered $event): void
	{
		// TODO: Implement OTP sending logic
		// Generate OTP and send via SMS service
		// Store OTP in cache with phone number as key
	}
}
