<?php
require "config.php";
require "middleware.php";

$user = authenticate();

$data = json_decode(file_get_contents("php://input"), true);

$student_id = $data["student_id"];
$amount = $data["amount"];
$method = $data["payment_method"];
$reference = $data["reference"];

$conn->query("INSERT INTO payments(student_id, amount, payment_method, reference, refunded)
VALUES('$student_id', '$amount', '$method', '$reference', 0)");

$conn->query("UPDATE students SET balance = balance - $amount WHERE student_id='$student_id'");

echo json_encode(["success" => true]);
