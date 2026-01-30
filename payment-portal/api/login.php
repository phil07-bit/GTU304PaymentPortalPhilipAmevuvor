<?php
require "config.php";
require "jwt.php";

$data = json_decode(file_get_contents("php://input"), true);
$username = $data["username"];
$password = $data["password"];

$sql = "SELECT * FROM users WHERE username='$username' AND password='$password'";
$result = $conn->query($sql);

if ($result->num_rows == 0) {
    echo json_encode(["error" => "Invalid login"]);
    exit;
}

$user = $result->fetch_assoc();

$token = jwt_encode([
    "id" => $user["id"],
    "username" => $user["username"],
    "role" => $user["role"]
]);

echo json_encode(["token" => $token]);
