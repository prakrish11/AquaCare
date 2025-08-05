<?php

// first we need to check whether the data is correct or not or present in request
// second check if user is already registered or not
// encrypt the password
// insert data into database

if (
    isset(
        $_POST["email"],
        $_POST["password"],
        $_POST["full_name"]
    )
) {
    // Place your code here for successful validation
} else {
    echo json_encode(
        [
            "success" => false,
            "message" => "Please fill all the fields",
        ]
    );
}