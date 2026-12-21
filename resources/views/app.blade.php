<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#1E3A8A">
    <meta name="description" content="Sunrise Public School — a single place for admissions, attendance, fees and academics.">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ config('app.name', 'School CRM') }}</title>
    <link rel="icon" href="/favicon.ico">
    @fonts
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
</head>
<body class="bg-bg font-sans text-ink antialiased">
    <div id="root"></div>
</body>
</html>
