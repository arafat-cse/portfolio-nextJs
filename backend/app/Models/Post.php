<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    protected $fillable = ['slug', 'title', 'category', 'excerpt', 'body', 'published_at'];

    protected $hidden = ['id', 'created_at', 'updated_at'];

    protected $appends = ['read_minutes'];

    protected function casts(): array
    {
        return ['published_at' => 'datetime'];
    }

    /** Drafts (null) and future-dated posts stay private. */
    public function scopePublished(Builder $query): void
    {
        $query->where('published_at', '<=', now());
    }

    public function getReadMinutesAttribute(): int
    {
        return max(1, (int) ceil(str_word_count($this->body ?? '') / 200));
    }
}
