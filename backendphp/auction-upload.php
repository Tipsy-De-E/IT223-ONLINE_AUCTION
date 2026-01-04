<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

file_put_contents('debug_post.log', print_r($_POST, true), FILE_APPEND);

// Database connection
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "klas_db";

try {
    $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Connection failed: ' . $e->getMessage()]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    try {
        // Start transaction
        $conn->beginTransaction();

        // Validate required fields
        $required_fields = [
            'Auction_title', 'Artist_name', 'Date_release', 'Description',
            'Category_id', 'Subcategory_id', 'Medium_id', 'Style_id',
            'Material_id', 'Orientation_id', 'Size_id', 'Canvas_id',
            'Starting_bid', 'Highest_bid', 'Ship_id', 'Startdate', 'enddate'
        ];

        foreach ($required_fields as $field) {
            if (!isset($_POST[$field]) || empty($_POST[$field])) {
                throw new Exception("Missing required field: $field");
            }
        }

        // Validate dates
        $start_date = new DateTime($_POST['Startdate']);
        $end_date = new DateTime($_POST['enddate']);
        if ($start_date >= $end_date) {
            throw new Exception("End date must be after start date");
        }

        // Validate bid amounts
        if ($_POST['Starting_bid'] >= $_POST['Highest_bid']) {
            throw new Exception("Highest bid must be greater than starting bid");
        }

        // Calculate time left
        $time_left = $end_date->diff($start_date);
        $time_left_str = $time_left->format('%H:%I:%S');

        // Assign POST values to variables for bindParam
        $auction_title = $_POST['Auction_title'];
        $artist_name = $_POST['Artist_name'];
        $date_release = $_POST['Date_release'];
        $description = $_POST['Description'];
        $category_id = $_POST['Category_id'];
        $subcategory_id = $_POST['Subcategory_id'];
        $medium_id = $_POST['Medium_id'];
        $style_id = $_POST['Style_id'];
        $material_id = $_POST['Material_id'];
        $orientation_id = $_POST['Orientation_id'];
        $size_id = $_POST['Size_id'];
        $canvas_id = $_POST['Canvas_id'];
        $starting_bid = $_POST['Starting_bid'];
        $highest_bid = $_POST['Highest_bid'];
        $ship_id = $_POST['Ship_id'];
        file_put_contents('debug_shipping_fee.log', print_r($_POST, true), FILE_APPEND);
        $shipping_fee = $_POST['Shipping_Fee'];
        $startdate = $_POST['Startdate'];
        $enddate = $_POST['enddate'];
        $auction_status_id = isset($_POST['AuctionStatus_id']) ? $_POST['AuctionStatus_id'] : 2;
        $current_highestbid = $_POST['Starting_bid'];

        // 1. Insert into artwork table (with Medium_id)
        $artwork_sql = "INSERT INTO artwork (title, artist_name, Subcategory_id, Medium_id, Size_id, Orientation_id, Style_id, Canvas_id, Material_id, Artwork_Daterelease)
        VALUES (:title, :artist_name, :Subcategory_id, :Medium_id, :Size_id, :Orientation_id, :Style_id, :Canvas_id, :Material_id, :Artwork_Daterelease)";
        $artwork_stmt = $conn->prepare($artwork_sql);
        $artwork_stmt->bindParam(':title', $auction_title);
        $artwork_stmt->bindParam(':artist_name', $artist_name);
        $artwork_stmt->bindParam(':Subcategory_id', $subcategory_id);
        $artwork_stmt->bindParam(':Medium_id', $medium_id);
        $artwork_stmt->bindParam(':Size_id', $size_id);
        $artwork_stmt->bindParam(':Orientation_id', $orientation_id);
        $artwork_stmt->bindParam(':Style_id', $style_id);
        $artwork_stmt->bindParam(':Canvas_id', $canvas_id);
        $artwork_stmt->bindParam(':Material_id', $material_id);
        $artwork_stmt->bindParam(':Artwork_Daterelease', $date_release);
        $artwork_stmt->execute();
        $artwork_id = $conn->lastInsertId();

        // 2. Update shipping table
        $update_shipping_sql = "UPDATE shipping SET Cost = :Cost WHERE Ship_id = :Ship_id";
        $update_shipping_stmt = $conn->prepare($update_shipping_sql);
        $update_shipping_stmt->bindParam(':Cost', $shipping_fee);
        $update_shipping_stmt->bindParam(':Ship_id', $ship_id);
        $update_shipping_stmt->execute();

        // 3. Insert into auction table, referencing the new Artwork_id and selected Ship_id
        $sql = "INSERT INTO auction (
            Auction_title, Artist_name, Date_release, Description,
            Category_id, Starting_bid, Highest_bid, Ship_id, Startdate, enddate,
            Time_left, Current_highestbid, AuctionStatus_id, Artwork_id
        ) VALUES (
            :Auction_title, :Artist_name, :Date_release, :Description,
            :Category_id, :Starting_bid, :Highest_bid, :Ship_id, :Startdate, :enddate,
            :Time_left, :Current_highestbid, :AuctionStatus_id, :Artwork_id
        )";
        $stmt = $conn->prepare($sql);
        $stmt->bindParam(':Auction_title', $auction_title);
        $stmt->bindParam(':Artist_name', $artist_name);
        $stmt->bindParam(':Date_release', $date_release);
        $stmt->bindParam(':Description', $description);
        $stmt->bindParam(':Category_id', $category_id);
        $stmt->bindParam(':Starting_bid', $starting_bid);
        $stmt->bindParam(':Highest_bid', $highest_bid);
        $stmt->bindParam(':Ship_id', $ship_id);
        $stmt->bindParam(':Startdate', $startdate);
        $stmt->bindParam(':enddate', $enddate);
        $stmt->bindParam(':Time_left', $time_left_str);
        $stmt->bindParam(':Current_highestbid', $current_highestbid);
        $stmt->bindParam(':AuctionStatus_id', $auction_status_id);
        $stmt->bindParam(':Artwork_id', $artwork_id);
        $stmt->execute();
        $auction_id = $conn->lastInsertId();

        // If we have an image, handle it
        if (isset($_FILES['auction_image']) && $_FILES['auction_image']['error'] === UPLOAD_ERR_OK) {
            $upload_dir = '../uploads/auctions/';
            if (!file_exists($upload_dir)) {
                mkdir($upload_dir, 0777, true);
            }

            $file_extension = strtolower(pathinfo($_FILES['auction_image']['name'], PATHINFO_EXTENSION));
            $new_filename = 'auction_' . $auction_id . '.' . $file_extension;
            $upload_path = $upload_dir . $new_filename;

            if (move_uploaded_file($_FILES['auction_image']['tmp_name'], $upload_path)) {
                // Update auction record with image path
                $update_sql = "UPDATE auction SET image_path = :image_path WHERE Auction_id = :auction_id";
                $update_stmt = $conn->prepare($update_sql);
                $update_stmt->bindParam(':image_path', $new_filename);
                $update_stmt->bindParam(':auction_id', $auction_id);
                $update_stmt->execute();
            }
        }

        // Commit transaction
        $conn->commit();

        // Return success response
        echo json_encode([
            'status' => 'success',
            'message' => 'Auction created successfully',
            'auction_id' => $auction_id
        ]);
    } catch (Exception $e) {
        // Rollback transaction on error
        $conn->rollBack();
        
        // Return error response
        echo json_encode([
            'status' => 'error',
            'message' => $e->getMessage()
        ]);
    }
} else {
    http_response_code(405);
    echo json_encode([
        'status' => 'error',
        'message' => 'Method not allowed'
    ]);
}

// Close connection
$conn = null;
?>