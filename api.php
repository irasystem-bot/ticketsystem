<?php
$host = "localhost";
$user = "root";   // change if you set a password
$pass = "";
$db   = "repair_ticketing";

$pdo = new PDO("mysql:host=$host;dbname=$db", $user, $pass);

$action = $_GET['action'] ?? '';

if ($action == 'list') {
    $stmt = $pdo->query("SELECT * FROM tickets ORDER BY created_at DESC");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
}

if ($action == 'create') {
    $title = $_POST['title'];
    $department = $_POST['department'];
    $description = $_POST['description'];
    $priority = $_POST['priority'];

    $stmt = $pdo->prepare("INSERT INTO tickets (title, department, description, priority) VALUES (?, ?, ?, ?)");
    $stmt->execute([$title, $department, $description, $priority]);

    echo "Ticket created!";
}
?>
