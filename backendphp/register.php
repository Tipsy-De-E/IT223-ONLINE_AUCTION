<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

file_put_contents(__DIR__ . '/debug_post.log', "register.php called\n", FILE_APPEND);
file_put_contents(__DIR__ . '/debug_post.log', "POST: " . print_r($_POST, true) . "\n", FILE_APPEND);

include '../config/db_connect.php';

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    file_put_contents(__DIR__ . '/debug_post.log', print_r($_POST, true), FILE_APPEND);

    $firstname = $_POST['firstname'];
    $lastname = $_POST['lastname'];
    $username = $_POST['username'];
    $phonenumber = $_POST['phone']; 
    $email = $_POST['email'];
    $birthdate = $_POST['birthdate'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
    $gender = ucfirst($_POST['gender']); 
    $fulladdress = $_POST['address'];
    $city = $_POST['city'];
    $postalcode = $_POST['postal_code'];
    $stateprovince = $_POST['state'];

    $checkemail = "SELECT * FROM users WHERE email=?";
    $stmt = $conn->prepare($checkemail);
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();
    if ($result->num_rows > 0) {
        echo "Email already exists";
        file_put_contents(__DIR__ . '/debug_post.log', "Email already exists\n", FILE_APPEND);
    } else {
        $stmt = $conn->prepare("INSERT INTO users (firstname, lastname, username, phonenumber, email, birthdate, password, gender, fulladdress, city, postalcode, stateprovince) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("ssssssssssss", $firstname, $lastname, $username, $phonenumber, $email, $birthdate, $password, $gender, $fulladdress, $city, $postalcode, $stateprovince);
        if ($stmt->execute()) {
            echo "success";
            file_put_contents(__DIR__ . '/debug_post.log', "Inserted ID: " . $conn->insert_id . "\n", FILE_APPEND);
        } else {
            echo "Error: " . $stmt->error;
            file_put_contents(__DIR__ . '/debug_post.log', "Error: " . $stmt->error . "\n", FILE_APPEND);
        }
        $stmt->close();
    }
}
?>