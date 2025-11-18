-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 16, 2025 at 11:56 AM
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
-- Database: `financial_service_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `agent_request_mst`
--

CREATE TABLE `agent_request_mst` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `contact_no` varchar(12) DEFAULT NULL,
  `email_id` varchar(255) DEFAULT NULL,
  `pan_no` varchar(20) DEFAULT NULL,
  `state` int(11) NOT NULL,
  `city` int(11) NOT NULL,
  `pin_code` varchar(6) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 0,
  `entery_date` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `bank_partners_mst`
--

CREATE TABLE `bank_partners_mst` (
  `id` int(11) NOT NULL,
  `partner_name` varchar(355) DEFAULT NULL,
  `bus_loan_comission` varchar(2) DEFAULT NULL,
  `prs_loan_comission` varchar(2) DEFAULT NULL,
  `link` text DEFAULT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1,
  `sortorder` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bank_partners_mst`
--

INSERT INTO `bank_partners_mst` (`id`, `partner_name`, `bus_loan_comission`, `prs_loan_comission`, `link`, `logo`, `status`, `sortorder`) VALUES
(1, 'ABFL Udyog Plus', '2', '2', '', 'bank-partners-1.png', 1, 1),
(2, 'Aditya Birla (INSTANT LOAN)', '', '2', '', 'bank-partners-2.webp', 1, 2),
(3, 'Bajaj Finance Instant', '', '1', '', 'bank-partners-3.png', 1, 3),
(4, 'Chola', '', '2', '', 'bank-partners-4.png', 1, 4),
(5, 'Credit Saison', '2', '', '', 'bank-partners-5.jpeg', 1, 5),
(6, 'FAIRCENT PRO', '', '', '', 'bank-partners-6.png', 1, 6),
(7, 'Faircent', '1', '', '', 'bank-partners-7.png', 1, 7),
(8, 'Finnable', '', '2', '', 'bank-partners-8.png', 1, 8),
(9, 'Axis Bank Credit Card', '', '', '', 'bank-partners-9.jpg', 1, 9),
(10, 'er', '', '10', 'www.gmail.com', 'bank-partners-10.png', 0, 10),
(11, 'logo', '', '10', '', 'bank-partners-11.png', 0, 11);

-- --------------------------------------------------------

--
-- Table structure for table `city_mst`
--

CREATE TABLE `city_mst` (
  `id` int(11) NOT NULL,
  `city_name` varchar(355) DEFAULT NULL,
  `state_id` int(11) NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `city_mst`
--

INSERT INTO `city_mst` (`id`, `city_name`, `state_id`, `status`) VALUES
(1, 'YSR Kadapa', 1, 1),
(2, 'West Godavari', 1, 1),
(3, 'Vizianagaram', 1, 1),
(4, 'Visakhapatnam', 1, 1),
(5, 'Srikakulam', 1, 1),
(6, 'Prakasam', 1, 1),
(7, 'Nellore', 1, 1),
(8, 'Kurnool', 1, 1),
(9, 'Krishna', 1, 1),
(10, 'Guntur', 1, 1),
(11, 'East Godavari', 1, 1),
(12, 'Chittoor', 1, 1),
(13, 'Anantapur', 1, 1);

-- --------------------------------------------------------

--
-- Table structure for table `country_mst`
--

CREATE TABLE `country_mst` (
  `id` int(11) NOT NULL,
  `country_name` varchar(355) DEFAULT NULL,
  `country_code` varchar(50) DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `country_mst`
--

INSERT INTO `country_mst` (`id`, `country_name`, `country_code`, `status`) VALUES
(1, 'India', 'IND', 1);

-- --------------------------------------------------------

--
-- Table structure for table `loan_commision_mst`
--

CREATE TABLE `loan_commision_mst` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `loan_id` int(11) NOT NULL,
  `commision` float(11,2) NOT NULL,
  `commision_amount` float(11,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `loan_request_mst`
--

CREATE TABLE `loan_request_mst` (
  `id` int(11) NOT NULL,
  `f_name` varchar(255) DEFAULT NULL,
  `l_name` varchar(255) DEFAULT NULL,
  `m_name` varchar(255) DEFAULT NULL,
  `emp_type` int(2) NOT NULL,
  `product_type` int(2) NOT NULL,
  `pan_no` varchar(20) DEFAULT NULL,
  `monthly_income` float(11,3) NOT NULL,
  `request_amount` float(11,3) NOT NULL,
  `gender` tinyint(1) NOT NULL DEFAULT 0,
  `b_date` date DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `contact_no` varchar(12) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `state` int(11) NOT NULL,
  `city` int(11) NOT NULL,
  `pin_code` varchar(6) NOT NULL,
  `bank` int(11) NOT NULL,
  `status` tinyint(1) NOT NULL,
  `request_by` int(11) NOT NULL,
  `entery_date` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `page_content`
--

CREATE TABLE `page_content` (
  `id` int(11) NOT NULL,
  `page_id` int(11) DEFAULT 0,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_desc` varchar(255) DEFAULT NULL,
  `meta_keyword` varchar(255) DEFAULT NULL,
  `og_title` varchar(255) NOT NULL,
  `og_desc` varchar(355) NOT NULL,
  `og_image` varchar(255) NOT NULL,
  `descript` longtext DEFAULT NULL,
  `breadcumb_img` varchar(255) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `page_content`
--

INSERT INTO `page_content` (`id`, `page_id`, `meta_title`, `meta_desc`, `meta_keyword`, `og_title`, `og_desc`, `og_image`, `descript`, `breadcumb_img`) VALUES
(1, 1, 'ajay', '', '', '', '', '', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n\r\n</body>\r\n</html>', '');

-- --------------------------------------------------------

--
-- Table structure for table `page_mst`
--

CREATE TABLE `page_mst` (
  `id` int(11) NOT NULL,
  `page_name` varchar(80) DEFAULT NULL,
  `page_url` varchar(30) NOT NULL,
  `isEditContent` tinyint(1) DEFAULT 1,
  `sortorder` int(11) DEFAULT 1
) ENGINE=MyISAM DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `page_mst`
--

INSERT INTO `page_mst` (`id`, `page_name`, `page_url`, `isEditContent`, `sortorder`) VALUES
(1, 'Home', '', 1, 1);

-- --------------------------------------------------------

--
-- Table structure for table `setting_mst`
--

CREATE TABLE `setting_mst` (
  `id` int(11) NOT NULL,
  `use_mail` tinyint(1) NOT NULL COMMENT 'Use Mail – PHP Mail =0 / SMTP Mail=1',
  `smtp_host_mail` varchar(300) NOT NULL,
  `smtp_usr_nm_mail` varchar(400) NOT NULL,
  `smtp_pswrd_mail` varchar(100) NOT NULL,
  `use_ssl_mail` tinyint(1) NOT NULL COMMENT 'Use SSL – Yes=1/ No=2',
  `sender_email_id_mail` varchar(300) NOT NULL,
  `sender_nm_mail` varchar(100) NOT NULL,
  `meta_title` varchar(255) NOT NULL,
  `meta_desc` varchar(355) NOT NULL,
  `meta_keyword` varchar(355) NOT NULL,
  `meta_keyword_show` tinyint(1) NOT NULL COMMENT 'show meta key – Yes=0/ No=1',
  `meta_robots` varchar(200) NOT NULL,
  `og_show` tinyint(1) NOT NULL,
  `og_title` varchar(255) NOT NULL,
  `og_desc` varchar(355) NOT NULL,
  `og_image` varchar(255) NOT NULL,
  `og_url` varchar(255) NOT NULL,
  `workspace_video` text NOT NULL,
  `login_link` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `setting_mst`
--

INSERT INTO `setting_mst` (`id`, `use_mail`, `smtp_host_mail`, `smtp_usr_nm_mail`, `smtp_pswrd_mail`, `use_ssl_mail`, `sender_email_id_mail`, `sender_nm_mail`, `meta_title`, `meta_desc`, `meta_keyword`, `meta_keyword_show`, `meta_robots`, `og_show`, `og_title`, `og_desc`, `og_image`, `og_url`, `workspace_video`, `login_link`) VALUES
(1, 1, 'smtp.gmail.com', 'shivbhoi@gmail.com', 'shiv@123', 1, 'deepakyadav29602@gmail.com', 'Financial Services', 'Financial Services', 'Financial Services offers a range of loan options to meet your financial needs. Contact us today for personalized solutions and competitive interest rates.', 'Financial Service', 0, 'Index, Follow', 0, 'Financial Services', 'Financial Services offers a range of loan options to meet your financial needs. Contact us today for personalized solutions and competitive interest rates.', 'image-1.jpg', 'financialservice.in', '', 'http://localhost/financial-service/login');

-- --------------------------------------------------------

--
-- Table structure for table `state_mst`
--

CREATE TABLE `state_mst` (
  `id` int(11) NOT NULL,
  `state_name` varchar(355) DEFAULT NULL,
  `country_id` int(11) NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1,
  `sortorder` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `state_mst`
--

INSERT INTO `state_mst` (`id`, `state_name`, `country_id`, `status`, `sortorder`) VALUES
(1, 'Andhra Pradesh', 1, 1, 2),
(2, 'Arunachal Pradesh', 1, 1, 3),
(3, 'Assam', 1, 1, 4),
(4, 'Bihar', 1, 1, 5),
(5, 'Chandigarh (UT)', 1, 1, 6),
(6, 'Chhattisgarh', 1, 1, 7),
(7, 'Dadra and Nagar Haveli (UT)', 1, 1, 8),
(8, 'Daman and Diu (UT)', 1, 1, 9),
(9, 'Delhi (NCT)', 1, 1, 10),
(10, 'Goa', 1, 1, 11),
(11, 'Gujarat', 1, 1, 12),
(12, 'Haryana', 1, 1, 13),
(13, 'Himachal Pradesh', 1, 1, 14),
(14, 'Jammu and Kashmir', 1, 1, 15),
(15, 'Jharkhand', 1, 1, 16),
(16, 'Karnataka', 1, 1, 17),
(17, 'Kerala', 1, 1, 18),
(18, 'Lakshadweep (UT)', 1, 1, 19),
(19, 'Madhya Pradesh', 1, 1, 20),
(20, 'Maharashtra', 1, 1, 21),
(21, 'Manipur', 1, 1, 22),
(22, 'Meghalaya', 1, 1, 23),
(23, 'Mizoram', 1, 1, 24),
(24, 'Nagaland', 1, 1, 25),
(25, 'Odisha', 1, 1, 26),
(26, 'Puducherry (UT)', 1, 1, 27),
(27, 'Punjab', 1, 1, 28),
(28, 'Rajasthan', 1, 1, 29),
(29, 'Sikkim', 1, 1, 30),
(30, 'Tamil Nadu', 1, 1, 31),
(31, 'Telangana', 1, 1, 32),
(32, 'Tripura', 1, 1, 33),
(33, 'Uttarakhand', 1, 1, 34),
(34, 'Uttar Pradesh', 1, 1, 35),
(35, 'West Bengal', 1, 1, 0);

-- --------------------------------------------------------

--
-- Table structure for table `sysadmin`
--

CREATE TABLE `sysadmin` (
  `id` int(11) NOT NULL,
  `name` varchar(80) DEFAULT NULL,
  `email_id` varchar(255) NOT NULL,
  `login_id` varchar(16) DEFAULT NULL,
  `password` varchar(255) CHARACTER SET latin1 COLLATE latin1_bin DEFAULT NULL,
  `user_type` enum('U','S') DEFAULT 'U',
  `user_permission` varchar(255) NOT NULL,
  `last_loggedin` datetime NOT NULL,
  `token` varchar(30) NOT NULL,
  `status` tinyint(1) NOT NULL,
  `date_created` date NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `sysadmin`
--

INSERT INTO `sysadmin` (`id`, `name`, `email_id`, `login_id`, `password`, `user_type`, `user_permission`, `last_loggedin`, `token`, `status`, `date_created`) VALUES
(1, 'Admin', 'info@mehtaprimewealth.com', 'admin', '21232f297a57a5a743894a0e4a801fc3', 'U', '1', '2023-10-28 06:32:36', '', 1, '2023-10-28');

-- --------------------------------------------------------

--
-- Table structure for table `tracking_code_mst`
--

CREATE TABLE `tracking_code_mst` (
  `id` int(11) NOT NULL,
  `track_code_name` varchar(255) NOT NULL,
  `track_code` longtext NOT NULL,
  `display_position` tinytext NOT NULL,
  `status` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `tracking_code_mst`
--

INSERT INTO `tracking_code_mst` (`id`, `track_code_name`, `track_code`, `display_position`, `status`) VALUES
(1, 'Whatsapp', '<a href=\"https://api.whatsapp.com/send?phone=917575006069&amp;text=Hi\" class=\"wp-float d-none d-md-block\" target=\"_blank\">\r\n         <i class=\"ri-whatsapp-line my-wp-float\"></i>\r\n</a>\r\n<style type=\"text/css\">\r\n            .wp-float {\r\n                position: fixed;\r\n                width: 45px;\r\n                height: 45px;\r\n                bottom: 80px;\r\n                left: 22px;\r\n                background-color: #25d366;\r\n                color: #FFF;\r\n                border-radius: 50px;\r\n                text-align: center;\r\n                font-size: 27px;\r\n                box-shadow: 2px 2px 3px #999;\r\n                z-index: 100;\r\n            }\r\n            .my-wp-float {\r\n                /* margin-top: 3px; */\r\n                line-height: 45px;\r\n            }\r\n        </style>', '1', 1);

-- --------------------------------------------------------

--
-- Table structure for table `url_mst`
--

CREATE TABLE `url_mst` (
  `id` int(11) NOT NULL,
  `ref_id` int(11) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `module` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `url_mst`
--

INSERT INTO `url_mst` (`id`, `ref_id`, `slug`, `module`) VALUES
(1, 1, '', 'page');

-- --------------------------------------------------------

--
-- Table structure for table `user_mst`
--

CREATE TABLE `user_mst` (
  `id` int(11) NOT NULL,
  `user_type` int(11) NOT NULL,
  `user_role` int(11) NOT NULL,
  `fname` varchar(255) DEFAULT NULL,
  `mname` varchar(255) DEFAULT NULL,
  `lname` varchar(255) DEFAULT NULL,
  `gender` varchar(20) DEFAULT NULL,
  `email` varchar(200) DEFAULT NULL,
  `contact_no` varchar(12) DEFAULT NULL,
  `password` varchar(400) DEFAULT NULL,
  `bdate` date DEFAULT NULL,
  `joining_date` datetime DEFAULT NULL,
  `city_id` int(11) NOT NULL,
  `state_id` int(11) NOT NULL,
  `country_id` int(11) NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1,
  `created_by` int(11) NOT NULL,
  `created_date` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `user_role_mst`
--

CREATE TABLE `user_role_mst` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_role_mst`
--

INSERT INTO `user_role_mst` (`id`, `title`, `status`) VALUES
(1, 'Role 1', 1),
(2, 'Role 2', 1);

-- --------------------------------------------------------

--
-- Table structure for table `user_type_mst`
--

CREATE TABLE `user_type_mst` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `agent_request_mst`
--
ALTER TABLE `agent_request_mst`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `bank_partners_mst`
--
ALTER TABLE `bank_partners_mst`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `city_mst`
--
ALTER TABLE `city_mst`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `country_mst`
--
ALTER TABLE `country_mst`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `loan_commision_mst`
--
ALTER TABLE `loan_commision_mst`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `loan_request_mst`
--
ALTER TABLE `loan_request_mst`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `page_content`
--
ALTER TABLE `page_content`
  ADD PRIMARY KEY (`id`),
  ADD KEY `page_id` (`page_id`);

--
-- Indexes for table `page_mst`
--
ALTER TABLE `page_mst`
  ADD PRIMARY KEY (`id`),
  ADD KEY `page_url` (`page_url`);

--
-- Indexes for table `setting_mst`
--
ALTER TABLE `setting_mst`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `state_mst`
--
ALTER TABLE `state_mst`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `sysadmin`
--
ALTER TABLE `sysadmin`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tracking_code_mst`
--
ALTER TABLE `tracking_code_mst`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `url_mst`
--
ALTER TABLE `url_mst`
  ADD PRIMARY KEY (`id`),
  ADD KEY `ref_id` (`ref_id`),
  ADD KEY `slug` (`slug`),
  ADD KEY `module` (`module`);

--
-- Indexes for table `user_mst`
--
ALTER TABLE `user_mst`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user_role_mst`
--
ALTER TABLE `user_role_mst`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `user_type_mst`
--
ALTER TABLE `user_type_mst`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `agent_request_mst`
--
ALTER TABLE `agent_request_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `bank_partners_mst`
--
ALTER TABLE `bank_partners_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `city_mst`
--
ALTER TABLE `city_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `country_mst`
--
ALTER TABLE `country_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `loan_commision_mst`
--
ALTER TABLE `loan_commision_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `loan_request_mst`
--
ALTER TABLE `loan_request_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `page_content`
--
ALTER TABLE `page_content`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `page_mst`
--
ALTER TABLE `page_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `setting_mst`
--
ALTER TABLE `setting_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `state_mst`
--
ALTER TABLE `state_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- AUTO_INCREMENT for table `sysadmin`
--
ALTER TABLE `sysadmin`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `tracking_code_mst`
--
ALTER TABLE `tracking_code_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `url_mst`
--
ALTER TABLE `url_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `user_mst`
--
ALTER TABLE `user_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `user_role_mst`
--
ALTER TABLE `user_role_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `user_type_mst`
--
-- Table structure for table `admin_users`
--

CREATE TABLE `admin_users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admin_users`
--

INSERT INTO `admin_users` (`id`, `username`, `password`, `name`, `email`, `status`) VALUES
(1, 'admin', 'admin123', 'Administrator', 'admin@cpadvisordigital.in', 1);

--
-- Indexes for table `admin_users`
--

ALTER TABLE `admin_users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT for table `admin_users`
--

ALTER TABLE `admin_users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
ALTER TABLE `user_type_mst`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
