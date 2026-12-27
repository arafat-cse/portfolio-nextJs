<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteSection;

class SiteController extends Controller
{
    public function __invoke()
    {
        return ['data' => SiteSection::all()->pluck('data', 'key')];
    }
}
