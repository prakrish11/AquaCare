<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

$host='localhost';
$user= "root";
$pass= "";
$dbname= "reactdatabase";
$port="3306";

$con=mysqli_connect($host,$user,$pass,$dbname, $port);

if(!$con) {
    echo "Connection failed: " ;
    die();

}
