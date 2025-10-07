<?php
// --- Step 1: Database Connection ---
$servername = "localhost"; // usually "localhost"
$username = "root";        // default for XAMPP
$password = "";            // leave blank if using XAMPP default
$dbname = "inventory_portal"; // create this database in phpMyAdmin

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Database connection failed: " . $conn->connect_error);
}

// --- Step 2: Handle Form Submission ---
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $fname = trim($_POST["fname"]);
    $lname = trim($_POST["lname"]);
    $email = trim($_POST["email"]);
    $pass0 = $_POST["pass0"];
    $pass1 = $_POST["pass1"];

    // --- Step 3: Validate Inputs ---
    if (empty($fname) || empty($lname) || empty($email) || empty($pass0) || empty($pass1)) {
        echo "<p style='color:red;'>All fields are required!</p>";
    } elseif ($pass0 !== $pass1) {
        echo "<p style='color:red;'>Passwords do not match!</p>";
    } else {
        // --- Step 4: Hash Password ---
        $hashedPassword = password_hash($pass0, PASSWORD_DEFAULT);

        // --- Step 5: Insert into Database ---
        $sql = "INSERT INTO users (first_name, last_name, email, password) 
                VALUES (?, ?, ?, ?)";

        $stmt = $conn->prepare($sql);
        $stmt->bind_param("ssss", $fname, $lname, $email, $hashedPassword);

        if ($stmt->execute()) {
            echo "<p style='color:green;'>Registration successful!</p>";
        } else {
            echo "<p style='color:red;'>Error: " . $stmt->error . "</p>";
        }

        $stmt->close();
    }
}

$conn->close();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>User Registration | Inventory Portal</title>
</head>
<body>
    <h2>Register New User</h2>
    <form method="POST" action="">
        <label for="fname">First Name</label>
        <input type="text" name="fname" id="fname" required><br><br>

        <label for="lname">Last Name</label>
        <input type="text" name="lname" id="lname" required><br><br>

        <label for="email">Email</label>
        <input type="email" name="email" id="email" required><br><br>

        <label for="pass0">Password</label>
        <input type="password" name="pass0" id="pass0" required><br><br>

        <label for="pass1">Confirm Password</label>
        <input type="password" name="pass1" id="pass1" required><br><br>

        <button type="submit">Sign Up</button>
    </form>
</body>
</html>
