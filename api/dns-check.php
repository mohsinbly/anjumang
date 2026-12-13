
<?php
header('Content-Type: application/json');

$hosts = [
    'google.com',
    'script.google.com',
    'www.google.com'
];

$result = [];

foreach ($hosts as $host) {
    $ip = gethostbyname($host);

    $result[$host] = [
        'resolved_ip' => $ip,
        'dns_success' => ($ip !== $host)
    ];
}

echo json_encode($result, JSON_PRETTY_PRINT);
