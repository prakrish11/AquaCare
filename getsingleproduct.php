<?php

try {

    include 'helpers/auth.php';

    if (!isset($_POST['token'])) {
        echo json_encode([
            'success' => false,
            'message' => 'Token is required'
        ]);
        die();
    }

    $user_id = getUserIdByToken($_POST['token']);

    if (!$user_id) {
        echo json_encode([
            'success' => false,
            'message' => 'Invalid token'
        ]);
        die();
    }

    if (!isset($_POST['product_id'])) {
        echo json_encode([
            'success' => false,
            'message' => 'Product ID is required'
        ]);
        die();
    }


    $sql = "SELECT * FROM products join categories on products.category_id = categories.category_id where products.product_id";

    $result = mysqli_query($con, $sql);

    $products = mysqli_fetch_assoc($result);
    if (!$products) {
        echo json_encode([
            'success' => false,
            'message' => 'Product not found'
        ]);
        die();
    }

    echo json_encode([
        'success' => true,
        'message' => 'Products fetched successfully',
        'data' => $products
    ]);


} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}