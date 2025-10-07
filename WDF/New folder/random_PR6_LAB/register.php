<?php
// Simple registration form with validations

// Define variables and set to empty values
$name = $email = $password = $confirm_password = "";
$nameErr = $emailErr = $passwordErr = $confirmPasswordErr = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Name validation
    if (empty($_POST["name"])) {
        $nameErr = "Name is required";
    } else {
        $name = htmlspecialchars(trim($_POST["name"]));
        if (!preg_match("/^[a-zA-Z ]*$/", $name)) {
            $nameErr = "Only letters and white space allowed";
        }
    }

    // Email validation
    if (empty($_POST["email"])) {
        $emailErr = "Email is required";
    } else {
        $email = htmlspecialchars(trim($_POST["email"]));
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $emailErr = "Invalid email format";
        }
    }

    // Password validation
    if (empty($_POST["password"])) {
        $passwordErr = "Password is required";
    } else {
        $password = $_POST["password"];
        if (strlen($password) < 6) {
            $passwordErr = "Password must be at least 6 characters";
        }
    }

    // Confirm password validation
    if (empty($_POST["confirm_password"])) {
        $confirmPasswordErr = "Please confirm your password";
    } else {
        $confirm_password = $_POST["confirm_password"];
        if ($password !== $confirm_password) {
            $confirmPasswordErr = "Passwords do not match";
        }
    }

    // If no errors, process registration (e.g., save to DB)
    if (empty($nameErr) && empty($emailErr) && empty($passwordErr) && empty($confirmPasswordErr)) {
        // Registration logic here (e.g., insert into database)
        echo "<p style='color:green;'>Registration successful!</p>";
        // You can redirect or clear form here
    }
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Registration</title>
    <style>
        .error {color: #FF0000;}
        form {max-width: 400px; margin: auto;}
        label {display: block; margin-top: 10px;}
    </style>
</head>
<body>
    <h2>Register</h2>
    <form method="post" action="">
        <label>Name:
            <input type="text" name="name" value="<?php echo htmlspecialchars($name); ?>">
            <span class="error"><?php echo $nameErr; ?></span>
        </label>
        <label>Email:
            <input type="text" name="email" value="<?php echo htmlspecialchars($email); ?>">
            <span class="error"><?php echo $emailErr; ?></span>
        </label>
        <label>Password:
            <input type="password" name="password">
            <span class="error"><?php echo $passwordErr; ?></span>
        </label>
        <label>Confirm Password:
            <input type="password" name="confirm_password">
            <span class="error"><?php echo $confirmPasswordErr; ?></span>
        </label>
        <br>
        <input type="submit" value="Register">
    </form>
</body>
</html>