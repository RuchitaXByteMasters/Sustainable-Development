<?php
header('Content-Type: application/json');

// Only process POST requests
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // check if name is sent
    $name = "";
    if (isset($_POST["name"])) {
        $name = $_POST["name"];
    }
    
    // check if email is sent
    $email = "";
    if (isset($_POST["email"])) {
        $email = $_POST["email"];
    }

    // check if message is sent
    $message = "";
    if (isset($_POST["message"])) {
        $message = $_POST["message"];
    }
    
    // Basic validation
    if ($name == "" || $message == "" || $email == "") {
        // error message array
        $errorResponse = array(
            "status" => "error", 
            "message" => "Please fill all fields correctly."
        );
        echo json_encode($errorResponse);
        exit;
    }

    // Save to text file (good for beginners)
    // getting the date and time
    $currentDate = date('Y-m-d H:i:s');
    
    // creating the log text
    $logEntry = $currentDate . " | Name: " . $name . " | Email: " . $email . " | Message: " . $message . "\n";
    
    // writing to the file
    $logFile = 'messages_log.txt';
    file_put_contents($logFile, $logEntry, FILE_APPEND);

    /*
    If we get a database later we can use this
    $servername = "localhost";
    $username = "root"; 
    $password = ""; 
    $dbname = "ecofuture_db";
    // too advanced for now
    */

    // send success message back
    $successResponse = array(
        "status" => "success", 
        "message" => "Thank you! Your message has been received by our team."
    );
    echo json_encode($successResponse);

} else {
    // not a post request
    $badMethodResponse = array(
        "status" => "error", 
        "message" => "Method not allowed"
    );
    echo json_encode($badMethodResponse);
}
?>
