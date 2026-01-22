<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use App\Models\User;
use App\Models\UserSession;

class SessionVerificationMail extends Mailable
{
    use Queueable, SerializesModels;

    public User $user;
    public string $code;
    public UserSession $session;

    public function __construct(User $user, string $code, UserSession $session)
    {
        $this->user = $user;
        $this->code = $code;
        $this->session = $session;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: '🔐 Verificación de Nuevo Dispositivo - ' . config('app.name'),
            tags: ['security', 'device-verification'],
            metadata: [
                'user_id' => $this->user->id,
                'session_id' => $this->session->id,
            ],
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            markdown: 'emails.session-verification',
            with: [
                'user' => $this->user,
                'code' => $this->code,
                'session' => $this->session,
            ],
        );
    }

    /**
     * Get the attachments for the message.
     */
    public function attachments(): array
    {
        return [];
    }
}
