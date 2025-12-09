<?php

namespace App\Events;

use App\Models\NetworkPost;
use App\Models\User;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class PostCreated
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public NetworkPost $post,
        public User $user
    ) {
    }
}
