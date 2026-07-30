<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "error" => "Method Not Allowed"]);
    exit();
}

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

if (!$data) {
    $data = $_POST;
}

$name = trim($data['name'] ?? '');
$phone = trim($data['phone'] ?? '');
$eventType = trim($data['eventType'] ?? '');
$preferredDate = trim($data['preferredDate'] ?? '');
$message = trim($data['message'] ?? '');

if (empty($name) || empty($phone)) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "Name and Phone are required fields."]);
    exit();
}

// Log inquiry to file for record keeping on server
$logDir = __DIR__ . '/../data';
if (!file_exists($logDir)) {
    @mkdir($logDir, 0755, true);
}

$entry = [
    "timestamp" => date("Y-m-d H:i:s"),
    "name" => $name,
    "phone" => $phone,
    "eventType" => $eventType,
    "preferredDate" => $preferredDate,
    "message" => $message,
    "ip" => $_SERVER['REMOTE_ADDR'] ?? 'unknown'
];

@file_put_contents($logDir . '/enquiries.json', json_encode($entry, JSON_PRETTY_PRINT) . ",\n", FILE_APPEND);

// Optionally send email notification
$to = "hello@socialbaug.com";
$subject = "New Event Enquiry: " . $name . " (" . $eventType . ")";
$emailBody = "New Event Enquiry Received:\n\n"
    . "Name: $name\n"
    . "Phone: $phone\n"
    . "Event Type: $eventType\n"
    . "Preferred Date: $preferredDate\n"
    . "Message: $message\n\n"
    . "Submitted At: " . date("Y-m-d H:i:s");

$headers = "From: Social Baug <no-reply@socialbaug.com>\r\n"
    . "Reply-To: $name <no-reply@socialbaug.com>\r\n"
    . "X-Mailer: PHP/" . phpversion();

@mail($to, $subject, $emailBody, $headers);

http_response_code(200);
echo json_encode([
    "success" => true,
    "message" => "Thank you! Your inquiry has been received. We will get back to you shortly."
]);
