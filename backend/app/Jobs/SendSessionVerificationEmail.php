<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Mail;
use App\Mail\SessionVerificationMail;
use App\Models\User;
use App\Models\UserSession;

class SendSessionVerificationEmail implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public $tries = 3;
    public $timeout = 30;
    public $backoff = [10, 30, 60]; // Reintentar después de 10s, 30s, 60s

    protected User $user;
    protected string $code;
    protected UserSession $session;

    public function __construct(User $user, string $code, UserSession $session)
    {
        $this->user = $user;
        $this->code = $code;
        $this->session = $session;
    }

    public function handle(): void
    {
        Mail::to($this->user->email)
            ->send(new SessionVerificationMail($this->user, $this->code, $this->session));
    }

    /**
     * Manejar fallo del trabajo
     */
    public function failed(\Throwable $exception): void
    {
        \Log::error('Failed to send session verification email', [
            'user_id' => $this->user->id,
            'session_id' => $this->session->id,
            'error' => $exception->getMessage(),
        ]);
    }
}
