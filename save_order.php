<?php
header("Content-Type: application/json");

// 1. Database connection
$conn = new mysqli(
  "if0_41082733_crochet_store",
  "if0_41082733",
  "yG1NmQ0NlSJL",
  "sql309.infinityfree.com"
);

if ($conn->connect_error) {
  echo json_encode(["status" => "error", "msg" => "DB connection failed"]);
  exit;
}

// 2. Read JSON input
$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data["product"]) || !isset($data["price"])) {
  echo json_encode(["status" => "error", "msg" => "Invalid data"]);
  exit;
}

$product = $conn->real_escape_string($data["product"]);
$price   = (int)$data["price"];

// 3. Insert order
$sql = "INSERT INTO orders (product_name, price) VALUES ('$product', $price)";

if ($conn->query($sql)) {
  echo json_encode(["status" => "success"]);
} else {
  echo json_encode(["status" => "error", "msg" => $conn->error]);
}

$conn->close();
