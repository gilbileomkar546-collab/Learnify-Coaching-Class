CREATE DATABASE  IF NOT EXISTS `learnify_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `learnify_db`;
-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: learnify_db
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admissions`
--

DROP TABLE IF EXISTS `admissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admissions` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `applied_at` datetime(6) NOT NULL,
  `fee_status` varchar(20) NOT NULL,
  `remarks` varchar(500) DEFAULT NULL,
  `status` enum('APPROVED','PENDING','REJECTED') NOT NULL,
  `batch_id` bigint DEFAULT NULL,
  `course_id` bigint NOT NULL,
  `student_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK6fem8dni54dkyat1gnmb0g3vp` (`batch_id`),
  KEY `FKagyh1mgfchxsh13vh2hyxh7c` (`course_id`),
  KEY `FKry7vw97awhcpi4bau136jluxr` (`student_id`),
  CONSTRAINT `FK6fem8dni54dkyat1gnmb0g3vp` FOREIGN KEY (`batch_id`) REFERENCES `batches` (`id`),
  CONSTRAINT `FKagyh1mgfchxsh13vh2hyxh7c` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`),
  CONSTRAINT `FKry7vw97awhcpi4bau136jluxr` FOREIGN KEY (`student_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admissions`
--

LOCK TABLES `admissions` WRITE;
/*!40000 ALTER TABLE `admissions` DISABLE KEYS */;
INSERT INTO `admissions` VALUES (1,'2026-11-24 18:46:09.157468','PAID',NULL,'APPROVED',1,1,4),(2,'2026-11-24 18:46:09.260598','PAID',NULL,'APPROVED',2,2,5),(3,'2026-11-24 18:46:09.355373','PARTIAL',NULL,'APPROVED',3,3,6),(4,'2026-11-24 18:46:09.441741','PENDING',NULL,'APPROVED',4,4,7),(5,'2026-11-27 19:04:16.406307','PENDING','iam weak','REJECTED',3,3,12),(6,'2026-11-29 14:50:09.822129','PARTIAL','i am weak in java.','APPROVED',3,3,14),(7,'2026-11-29 17:35:51.550758','PARTIAL','I prefer the morning batch.','APPROVED',6,7,15),(8,'2026-11-30 01:32:13.421292','PENDING','','APPROVED',6,7,14),(9,'2026-11-30 16:20:39.235653','PARTIAL','weak in data analysis','APPROVED',6,7,16);
/*!40000 ALTER TABLE `admissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `attendance`
--

DROP TABLE IF EXISTS `attendance`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `attendance` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `attendance_date` date NOT NULL,
  `marked_at` datetime(6) NOT NULL,
  `present` bit(1) NOT NULL,
  `batch_id` bigint NOT NULL,
  `marked_by` bigint NOT NULL,
  `student_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_attendance_batch_student_date` (`batch_id`,`student_id`,`attendance_date`),
  KEY `FKpkwi8vo8nh7iu7kte6w8nyeeg` (`marked_by`),
  KEY `FK80qpvlsg0xpmw80bnk64avvou` (`student_id`),
  CONSTRAINT `FK80qpvlsg0xpmw80bnk64avvou` FOREIGN KEY (`student_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FKkn2wjq4ji44iqjf7jqtq3dv8y` FOREIGN KEY (`batch_id`) REFERENCES `batches` (`id`),
  CONSTRAINT `FKpkwi8vo8nh7iu7kte6w8nyeeg` FOREIGN KEY (`marked_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `attendance`
--

LOCK TABLES `attendance` WRITE;
/*!40000 ALTER TABLE `attendance` DISABLE KEYS */;
INSERT INTO `attendance` VALUES (1,'2026-11-25','2026-11-25 16:51:03.014683',_binary '',2,8,5),(2,'2026-11-28','2026-11-28 13:29:27.596678',_binary '',1,8,4),(3,'2026-11-29','2026-11-29 14:33:10.311161',_binary '',3,1,6),(4,'2026-11-29','2026-11-29 14:33:22.666865',_binary '\0',1,1,4),(5,'2026-11-29','2026-11-29 14:51:17.240391',_binary '',3,1,14),(6,'2026-11-29','2026-11-30 01:30:31.035457',_binary '',4,10,7),(7,'2026-11-30','2026-11-30 13:27:49.367745',_binary '',6,1,15),(8,'2026-11-30','2026-11-30 16:27:24.783480',_binary '',6,1,16);
/*!40000 ALTER TABLE `attendance` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `batches`
--

DROP TABLE IF EXISTS `batches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `batches` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `active` bit(1) NOT NULL,
  `capacity` int NOT NULL,
  `end_time` varchar(20) NOT NULL,
  `name` varchar(80) NOT NULL,
  `start_time` varchar(20) NOT NULL,
  `course_id` bigint NOT NULL,
  `faculty_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKfw7md94a64xgsv0otrhnbxh98` (`course_id`),
  KEY `FKnv4t5qta5nxrb9se4wdfng2a2` (`faculty_id`),
  CONSTRAINT `FKfw7md94a64xgsv0otrhnbxh98` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`),
  CONSTRAINT `FKnv4t5qta5nxrb9se4wdfng2a2` FOREIGN KEY (`faculty_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `batches`
--

LOCK TABLES `batches` WRITE;
/*!40000 ALTER TABLE `batches` DISABLE KEYS */;
INSERT INTO `batches` VALUES (1,_binary '',25,'11:00','Morning A','09:00',1,2),(2,_binary '',25,'10:00','Evening B','07:00',2,2),(3,_binary '',25,'11:00','Weekend C','09:00',3,2),(4,_binary '',25,'03:00','Afternoon D','01:00',4,10),(5,_binary '\0',30,'08:30','morning batch a','06:30',4,2),(6,_binary '',25,'11:00','Morning Batch','09:00',7,2),(7,_binary '',25,'11:00','Morning Batch','09:00',7,2);
/*!40000 ALTER TABLE `batches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `courses`
--

DROP TABLE IF EXISTS `courses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `courses` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `active` bit(1) NOT NULL,
  `category` varchar(80) DEFAULT NULL,
  `description` varchar(1000) DEFAULT NULL,
  `duration_months` int NOT NULL,
  `fees` decimal(10,2) NOT NULL,
  `name` varchar(120) NOT NULL,
  `total_seats` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `courses`
--

LOCK TABLES `courses` WRITE;
/*!40000 ALTER TABLE `courses` DISABLE KEYS */;
INSERT INTO `courses` VALUES (1,_binary '\0','Development','React.js, Java Spring Boot and database fundamentals.',6,18000.00,'Full Stack Development',30),(2,_binary '','Programming','Python fundamentals and practical programming.',3,8500.00,'Python Programming',25),(3,_binary '','Programming','Core Java and object-oriented programming.',4,12000.00,'Java Programming',25),(4,_binary '','Development','HTML, CSS and JavaScript foundations.',3,9000.00,'Web Development',25),(5,_binary '\0','Programming','Learn Java, Spring Boot, React and MySQL',6,15000.00,'Full Stack Development 2.0',30),(6,_binary '\0','Programming','Learnify API testing',3,5000.00,'Testing Course Updated.',25),(7,_binary '','Technology','Introductory analytics course.',4,12500.00,'Data Analytics',30);
/*!40000 ALTER TABLE `courses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `fee_records`
--

DROP TABLE IF EXISTS `fee_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fee_records` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `amount` decimal(10,2) NOT NULL,
  `paid_on` datetime(6) NOT NULL,
  `payment_mode` varchar(30) NOT NULL,
  `reference_no` varchar(100) DEFAULT NULL,
  `remarks` varchar(500) DEFAULT NULL,
  `admission_id` bigint DEFAULT NULL,
  `student_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKt1vpd2al1ap1qgxqr827rw1v4` (`admission_id`),
  KEY `FKjg0koey7xvwtxo7ite5mfkjl1` (`student_id`),
  CONSTRAINT `FKjg0koey7xvwtxo7ite5mfkjl1` FOREIGN KEY (`student_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FKt1vpd2al1ap1qgxqr827rw1v4` FOREIGN KEY (`admission_id`) REFERENCES `admissions` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fee_records`
--

LOCK TABLES `fee_records` WRITE;
/*!40000 ALTER TABLE `fee_records` DISABLE KEYS */;
INSERT INTO `fee_records` VALUES (1,2000.00,'2026-11-25 16:27:02.321577','CASH','LEARNIFY-DIYA-TEST-001','Test payment for fee management',2,5),(2,6500.00,'2026-11-25 16:47:04.776445','CASH','LEARNIFY-DIYA-TEST-002','Final payment',2,5),(3,2000.00,'2026-11-28 17:30:11.202110','Cash','TEST001','Payment testing',3,6),(4,500.00,'2026-11-29 14:36:18.429526','Cash','9876543218','500 cash',3,6),(5,2000.00,'2026-11-29 14:52:31.478863','Cash','7874636389','2000 cash',6,14),(6,1.00,'2026-11-30 13:29:34.854340','CASH','SWAGGER-TEST-30112026','Swagger API testing',7,15),(7,2000.00,'2026-11-30 16:21:52.089849','Cash','cash','2000',9,16);
/*!40000 ALTER TABLE `fee_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `task_assignments`
--

DROP TABLE IF EXISTS `task_assignments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `task_assignments` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `assigned_at` datetime(6) NOT NULL,
  `completed_at` datetime(6) DEFAULT NULL,
  `status` varchar(20) NOT NULL,
  `student_id` bigint NOT NULL,
  `task_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKhe52ytpkggin5mtdbcj2dx6cx` (`task_id`,`student_id`),
  KEY `FK3w5g4kdt46e6ync3qbq8g1r9f` (`student_id`),
  CONSTRAINT `FK3w5g4kdt46e6ync3qbq8g1r9f` FOREIGN KEY (`student_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FKk36vhf9tt6t3woselwnkis6v6` FOREIGN KEY (`task_id`) REFERENCES `tasks` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `task_assignments`
--

LOCK TABLES `task_assignments` WRITE;
/*!40000 ALTER TABLE `task_assignments` DISABLE KEYS */;
INSERT INTO `task_assignments` VALUES (1,'2026-12-01 18:25:09.828437',NULL,'PENDING',15,1),(2,'2026-12-01 18:25:45.303601',NULL,'PENDING',15,2),(3,'2026-12-01 18:25:45.315720',NULL,'PENDING',14,2),(4,'2026-12-01 18:25:45.326416','2026-12-01 18:53:27.126884','COMPLETED',16,2),(5,'2026-12-01 18:51:57.455780',NULL,'PENDING',15,3),(6,'2026-12-01 18:55:33.589074',NULL,'PENDING',15,4),(7,'2026-12-01 18:55:33.597238',NULL,'PENDING',14,4),(8,'2026-12-01 18:55:33.606836','2026-12-01 18:57:20.780065','COMPLETED',16,4);
/*!40000 ALTER TABLE `task_assignments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tasks`
--

DROP TABLE IF EXISTS `tasks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tasks` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) NOT NULL,
  `description` varchar(2000) NOT NULL,
  `due_date` date NOT NULL,
  `title` varchar(150) NOT NULL,
  `batch_id` bigint DEFAULT NULL,
  `created_by` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKrfud4s52m3vv8hqhlrxy4kfp4` (`batch_id`),
  KEY `FK9dgm9t7wn4w3gh57h63g712lo` (`created_by`),
  CONSTRAINT `FK9dgm9t7wn4w3gh57h63g712lo` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`),
  CONSTRAINT `FKrfud4s52m3vv8hqhlrxy4kfp4` FOREIGN KEY (`batch_id`) REFERENCES `batches` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tasks`
--

LOCK TABLES `tasks` WRITE;
/*!40000 ALTER TABLE `tasks` DISABLE KEYS */;
INSERT INTO `tasks` VALUES (1,'2026-12-01 18:25:09.660760','Complete and submit the Java practical assignment.','2026-12-10','Complete Java Assignment',NULL,1),(2,'2026-12-01 18:25:45.255320','Complete all Python practice exercises.','2026-12-10','Python Practice',6,1),(3,'2026-12-01 18:51:57.280264','Complete 5 Java programs.','2026-12-10','Java Practice',NULL,1),(4,'2026-12-01 18:55:33.543427','Complete Python practice exercises.','2026-12-12','Python Batch Practice',6,1);
/*!40000 ALTER TABLE `tasks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) NOT NULL,
  `email` varchar(160) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `role` enum('ADMIN','FACULTY','STUDENT') NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_users_email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'2026-11-24 18:46:08.491708','omkargilbile7666@gmail.com','Omkar Gilbile','$2a$10$tSDWiTDNDEIZwkpLXiailuOxDuyBK3zix7Q5GvVqfiDeGchdDDARu',NULL,'ADMIN'),(2,'2026-11-24 18:46:08.618971','faculty@learnify.demo','Faculty AC','$2a$10$E2r5tRcNcxcUBUfuKDdGvu2DgPa8jPcD4itIlE7PbE/hO2FTJq3AW','8765432190','FACULTY'),(4,'2026-11-24 18:46:09.149764','aarav@learnify.demo','Aarav Sharma','$2a$10$h4JkzBZWUxaFjp5FyTXuTevIrcjTGtLHb5RBQQ63bY8if4iqJQybO','8763527282','STUDENT'),(5,'2026-11-24 18:46:09.260598','diya@learnify.demo','Diya Patil','$2a$10$3pO9fwRqI4iuQIMDbN0zU.5EVm43ZmhRUS8kD7aNWTC1Rky2u4L.e',NULL,'STUDENT'),(6,'2026-11-24 18:46:09.339455','neha@gmail.com','Neha Gaikwad','$2a$10$FybicSHC2ZXm2j6jhQMkNe.CaAOVZl7f1G.wBKsoxDZPRABJOZtAW','9856748976','STUDENT'),(7,'2026-11-24 18:46:09.441741','anaya@learnify.demo','Anaya Deshmukh','$2a$10$N2tn4nel39kQOvip83JccuHFs3ohMMpiyo8GuipOHFeIII.PrYyO2',NULL,'STUDENT'),(8,'2026-11-24 19:04:01.440496','admin@learnify.com','Omkar Gilbile','$2a$10$FDV6BDQ8RuI5v9plHPZUvu4VfWjmTMb3YGNzvG0Xx3JNf0xYL1IVy',NULL,'ADMIN'),(9,'2026-11-27 13:36:29.552253','kartik@gmail.com','kartik patrekar','$2a$10$qN9wDvt0ZufrF/g76GK3AuvWfvL7AxKO.Aq2.03QbXr2RJay2r56i','9021457324','STUDENT'),(10,'2026-11-27 14:36:14.622863','faculty@gmail.com','Sharvari Jagtap','$2a$10$cMsao7fJrt6AucHHMi2Bvet9tSPeET6qocxo.4eYn4BtfglUs4N1u','9876543210','FACULTY'),(12,'2026-11-27 19:01:47.620606','yashahire123@gmail.com','aditya ragade','$2a$10$k70MLTeh.35QFHDL0msoCup4TyBU/D.6.mrSosk3rN4HH3atIBDWG','9146789084','STUDENT'),(14,'2026-11-29 14:49:09.851978','vaishu@gmail.com','Vaishnavi Kathwate','$2a$10$N1HXdCMIepXtX.lB7/ma9eGLWBE6XbW0RR1hiA01pVn1MkLu3lHQe','7656787654','STUDENT'),(15,'2026-11-29 16:44:44.553383','student@learnify.demo','Demo Student','$2a$10$d0O8Jxwb1oiBY6clysdBdOfjsFlvi3nQXaCfAfPrrNb0SkvSKrCfi',NULL,'STUDENT'),(16,'2026-11-30 16:19:58.846028','ishu@gmail.com','ishu','$2a$10$58hyVkdiha6WKZzi6pm0l.OulT.xWxeecUIYJvcoqDAdJzEmvfbD.','7897896543','STUDENT');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-07 13:19:03
