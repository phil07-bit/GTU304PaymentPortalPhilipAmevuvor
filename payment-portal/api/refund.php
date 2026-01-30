<?php
require "config.php";
require "middleware.php";

authenticate();

$id = $_GET["id"];

$conn->query("UPDATE payments SET refunded=1 WHERE id='$id'");

echo json_encode(["refunded" => true]);
