<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'slug', 'title', 'summary', 'role', 'year', 'stack', 'problem', 'solution',
        'outcome', 'image_url', 'live_url', 'repo_url', 'featured', 'position',
    ];

    protected $hidden = ['id', 'position', 'created_at', 'updated_at'];

    protected function casts(): array
    {
        return ['stack' => 'array', 'featured' => 'boolean', 'year' => 'integer'];
    }
}
