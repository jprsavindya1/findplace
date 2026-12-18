-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: findplace
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `findplace`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `findplace` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `findplace`;

--
-- Table structure for table `amenities`
--

DROP TABLE IF EXISTS `amenities`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `amenities` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `amenities`
--

LOCK TABLES `amenities` WRITE;
/*!40000 ALTER TABLE `amenities` DISABLE KEYS */;
INSERT INTO `amenities` VALUES (1,'Free WiFi'),(2,'Parking'),(3,'Swimming Pool'),(4,'Air Conditioning'),(5,'Breakfast Included');
/*!40000 ALTER TABLE `amenities` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bookings`
--

DROP TABLE IF EXISTS `bookings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bookings` (
  `id` int NOT NULL AUTO_INCREMENT,
  `customer_id` int DEFAULT NULL,
  `owner_id` int DEFAULT NULL,
  `place_id` int DEFAULT NULL,
  `check_in` date DEFAULT NULL,
  `check_out` date DEFAULT NULL,
  `status` enum('PENDING','APPROVED','CONFIRMED','CANCELLED','REJECTED','COMPLETED') DEFAULT 'PENDING',
  `payment_status` enum('UNPAID','PAID') DEFAULT 'UNPAID',
  `payment_method` varchar(50) DEFAULT NULL,
  `transaction_id` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `total_price` decimal(10,2) DEFAULT '0.00',
  `room_id` int DEFAULT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `identity` varchar(100) DEFAULT NULL,
  `adults` int DEFAULT '1',
  `children` int DEFAULT '0',
  `num_rooms` int DEFAULT '1',
  PRIMARY KEY (`id`),
  KEY `customer_id` (`customer_id`),
  KEY `place_id` (`place_id`),
  KEY `fk_bookings_owner` (`owner_id`),
  CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`),
  CONSTRAINT `bookings_ibfk_2` FOREIGN KEY (`place_id`) REFERENCES `places` (`id`),
  CONSTRAINT `fk_bookings_owner` FOREIGN KEY (`owner_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=36 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bookings`
--

LOCK TABLES `bookings` WRITE;
/*!40000 ALTER TABLE `bookings` DISABLE KEYS */;
INSERT INTO `bookings` VALUES (1,6,4,13,'2026-03-17','2026-03-18','CONFIRMED','UNPAID',NULL,NULL,'2026-03-17 07:54:03',10000.00,2,'Rashini Jayasekara','','0701121123','123412312123',1,0,1),(2,6,4,13,'2026-03-18','2026-03-21','CONFIRMED','UNPAID',NULL,NULL,'2026-03-17 07:55:28',45000.00,1,'Rashi Jayasekara','','0701212231','123112312123',1,0,1),(3,6,4,13,'2026-03-19','2026-03-22','CONFIRMED','UNPAID',NULL,NULL,'2026-03-17 08:20:59',30000.00,2,'Rashi','','0907866890','000098778908',1,0,1),(4,6,4,13,'2026-04-20','2026-04-25','CONFIRMED','UNPAID',NULL,NULL,'2026-03-17 10:03:09',50000.00,2,'Rashi','','0771234567','123456789V',1,0,1),(5,6,4,13,'2026-03-17','2026-03-18','CONFIRMED','UNPAID',NULL,NULL,'2026-03-17 10:49:24',18000.00,5,'Rashini','','1234567905','123456789098',1,0,1),(6,6,4,13,'2026-03-23','2026-03-24','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-03-21 13:24:48',10000.00,2,'Rash ','','12375932039','098123456789',1,0,1),(7,6,4,13,'2026-03-25','2026-03-26','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-03-21 14:11:41',10000.00,2,'Rashi','','1230987234','123456789123',1,0,1),(8,6,4,10,'2026-03-21','2026-03-22','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-03-21 15:17:30',13000.00,10,'Rash','','1234567890','098712312345',1,0,1),(9,6,4,10,'2026-03-22','2026-03-23','CONFIRMED','PAID','CREDIT_CARD','TXN-IAHBWFCP4','2026-03-22 04:08:00',17000.00,9,'Rashi','','1234123456','123456789098',1,0,1),(10,6,4,13,'2026-04-04','2026-04-05','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-04 11:30:14',18000.00,5,'Rashini Savindya','','0716500000','123409823092',1,0,1),(11,6,4,13,'2026-04-09','2026-04-12','CONFIRMED','PAID','ONLINE',NULL,'2026-04-10 17:17:49',54000.00,5,'Rashi','','1234567890','123456789098',1,0,1),(12,6,4,13,'2026-04-12','2026-04-14','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-10 17:24:30',36000.00,5,'Rashi','','1234567890','098778909789',1,0,1),(13,6,4,13,'2026-04-15','2026-04-17','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-11 11:05:30',36000.00,5,'Rashi','','+94 11 111 1111','111111111111',1,0,1),(14,6,4,13,'2026-04-12','2026-04-16','CONFIRMED','PAID','CREDIT_CARD','TXN-9U3HB4SHG','2026-04-11 16:55:23',100000.00,3,'Rashi','','+94 12 233 3333','123456789098',4,2,1),(15,6,4,13,'2026-04-12','2026-04-15','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-11 16:56:18',195000.00,4,'Rashi','','+94 12 233 3333','123456789098',4,2,1),(16,6,4,13,'2026-04-16','2026-04-17','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-12 06:23:34',65000.00,4,'Rashi','','+94 64 564 5343','',1,0,1),(17,6,4,13,'2026-04-17','2026-04-18','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-12 07:41:50',150000.00,3,'Rashi','','+94 79 292 7396','123454312321',1,0,6),(18,6,4,13,'2026-04-19','2026-04-20','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-13 02:29:22',25000.00,3,'Rashi','','+94 23 223 4435','123456789098',3,3,1),(19,6,4,13,'2026-04-13','2026-04-15','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-13 03:07:07',66000.00,2,'Rashi','','+94 24 242 4214','123456789098',1,0,3),(20,6,4,13,'2026-04-18','2026-04-20','CONFIRMED','PAID','CREDIT_CARD','TXN-SF5E3RRZ5','2026-04-13 04:50:56',780000.00,4,'Rashi','','+94 44 565 7578','12345788888888',5,4,6),(21,6,4,13,'2026-04-16','2026-04-17','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-14 04:46:33',11000.00,2,'Rashi','','+94 78 616 2916','123456789098',2,0,1),(22,6,4,13,'2026-04-20','2026-04-22','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-20 08:03:57',36000.00,5,'Rashi','','+94 86 875 7645','234543223213',3,0,1),(23,6,4,13,'2026-04-23','2026-04-24','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-20 08:06:26',18000.00,5,'Rashi','','+94 86 875 7454','6564534534323',3,0,1),(24,6,4,13,'2026-04-25','2026-04-26','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-20 08:07:56',18000.00,5,'Rashi','','+94 87 576 5453','123456789098',3,0,1),(25,6,4,13,'2026-04-26','2026-04-27','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-20 08:12:32',11000.00,2,'Rashi','','+94 75 765 6454','65566555556656',2,0,1),(26,6,4,13,'2026-04-21','2026-04-22','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-20 08:20:24',25000.00,3,'Rashi','','+94 23 232 3222','78909878678',3,3,1),(27,6,4,13,'2026-04-28','2026-04-29','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-20 08:27:48',11000.00,2,'Rashi','','+94 53 763 5176','123412312123',2,0,1),(28,6,4,13,'2026-04-27','2026-04-28','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-20 08:33:19',18000.00,5,'Rashi','','+94 76 755 6657','123456789098',2,1,1),(29,6,4,14,'2026-04-20','2026-04-21','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-20 08:37:02',11000.00,6,'Rashi','','+94 75 667 5545','98875754454',2,0,1),(30,6,4,14,'2026-04-22','2026-04-23','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-20 08:43:51',11000.00,6,'Rashi','','+94 87 687 6868','123456789098',1,0,1),(31,6,4,13,'2026-04-30','2026-05-01','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-04-21 05:43:28',11000.00,2,'Rashi','','+94 76 879 8979','123456789876',2,0,1),(32,6,4,13,'2026-05-10','2026-05-12','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-05-10 07:32:58',22000.00,2,'Rashi','','+94 76 543 2211','123456789098',2,0,1),(33,6,4,13,'2026-05-13','2026-05-14','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-05-13 04:24:54',11000.00,2,'Rashi','','+94 12 345 5555','123456789098',1,0,1),(34,6,4,13,'2026-05-20','2026-05-21','CONFIRMED','UNPAID','CASH_AT_HOTEL',NULL,'2026-05-20 09:23:24',11000.00,2,'Rashi','','+94 62 587 4982','1752387316489129812',1,0,1),(35,6,4,13,'2026-07-23','2026-07-25','CONFIRMED','PAID','CREDIT_CARD','TXN-5VNBTAPLY','2026-07-23 11:38:47',22000.00,2,'Rashi','','+94 71 288 2888','200277811233',2,0,1);
/*!40000 ALTER TABLE `bookings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `dining_reservations`
--

DROP TABLE IF EXISTS `dining_reservations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `dining_reservations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `customer_id` int DEFAULT NULL,
  `owner_id` int DEFAULT NULL,
  `place_id` int DEFAULT NULL,
  `table_id` int DEFAULT NULL,
  `reservation_date` date DEFAULT NULL,
  `reservation_time` varchar(50) DEFAULT NULL,
  `party_size` int DEFAULT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `special_requests` text,
  `status` enum('PENDING','CONFIRMED','CANCELLED','COMPLETED') DEFAULT 'PENDING',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `dining_reservations`
--

LOCK TABLES `dining_reservations` WRITE;
/*!40000 ALTER TABLE `dining_reservations` DISABLE KEYS */;
INSERT INTO `dining_reservations` VALUES (1,6,13,24,NULL,'2026-04-09','14:00',2,'Rashi','rashijayasekarajp@gmail.com','','','PENDING','2026-04-09 07:42:30'),(2,6,13,24,NULL,'2026-04-09','14:14',2,'Rashi','rashijayasekarajp@gmail.com','','','PENDING','2026-04-09 07:43:34');
/*!40000 ALTER TABLE `dining_reservations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `favorites`
--

DROP TABLE IF EXISTS `favorites`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `favorites` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `place_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_favorite` (`user_id`,`place_id`),
  KEY `place_id` (`place_id`),
  CONSTRAINT `favorites_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `favorites_ibfk_2` FOREIGN KEY (`place_id`) REFERENCES `places` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `favorites`
--

LOCK TABLES `favorites` WRITE;
/*!40000 ALTER TABLE `favorites` DISABLE KEYS */;
INSERT INTO `favorites` VALUES (1,4,1,'2026-03-17 05:24:06'),(8,6,24,'2026-04-09 04:20:32'),(9,9,13,'2026-05-14 14:00:38'),(10,6,13,'2026-05-17 06:26:30');
/*!40000 ALTER TABLE `favorites` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `itineraries`
--

DROP TABLE IF EXISTS `itineraries`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `itineraries` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `title` varchar(255) NOT NULL,
  `data` longtext NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `itineraries`
--

LOCK TABLES `itineraries` WRITE;
/*!40000 ALTER TABLE `itineraries` DISABLE KEYS */;
INSERT INTO `itineraries` VALUES (7,6,'Colombo to Galle Coastal Solo Escape','{\"tripTitle\":\"Colombo to Galle Coastal Solo Escape\",\"baseDate\":\"2026-07-23\",\"totalDistanceKm\":128,\"dailyPlans\":[{\"dayNumber\":1,\"timeline\":[{\"id\":1,\"time\":\"06:50 AM\",\"title\":\"Colombo Fort Railway Station\",\"description\":\"Board the famous coastal express train to Galle. Enjoy scenic ocean views along the southern rail line as you travel solo down the coast.\",\"category\":\"landmark\",\"lat\":6.9338,\"lng\":79.85,\"price\":\"Rs. 500\",\"rating\":4.4,\"imageUrl\":\"https://images.unsplash.com/photo-1469440832326-191163562a3d?q=80&w=600&auto=format&fit=crop\"},{\"id\":2,\"time\":\"09:45 AM\",\"title\":\"Hikkaduwa Beach\",\"description\":\"Hop off briefly or stop by Hikkaduwa for a relaxing seaside stroll and a fresh King Coconut by the ocean before continuing to Galle.\",\"category\":\"beach\",\"lat\":6.1391,\"lng\":80.1012,\"price\":\"Rs. 300\",\"rating\":4.5,\"imageUrl\":\"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop\"},{\"id\":3,\"time\":\"12:30 PM\",\"title\":\"Lucky Fort Restaurant\",\"description\":\"Enjoy a traditional home-cooked Sri Lankan feast featuring 10 distinct local curries, ideal for solo diners seeking authentic budget flavors inside Galle Fort.\",\"category\":\"food\",\"lat\":6.0268,\"lng\":80.2173,\"price\":\"Rs. 2200\",\"rating\":4.7,\"imageUrl\":\"https://images.unsplash.com/photo-1583083527882-4bee9aba2eea?q=80&w=600&auto=format&fit=crop\"},{\"id\":4,\"time\":\"03:00 PM\",\"title\":\"Galle Lighthouse & Ramparts\",\"description\":\"Take a self-guided, peaceful walk along the UNESCO World Heritage Galle Fort walls, passing colonial Dutch architecture and the iconic white lighthouse.\",\"category\":\"landmark\",\"lat\":6.0245,\"lng\":80.2181,\"price\":\"Rs. 0\",\"rating\":4.8,\"imageUrl\":\"https://images.unsplash.com/photo-1469440832326-191163562a3d?q=80&w=600&auto=format&fit=crop\"},{\"id\":5,\"time\":\"06:15 PM\",\"title\":\"Flag Rock Bastion\",\"description\":\"Watch a spectacular Indian Ocean sunset from the southern tip of Galle Fort ramparts, wrapped up by 20:00 to conclude your day trip.\",\"category\":\"beach\",\"lat\":6.0249,\"lng\":80.2163,\"price\":\"Rs. 0\",\"rating\":4.7,\"imageUrl\":\"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop\"}]}]}','2026-07-23 11:41:25');
/*!40000 ALTER TABLE `itineraries` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `menu`
--

DROP TABLE IF EXISTS `menu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `menu` (
  `id` int NOT NULL AUTO_INCREMENT,
  `place_id` int NOT NULL,
  `name` varchar(150) NOT NULL,
  `description` text,
  `price` decimal(10,2) NOT NULL,
  `category` varchar(100) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `category_id` int DEFAULT NULL,
  `is_popular` tinyint(1) DEFAULT '0',
  `is_veg` tinyint(1) DEFAULT '0',
  `is_special` tinyint(1) DEFAULT '0',
  `spicy_level` varchar(50) DEFAULT 'None',
  `contains_alcohol` tinyint(1) DEFAULT '0',
  `chefs_recommendation` tinyint(1) DEFAULT '0',
  `prep_time` varchar(50) DEFAULT '',
  `is_available` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`id`),
  KEY `place_id` (`place_id`),
  CONSTRAINT `menu_ibfk_1` FOREIGN KEY (`place_id`) REFERENCES `places` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=77 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `menu`
--

LOCK TABLES `menu` WRITE;
/*!40000 ALTER TABLE `menu` DISABLE KEYS */;
INSERT INTO `menu` VALUES (3,13,'Vegetable Rice and Curry','\"Savor the authentic taste of Sri Lanka with our Traditional Vegetable Rice and Curry. This wholesome meal features fluffy white rice served with a variety of five locally sourced, seasonal vegetable curries, slow-cooked with aromatic spices and coconut milk for a rich, flavorful experience.\"',500.00,'Breakfast','1773132221774-690899909.jpg','2026-03-10 08:43:41',1,0,0,0,'None',0,0,'',1),(6,13,'Chicken Rice and Curry','\"Experience the ultimate Sri Lankan comfort food. Our Chicken Rice and Curry features tender, slow-cooked spicy chicken curry served with fragrant steamed rice and a variety of freshly made vegetable sides. Perfectly balanced with traditional spices for a hearty and satisfying meal.\"',650.00,'Breakfast','1773132659849-576581262.jpeg','2026-03-10 08:50:59',1,0,0,0,'None',0,0,'',1),(7,13,'String Hoppers with Curry','\"A beloved Sri Lankan breakfast staple. Our String Hoppers are freshly steamed rice flour noodles served with a creamy Coconut Milk Gravy (Kiri Hodi) and a spicy Pol Sambol. A light yet incredibly flavourful meal that perfectly starts your day.\"',500.00,'Breakfast','1773132850870-316714979.jpeg','2026-03-10 08:54:10',1,0,0,0,'None',0,0,'',1),(9,13,'Coconut Roti','\"A delightful and flavorful local dish, perfect to start your day.\"',200.00,'Breakfast','1773396890219-673527967.webp','2026-03-13 10:14:50',1,0,0,0,'None',0,0,'',1),(10,13,'Vegetable Rice and Curry','\"A nutritious and authentic plate of fluffy basmati rice served with a variety of seasonal vegetable curries, bursting with traditional Sri Lankan Flavors.\"',500.00,'Lunch','1773409310862-989163230.jpg','2026-03-13 13:41:50',2,0,0,0,'None',0,0,'',1),(11,13,'Chicken Rice and Curry','\"A satisfying Sri Lankan lunch featuring aromatic rice served with a spicy, tender chicken curry and a variety of flavourful side dishes.\"',650.00,'Lunch','1773409517692-212595749.webp','2026-03-13 13:45:17',2,0,0,0,'None',0,0,'',1),(12,13,'Yellow Rice','\"Fragrant basmati rice cooked with turmeric and coconut milk, served with rich curries and traditional accompaniments like brinjal moju and pickles.\"',700.00,'Lunch','1773410093477-668362185.jpg','2026-03-13 13:54:53',2,0,0,0,'None',0,0,'',1),(13,13,'Mixed Fried Rice','\"A delicious blend of wok-fried rice tossed with fresh vegetables, eggs, tender chicken, and seafood, perfectly seasoned for a rich taste.\"',850.00,'Lunch','1773413278185-707658717.webp','2026-03-13 14:47:58',2,0,0,0,'None',0,0,'',1),(14,13,'Mixed Fried Rice','\"A delicious blend of wok-fried rice tossed with fresh vegetables, eggs, tender chicken, and seafood, perfectly seasoned for a rich taste.\"',850.00,'Dinner','1773413374879-306977574.webp','2026-03-13 14:48:48',3,0,0,0,'None',0,0,'',1),(16,13,'Vegetable Rice and Curry','\"A nutritious and authentic plate of fluffy basmati rice served with a variety of seasonal vegetable curries, bursting with traditional Sri Lankan Flavors.\"',500.00,'Dinner','1773413474022-57030554.jpg','2026-03-13 14:51:14',3,0,0,0,'None',0,0,'',1),(17,13,'Chicken Kottu Roti','\"A signature Sri Lankan street food favorite! Finely chopped paratha stir-fried with fresh vegetables, eggs, aromatic spices, and your choice of meat for a Savory, flavourful experience.\"',1200.00,'Dinner','1773414030375-892432611.webp','2026-03-13 15:00:30',3,0,0,0,'None',0,0,'',1),(18,13,'Paratha','\"Deliciously flaky and buttery flatbread, golden-brown and crispy on the outside while remaining soft on the inside. Perfectly paired with a spicy meat curry or dhal.\"',100.00,'Dinner','1773414365381-27276694.jpeg','2026-03-13 15:06:05',3,0,0,0,'None',0,0,'',1),(20,13,'Watermelon Juice','\"Naturally sweet and hydrating fresh watermelon juice, perfect for cooling down on a sunny day.\"',500.00,'Drinks','1773414904519-849029447.jpg','2026-03-13 15:15:04',4,0,0,0,'None',0,0,'',1),(21,13,'Sri Lankan Milk Tea','\"The classic island favourite—strong Ceylon black tea brewed with creamy milk and a touch of sugar.\"',200.00,'Drinks','1773415020808-638413661.jpg','2026-03-13 15:17:00',4,0,0,0,'None',0,0,'',1),(24,13,'Chocolate Biscuit Pudding','\"A beloved island favorite featuring layers of milk-soaked biscuits and rich chocolate ganache, often topped with toasted cashews.\"',850.00,'Desserts','1773415658370-688386043.jpg','2026-03-13 15:27:38',5,0,0,0,'None',0,0,'',1),(25,13,'Caramel Pudding','\"A smooth, silky steamed custard topped with a layer of delicious golden caramel syrup.\"',400.00,'Desserts','1773415755541-341722594.jpg','2026-03-13 15:29:15',5,0,0,0,'None',0,0,'',1),(26,13,'Watalappan','\"A rich and creamy traditional spiced custard made with kithul jaggery, coconut milk, and aromatic spices like cardamom.\"',300.00,'Desserts','1773415797152-265475758.webp','2026-03-13 15:29:57',5,0,0,0,'None',0,0,'',1),(28,13,'Chocolate Milkshake','\"A rich and creamy indulgence made with premium chocolate, chilled milk, and a touch of sweetness, blended to perfection for the ultimate treat.\"',450.00,'Desserts','1773416087341-140663917.jpg','2026-03-13 15:34:47',5,0,0,0,'None',0,0,'',1),(61,24,'Hot Ceylon Tea','Premium high-grown Ceylon tea brewed to perfection for a soothing experience.',250.00,'Beverages','1775886757404-104025569.jpeg','2026-04-11 04:57:50',NULL,0,0,0,'None',0,0,'05-07 mins',1),(62,24,'The Golden Mocktail','Our signature non-alcoholic blend of tropical juices and a hint of mint.',650.00,'Beverages','1775886544409-757069711.jpeg','2026-04-11 04:57:50',NULL,0,0,0,'None',0,0,'10-12 mins',1),(63,24,'Iced Coffee with Ice Cream','Rich cold brew coffee served with a scoop of creamy vanilla ice cream on top.',650.00,'Beverages','1775886469466-389428855.jpeg','2026-04-11 04:57:50',NULL,0,0,0,'None',0,0,'08-10 mins',1),(64,24,'Crispy Golden Prawns','Deep-fried succulent prawns coated in a secret golden batter, served with a zesty dipping sauce.',1200.00,'Appetizers','1775885440026-959640451.png','2026-04-11 05:30:40',NULL,0,0,0,'Mild',0,0,'15-20 mins	',1),(65,24,'Garlic Butter Mushrooms','Fresh button mushrooms sautéed in a rich garlic butter sauce with a hint of parsley.',950.00,'Appetizers','1775885525072-86854873.jpeg','2026-04-11 05:32:05',NULL,0,0,0,'Mild',0,0,'10-15 mins',1),(66,24,'Classic Chicken Wings','Juicy chicken wings glazed with a choice of spicy or BBQ sauce, grilled to perfection.',1100.00,'Appetizers','1775885611691-330493535.jpeg','2026-04-11 05:33:31',NULL,0,0,0,'Medium',0,0,'20-25 mins',1),(67,24,'Vegetable Spring Rolls','Crispy pastry rolls filled with a seasoned mix of fresh garden vegetables.',800.00,'Appetizers','1775885737873-929287754.jpeg','2026-04-11 05:35:06',NULL,0,0,0,'Mild',0,0,'12-15 mins',1),(68,24,'Signature Seafood Rice','Premium basmati rice tossed with fresh prawns, cuttlefish, and fish, seasoned with signature spices.',2200.00,'Main Course','1775886235680-646704501.jpeg','2026-04-11 05:38:33',NULL,0,0,0,'Medium',0,0,'25-30 mins',1),(69,24,'Creamy Pasta Carbonara','Al dente pasta smothered in a rich, creamy sauce with parmesan cheese and crispy bits.',1600.00,'Main Course','1775886203507-767274796.jpeg','2026-04-11 05:41:30',NULL,0,0,0,'Medium',0,0,'20-30 mins',1),(70,24,'Beef Steak with Veggies','Premium beef steak grilled to your liking, served with sautéed seasonal vegetables and mash.',2600.00,'Main Course','1775887100809-753021134.jpeg','2026-04-11 05:55:19',NULL,0,0,0,'Medium',0,0,'30-40 mins',1),(71,24,'Mixed Grill Platter','A grand selection of grilled meats including chicken, beef, and prawns with assorted sides.',3000.00,'Main Course','1775887185670-786499509.jpeg','2026-04-11 05:56:03',NULL,0,0,0,'Medium',0,0,'40-45 mins',1),(72,25,'Avocado Toast','Smashed avocado, poached egg, and chili flakes on toasted sourdough.',1150.00,'Snacks','1776872972471-4951987.png','2026-04-22 09:09:43',NULL,0,1,0,'Mild',0,0,'10-15 mins',1),(73,25,'Espresso','Rich and bold single shot of premium coffee.',350.00,'Beverages','1776872671003-738825873.png','2026-04-22 09:30:28',NULL,0,0,0,'None',0,0,'3-5 mins',1),(74,25,'Chicken Club Sandwich','Grilled chicken, bacon, lettuce, tomato, and creamy mayo served with fries.',1050.00,'Main Course','1776873182399-440089370.png','2026-04-22 15:27:22',NULL,0,0,0,'None',0,0,'15-20 mins',1),(75,25,'Penne Arrabbiata','Spicy tomato sauce with garlic, olive oil, and parmesan.',1150.00,'Main Course','1776873601013-902990054.png','2026-04-22 15:28:02',NULL,0,0,0,'Medium',0,0,'15-20 mins',1),(76,25,'New York Cheesecake','Classic creamy cheesecake topped with rich blueberry compote.',650.00,'Desserts','1776873807630-979998043.png','2026-04-22 15:28:44',NULL,0,0,0,'None',0,0,'Ready to serve',1);
/*!40000 ALTER TABLE `menu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `menu_categories`
--

DROP TABLE IF EXISTS `menu_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `menu_categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `place_id` int NOT NULL,
  `name` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `place_id` (`place_id`),
  CONSTRAINT `menu_categories_ibfk_1` FOREIGN KEY (`place_id`) REFERENCES `places` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `menu_categories`
--

LOCK TABLES `menu_categories` WRITE;
/*!40000 ALTER TABLE `menu_categories` DISABLE KEYS */;
INSERT INTO `menu_categories` VALUES (1,13,'Breakfast','2026-04-08 08:13:30'),(2,13,'Lunch','2026-04-08 08:13:30'),(3,13,'Dinner','2026-04-08 08:13:30'),(4,13,'Drinks','2026-04-08 08:13:30'),(5,13,'Desserts','2026-04-08 08:13:30');
/*!40000 ALTER TABLE `menu_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `place_amenities`
--

DROP TABLE IF EXISTS `place_amenities`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `place_amenities` (
  `id` int NOT NULL AUTO_INCREMENT,
  `place_id` int DEFAULT NULL,
  `amenity_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `place_id` (`place_id`),
  KEY `amenity_id` (`amenity_id`),
  CONSTRAINT `place_amenities_ibfk_1` FOREIGN KEY (`place_id`) REFERENCES `places` (`id`) ON DELETE CASCADE,
  CONSTRAINT `place_amenities_ibfk_2` FOREIGN KEY (`amenity_id`) REFERENCES `amenities` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=91 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `place_amenities`
--

LOCK TABLES `place_amenities` WRITE;
/*!40000 ALTER TABLE `place_amenities` DISABLE KEYS */;
INSERT INTO `place_amenities` VALUES (35,2,4),(45,16,1),(46,16,3),(47,16,2),(48,19,3),(49,19,4),(50,19,5),(51,10,2),(52,10,1),(56,20,1),(57,20,2),(58,20,3);
/*!40000 ALTER TABLE `place_amenities` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `place_gallery`
--

DROP TABLE IF EXISTS `place_gallery`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `place_gallery` (
  `id` int NOT NULL AUTO_INCREMENT,
  `place_id` int NOT NULL,
  `image_path` varchar(255) NOT NULL,
  `sort_order` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `place_id` (`place_id`),
  CONSTRAINT `place_gallery_ibfk_1` FOREIGN KEY (`place_id`) REFERENCES `places` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=71 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `place_gallery`
--

LOCK TABLES `place_gallery` WRITE;
/*!40000 ALTER TABLE `place_gallery` DISABLE KEYS */;
INSERT INTO `place_gallery` VALUES (30,13,'place-13-1775846319060.png',0,'2026-04-10 18:38:39'),(31,13,'place-13-1775847565147.png',0,'2026-04-10 18:59:25'),(35,13,'place-13-1775847729684.png',0,'2026-04-10 19:02:09'),(36,13,'place-13-1775847772411.png',0,'2026-04-10 19:02:52'),(44,24,'place-24-1775913054101.png',0,'2026-04-11 13:10:54'),(45,24,'place-24-1775913054202.png',0,'2026-04-11 13:10:54'),(46,24,'place-24-1775913054220.png',0,'2026-04-11 13:10:54'),(47,24,'place-24-1775913054262.png',0,'2026-04-11 13:10:54'),(66,25,'place-25-1776764880747.png',0,'2026-04-21 09:48:01'),(67,25,'place-25-1776764880812.png',0,'2026-04-21 09:48:01'),(68,25,'place-25-1776764880904.png',0,'2026-04-21 09:48:01'),(69,25,'place-25-1776764880970.png',0,'2026-04-21 09:48:01');
/*!40000 ALTER TABLE `place_gallery` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `place_images`
--

DROP TABLE IF EXISTS `place_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `place_images` (
  `id` int NOT NULL AUTO_INCREMENT,
  `place_id` int NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `place_id` (`place_id`),
  CONSTRAINT `place_images_ibfk_1` FOREIGN KEY (`place_id`) REFERENCES `places` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `place_images`
--

LOCK TABLES `place_images` WRITE;
/*!40000 ALTER TABLE `place_images` DISABLE KEYS */;
/*!40000 ALTER TABLE `place_images` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `places`
--

DROP TABLE IF EXISTS `places`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `places` (
  `id` int NOT NULL AUTO_INCREMENT,
  `owner_id` int DEFAULT NULL,
  `type` enum('stay','dine') DEFAULT 'stay',
  `name` varchar(150) DEFAULT NULL,
  `location` varchar(150) DEFAULT NULL,
  `price` decimal(10,2) DEFAULT NULL,
  `category` varchar(50) DEFAULT NULL,
  `status` enum('pending','approved') DEFAULT 'pending',
  `image` varchar(255) DEFAULT NULL,
  `province` varchar(50) DEFAULT NULL,
  `district` varchar(50) DEFAULT NULL,
  `area` varchar(50) DEFAULT NULL,
  `keywords` text,
  `description` text,
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  `whatsapp` varchar(20) DEFAULT NULL,
  `stars` int DEFAULT '0',
  `wifi` tinyint(1) DEFAULT '0',
  `ac` tinyint(1) DEFAULT '0',
  `pool` tinyint(1) DEFAULT '0',
  `parking` tinyint(1) DEFAULT '0',
  `breakfast` tinyint(1) DEFAULT '0',
  `check_in` varchar(100) DEFAULT '2:00 PM',
  `check_out` varchar(100) DEFAULT '11:00 AM',
  `pets_allowed` tinyint(1) DEFAULT '0',
  `smoking_allowed` tinyint(1) DEFAULT '0',
  `extra_rules` text,
  `ambience` text,
  `featured_dishes` text,
  `cuisine_type` varchar(50) DEFAULT NULL,
  `opening_time` varchar(20) DEFAULT NULL,
  `closing_time` varchar(20) DEFAULT NULL,
  `price_range` varchar(5) DEFAULT NULL,
  `table_capacity` int DEFAULT NULL,
  `opening_hours` varchar(100) DEFAULT NULL,
  `closing_hours` varchar(100) DEFAULT NULL,
  `menu_pdf` varchar(255) DEFAULT NULL,
  `floor_plan_image` varchar(255) DEFAULT NULL,
  `table_booking_mode` enum('list','map') DEFAULT 'list',
  PRIMARY KEY (`id`),
  KEY `owner_id` (`owner_id`),
  CONSTRAINT `places_ibfk_1` FOREIGN KEY (`owner_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `places`
--

LOCK TABLES `places` WRITE;
/*!40000 ALTER TABLE `places` DISABLE KEYS */;
INSERT INTO `places` VALUES (1,4,'stay','The Garden of Eat’n','Colombo',35000.00,'Resort','approved','place-1-1767335523064.jpg','Western','Colombo','Maharagama','eco,nature,relax','Beautiful villa with swimming pool, mountain view and peaceful environment. Perfect for relaxing holidays.',NULL,NULL,NULL,0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(2,4,'stay','City Student Room','Nugegoda',18000.00,'Boarding House','approved','place-9-city-student-room.jpg','Western','Colombo','Nugegoda','student,wifi,near university','',6.83920000,79.86470000,'',0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(3,4,'stay','Kandy Hill Villa','Peradeniya',45000.00,'Villa','approved','place-8-kandy-villa.jpg','Central','Kandy','Peradeniya','villa,nature,quiet,family',NULL,NULL,NULL,NULL,5,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(4,4,'stay','Matara Boarding House','Kamburupitiya',2000.00,'Boarding House','approved','place-7-matara-boarding.jpg','Southern','Matara','Kamburupitiya','student,parking,furnished',NULL,6.03290000,80.21680000,'+940 1190111',0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(5,4,'stay','Jaffna City Hotel','Nallur',35000.00,'Hotel','approved','place-6-jaffna-hotel.jpg','Northern','Jaffna','Nallur','hotel,ac,city center',NULL,NULL,NULL,NULL,4,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(6,4,'stay','Nilaveli Beach Cabana','Nilaveli',28000.00,'Cabana','approved','place-5-nilaveli-cabana.jpg','Eastern','Trincomalee','Nilaveli','beach,sea view,relax',NULL,NULL,NULL,NULL,0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(7,4,'stay',' Family Resort','Wariyapola',23000.00,'Resort','approved','place-4-wariyapola-restaurant.jpg','North Western','Kurunegala','Wariyapola','family,parking,traditional',NULL,NULL,NULL,NULL,3,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(8,4,'stay','Mihintale Student Room','Mihintale',12000.00,'Room','approved','place-3-mihintale-room.jpg','North Central','Anuradhapura','Mihintale','student,near temple,quiet',NULL,NULL,NULL,NULL,0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(9,4,'stay','Bandarawela Mountain Villa','Bandarawela',40000.00,'Villa','approved','place-2-bandarawela-villa.jpg','Uva','Badulla','Bandarawela','mountain view,cool climate',NULL,NULL,NULL,NULL,0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(10,4,'stay',' Eco Hotel','Balangoda',20000.00,'Hotel','approved','place-1-balangoda-eco-hotel.jpg','Sabaragamuwa','Ratnapura','Balangoda','eco,nature,relax','න්ස්ම්',6.03290000,80.21680000,'94771190111',2,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(13,4,'stay','Rose Villa','145 Dikwella , Matara',25000.00,'Villa','approved','place-13-1775846319016.png','Southern','Matara','Dikwella','Villa in Galle, Unawatuna Beach Stay, Private Luxury Villa, Galle Fort Near Hotels, Southern Province Stays, Swimming Pool Villa, Affordable Luxury, Coastal Escape, Rose Villa Unawatuna','\"Escape to Rose Villa, a stunning private sanctuary located in the heart of the Southern coast. Perfectly situated between the historic Galle Fort and the sun-kissed beaches of Unawatuna, our villa offers a serene blend of modern comfort and coastal charm. Relax by our sparkling swimming pool, enjoy high-speed free WiFi, and benefit from secure on-site parking. Whether you are seeking a romantic getaway or a family vacation, Rose Villa provides the ultimate home-away-from-home experience.\"',5.96670000,80.70000000,'+940 1190111',1,0,0,0,0,0,'2:00 PM','11:00 AM',1,0,'Quiet Hours: Please keep noise to a minimum between 10:00 PM and 7:00 AM to respect the tranquility of the neighborhood.\n\nExternal Guests: Only registered guests are allowed on the property overnight. Please inform us in advance if you wish to invite visitors during the day.\n\nPool Safety: Please use the swimming pool at your own risk. Children must be supervised by an adult at all times near the pool area.\n\nEco-Friendly Stay: To help us stay green, please turn off air conditioners, lights, and fans when leaving the rooms or the villa.\n\nKitchen Use: If you use the kitchen, please keep it clean and dispose of food waste in the bins provided.\n\nIllegal Activities: Any form of illegal activity is strictly prohibited on the premises.',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'menu-pdf-13-1775906798937.pdf',NULL,'list'),(14,4,'stay','Delly Villa','Matara',20000.00,'Villa','approved','place-14-1772100166120.jpg','Southern','Matara','Mirissa','family,parking,traditional',NULL,NULL,NULL,NULL,0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(16,10,'stay','The Shade','Polhena',10000.00,'Hotel','approved','place-16-1775032272800.webp','Southern','Matara','Polhena','student,parking,furnished','\"Welcome to The Shade, your tranquil escape nestled in the heart of Maharagama, Colombo. Designed for both relaxation and convenience, our hotel offers a peaceful environment away from the city noise. Enjoy a refreshing dip in our crystal-clear swimming pool, stay connected with high-speed free WiFi, and rest easy with our secure on-site parking. Whether you are visiting for business or leisure, The Shade provides the perfect blend of comfort and hospitality.\"',5.93630000,80.52630000,'+940 1190134',0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(17,4,'stay','Desy Liy','Dikwella , Matara',10000.00,'Villa','approved','place-17-1775031796057.avif','Southern','Matara','Dikwella','student,parking,furnished',NULL,5.97686170,80.69863170,'092 12345623',0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(18,4,'stay','Green D','Matara , Weligama',7500.00,'Cabana','approved','place-18-1775031286633.jpg','Southern','Matara','Weligama','student,parking,furnished','nice',5.97370000,80.42940000,'+940 1190111',0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(19,4,'stay','Suny Brew','Dehiwala, Colombo',10000.00,'Hotel','approved','place-19-1775048818136.webp','Western','Colombo','Dehiwala','student,parking,furnished',NULL,6.84870000,79.86770000,'+940 11901145',0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(20,4,'stay','Bentota Sun Resort','123 Galle Rd, Bentota',15000.00,'Resort','pending','place-new-1775299399259.avif','Southern','Galle','Bentota',NULL,'Experience luxury at Bentota Sun Resort. A beautiful beach resort with stunning views.',NULL,NULL,NULL,5,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(21,4,'stay','Rewy Se','123 Galle Rd, Matara',12000.00,'Resort','pending','place-new-1775299878860.jpg','Southern','Matara','Bentota',NULL,'Experience luxury at Bentota Sun Resort. A beautiful beach resort with stunning views.',NULL,NULL,NULL,0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'list'),(24,13,'dine','The Golden Spoon ','22, Galle Road, Matara',0.00,'Family Restaurant','approved','place-24-1775911857256.png','Southern','Matara',NULL,NULL,NULL,NULL,NULL,'+94 29 293 9339',0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,'Sri Lankan',NULL,NULL,NULL,15,'09:00','23:00','menu-pdf-24-1775740819075.pdf','place-24-1776603087999.png','map'),(25,13,'dine','The Daily Grind','21 Galle Road, Matara',0.00,'Cafe','approved','place-new-1776760795754.png','Southern','Matara',NULL,NULL,NULL,NULL,NULL,'+94 11 838 3838',0,0,0,0,0,0,'2:00 PM','11:00 AM',0,0,NULL,NULL,NULL,'Sri Lankan',NULL,NULL,NULL,10,'10:00','23:00','menu-pdf-25-1776767648934.pdf',NULL,'list');
/*!40000 ALTER TABLE `places` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reservation_tables`
--

DROP TABLE IF EXISTS `reservation_tables`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reservation_tables` (
  `reservation_id` int NOT NULL,
  `table_id` int NOT NULL,
  PRIMARY KEY (`reservation_id`,`table_id`),
  KEY `table_id` (`table_id`),
  CONSTRAINT `reservation_tables_ibfk_1` FOREIGN KEY (`reservation_id`) REFERENCES `reservations` (`id`) ON DELETE CASCADE,
  CONSTRAINT `reservation_tables_ibfk_2` FOREIGN KEY (`table_id`) REFERENCES `restaurant_tables` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reservation_tables`
--

LOCK TABLES `reservation_tables` WRITE;
/*!40000 ALTER TABLE `reservation_tables` DISABLE KEYS */;
INSERT INTO `reservation_tables` VALUES (47,42),(49,45),(50,45),(52,46),(55,48),(45,49),(46,50),(51,60),(54,60),(53,66);
/*!40000 ALTER TABLE `reservation_tables` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reservations`
--

DROP TABLE IF EXISTS `reservations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reservations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `place_id` int NOT NULL,
  `user_id` int DEFAULT NULL,
  `customer_name` varchar(255) DEFAULT NULL,
  `customer_email` varchar(255) DEFAULT NULL,
  `customer_phone` varchar(20) DEFAULT NULL,
  `res_date` date NOT NULL,
  `res_time` time NOT NULL,
  `people_count` int NOT NULL,
  `table_id` varchar(100) DEFAULT NULL,
  `status` enum('pending','confirmed','cancelled','completed') DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `food_order_items` text,
  `total_price` decimal(10,2) DEFAULT '0.00',
  `duration_minutes` int DEFAULT '120',
  `buffer_minutes` int DEFAULT '15',
  PRIMARY KEY (`id`),
  KEY `place_id` (`place_id`),
  KEY `table_id` (`table_id`),
  KEY `idx_res_date_time` (`res_date`,`res_time`),
  KEY `idx_date_time` (`res_date`,`res_time`),
  CONSTRAINT `reservations_ibfk_1` FOREIGN KEY (`place_id`) REFERENCES `places` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=56 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reservations`
--

LOCK TABLES `reservations` WRITE;
/*!40000 ALTER TABLE `reservations` DISABLE KEYS */;
INSERT INTO `reservations` VALUES (1,24,6,'Rashi','rashijayasekarajp@gmail.com',NULL,'2026-04-09','14:00:00',2,NULL,'cancelled','2026-04-09 08:17:55',NULL,0.00,120,15),(2,24,6,'Rashi','',NULL,'2026-04-09','16:20:00',2,NULL,'completed','2026-04-09 08:48:14',NULL,0.00,120,15),(3,24,6,'Rashi','',NULL,'2026-04-10','09:00:00',2,NULL,'cancelled','2026-04-10 03:15:16',NULL,0.00,120,15),(4,24,6,'Rashi','',NULL,'2026-04-10','09:00:00',2,NULL,'completed','2026-04-10 03:26:09',NULL,0.00,120,15),(5,24,6,'Rashi','',NULL,'2026-04-10','09:15:00',2,NULL,'completed','2026-04-10 03:41:43','{\"34\":2}',2000.00,120,15),(6,24,6,'Rashi','',NULL,'2026-04-10','09:20:00',2,NULL,'completed','2026-04-10 03:49:54','{\"34\":2}',2000.00,120,15),(7,24,6,'Rashi','',NULL,'2026-04-10','10:00:00',4,NULL,'confirmed','2026-04-10 04:17:33','{\"31\":1,\"34\":2,\"35\":2}',5000.00,120,15),(8,24,6,'Rashi','',NULL,'2026-04-10','10:00:00',3,NULL,'confirmed','2026-04-10 04:19:49','{\"31\":2,\"33\":2}',4000.00,120,15),(9,24,6,'Rashi','',NULL,'2026-04-10','13:00:00',2,NULL,'confirmed','2026-04-10 04:23:05','{\"34\":2,\"35\":2}',4000.00,120,15),(10,24,6,'Rashi','',NULL,'2026-04-10','12:10:00',2,NULL,'confirmed','2026-04-10 04:24:40','{\"35\":2,\"36\":2}',4000.00,120,15),(11,24,6,'Rashi','',NULL,'2026-04-10','02:10:00',2,NULL,'confirmed','2026-04-10 04:34:22','{\"32\":2}',2000.00,120,15),(12,24,6,'Rashi','',NULL,'2026-04-10','15:10:00',2,NULL,'confirmed','2026-04-10 04:40:12','{\"35\":2}',2000.00,120,15),(13,24,6,'Rashi','',NULL,'2026-04-10','14:15:00',1,NULL,'confirmed','2026-04-10 04:44:44','{\"35\":2}',2000.00,120,15),(14,24,6,'Rashi','',NULL,'2026-04-10','16:24:00',2,NULL,'confirmed','2026-04-10 04:48:14','{\"35\":2}',2000.00,120,15),(15,24,6,'Rashi','',NULL,'2026-04-10','17:20:00',2,NULL,'confirmed','2026-04-10 04:51:07','{\"33\":2}',2000.00,120,15),(16,24,6,'Rashi','',NULL,'2026-04-10','18:30:00',2,NULL,'confirmed','2026-04-10 04:56:27','{\"35\":2}',2000.00,120,15),(17,24,6,'Rashi','',NULL,'2026-04-11','19:00:00',2,NULL,'confirmed','2026-04-10 05:01:52',NULL,0.00,120,15),(18,24,6,'Rashi','',NULL,'2026-04-11','19:00:00',2,NULL,'confirmed','2026-04-10 05:07:27',NULL,0.00,120,15),(19,24,6,'Rashi','',NULL,'2026-04-10','07:40:00',2,NULL,'confirmed','2026-04-10 05:11:12','{\"35\":2}',2000.00,120,15),(20,24,6,'Rashi','',NULL,'2026-04-11','22:45:00',2,NULL,'confirmed','2026-04-10 05:27:37','{\"33\":2}',2000.00,120,15),(21,24,6,'Rashi','',NULL,'2026-04-11','12:10:00',3,NULL,'confirmed','2026-04-10 05:39:18','{\"34\":2}',2000.00,120,15),(22,24,6,'Rashi','',NULL,'2026-04-10','23:15:00',2,NULL,'completed','2026-04-10 05:44:43','{\"32\":2}',2000.00,120,15),(23,24,6,'Rashi','',NULL,'2026-04-11','22:30:00',2,NULL,'completed','2026-04-10 06:00:52','{\"33\":2}',2000.00,120,15),(25,24,6,'Rashi','rashijayasekarajp@gmail.com',NULL,'2026-04-11','13:00:00',2,NULL,'confirmed','2026-04-11 10:48:01','{\"63\":2,\"66\":2}',3500.00,120,15),(32,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 75 665 4534','2026-04-12','12:00:00',7,NULL,'confirmed','2026-04-12 06:22:14','[{\"id\":61,\"name\":\"Hot Ceylon Tea\",\"price\":\"250.00\",\"quantity\":1},{\"id\":62,\"name\":\"The Golden Mocktail\",\"price\":\"650.00\",\"quantity\":2},{\"id\":68,\"name\":\"Signature Seafood Rice\",\"price\":\"2200.00\",\"quantity\":2},{\"id\":70,\"name\":\"Beef Steak with Veggies\",\"price\":\"2600.00\",\"quantity\":2}]',11150.00,120,15),(33,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 75 645 3453','2026-04-12','12:30:00',6,NULL,'confirmed','2026-04-12 06:39:59','[{\"id\":62,\"name\":\"The Golden Mocktail\",\"price\":\"650.00\",\"quantity\":1},{\"id\":63,\"name\":\"Iced Coffee with Ice Cream\",\"price\":\"650.00\",\"quantity\":5},{\"id\":64,\"name\":\"Crispy Golden Prawns\",\"price\":\"1200.00\",\"quantity\":2},{\"id\":67,\"name\":\"Vegetable Spring Rolls\",\"price\":\"800.00\",\"quantity\":2},{\"id\":70,\"name\":\"Beef Steak with Veggies\",\"price\":\"2600.00\",\"quantity\":2}]',13100.00,120,15),(34,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 76 465 5345','2026-04-12','15:00:00',8,NULL,'confirmed','2026-04-12 06:55:55','[{\"id\":65,\"name\":\"Garlic Butter Mushrooms\",\"price\":\"950.00\",\"quantity\":2},{\"id\":70,\"name\":\"Beef Steak with Veggies\",\"price\":\"2600.00\",\"quantity\":4},{\"id\":71,\"name\":\"Mixed Grill Platter\",\"price\":\"3000.00\",\"quantity\":4}]',24300.00,120,15),(35,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 76 465 5345','2026-04-12','17:30:00',8,NULL,'confirmed','2026-04-12 06:58:31','[{\"id\":69,\"name\":\"Creamy Pasta Carbonara\",\"price\":\"1600.00\",\"quantity\":2},{\"id\":70,\"name\":\"Beef Steak with Veggies\",\"price\":\"2600.00\",\"quantity\":8}]',24000.00,120,15),(36,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 76 465 5345','2026-04-14','11:30:00',2,NULL,'confirmed','2026-04-14 04:38:14','[{\"id\":70,\"name\":\"Beef Steak with Veggies\",\"price\":\"2600.00\",\"quantity\":2}]',5200.00,120,15),(37,24,5,'Rashi','rashijayasekarajp@gmail.com','+94 76 465 5345','2026-04-15','09:30:00',2,NULL,'confirmed','2026-04-15 02:56:51','[{\"id\":69,\"name\":\"Creamy Pasta Carbonara\",\"price\":\"1600.00\",\"quantity\":3}]',4800.00,120,15),(38,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 87 632 9829','2026-04-19','14:30:00',2,NULL,'confirmed','2026-04-19 08:54:01','[]',0.00,120,15),(39,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 87 632 9829','2026-04-19','14:30:00',6,NULL,'confirmed','2026-04-19 08:55:00','[]',0.00,120,15),(40,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 87 632 9829','2026-04-19','15:00:00',4,NULL,'confirmed','2026-04-19 09:04:11','[]',0.00,120,15),(41,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 87 632 9829','2026-04-19','15:00:00',2,NULL,'completed','2026-04-19 09:12:27','[]',0.00,120,15),(42,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 87 632 9829','2026-04-19','15:00:00',7,NULL,'completed','2026-04-19 09:18:24','[{\"id\":71,\"name\":\"Mixed Grill Platter\",\"price\":\"3000.00\",\"quantity\":2}]',6000.00,120,15),(43,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 87 632 9829','2026-04-19','22:00:00',6,'53','completed','2026-04-19 16:10:15','[{\"id\":69,\"name\":\"Creamy Pasta Carbonara\",\"price\":\"1600.00\",\"quantity\":2},{\"id\":70,\"name\":\"Beef Steak with Veggies\",\"price\":\"2600.00\",\"quantity\":2},{\"id\":71,\"name\":\"Mixed Grill Platter\",\"price\":\"3000.00\",\"quantity\":2}]',14400.00,120,15),(44,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 87 632 9829','2026-04-19','22:00:00',6,'53','completed','2026-04-19 16:17:27','[{\"id\":71,\"name\":\"Mixed Grill Platter\",\"price\":\"3000.00\",\"quantity\":6}]',18000.00,120,15),(45,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 21 423 5354','2026-04-20','10:00:00',2,'49','confirmed','2026-04-20 04:15:10','[{\"id\":71,\"name\":\"Mixed Grill Platter\",\"price\":\"3000.00\",\"quantity\":4}]',12000.00,120,15),(46,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 21 423 5354','2026-04-20','10:00:00',4,'50','confirmed','2026-04-20 04:16:53','[{\"id\":71,\"name\":\"Mixed Grill Platter\",\"price\":\"3000.00\",\"quantity\":4}]',12000.00,120,15),(47,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 21 423 5354','2026-04-20','10:00:00',2,'42','confirmed','2026-04-20 04:17:18','[{\"id\":71,\"name\":\"Mixed Grill Platter\",\"price\":\"3000.00\",\"quantity\":4}]',12000.00,120,15),(48,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 21 423 5354','2026-04-20','10:00:00',4,'51','confirmed','2026-04-20 04:17:46','[{\"id\":71,\"name\":\"Mixed Grill Platter\",\"price\":\"3000.00\",\"quantity\":4}]',12000.00,120,15),(49,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 21 423 5354','2026-04-20','14:30:00',2,'45','confirmed','2026-04-20 08:29:47','[]',0.00,90,15),(50,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 21 423 5354','2026-04-21','11:30:00',2,'45','confirmed','2026-04-21 05:45:01','[]',0.00,120,15),(51,25,6,'Rashi','rashijayasekarajp@gmail.com','+94 21 423 5354','2026-04-22','22:30:00',2,'60','completed','2026-04-22 16:47:31','[{\"id\":76,\"name\":\"New York Cheesecake\",\"price\":\"650.00\",\"quantity\":2}]',1300.00,120,15),(52,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 65 237 6137','2026-05-13','11:00:00',2,'46','completed','2026-05-13 04:38:16','[{\"id\":71,\"name\":\"Mixed Grill Platter\",\"price\":\"3000.00\",\"quantity\":1}]',3000.00,120,15),(53,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 45 875 8758','2026-05-20','15:00:00',2,'66','confirmed','2026-05-20 09:28:42','[{\"id\":71,\"name\":\"Mixed Grill Platter\",\"price\":\"3000.00\",\"quantity\":3}]',9000.00,120,15),(54,25,6,'Rashi','rashijayasekarajp@gmail.com','+94 45 875 8758','2026-07-23','17:30:00',2,'60','confirmed','2026-07-23 11:43:40','[]',0.00,60,15),(55,24,6,'Rashi','rashijayasekarajp@gmail.com','+94 45 875 8758','2026-07-23','18:00:00',2,'48','completed','2026-07-23 11:44:46','[]',0.00,90,15);
/*!40000 ALTER TABLE `reservations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `restaurant_tables`
--

DROP TABLE IF EXISTS `restaurant_tables`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `restaurant_tables` (
  `id` int NOT NULL AUTO_INCREMENT,
  `place_id` int NOT NULL,
  `table_no` varchar(50) NOT NULL,
  `capacity` int NOT NULL,
  `status` enum('available','occupied','maintenance') DEFAULT 'available',
  `location_area` varchar(50) DEFAULT 'Indoor',
  `table_type` varchar(50) DEFAULT 'Standard',
  `min_capacity` int DEFAULT '1',
  `is_smoking` tinyint(1) DEFAULT '0',
  `is_combineable` tinyint(1) DEFAULT '0',
  `pos_x` int DEFAULT '0',
  `pos_y` int DEFAULT '0',
  `width` int DEFAULT '1',
  `height` int DEFAULT '1',
  `shape` enum('rect','circle') DEFAULT 'rect',
  `min_spend` decimal(10,2) DEFAULT '0.00',
  PRIMARY KEY (`id`),
  KEY `place_id` (`place_id`),
  CONSTRAINT `restaurant_tables_ibfk_1` FOREIGN KEY (`place_id`) REFERENCES `places` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=82 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `restaurant_tables`
--

LOCK TABLES `restaurant_tables` WRITE;
/*!40000 ALTER TABLE `restaurant_tables` DISABLE KEYS */;
INSERT INTO `restaurant_tables` VALUES (4,1,'T1',2,'available','Indoor','Standard',1,0,0,1,1,2,2,'rect',0.00),(5,1,'T2',2,'available','Indoor','Standard',1,0,0,4,1,2,2,'rect',0.00),(6,1,'W1',4,'available','Indoor','Window Seat',1,0,0,7,1,2,2,'rect',1000.00),(7,1,'T3',4,'available','Indoor','Standard',1,0,0,1,4,2,2,'rect',0.00),(8,1,'VIP1',6,'available','Indoor','VIP Booth',1,0,0,4,4,2,2,'circle',5000.00),(9,1,'W2',4,'available','Indoor','Window Seat',1,0,0,7,4,2,2,'rect',1000.00),(10,1,'T4',2,'available','Indoor','Standard',1,0,0,1,7,2,2,'rect',0.00),(11,1,'L1',10,'available','Indoor','Large Group Table',1,0,0,4,7,5,2,'rect',2000.00),(42,24,'T-1',2,'available','Indoor','Standard',1,0,0,28,36,5,4,'rect',0.00),(43,24,'T-2',2,'available','Indoor','Standard',1,0,0,28,59,6,5,'rect',0.00),(44,24,'T-3',2,'available','Indoor','Standard',1,0,0,39,60,6,5,'rect',0.00),(45,24,'T-4',2,'available','Indoor','Standard',1,0,0,4,28,5,4,'rect',0.00),(46,24,'T-5',2,'available','Indoor','Standard',1,0,0,13,28,6,5,'rect',0.00),(47,24,'T-6',2,'available','Indoor','Standard',1,0,0,4,46,6,5,'rect',0.00),(48,24,'T-7',2,'available','Indoor','Standard',1,0,0,13,46,6,4,'rect',0.00),(49,24,'T-8',4,'available','Indoor','Standard',1,0,0,27,19,7,5,'rect',0.00),(50,24,'T-9',4,'available','Indoor','Standard',1,0,0,38,19,6,4,'rect',0.00),(60,25,'T-01',2,'available','Indoor','Booth',1,0,0,0,0,1,1,'rect',0.00),(62,24,'T-10',4,'available','Indoor','Standard',1,0,0,46,19,6,4,'rect',0.00),(63,24,'T-11',4,'available','Indoor','Standard',1,0,0,54,19,6,4,'rect',0.00),(64,24,'T-12',10,'available','Indoor','Standard',1,0,0,35,36,10,5,'rect',0.00),(65,24,'T-13',10,'available','Indoor','Standard',1,0,0,48,36,10,5,'rect',0.00),(66,24,'T-14',8,'available','Indoor','VIP',1,0,0,68,19,8,8,'circle',0.00),(67,24,'T-15',8,'available','Indoor','VIP',1,0,0,80,19,8,8,'circle',0.00),(71,25,'T-02',2,'available','Indoor','Booth',1,0,0,0,0,1,1,'rect',0.00),(72,25,'T-03',4,'available','Indoor','Standard',2,0,0,0,0,1,1,'rect',0.00),(73,25,'T-04',4,'available','Indoor','Standard',2,0,0,0,0,1,1,'rect',0.00),(74,25,'T-05',2,'available','Indoor','Standard',1,0,0,0,0,1,1,'rect',0.00),(75,25,'T-06',2,'available','Indoor','Standard',1,0,0,0,0,1,1,'rect',0.00),(76,25,'T-07',2,'available','Indoor','Standard',1,0,0,0,0,1,1,'rect',0.00),(77,25,'T-08',2,'available','Indoor','Standard',1,0,0,0,0,1,1,'rect',0.00),(78,25,'T-09',4,'available','Indoor','Standard',1,0,0,0,0,1,1,'rect',0.00),(79,25,'T-10',4,'available','Indoor','Standard',1,0,0,0,0,1,1,'rect',0.00),(80,24,'T-16',8,'available','Indoor','VIP',1,0,0,91,20,7,7,'circle',0.00),(81,24,'T-17',10,'available','Indoor','Standard',1,0,0,67,38,10,7,'rect',0.00);
/*!40000 ALTER TABLE `restaurant_tables` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reviews` (
  `id` int NOT NULL AUTO_INCREMENT,
  `place_id` int NOT NULL,
  `customer_id` int NOT NULL,
  `rating` int NOT NULL,
  `comment` varchar(500) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `place_id` (`place_id`),
  KEY `customer_id` (`customer_id`),
  CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`place_id`) REFERENCES `places` (`id`) ON DELETE CASCADE,
  CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `chk_rating` CHECK (((`rating` >= 1) and (`rating` <= 5)))
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reviews`
--

LOCK TABLES `reviews` WRITE;
/*!40000 ALTER TABLE `reviews` DISABLE KEYS */;
INSERT INTO `reviews` VALUES (1,13,6,3,'nice','2026-03-13 10:17:21'),(2,24,6,4,'\"Absolutely amazing! The food was delicious, and the service was top-notch. Highly recommended for anyone looking for a great dining experience.\"','2026-04-11 06:14:19'),(3,24,6,4,'\"Exceptional service and a very cozy atmosphere. The staff was incredibly friendly and attentive. It\'s the perfect place for a relaxed dinner with family or friends.\"','2026-04-11 06:14:45'),(4,24,6,5,'\"I had a wonderful meal today. The flavors were authentic and every dish was cooked to perfection. The Signature Seafood Rice  was outstanding. Will definitely visit again!\"','2026-04-11 06:15:24');
/*!40000 ALTER TABLE `reviews` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `rooms`
--

DROP TABLE IF EXISTS `rooms`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `rooms` (
  `id` int NOT NULL AUTO_INCREMENT,
  `place_id` int NOT NULL,
  `name` varchar(150) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `total_rooms` int DEFAULT '5',
  `capacity` int DEFAULT '2',
  `description` text,
  `image` varchar(255) DEFAULT NULL,
  `image_360` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `rooms`
--

LOCK TABLES `rooms` WRITE;
/*!40000 ALTER TABLE `rooms` DISABLE KEYS */;
INSERT INTO `rooms` VALUES (2,13,'Standard Room',11000.00,1,2,'A cozy and comfortable room featuring a queen-sized bed, en-suite bathroom, and essential amenities. Perfect for budget-conscious travellers or short stays.','room-2-1775847170633.png','room360-2-1775847170655.png','2026-03-11 04:24:41'),(3,13,'Family Suite',25000.00,5,5,'The ultimate choice for families. This large suite features two interconnected rooms, a small living area, and a large bathroom with a bathtub.','room-3-1775847231273.png','room360-3-1775847231312.png','2026-03-11 04:25:27'),(4,13,'Full Villa',65000.00,5,10,'Enjoy complete privacy by booking the entire Rose Villa. Ideal for large groups or private events, providing access to all bedrooms, kitchen, and the private swimming pool.','room-4-1775847448287.png','room360-4-1775847416931.png','2026-03-11 04:26:03'),(5,13,'Triple Room',18000.00,5,3,'Features three single beds or one double and one single bed. A great option for a small group of friends traveling together.','room-5-1775847192597.png','room360-5-1775847192618.png','2026-03-11 04:26:46'),(6,14,'Standard Room',11000.00,5,2,'A cozy and comfortable room featuring a queen-sized bed, en-suite bathroom, and essential amenities. Perfect for budget-conscious travellers or short stays.',NULL,NULL,'2026-03-21 15:09:10'),(7,14,'Deluxe Room',14000.00,5,2,'Spacious deluxe room with balcony and sea view.\nPerfect for couples and small families.',NULL,NULL,'2026-03-21 15:12:08'),(8,14,'Triple Room',17500.00,5,2,'Features three single beds or one double and one single bed. A great option for a small group of friends traveling together.',NULL,NULL,'2026-03-21 15:13:26'),(9,10,'Triple Room',17000.00,5,2,'',NULL,NULL,'2026-03-21 15:15:23'),(10,10,'Standard Room',13000.00,5,2,'A cozy and comfortable room featuring a queen-sized bed, en-suite bathroom, and essential amenities. Perfect for budget-conscious travellers or short stays.',NULL,NULL,'2026-03-21 15:16:21');
/*!40000 ALTER TABLE `rooms` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `search_history`
--

DROP TABLE IF EXISTS `search_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `search_history` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `province` varchar(100) DEFAULT NULL,
  `district` varchar(100) DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `min_price` decimal(10,2) DEFAULT NULL,
  `max_price` decimal(10,2) DEFAULT NULL,
  `keywords` varchar(255) DEFAULT NULL,
  `searched_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `search_history_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `search_history`
--

LOCK TABLES `search_history` WRITE;
/*!40000 ALTER TABLE `search_history` DISABLE KEYS */;
/*!40000 ALTER TABLE `search_history` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `test_places`
--

DROP TABLE IF EXISTS `test_places`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `test_places` (
  `name` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `test_places`
--

LOCK TABLES `test_places` WRITE;
/*!40000 ALTER TABLE `test_places` DISABLE KEYS */;
INSERT INTO `test_places` VALUES (NULL);
/*!40000 ALTER TABLE `test_places` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` enum('customer','owner','admin') DEFAULT NULL,
  `profile_pic` varchar(255) DEFAULT NULL,
  `about` text,
  `business_type` enum('accommodation','dining') DEFAULT 'accommodation',
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (4,'Owner User','owner@findplace.com',NULL,'$2b$10$Qcjkz3eYEBxX.gOGEUzsBesU1HiKf4u7Uw7K9llmKfwYcpDfGd15a','owner',NULL,NULL,'accommodation'),(5,'Admin User','admin@findplace.com',NULL,'$2b$12$Q0W1evxRNMQyrc0uXg3gHe/tCdT3t0zU0Tqk0g8rVinMSygxWaVmS','admin',NULL,NULL,'accommodation'),(6,'Rashi','rashijayasekarajp@gmail.com','070 4413086','$2b$10$tHO3QbvXCIsDtTJdIG4Wn.GJDI1jHjmibxzyL5SqY6VYlVGh9XYQC','customer','1773766403762-d-icon-avatar-cartoon-cute-freelancer-woman-working-online-learning-laptop-transparent-png-background-works-embodying-345422695.webp','Rash_','accommodation'),(7,'Buddika Tharindu','buddikajp@gmail.com','076 2675890','$2b$10$eFYiXCwahmHoeKVHydObrO3COCNRYOa8pdaeua8CU1AVg/yt8TUUW','customer',NULL,NULL,'accommodation'),(9,'Rashini Jayasekara','rashinijayasekarajp@gmail.com',NULL,'google_auth','customer',NULL,NULL,'accommodation'),(10,'W.B. Amaranayaka','amaranayaka@findplace.com',NULL,'$2b$10$hwgGy080uSkGseymHqM.duQmkSPwr1I6kd/m8x2HEoE83imjoKsei','owner',NULL,NULL,'accommodation'),(11,'Owner Test','ownertest@gmail.com',NULL,'$2b$10$6DDOnlAoYiw3gHDXiiRMB.c5ppcRvrC5uFWYzn/dPmQboHFgap5Q.','owner',NULL,NULL,'accommodation'),(12,'Rashini','rash@findplace.com','','$2b$10$kfR2RidDES/2qI.Ii7VrJ.wcE4.mew5qgzNhizGPIQ.ghFTsJ0mL6','customer',NULL,'','accommodation'),(13,'Dining Me','dining@findplace.com',NULL,'$2b$10$xZCGiPBcpzPdIPbWRpxZteC4dvHCkTSNbUBRcyoksChZc9UWQlRN.','owner',NULL,NULL,'dining'),(14,'Test User','test_itinerary@example.com','+94 07 123 4567','$2b$10$wurxeMLyxOi0SW8mbxDfAOor2a3Uf4q7aK9cSaBsiV.C12PC9AR/m','customer',NULL,NULL,'accommodation');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'findplace'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-12 19:44:45
