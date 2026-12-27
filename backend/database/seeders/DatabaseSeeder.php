<?php

namespace Database\Seeders;

use App\Models\Post;
use App\Models\Project;
use App\Models\SiteSection;
use Illuminate\Database\Seeder;

/**
 * All site content lives here. Edit, then run: php artisan db:seed
 * Contact messages are never touched.
 */
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        foreach ($this->sections() as $key => $data) {
            SiteSection::updateOrCreate(['key' => $key], ['data' => $data]);
        }

        Project::query()->delete();
        foreach ($this->projects() as $position => $project) {
            Project::create($project + ['position' => $position]);
        }

        Post::query()->delete();
        foreach ($this->posts() as $post) {
            Post::create($post);
        }
    }

    private function sections(): array
    {
        return [
            'profile' => [
                // Set to false once your own content is in: hides the "sample content" note.
                'sample' => true,
                'name' => 'Arafat',
                'role' => 'Full-stack web developer',
                'headline' => 'I build web apps that stay easy to change.',
                'intro' => 'Laravel on the server, Next.js in the browser. I work with small teams and business owners, from the first sketch to the live site.',
                'about' => [
                    'I am a web developer working mostly with Laravel and Next.js. I like plain solutions: a clear database, a small API and screens that people understand without training.',
                    'Most of my work is business software such as dashboards, order systems and company websites. I care about what happens after launch, so I write code the next person can read.',
                ],
                'availability' => 'Open to new projects',
                'location' => 'Bangladesh',
                'email' => 'hello@example.com',
                'phone' => '',
                'photo_url' => '',
                'resume_url' => '',
                'socials' => [
                    ['label' => 'GitHub', 'url' => 'https://github.com/'],
                    ['label' => 'LinkedIn', 'url' => 'https://www.linkedin.com/'],
                ],
            ],
            // Add only real numbers, e.g. ['value' => '4', 'label' => 'years of experience'].
            // The row stays hidden while this list is empty.
            'stats' => [],
            'skills' => [
                ['group' => 'Backend', 'items' => ['PHP', 'Laravel', 'REST API', 'MySQL']],
                ['group' => 'Frontend', 'items' => ['TypeScript', 'React', 'Next.js', 'Tailwind CSS']],
                ['group' => 'Tools', 'items' => ['Git', 'Linux', 'Nginx', 'Figma']],
            ],
            'services' => [
                ['title' => 'Business web apps', 'description' => 'Dashboards, order and inventory systems, internal tools.', 'points' => ['Roles and permissions', 'Reports and exports', 'Audit history']],
                ['title' => 'Company websites', 'description' => 'Fast sites you can update yourself.', 'points' => ['Responsive layout', 'Search engine basics', 'Editable content']],
                ['title' => 'E-commerce', 'description' => 'Catalogue, checkout and order handling.', 'points' => ['Payment gateway', 'Courier integration', 'Stock tracking']],
                ['title' => 'API development', 'description' => 'REST APIs for web and mobile apps.', 'points' => ['Authentication', 'Documentation', 'Rate limiting']],
                ['title' => 'Fixing existing projects', 'description' => 'Bugs, slow pages and old Laravel versions.', 'points' => ['Code review', 'Query tuning', 'Version upgrades']],
                ['title' => 'Deployment and care', 'description' => 'Server setup and monthly maintenance.', 'points' => ['SSL and backups', 'Error monitoring', 'Security updates']],
            ],
            'experience' => [
                ['period' => '2024 - now', 'title' => 'Web developer', 'place' => 'Your company', 'description' => 'Replace this with what you actually do there.'],
                ['period' => '2022 - 2024', 'title' => 'Junior developer', 'place' => 'Previous company', 'description' => 'Replace this with your earlier role.'],
            ],
            'process' => [
                ['title' => 'Talk', 'description' => 'You explain the problem. I ask questions until both of us can describe it the same way.'],
                ['title' => 'Plan', 'description' => 'A short written scope with screens, price and dates.'],
                ['title' => 'Build', 'description' => 'Small releases on a test link, so you can check progress every week.'],
                ['title' => 'Support', 'description' => 'Launch, handover and fixes after real people start using it.'],
            ],
            'faq' => [
                ['question' => 'How long does a project take?', 'answer' => 'A company website usually takes a few weeks. A business app depends on its features, and the written plan gives you dates before work starts.'],
                ['question' => 'How do you charge?', 'answer' => 'A fixed price for a clear scope, or monthly for ongoing work.'],
                ['question' => 'Will I own the code?', 'answer' => 'Yes. You get the source code and server access after payment.'],
                ['question' => 'Can you work on an existing project?', 'answer' => 'Yes. I start with a short review of the code and tell you what I find.'],
            ],
        ];
    }

    private function projects(): array
    {
        return [
            [
                'slug' => 'inventory-and-pos', 'title' => 'Inventory and point of sale', 'year' => 2026, 'featured' => true,
                'summary' => 'Sample project. Stock, sales and daily reports for a retail shop with more than one branch.',
                'role' => 'Design and development', 'stack' => ['Laravel', 'Next.js', 'MySQL'],
                'problem' => 'Stock was counted by hand and branches did not see each other’s numbers.',
                'solution' => 'One database for all branches, barcode based selling and a stock ledger that records every movement.',
                'outcome' => 'Describe the real result here, with numbers only if you measured them.',
            ],
            [
                'slug' => 'clinic-appointments', 'title' => 'Clinic appointment booking', 'year' => 2025, 'featured' => true,
                'summary' => 'Sample project. Online booking with doctor schedules and SMS reminders.',
                'role' => 'Backend and API', 'stack' => ['Laravel', 'React', 'Redis'],
                'problem' => 'Appointments were taken over the phone and often double booked.',
                'solution' => 'Slot based booking that locks a time while the patient confirms it.',
                'outcome' => 'Describe the real result here.',
            ],
            [
                'slug' => 'agency-website', 'title' => 'Agency website with blog', 'year' => 2025, 'featured' => true,
                'summary' => 'Sample project. A fast marketing site the team edits without a developer.',
                'role' => 'Full build', 'stack' => ['Next.js', 'Laravel', 'Tailwind CSS'],
                'problem' => 'The old site was slow and every text change needed a developer.',
                'solution' => 'Static pages that refresh from a small content API.',
                'outcome' => 'Describe the real result here.',
            ],
        ];
    }

    private function posts(): array
    {
        return [
            [
                'slug' => 'why-i-start-with-the-database', 'title' => 'Why I start with the database', 'category' => 'Laravel',
                'published_at' => '2026-11-18 09:00:00',
                'excerpt' => 'Screens change often. A wrong table design stays for years.',
                'body' => "Before drawing screens I write down the things the business talks about: orders, customers, payments. Each one usually becomes a table.\n\n## Name things the way the client does\n\nIf the shop says \"memo\", calling it \"invoice\" in code means translating in every conversation.\n\n## Let the database protect the data\n\nForeign keys and unique indexes catch mistakes that validation in one controller will miss.",
            ],
            [
                'slug' => 'small-api-clear-errors', 'title' => 'A small API with clear errors', 'category' => 'API',
                'published_at' => '2026-10-02 09:00:00',
                'excerpt' => 'The frontend can only show a useful message if the API sends one.',
                'body' => "Return the right status code and a message a person can act on.\n\n## Validation errors belong to fields\n\nLaravel already returns errors keyed by field name. Show each one under its own input instead of a single alert at the top.",
            ],
        ];
    }
}
