<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::published()->latest('published_at')->get()->makeHidden('body');

        return ['data' => $posts];
    }

    public function show(string $slug)
    {
        return ['data' => Post::published()->where('slug', $slug)->firstOrFail()];
    }
}
