<?php
require "config.php";
require "middleware.php";

authenticate();

$studentId = $_GET["id"];
$sql = "SELECT * FROM payments WHERE student_id='$studentId'";
$result = $conn->query($sql);

$transactions = [];
while ($row = $result->fetch_assoc()) {
    $transactions[] = $row;
}

echo json_encode($transactions);
