<?php

$host='localhost';
$user= "root";
$pass= "";
$dbname= "reactdatabase";
$port="3306";

$conn=mysqli_connect($host,$user,$pass,$dbname, $port);

if(!$conn) {
    echo "Connection failed: " ;
    die();

}
