<?php
require "config.php";
require "middleware.php";

$user = authenticate();

$studentId = $_GET["id"];

$result = $conn->query("SELECT * FROM students WHERE student_id='$studentId'");

if ($result->num_rows == 0) {
    echo json_encode(["error" => "Student not found"]);
    exit;
}

echo json_encode($result->fetch_assoc());
