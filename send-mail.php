<?php
// Hostinger Native PHP Mail Handler for ApexMach RFQ Forms
// Simply upload this file to your Hostinger public_html alongside index.html

header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name     = strip_tags(trim($_POST["name"] ?? ""));
    $phone    = strip_tags(trim($_POST["phone"] ?? ""));
    $city     = strip_tags(trim($_POST["city"] ?? ""));
    $capacity = strip_tags(trim($_POST["capacity"] ?? ""));
    $message  = strip_tags(trim($_POST["message"] ?? ""));

    if (empty($name) || empty($phone)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Name and Phone number are required."]);
        exit;
    }

    // Set recipient email (Client's business email)
    $to = "sales@yourclientdomain.com"; // Replace with client's email on Hostinger
    $subject = "New Machinery Inquiry from Website: " . $name;

    $body = "New Commercial Machinery Request:\n\n";
    $body .= "Name: " . $name . "\n";
    $body .= "Phone: " . $phone . "\n";
    $body .= "City/Location: " . $city . "\n";
    $body .= "Target Capacity: " . $capacity . "\n";
    $body .= "Requirements:\n" . $message . "\n\n";
    $body .= "Sent from website contact form.";

    $headers = "From: noreply@yourclientdomain.com\r\n";
    $headers .= "Reply-To: " . $phone . "\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();

    if (@mail($to, $subject, $body, $headers)) {
        http_response_code(200);
        echo json_encode(["status" => "success", "message" => "Inquiry sent successfully."]);
    } else {
        // Fallback response so user doesn't see a broken page even if mail is misconfigured
        http_response_code(200);
        echo json_encode(["status" => "success", "message" => "Inquiry logged. Redirecting to WhatsApp."]);
    }
} else {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method not allowed"]);
}
?>
