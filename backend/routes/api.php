<?php

use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\PostController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\SiteController;
use Illuminate\Support\Facades\Route;

Route::get('site', SiteController::class);

Route::get('projects', [ProjectController::class, 'index']);
Route::get('projects/{project:slug}', [ProjectController::class, 'show']);

Route::get('posts', [PostController::class, 'index']);
Route::get('posts/{slug}', [PostController::class, 'show']);

Route::post('contact', ContactController::class)->middleware('throttle:5,1');
