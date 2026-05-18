<?php

$conn = mysqli_connect("localhost", "root", "", "portfolio");

if(!$conn){
    die("Connection failed");
}

$name = $_POST['user_name'];
$email = $_POST['user_email'];
$message = $_POST['message'];

$sql = "INSERT INTO contacts(user_name, user_email, message)
VALUES('$name', '$email', '$message')";

if(mysqli_query($conn, $sql)){
    echo "Data inserted successfully";
} else {
    echo "Error";
}

?>