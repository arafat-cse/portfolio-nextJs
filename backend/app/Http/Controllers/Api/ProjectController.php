<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;

class ProjectController extends Controller
{
    public function index()
    {
        return ['data' => Project::orderBy('position')->get()];
    }

    public function show(Project $project)
    {
        return ['data' => $project];
    }
}
