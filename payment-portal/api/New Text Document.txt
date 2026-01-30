<?php
$host = "localhost";
$user = "root";
$pass = "";
$db = "school_payments";

$conn = new mysqli($host, $user, $pass, $db);

header("Content-Type: application/json");

if ($conn->connect_error) {
    die(json_encode(["error" => "Database connection failed"]));
}
?>
