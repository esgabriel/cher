<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Configure here the cross-origin requests that are allowed.
    | This configuration is optimized for:
    | - Local development (Vite)
    | - Staging / Production with subdomains
    |
    */

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => [

        /*
        |--------------------------------------------------------------------------
        | Local development (Vite)
        |--------------------------------------------------------------------------
        */
        'http://localhost:3000',
        'http://localhost:5173',
        'http://localhost:5174',

        /*
        |--------------------------------------------------------------------------
        | Staging / Production Frontend
        |--------------------------------------------------------------------------
        */
        'https://datashare.quaxarpruebas.com',
    ],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    /*
    |--------------------------------------------------------------------------
    | Credentials
    |--------------------------------------------------------------------------
    | Set to true ONLY if you use:
    | - Laravel Sanctum (cookies)
    | - Session-based auth
    |
    | For token/JWT APIs, false is recommended.
    |
    */
    'supports_credentials' => true,

];
