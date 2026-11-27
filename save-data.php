<?php
// Hostinger Server Sync Endpoint for PastaPro Admin
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $rawInput = file_get_contents("php://input");
    
    if (empty($rawInput)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "No data provided."]);
        exit;
    }

    $decoded = json_decode($rawInput, true);
    if ($decoded === null) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Invalid JSON payload."]);
        exit;
    }

    // Write directly to data.json
    $jsonFile = __DIR__ . "/data.json";
    if (file_put_contents($jsonFile, json_encode($decoded, JSON_PRETTY_PRINT))) {
        http_response_code(200);
        echo json_encode(["status" => "success", "message" => "data.json successfully updated."]);
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Failed to write data.json. Check folder write permissions."]);
    }
} else {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method not allowed"]);
}
?>
