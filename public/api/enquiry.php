<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$fullName = trim($_POST['fullName'] ?? '');
$companyName = trim($_POST['companyName'] ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$industry = trim($_POST['industry'] ?? '');
$service = trim($_POST['service'] ?? '');
$requirements = trim($_POST['requirements'] ?? '');

if ($fullName === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $requirements === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Missing required fields']);
    exit;
}

$to = 'precisionrainbow@gmail.com';
$subject = "Website RFQ: {$service} - {$companyName}";
$body = "New RFQ from Rainbow Precision Website\n\n"
      . "Name: {$fullName}\n"
      . "Company: {$companyName}\n"
      . "Email: {$email}\n"
      . "Phone: {$phone}\n"
      . "Industry: {$industry}\n"
      . "Service: {$service}\n\n"
      . "Requirements:\n{$requirements}\n";

$headers = "From: noreply@" . ($_SERVER['HTTP_HOST'] ?? 'rainbowprecision.in') . "\r\n"
         . "Reply-To: {$email}\r\n";

$sent = @mail($to, $subject, $body, $headers);
if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Mail server not configured']);
}
