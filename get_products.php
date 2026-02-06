<?php
$conn = new mysqli(
  "if0_41082733_crochet_store",
  "if0_41082733",
  "yG1NmQ0NlSJL",
  "sql309.infinityfree.com"
);

if ($conn->connect_error) {
  die("DB Error");
}

$result = $conn->query("SELECT name, price, image FROM products ORDER BY id DESC");

$products = [];
while ($row = $result->fetch_assoc()) {
  $products[] = $row;
}

header("Content-Type: application/json");
echo json_encode($products);
