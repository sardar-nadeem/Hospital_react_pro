-- phpMyAdmin SQL Dump
-- version 4.7.9
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jan 18, 2023 at 06:36 AM
-- Server version: 10.1.31-MariaDB
-- PHP Version: 7.2.3

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `hwapp`
--

-- --------------------------------------------------------

--
-- Table structure for table `doctors`
--

CREATE TABLE `doctors` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `catagory` varchar(100) DEFAULT NULL,
  `description` varchar(100) DEFAULT NULL,
  `img` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `doctors`
--

INSERT INTO `doctors` (`id`, `name`, `catagory`, `description`, `img`) VALUES
(14, 'dr fahima', 'spashilist in heart', '    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Natus facilis tempora veritatis magni ', '1673869727716team-3.jpg'),
(19, 'man tow', 'spashilist in brain', 'life is the only path of death', '1673845540543team-1.jpg'),
(21, 'its post one222', 'spishilst in heart ', 'he i yavry successfull dr he worke in post ', '1673320689978team-1.jpg'),
(23, 'dr ahmad ', 'spashilist in cergery', 'In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the', '1673940510672team-2.jpg'),
(24, 'dr zohaib', 'spashilist in talking ', 'In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the', '1673940555250user.jpg'),
(25, 'dr mesbah', 'spashilist in coding', 'In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the', '1673940771639testimonial-2.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `posts`
--

CREATE TABLE `posts` (
  `id` int(11) NOT NULL,
  `img` varchar(255) DEFAULT NULL,
  `title` varchar(100) DEFAULT NULL,
  `description` varchar(200) DEFAULT NULL,
  `postCat` varchar(100) DEFAULT NULL,
  `user_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `posts`
--

INSERT INTO `posts` (`id`, `img`, `title`, `description`, `postCat`, `user_id`) VALUES
(32, '1673589966791price-4.jpg', 'hamza', 'hamza2222', 'doctors', 20),
(33, '1673590259117price-1.jpg', 'sasa', 'sasa', 'doctors', 28),
(34, '1673590588354price-2.jpg', 'check', 'cfvsdfgfgsfgdfg', 'people', 28),
(37, '1673678649798price-1.jpg', 'i am people', 'he is talking about category', 'people', 20),
(40, '1673678739313about.jpg', 'i am wow', ' he is talikng about avetgory', 'wow', 20);

-- --------------------------------------------------------

--
-- Table structure for table `sarvice`
--

CREATE TABLE `sarvice` (
  `id` int(11) NOT NULL,
  `title` varchar(50) DEFAULT NULL,
  `description` varchar(110) DEFAULT NULL,
  `icon` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `sarvice`
--

INSERT INTO `sarvice` (`id`, `title`, `description`, `icon`) VALUES
(18, 'ajlksfhdkjsdaflkjasd', 'jkshdajfasdkljfhasdjkf', '1672817288327pexels-craig-adderley-1563355.jpg'),
(20, 'ksafkgjka', 'kafsjvkweasd', '1672847417834pexels-flo-dahm-699459.jpg'),
(25, 'this is edit oage', 'its not and that simple bro', '1673199159089testimonial-3.jpg'),
(28, 'this is editedit', 'edit', '1673247261538blog-2.jpg'),
(29, 'asee', 'asee des', '1673853069579images.png'),
(30, 'nman to', 'maaaaaa', '1673591451710testimonial-3.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `name` varchar(25) DEFAULT NULL,
  `email` varchar(25) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `name`, `email`, `password`, `role`) VALUES
(20, 'sardar', 'sardar@gmail.com', '$2a$10$XExQ8bWZ3nfd1MosLN9WLuG0XBNj2A.wlyFKwJyM6hq/i7kFwJ78m', 'Admin'),
(23, 'sardarwadan', 'sardar@gmail.com', '$2a$10$rrapHuSnBpzZ4dPBC49tlOqbMmXVkAUNPvr8r6kTatPnTmanM.//m', 'user'),
(27, 'try11', 'try111@gmail.com', '$2a$10$MraFGrmHqqOaNIsMyrrNC.UlDA4YF2KOzNyOO01k9HqNtgxTEOBAC', 'Admin'),
(28, 'try1', 'try1', '$2a$10$g41y9kUC9.ZAz9SJc9olBOk58hVC3sog433gEiIViyFEI0cYw7Btq', 'Admin'),
(30, 'hamza1', 'hamza1@gmail.com', '$2a$10$hzZVr0v6AUYYzjSUdzGZUugRSZqAnVlp.yNkOZp8QMT3ztY1zj21C', 'User'),
(34, 'nadeem', 'nadeem@gmail.com', '$2a$10$k.uwAWg1MBdlxizAH8e7xuNMmwHltHfarMqDq2N/x/GA7XjqS3d6S', 'Admin'),
(35, 'z', 'z@gmail.com', '$2a$10$CTcgp.Q99dt1aqZPieti7eIyZSdCBBxnoOfe7964Kc0PhmjTNrwie', NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `doctors`
--
ALTER TABLE `doctors`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `sarvice`
--
ALTER TABLE `sarvice`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `doctors`
--
ALTER TABLE `doctors`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `posts`
--
ALTER TABLE `posts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;

--
-- AUTO_INCREMENT for table `sarvice`
--
ALTER TABLE `sarvice`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `posts`
--
ALTER TABLE `posts`
  ADD CONSTRAINT `posts_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
