<?php

$frontend = env('FRONTEND_URL');

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => array_filter([$frontend, 'http://localhost:5173', 'http://127.0.0.1:5173']),
    'allowed_origins_patterns' => ['/^https:\/\/.*\.vercel\.app$/'],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => false,
];