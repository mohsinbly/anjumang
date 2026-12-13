
<?php
header('Content-Type: application/json; charset=utf-8');

$url = 'https://script.google.com/macros/s/AKfycbzNPsZ4O1jWFw2kqrVYwCkfD7BE3H_JBXZAGs4JfOP_HN8DElBggbG0Funv1nZahDDk/exec?action=health';

if (function_exists('curl_init')) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_TIMEOUT => 20
    ]);
    $response = curl_exec($ch);
    $error = curl_error($ch);
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
} else {
    $response = @file_get_contents($url);
    $error = $response === false ? 'PHP could not fetch the URL' : '';
    $status = $response === false ? 0 : 200;
}

echo json_encode([
    'php' => PHP_VERSION,
    'curl_enabled' => function_exists('curl_init'),
    'http_status' => $status,
    'connection_error' => $error,
    'backend_response' => $response
], JSON_PRETTY_PRINT);
