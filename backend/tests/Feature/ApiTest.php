<?php

namespace Tests\Feature;

use App\Models\Post;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiTest extends TestCase
{
    use RefreshDatabase;

    private array $message = [
        'name' => 'Test Person',
        'email' => 'person@example.com',
        'message' => 'I need a small website.',
    ];

    public function test_content_endpoints_return_seeded_data(): void
    {
        $this->seed();

        $this->getJson('/api/v1/site')->assertOk()->assertJsonPath('data.profile.name', 'Arafat');
        $this->getJson('/api/v1/projects')->assertOk()->assertJsonCount(3, 'data');
        $this->getJson('/api/v1/projects/inventory-and-pos')->assertOk()->assertJsonPath('data.featured', true);
        $this->getJson('/api/v1/posts')->assertOk()->assertJsonMissingPath('data.0.body');
        $this->getJson('/api/v1/posts/small-api-clear-errors')->assertOk()->assertJsonPath('data.read_minutes', 1);
        $this->getJson('/api/v1/projects/missing')->assertNotFound();
    }

    public function test_drafts_and_future_posts_are_hidden(): void
    {
        $base = ['title' => 'T', 'category' => 'C', 'excerpt' => 'E', 'body' => 'B'];
        Post::create($base + ['slug' => 'draft']);
        Post::create($base + ['slug' => 'later', 'published_at' => now()->addDay()]);

        $this->getJson('/api/v1/posts')->assertJsonCount(0, 'data');
        $this->getJson('/api/v1/posts/draft')->assertNotFound();
        $this->getJson('/api/v1/posts/later')->assertNotFound();
    }

    public function test_contact_message_is_saved(): void
    {
        $this->postJson('/api/v1/contact', $this->message)->assertCreated();

        $this->assertDatabaseHas('contact_messages', ['email' => 'person@example.com']);
    }

    public function test_contact_validates_input(): void
    {
        $this->postJson('/api/v1/contact', ['email' => 'nope'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'email', 'message']);
    }

    public function test_honeypot_submissions_are_dropped(): void
    {
        $this->postJson('/api/v1/contact', $this->message + ['website' => 'spam'])->assertCreated();

        $this->assertDatabaseCount('contact_messages', 0);
    }

    public function test_contact_is_rate_limited(): void
    {
        foreach (range(1, 5) as $i) {
            $this->postJson('/api/v1/contact', $this->message)->assertCreated();
        }

        $this->postJson('/api/v1/contact', $this->message)->assertTooManyRequests();
    }
}
