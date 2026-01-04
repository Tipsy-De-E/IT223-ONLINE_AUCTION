-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 24, 2025 at 07:14 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `klas_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `artwork`
--

CREATE TABLE `artwork` (
  `Artwork_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `artist_name` varchar(255) NOT NULL,
  `Subcategory_id` int(11) DEFAULT NULL,
  `AuctionStatus_id` int(11) DEFAULT NULL,
  `Size_id` int(11) DEFAULT NULL,
  `Orientation_id` int(11) DEFAULT NULL,
  `Style_id` int(11) DEFAULT NULL,
  `Canvas_id` int(11) DEFAULT NULL,
  `Material_id` int(11) DEFAULT NULL,
  `Artwork_Daterelease` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `auction`
--

CREATE TABLE `auction` (
  `Auction_id` int(11) NOT NULL,
  `Ship_id` int(11) NOT NULL,
  `User_id` int(11) DEFAULT NULL,
  `Category_id` int(11) NOT NULL,
  `Artwork_id` int(11) NOT NULL,
  `AuctionStatus_id` int(11) NOT NULL,
  `Auction_title` int(11) NOT NULL,
  `Artist_name` varchar(255) NOT NULL,
  `Date_release` varchar(255) NOT NULL,
  `Description` varchar(255) NOT NULL,
  `Startdate` datetime NOT NULL,
  `enddate` datetime NOT NULL,
  `Time_left` time DEFAULT NULL,
  `Starting_bid` int(11) NOT NULL,
  `Highest_bid` int(11) NOT NULL,
  `Current_highestbid` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `auctionstatus`
--

CREATE TABLE `auctionstatus` (
  `Auctionstatus_id` int(11) NOT NULL,
  `Auction_id` int(11) NOT NULL,
  `Status_name` enum('Active','Pending','Failed') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `bid`
--

CREATE TABLE `bid` (
  `Bid_id` int(11) NOT NULL,
  `Auction_id` int(11) NOT NULL,
  `User_id` int(11) NOT NULL,
  `Current_bidamount` int(11) NOT NULL,
  `Bid_time` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `Status` enum('Won','Outbid','Highest Bid') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `canvas`
--

CREATE TABLE `canvas` (
  `Canva_id` int(11) NOT NULL,
  `Canvas_Name` enum('Canvas','Wood','Paper') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `category`
--

CREATE TABLE `category` (
  `Category_id` int(11) NOT NULL,
  `subcategory_id` int(11) DEFAULT NULL,
  `Medium_id` int(11) DEFAULT NULL,
  `CategoryName` varchar(255) DEFAULT NULL,
  `Primary_Stock` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `contactsubmission`
--

CREATE TABLE `contactsubmission` (
  `Contact_id` int(11) NOT NULL,
  `User_id` int(11) DEFAULT NULL,
  `Message` varchar(255) DEFAULT NULL,
  `Submission_Date` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `material`
--

CREATE TABLE `material` (
  `Material_id` int(11) NOT NULL,
  `Material_name` enum('Paper','Wood','Metal','Cement') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `medium`
--

CREATE TABLE `medium` (
  `medium_id` int(11) NOT NULL,
  `Medium_name` enum(' Oil Pastel','Acrylic','Watercolor','Human Figure','Geometric','Animals','Charcoal','Oil Pastel','Digital Art','Etching','Digital Print','Woodcut') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `orientation`
--

CREATE TABLE `orientation` (
  `Orientation_id` int(11) NOT NULL,
  `Orientation_name` enum('Portrait','Landscape','Square') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payment`
--

CREATE TABLE `payment` (
  `Payment_id` int(11) NOT NULL,
  `User_id` int(11) DEFAULT NULL,
  `Auction_id` int(11) DEFAULT NULL,
  `Ship_id` int(11) DEFAULT NULL,
  `Refund_id` int(11) DEFAULT NULL,
  `Paystatus_id` int(11) DEFAULT NULL,
  `Payment_method` enum('Cash on Delivery','Paypal') NOT NULL,
  `Date` date DEFAULT NULL,
  `Total_Price` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `paymentstatus`
--

CREATE TABLE `paymentstatus` (
  `Paystatus_id` int(11) NOT NULL,
  `Status_name` enum('Completed','Pending','Failed') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `refund`
--

CREATE TABLE `refund` (
  `Refund_id` int(11) NOT NULL,
  `Payment_id` int(11) DEFAULT NULL,
  `Refund_amount` int(11) DEFAULT NULL,
  `Reason` varchar(255) DEFAULT NULL,
  `Refund_Method` enum('Cash on Delivery','Paypal') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `shipping`
--

CREATE TABLE `shipping` (
  `Ship_id` int(11) NOT NULL,
  `Ship_method` enum('National Shipping','Overseas Shipping') DEFAULT NULL,
  `Cost` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `size`
--

CREATE TABLE `size` (
  `Size_id` int(11) NOT NULL,
  `Size` enum('Small','Medium','Large','') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `style`
--

CREATE TABLE `style` (
  `Style_id` int(11) NOT NULL,
  `Style_name` enum('Impressionism','Realism','Surrealism','Analytical','Synthetic','Hermetic','Abstract','Realism','Cubist','Realism','Doodle','Caricature','Pop Art','Art Nouveau','Surrealism') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sub-category`
--

CREATE TABLE `sub-category` (
  `Subcategory_ID` int(11) NOT NULL,
  `Category_id` int(11) DEFAULT NULL,
  `Medium_id` int(11) DEFAULT NULL,
  `AuctionStatus_id` int(11) DEFAULT NULL,
  `Sub_stock` int(11) DEFAULT NULL,
  `Available_stock` int(11) DEFAULT NULL,
  `subcategory_daterelease` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `userauctionstats`
--

CREATE TABLE `userauctionstats` (
  `Stat_id` int(11) NOT NULL,
  `User_id` int(11) DEFAULT NULL,
  `Total_auctions` int(11) DEFAULT NULL,
  `Completed_Auctionorders` int(11) DEFAULT NULL,
  `Refunded_Auctionorders` int(11) DEFAULT NULL,
  `Pending_Auctionorders` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `User_id` int(11) NOT NULL,
  `Stat_id` int(11) DEFAULT NULL,
  `Bid_id` int(11) DEFAULT NULL,
  `Contact_id` int(11) DEFAULT NULL,
  `User_Statusid` int(11) DEFAULT NULL,
  `firstname` varchar(50) NOT NULL,
  `lastname` varchar(50) NOT NULL,
  `username` varchar(50) NOT NULL,
  `phonenumber` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `birthdate` date NOT NULL,
  `password` varchar(255) NOT NULL,
  `gender` enum('Male','Female','Others') NOT NULL,
  `fulladdress` varchar(255) NOT NULL,
  `city` varchar(255) NOT NULL,
  `postalcode` varchar(255) NOT NULL,
  `stateprovince` varchar(255) NOT NULL,
  `role` enum('Admin','Customer') DEFAULT NULL,
  `membersince` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp(),
  `lastlogin` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`User_id`, `Stat_id`, `Bid_id`, `Contact_id`, `User_Statusid`, `firstname`, `lastname`, `username`, `phonenumber`, `email`, `birthdate`, `password`, `gender`, `fulladdress`, `city`, `postalcode`, `stateprovince`, `role`, `membersince`, `lastlogin`) VALUES
(1, NULL, NULL, NULL, NULL, 'lukeq1', 'CABATINGAN', 'lukeee', '09923909343', 'cabatinganlukezichri@gmail.com', '2001-02-12', '$2y$10$ulQLYXPGj5gxuH7ihdHjSOxwyBzUUA4Pq2qjG0nNQJd1cX8u.QbZ.', 'Male', 'Zone 2 Jampason Jasaan Misamis Oriental', 'dwadawd', '9003', 'Philippines', NULL, NULL, NULL),
(2, NULL, NULL, NULL, NULL, 'Luke', 'cabatingan', 'cabz', '865865', 'zichri6767@gmail.com', '2004-02-12', '$2y$10$hjeEnswAvCttLEz9S1f17uvBCUD9z8PMXvpCPJcZpD.cXTytcZjj6', 'Male', 'Zone 2 Jampason Jasaan Misamis Oriental', 'dwadawd', '9003', 'Philippines', NULL, NULL, NULL),
(3, NULL, NULL, NULL, NULL, 'Mariche', 'Rosales', 'mitche', '09423634', 'mariche@gmail.com', '2005-02-02', '$2y$10$FPx.Umo2eDtxNZmSIWMlPumafCKsIeebtef5mmiKecX6q4X2aovEG', 'Female', 'Cabacungan', 'Jasaan', '9003', 'Philippines', NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `userstatus`
--

CREATE TABLE `userstatus` (
  `UserStatus_id` int(11) NOT NULL,
  `User_id` int(11) NOT NULL,
  `Previous_Status` enum('Suspended','Active') NOT NULL,
  `New_Status` enum('Suspended','Active') NOT NULL,
  `Reason` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `artwork`
--
ALTER TABLE `artwork`
  ADD PRIMARY KEY (`Artwork_id`),
  ADD KEY `Subcategory_id` (`Subcategory_id`),
  ADD KEY `AuctionStatus_id` (`AuctionStatus_id`),
  ADD KEY `Size_id` (`Size_id`),
  ADD KEY `Style_id` (`Style_id`),
  ADD KEY `Canvas_id` (`Canvas_id`),
  ADD KEY `Orientation_id` (`Orientation_id`),
  ADD KEY `Material_id` (`Material_id`);

--
-- Indexes for table `auction`
--
ALTER TABLE `auction`
  ADD PRIMARY KEY (`Auction_id`),
  ADD KEY `auction_ibfk_1` (`Ship_id`),
  ADD KEY `auction_ibfk_4` (`Artwork_id`),
  ADD KEY `auction_ibfk_2` (`Category_id`),
  ADD KEY `auction_ibfk_5` (`AuctionStatus_id`),
  ADD KEY `auction_ibfk_6` (`User_id`);

--
-- Indexes for table `auctionstatus`
--
ALTER TABLE `auctionstatus`
  ADD PRIMARY KEY (`Auctionstatus_id`),
  ADD KEY `auctionstatus_ibfk_1` (`Auction_id`);

--
-- Indexes for table `bid`
--
ALTER TABLE `bid`
  ADD PRIMARY KEY (`Bid_id`),
  ADD KEY `bid_ibfk_1` (`User_id`),
  ADD KEY `Auction_id` (`Auction_id`);

--
-- Indexes for table `canvas`
--
ALTER TABLE `canvas`
  ADD PRIMARY KEY (`Canva_id`);

--
-- Indexes for table `category`
--
ALTER TABLE `category`
  ADD PRIMARY KEY (`Category_id`),
  ADD KEY `subcategory_id` (`subcategory_id`),
  ADD KEY `Medium_id` (`Medium_id`);

--
-- Indexes for table `contactsubmission`
--
ALTER TABLE `contactsubmission`
  ADD PRIMARY KEY (`Contact_id`),
  ADD KEY `contactsubmission_ibfk_1` (`User_id`);

--
-- Indexes for table `material`
--
ALTER TABLE `material`
  ADD PRIMARY KEY (`Material_id`);

--
-- Indexes for table `medium`
--
ALTER TABLE `medium`
  ADD PRIMARY KEY (`medium_id`);

--
-- Indexes for table `orientation`
--
ALTER TABLE `orientation`
  ADD PRIMARY KEY (`Orientation_id`);

--
-- Indexes for table `payment`
--
ALTER TABLE `payment`
  ADD PRIMARY KEY (`Payment_id`),
  ADD KEY `payment_ibfk_1` (`User_id`),
  ADD KEY `payment_ibfk_2` (`Ship_id`),
  ADD KEY `payment_ibfk_3` (`Refund_id`),
  ADD KEY `payment_ibfk_4` (`Paystatus_id`),
  ADD KEY `Auction_id` (`Auction_id`);

--
-- Indexes for table `paymentstatus`
--
ALTER TABLE `paymentstatus`
  ADD PRIMARY KEY (`Paystatus_id`);

--
-- Indexes for table `refund`
--
ALTER TABLE `refund`
  ADD PRIMARY KEY (`Refund_id`),
  ADD KEY `refund_ibfk_1` (`Payment_id`);

--
-- Indexes for table `shipping`
--
ALTER TABLE `shipping`
  ADD PRIMARY KEY (`Ship_id`);

--
-- Indexes for table `size`
--
ALTER TABLE `size`
  ADD PRIMARY KEY (`Size_id`);

--
-- Indexes for table `style`
--
ALTER TABLE `style`
  ADD PRIMARY KEY (`Style_id`);

--
-- Indexes for table `sub-category`
--
ALTER TABLE `sub-category`
  ADD PRIMARY KEY (`Subcategory_ID`),
  ADD KEY `AuctionStatus_id` (`AuctionStatus_id`),
  ADD KEY `Category_id` (`Category_id`),
  ADD KEY `Medium_id` (`Medium_id`);

--
-- Indexes for table `userauctionstats`
--
ALTER TABLE `userauctionstats`
  ADD PRIMARY KEY (`Stat_id`),
  ADD KEY `userauctionstats_ibfk_1` (`User_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`User_id`),
  ADD KEY `users_ibfk_1` (`Stat_id`),
  ADD KEY `users_ibfk_2` (`Contact_id`),
  ADD KEY `users_ibfk_3` (`User_Statusid`);

--
-- Indexes for table `userstatus`
--
ALTER TABLE `userstatus`
  ADD PRIMARY KEY (`UserStatus_id`),
  ADD KEY `userstatus_ibfk_1` (`User_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `artwork`
--
ALTER TABLE `artwork`
  MODIFY `Artwork_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `auction`
--
ALTER TABLE `auction`
  MODIFY `Auction_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `auctionstatus`
--
ALTER TABLE `auctionstatus`
  MODIFY `Auctionstatus_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `bid`
--
ALTER TABLE `bid`
  MODIFY `Bid_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `canvas`
--
ALTER TABLE `canvas`
  MODIFY `Canva_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `category`
--
ALTER TABLE `category`
  MODIFY `Category_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `contactsubmission`
--
ALTER TABLE `contactsubmission`
  MODIFY `Contact_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `material`
--
ALTER TABLE `material`
  MODIFY `Material_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `medium`
--
ALTER TABLE `medium`
  MODIFY `medium_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `orientation`
--
ALTER TABLE `orientation`
  MODIFY `Orientation_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `payment`
--
ALTER TABLE `payment`
  MODIFY `Payment_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `paymentstatus`
--
ALTER TABLE `paymentstatus`
  MODIFY `Paystatus_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `refund`
--
ALTER TABLE `refund`
  MODIFY `Refund_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `shipping`
--
ALTER TABLE `shipping`
  MODIFY `Ship_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `size`
--
ALTER TABLE `size`
  MODIFY `Size_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `style`
--
ALTER TABLE `style`
  MODIFY `Style_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `sub-category`
--
ALTER TABLE `sub-category`
  MODIFY `Subcategory_ID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `userauctionstats`
--
ALTER TABLE `userauctionstats`
  MODIFY `Stat_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `User_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `userstatus`
--
ALTER TABLE `userstatus`
  MODIFY `UserStatus_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `artwork`
--
ALTER TABLE `artwork`
  ADD CONSTRAINT `artwork_ibfk_1` FOREIGN KEY (`Subcategory_id`) REFERENCES `sub-category` (`Subcategory_ID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `artwork_ibfk_2` FOREIGN KEY (`AuctionStatus_id`) REFERENCES `auctionstatus` (`Auctionstatus_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `artwork_ibfk_3` FOREIGN KEY (`Size_id`) REFERENCES `size` (`Size_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `artwork_ibfk_4` FOREIGN KEY (`Style_id`) REFERENCES `style` (`Style_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `artwork_ibfk_5` FOREIGN KEY (`Canvas_id`) REFERENCES `canvas` (`Canva_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `artwork_ibfk_6` FOREIGN KEY (`Orientation_id`) REFERENCES `orientation` (`Orientation_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `artwork_ibfk_7` FOREIGN KEY (`Material_id`) REFERENCES `material` (`Material_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `auction`
--
ALTER TABLE `auction`
  ADD CONSTRAINT `auction_ibfk_1` FOREIGN KEY (`Ship_id`) REFERENCES `shipping` (`Ship_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `auction_ibfk_2` FOREIGN KEY (`Category_id`) REFERENCES `category` (`Category_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `auction_ibfk_4` FOREIGN KEY (`Artwork_id`) REFERENCES `artwork` (`Artwork_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `auction_ibfk_5` FOREIGN KEY (`AuctionStatus_id`) REFERENCES `auctionstatus` (`Auctionstatus_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `auction_ibfk_6` FOREIGN KEY (`User_id`) REFERENCES `users` (`User_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `auction_ibfk_7` FOREIGN KEY (`Category_id`) REFERENCES `category` (`Category_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `auctionstatus`
--
ALTER TABLE `auctionstatus`
  ADD CONSTRAINT `auctionstatus_ibfk_1` FOREIGN KEY (`Auction_id`) REFERENCES `auction` (`Category_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `bid`
--
ALTER TABLE `bid`
  ADD CONSTRAINT `bid_ibfk_1` FOREIGN KEY (`User_id`) REFERENCES `users` (`User_id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `bid_ibfk_2` FOREIGN KEY (`Auction_id`) REFERENCES `auction` (`Auction_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `category`
--
ALTER TABLE `category`
  ADD CONSTRAINT `category_ibfk_1` FOREIGN KEY (`subcategory_id`) REFERENCES `sub-category` (`Subcategory_ID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `category_ibfk_2` FOREIGN KEY (`Medium_id`) REFERENCES `medium` (`medium_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `contactsubmission`
--
ALTER TABLE `contactsubmission`
  ADD CONSTRAINT `contactsubmission_ibfk_1` FOREIGN KEY (`User_id`) REFERENCES `users` (`User_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `payment`
--
ALTER TABLE `payment`
  ADD CONSTRAINT `payment_ibfk_1` FOREIGN KEY (`User_id`) REFERENCES `users` (`User_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `payment_ibfk_2` FOREIGN KEY (`Ship_id`) REFERENCES `shipping` (`Ship_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `payment_ibfk_3` FOREIGN KEY (`Refund_id`) REFERENCES `refund` (`Refund_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `payment_ibfk_4` FOREIGN KEY (`Paystatus_id`) REFERENCES `paymentstatus` (`Paystatus_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `payment_ibfk_5` FOREIGN KEY (`Auction_id`) REFERENCES `auction` (`Auction_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `refund`
--
ALTER TABLE `refund`
  ADD CONSTRAINT `refund_ibfk_1` FOREIGN KEY (`Payment_id`) REFERENCES `payment` (`Payment_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `sub-category`
--
ALTER TABLE `sub-category`
  ADD CONSTRAINT `sub-category_ibfk_1` FOREIGN KEY (`AuctionStatus_id`) REFERENCES `auctionstatus` (`Auctionstatus_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `sub-category_ibfk_2` FOREIGN KEY (`Category_id`) REFERENCES `category` (`Category_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `sub-category_ibfk_3` FOREIGN KEY (`Medium_id`) REFERENCES `medium` (`medium_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `userauctionstats`
--
ALTER TABLE `userauctionstats`
  ADD CONSTRAINT `userauctionstats_ibfk_1` FOREIGN KEY (`User_id`) REFERENCES `users` (`User_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`Stat_id`) REFERENCES `userauctionstats` (`Stat_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `users_ibfk_2` FOREIGN KEY (`Contact_id`) REFERENCES `contactsubmission` (`Contact_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `users_ibfk_3` FOREIGN KEY (`User_Statusid`) REFERENCES `userstatus` (`UserStatus_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `userstatus`
--
ALTER TABLE `userstatus`
  ADD CONSTRAINT `userstatus_ibfk_1` FOREIGN KEY (`User_id`) REFERENCES `users` (`User_id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
