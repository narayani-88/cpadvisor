-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Mar 01, 2025 at 07:04 AM
-- Server version: 5.7.42
-- PHP Version: 8.2.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `mehtaprimewealth_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `award_mst`
--

DROP TABLE IF EXISTS `award_mst`;
CREATE TABLE IF NOT EXISTS `award_mst` (
  `id` int(10) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `path` varchar(255) DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '0',
  `sortorder` int(10) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `sortorder` (`sortorder`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `award_mst`
--

INSERT INTO `award_mst` (`id`, `title`, `description`, `path`, `status`, `sortorder`) VALUES
(1, '2023', 'Recognised as one of the 10 most promising Portfolio Management Service Providers by Silicon India.', '1.jpg', 1, 1),
(2, '2023', 'Honoured as one of the Top 8 Emerging Indian Achievers by India Today.', '2.jpg', 1, 2),
(3, '2022', 'Awarded one of the Most Admired BFSI Professionals by the World Leadership Congress.', '3.jpg', 1, 3),
(4, '2021', 'Acknowledged for Empowering the Wealth of People by The Business Fame.', '4.jpg', 1, 4),
(5, '2021', 'Enlisted in the \"Story Behind Success\" segment of the Top 10 Trend Forecasters Giants in Business by The CEO Story.', '5.jpg', 1, 5),
(6, '2021', 'Authored a book on Financial Literacy to Financial Planning, published by Nexus Publications.', '6.jpg', 1, 6),
(7, '2019', 'Invited to serve as an Esteemed Panellist in the Second National Seminar on Financial Markets by Auro University.', '7.jpg', 1, 7),
(8, '2018', 'Received a Certificate of Appreciation & Gratitude from Katargam Ved Road Medical Association.', '8.jpg', 1, 8),
(9, '2010-12', 'Awarded the title of \"Best Business Partner\'\' from Motilal Oswal Securities Limited for three consecutive years.', '9.jpg', 1, 9),
(10, 'asdasd', 'asdsad', '10.png', 1, 10);

-- --------------------------------------------------------

--
-- Table structure for table `company_statistics`
--

DROP TABLE IF EXISTS `company_statistics`;
CREATE TABLE IF NOT EXISTS `company_statistics` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `counter` varchar(10) NOT NULL,
  `after_text` varchar(255) NOT NULL,
  `before_text` varchar(255) NOT NULL,
  `icon` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `sortorder` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `company_statistics`
--

INSERT INTO `company_statistics` (`id`, `counter`, `after_text`, `before_text`, `icon`, `description`, `sortorder`) VALUES
(1, '19', '', '+', 'pbmit-cleanfin-icon-investment', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Years of successful journey in Wealth Creation</p>\r\n</body>\r\n</html>', 1),
(2, '350', '$', ' Million+', 'pbmit-cleanfin-icon-global', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Assets Under Management Across 250+ Families Globally</p>\r\n</body>\r\n</html>', 2),
(3, '15', '', '+', 'pbmit-cleanfin-icon-team', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Associate Fund Managers<br />and Financial Mavericks</p>\r\n</body>\r\n</html>', 3);

-- --------------------------------------------------------

--
-- Table structure for table `core_values`
--

DROP TABLE IF EXISTS `core_values`;
CREATE TABLE IF NOT EXISTS `core_values` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `icon` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '1',
  `sortorder` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=7 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `core_values`
--

INSERT INTO `core_values` (`id`, `title`, `icon`, `description`, `status`, `sortorder`) VALUES
(1, 'Integrity', '1.png', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>We adhere to the strictest codes of ethics and openness, leaving no room for discrepancies or disparities.</p>\r\n</body>\r\n</html>', 1, 1),
(2, 'Goal Centricity', '2.png', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Our clients\' aspirations drive us. We prioritise and align interests and objectives to conjunct the best outcome.</p>\r\n</body>\r\n</html>', 1, 2),
(3, 'Teamwork', '3.png', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Our team, committed to consistent learning and growth, represents all pertinent domains.</p>\r\n</body>\r\n</html>', 1, 3),
(4, 'Competence', '4.png', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Our top-notch solutions come out of our experienced team who have expertise in aligning them with the required preferences.</p>\r\n</body>\r\n</html>', 1, 4),
(5, 'Confidentiality', '5.png', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>We ensure stringent privacy and non-disclosure policies to maintain our clients&rsquo; financial confidentiality.</p>\r\n</body>\r\n</html>', 1, 5),
(6, 'TEst core value', '6.jpg', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>We adhere to the strict kkrao milll</p>\r\n<p>hghg kjhk sahhhs asjkkj jjjj</p>\r\n<p>jhkjh dkjhkjhkjhkjh mklllok</p>\r\n<p>jkhkjdhkjh</p>\r\n<p>jkjik Om Sai Ram Jay Sai Ram</p>\r\n<p>We adhere to the strict kkrao milll</p>\r\n<p>hghg kjhk sahhhs asjkkj jjjj</p>\r\n<p>jhkjh dkjhkjhkjhkjh mklllok</p>\r\n<p>jkhkjdhkjh</p>\r\n<p>jkjik Om Sai Ram Jay Sai Ram</p>\r\n<p>&nbsp;</p>\r\n<p>&nbsp;</p>\r\n</body>\r\n</html>', 0, 6);

-- --------------------------------------------------------

--
-- Table structure for table `gallery_mst`
--

DROP TABLE IF EXISTS `gallery_mst`;
CREATE TABLE IF NOT EXISTS `gallery_mst` (
  `id` int(10) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `path` varchar(255) DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '0',
  `sortorder` int(10) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `sortorder` (`sortorder`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `gallery_mst`
--

INSERT INTO `gallery_mst` (`id`, `title`, `path`, `status`, `sortorder`) VALUES
(1, '', '1.jpeg', 1, 1),
(2, '', '2.jpeg', 1, 2),
(3, '', '3.jpeg', 1, 3),
(4, '', '4.jpeg', 1, 4),
(5, '', '5.jpeg', 1, 5),
(6, '', '6.jpeg', 1, 6),
(7, '', '7.jpeg', 1, 7),
(8, '', '8.jpeg', 1, 8),
(9, '', '9.jpeg', 1, 9),
(10, '', '10.jpeg', 1, 10);

-- --------------------------------------------------------

--
-- Table structure for table `home_banner_mst`
--

DROP TABLE IF EXISTS `home_banner_mst`;
CREATE TABLE IF NOT EXISTS `home_banner_mst` (
  `id` int(10) NOT NULL AUTO_INCREMENT,
  `cat_id` int(11) NOT NULL,
  `path` varchar(255) NOT NULL,
  `link` varchar(255) NOT NULL,
  `title` varchar(255) NOT NULL,
  `title2` varchar(255) NOT NULL,
  `is_home` tinyint(1) NOT NULL,
  `sortorder` mediumint(10) NOT NULL,
  `status` tinyint(1) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `home_banner_mst`
--

INSERT INTO `home_banner_mst` (`id`, `cat_id`, `path`, `link`, `title`, `title2`, `is_home`, `sortorder`, `status`) VALUES
(1, 0, 'banner-1.jpg', 'contact-us', 'Building Wealth, Building Legacies', 'Trust the team that has been transforming the lives of investors since 1997.', 0, 1, 1),
(2, 0, 'banner-2.jpg', 'contact-us', 'Securing Futures, Sculpting Fortunes', 'Rely on experts whose research-oriented knowledge changes everything.', 0, 2, 1),
(3, 0, 'banner-3.jpg', 'contact-us', 'Paving Success, Fueling Prosperity', 'Your partner in the journey from building wealth to experiencing abundance.', 0, 3, 1),
(4, 0, 'banner-4.jpg', 'contact-us', 'Your partner in the Journey of wealth to abundance', '', 0, 4, 1);

-- --------------------------------------------------------

--
-- Table structure for table `home_cta`
--

DROP TABLE IF EXISTS `home_cta`;
CREATE TABLE IF NOT EXISTS `home_cta` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `image` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `button_text` varchar(64) NOT NULL,
  `button_link` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `home_cta`
--

INSERT INTO `home_cta` (`id`, `image`, `description`, `button_text`, `button_link`) VALUES
(1, '1.jpg', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<h2 class=\"mb-3\">Begin your journey to<br />financial abundance with us</h2>\r\n</body>\r\n</html>', '#Let\'s Multiply', 'contact-us');

-- --------------------------------------------------------

--
-- Table structure for table `home_popup_mst`
--

DROP TABLE IF EXISTS `home_popup_mst`;
CREATE TABLE IF NOT EXISTS `home_popup_mst` (
  `id` int(10) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `link` varchar(355) NOT NULL,
  `path` varchar(70) NOT NULL,
  `status` tinyint(1) NOT NULL,
  `expiry_date` date DEFAULT '0000-00-00',
  `date_added` date NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Table structure for table `media_mst`
--

DROP TABLE IF EXISTS `media_mst`;
CREATE TABLE IF NOT EXISTS `media_mst` (
  `id` int(10) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `path` varchar(255) DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '0',
  `sortorder` int(10) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `sortorder` (`sortorder`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `media_mst`
--

INSERT INTO `media_mst` (`id`, `title`, `path`, `status`, `sortorder`) VALUES
(1, '', '1.jpeg', 1, 1),
(2, '', '2.jpeg', 1, 2),
(3, '', '3.jpeg', 1, 5),
(4, '', '4.jpeg', 1, 3),
(5, '', '5.jpeg', 1, 6),
(6, '', '6.png', 1, 4),
(7, '', '7.jpg', 1, 7),
(8, '', '8.jpg', 1, 8);

-- --------------------------------------------------------

--
-- Table structure for table `milestones`
--

DROP TABLE IF EXISTS `milestones`;
CREATE TABLE IF NOT EXISTS `milestones` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `sortorder` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=7 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `milestones`
--

INSERT INTO `milestones` (`id`, `title`, `description`, `sortorder`) VALUES
(1, '2005', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Started &ldquo;Mehta Investment&rdquo; as a broking firm</p>\r\n</body>\r\n</html>', 1),
(2, '2010-2012', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Awarded \"Best Business Partner\'\' From MOSL for three consecutive years</p>\r\n</body>\r\n</html>', 2),
(3, '2012', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Incorporated &ldquo;Mehta Fincon Services Pvt. Ltd.&rdquo; the first PMS provider in Southern Gujarat</p>\r\n</body>\r\n</html>', 3),
(4, '2014', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Converted Mehta Fincon Services Pvt. Ltd. to a Public Limited Company</p>\r\n</body>\r\n</html>', 4),
(5, '2021', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Founded \"Mehta Wealth\" to provide financial services</p>\r\n</body>\r\n</html>', 5),
(6, '2022', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Incepted a separate Advisory Firm as &ldquo;Mehta Prime Wealth Limited&rdquo;</p>\r\n</body>\r\n</html>', 6);

-- --------------------------------------------------------

--
-- Table structure for table `page_content`
--

DROP TABLE IF EXISTS `page_content`;
CREATE TABLE IF NOT EXISTS `page_content` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `page_id` int(11) DEFAULT '0',
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_desc` varchar(255) DEFAULT NULL,
  `meta_keyword` varchar(255) DEFAULT NULL,
  `og_title` varchar(255) NOT NULL,
  `og_desc` varchar(355) NOT NULL,
  `og_image` varchar(255) NOT NULL,
  `descript` longtext,
  `breadcumb_img` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `page_id` (`page_id`)
) ENGINE=MyISAM AUTO_INCREMENT=10 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `page_content`
--

INSERT INTO `page_content` (`id`, `page_id`, `meta_title`, `meta_desc`, `meta_keyword`, `og_title`, `og_desc`, `og_image`, `descript`, `breadcumb_img`) VALUES
(1, 1, 'Mehta Prime Wealth - Where Money Works For You', 'Mehta Prime Wealth - Where Money Works For You', 'Mehta Prime Wealth - Where Money Works For You', 'Mehta Prime Wealth - Where Money Works For You', 'Mehta Prime Wealth - Where Money Works For You', '', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n\r\n</body>\r\n</html>', ''),
(2, 2, 'About Us', 'sfsdf', '', 'dsdsf', 'sdfdsf', 'image-2.jpg', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n\r\n</body>\r\n</html>', 'image-2.jpg'),
(3, 4, 'Awards', '', '', '', '', '', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n\r\n</body>\r\n</html>', 'image-4.jpg'),
(4, 3, 'Media', '', '', '', '', '', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n\r\n</body>\r\n</html>', 'image-3.jpg'),
(5, 5, 'Contact Us', '', '', '', '', '', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n\r\n</body>\r\n</html>', 'image-5.jpg'),
(6, 9, 'Privacy Policy', 'Privacy Policy', 'Privacy Policy', 'Privacy Policy', 'Privacy Policy', '', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p class=\"mb-2\">Your sharing of any information on this website with Mehta Prime Wealth Limited is protected and used as described in this privacy statement. Your privacy will always be protected, thanks to the efforts of Mehta Prime Wealth Limited. While visiting our website, you can be sure that if we ask for any information that may be used to identify you, it will only be used in compliance with this privacy statement.</p>\r\n<p class=\"mb-2\">Mehta Prime Wealth Limited reserves the right to update this page with changes to this policy at any time. This policy shall take effect on May 1, 2023.</p>\r\n<p class=\"mb-2\">Mehta Prime Wealth Limited is aware of how firmly faith and trust drive our partnership. Mehta Prime Wealth Limited may obtain access to its client\'s personal data, including private information, when they are accessing the resources on this website or using the services. Mehta Prime Wealth Limited has taken appropriate steps to safeguard the security of client information and its transmission over the Internet. The company is steadfastly devoted to protecting the privacy of its customers. However, it will not be held responsible in any way for the disclosure of private information in line with this privacy commitment, the terms of any applicable agreement with the customer, or for events beyond of its control. However, if necessary, we might have to give your personal information to the government, judicial authorities, our regulators, or to anyone else to whom the firm owes an obligation to disclose information in accordance with any law that applies to the firm or any of its branches. User\'s Hyperlink Policy Customers use any hyperlink to other websites at their own risk. Which in no way or manner is endorsed, monitored, or checked by Mehta Prime Wealth Limited, nor is the veracity of the opinions contained within. Any hyperlink that is set up from a third-party website to Mehta Prime Wealth Limited is not within the control of Mehta Prime Wealth Limited.</p>\r\n<div class=\"section-title text-start pt-md-5 pt-5\">\r\n<h4 class=\"\">We may collect the following information:</h4>\r\n</div>\r\n<div class=\"feature-list mt-3 px-md-1 px-0\">\r\n<ul>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".7s\">\r\n<p>Name, gender, residential / correspondence address, telephone number, date of birth, marital status, email address or other contact information;</p>\r\n</li>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".8s\">\r\n<p>Personal information including date Permanent Account Number (PAN), KYC Status, Signature and Photograph;</p>\r\n</li>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".9s\">\r\n<p>Demographic information such as gender and income</p>\r\n</li>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".9s\">\r\n<p>Bank account or other payment instrument details; or any other detail for providing services and Other information that can help us improve our services</p>\r\n</li>\r\n</ul>\r\n</div>\r\n<div class=\"section-title text-start pt-md-5 pt-5\">\r\n<h4 class=\"\">What we do with the information we gather</h4>\r\n</div>\r\n<div class=\"feature-list mt-3 px-md-1 px-0\">\r\n<ul>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".7s\">\r\n<p>To conduct Know-Your-Customer registration as required by SEBI and/or other regulatory bodies</p>\r\n</li>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".8s\">\r\n<p>To perform compliance checks and keep/maintain internal records</p>\r\n</li>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".9s\">\r\n<p>To use the information to improve our products and services</p>\r\n</li>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".9s\">\r\n<p>To periodically send emails to your registered email address about your investments, or other information which we think you may find interesting.</p>\r\n</li>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".9s\">\r\n<p>You will be free to unsubscribe from our mailing list at any time if you do not wish to receive such emails from us. From time-to-time, we may also use your information to contact you via phone or email for market research purposes.</p>\r\n</li>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".9s\">\r\n<p>We will not sell, distribute or lease your personal information to third parties unless we are required to share such information under the terms and conditions of the products and services you avail, or we are required to do so by law.</p>\r\n</li>\r\n</ul>\r\n</div>\r\n<div class=\"section-title text-start pt-md-5 pt-5\">\r\n<h4 class=\"\">Security</h4>\r\n</div>\r\n<p class=\"mb-2\">We are committed to protecting the security of your information. We have put in place appropriate physical, technological, and administrative policies to safeguard and secure the information we collect online in order to prevent unauthorised access or disclosure.</p>\r\n<div class=\"section-title text-start pt-md-5 pt-5\">\r\n<h4 class=\"\">Links to other websites</h4>\r\n</div>\r\n<p class=\"mb-2\">Our website may contain links to other websites of interest. However, once you have used these links to leave our site, you should note that we do not have any control over such third-party websites. Therefore, we cannot be responsible for the protection and privacy of any information which you provide whilst visiting such sites. You should exercise caution and look at the privacy statement applicable to the website in question.</p>\r\n<div class=\"section-title text-start pt-md-5 pt-5\">\r\n<h4 class=\"\">Controlling your personal information</h4>\r\n</div>\r\n<p class=\"mb-2\">Please tell us as soon as possible at info@mehtaprimewealth.com if you think that any of the information we have about you is inaccurate or lacking. If any information is discovered to be inaccurate, it will be updated right away.</p>\r\n<div class=\"section-title text-start pt-md-5 pt-5\">\r\n<h4 class=\"\">Security certificates</h4>\r\n</div>\r\n<p class=\"mb-2\">Mehta Prime Wealth Limited is a provider of financial services. Being a service provider that people trust with their money means that we fully appreciate and understand the security implications. We implement numerous precautions in this regard; some are structural, and some are technical.</p>\r\n<div class=\"section-title text-start pt-md-5 pt-5\">\r\n<h4 class=\"\">When it comes to data security, our goal is to ensure that:</h4>\r\n</div>\r\n<div class=\"feature-list mt-3 px-md-1 px-0\">\r\n<ul>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".7s\">\r\n<p>Your information is kept private and protected; for added security, passwords are one-way encrypted before being kept in the database.</p>\r\n</li>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".8s\">\r\n<p>The highest standards of encryption are used in all communications with you, mutual fund companies, and other service providers.</p>\r\n</li>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".9s\">\r\n<p>We don\'t share your data with third parties unless you specifically ask us to in order to complete a transaction request.</p>\r\n</li>\r\n<li class=\"wow tpfadeLeft\" data-wow-delay=\".9s\">\r\n<p>Our company has a number of technological, legal, and operational certifications and trust verifications in place to make sure we meet these objectives. Our data is hosted by premier hosting service providers, and all of our communications are encrypted using 256-bit encryption. In order to guarantee business continuity, we also regularly backup our data.</p>\r\n</li>\r\n</ul>\r\n</div>\r\n</body>\r\n</html>', 'image-9.jpg'),
(7, 6, 'Thank You', 'Thank You', 'Thank You', 'Thank You', 'Thank You', '', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<h2 class=\"mb-1 wow fadeInUp\">Thank you for your Inquiry.</h2>\r\n<p>Your inquiry is submit successfully. Our team will reply in short time.</p>\r\n</body>\r\n</html>', 'image-6.jpg'),
(8, 7, 'Page not found', 'Page not found', '', '', '', '', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n\r\n</body>\r\n</html>', ''),
(9, 10, 'Gallery', '', '', '', '', '', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n\r\n</body>\r\n</html>', 'image-10.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `page_content_section_mst`
--

DROP TABLE IF EXISTS `page_content_section_mst`;
CREATE TABLE IF NOT EXISTS `page_content_section_mst` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `title` text NOT NULL,
  `description` text NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=9 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `page_content_section_mst`
--

INSERT INTO `page_content_section_mst` (`id`, `name`, `title`, `description`) VALUES
(1, 'Home>Why choose us?', 'Why choose us?', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Mehta Prime Wealth has been forging fortunes and legacies of investors since generations. Here are the top three reasons of why you should appoint us as your ultimate partner in optimising your wealth management:</p>\r\n</body>\r\n</html>'),
(2, 'Home>Unique Features', 'Unique Features', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>At Mehta Prime Wealth, we rely on a meticulous and time-tested approach to guide our clients in achieving their financial aspirations. Our 5-step wealth management process is foolproof and empowers us to deliver customized solutions to you, along your financial journey.</p>\r\n</body>\r\n</html>'),
(3, 'Home>Products & Services', 'Products & Services', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<div class=\"row\">\r\n<div class=\"col-md-7\">\r\n<div class=\"section-title ms-1 w-100 mb-0\">\r\n<p class=\"text-start pt-1 wow fadeInUp\" data-wow-delay=\".6s\">Exclusive Services for Elite HNIs</p>\r\n</div>\r\n</div>\r\n</div>\r\n</body>\r\n</html>'),
(4, 'Home>Group Of Companies', 'Group Of Companies', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<div class=\"row align-items-start\">\r\n<div class=\"col-xl-5 col-lg-6 position-relative py-1 wow tpfadeLeft\" data-wow-delay=\".4s\">\r\n<div class=\"about-content ms-0 px-md-4\">\r\n<div class=\"section-title-content text-start mt-0\">\r\n<h2 class=\"style-strong-border-left img-custom-anim-left text-start wow tpfadeLeft\" data-wow-delay=\".7s\">Group Of Companies</h2>\r\n</div>\r\n<p class=\"img-custom-anim-left wow tpfadeLeft\" data-wow-delay=\".8s\">Our esteemed group of companies is where financial excellence meets strategic innovation. This assemblage of industry-leading firms proudly clubs expertise, technology, and a commitment to client success while providing unparalleled solutions tailored to your financial needs.</p>\r\n</div>\r\n<div class=\"mt-3 px-md-4 px-0\">\r\n<div class=\"d-flex ps-2 py-2\"><img src=\"../../../../UserFiles/mehtaprimewealth/favicon.png\" />\r\n<h6>Mehta Prime Wealth Ltd.</h6>\r\n</div>\r\n<div class=\"d-flex ps-2 py-2\"><img src=\"../../../../UserFiles/mehtaprimewealth/favicon.png\" />\r\n<h6>Mehta Prime Ventures Pvt Ltd.</h6>\r\n</div>\r\n<div class=\"d-flex ps-2 py-2\"><img src=\"../../../../UserFiles/mehtaprimewealth/favicon.png\" />\r\n<h6>Mehta Prime Foundation</h6>\r\n</div>\r\n<div class=\"d-flex ps-2 py-2\"><img src=\"../../../../UserFiles/mehtaprimewealth/favicon.png\" />\r\n<h6>Mehta Trust</h6>\r\n</div>\r\n</div>\r\n</div>\r\n<div class=\"col-xl-7 col-lg-6 mt-5 mt-lg-0 wow tpfadeRight\" data-wow-delay=\".8s\">\r\n<div class=\"about-content ms-md-0 px-md-4 pt-md-4\"><img src=\"../../../../UserFiles/mehtaprimewealth/group.jpg\" alt=\"\" width=\"100%\" /></div>\r\n</div>\r\n</div>\r\n</body>\r\n</html>'),
(5, 'Home>Who We Are?', 'Who We Are?', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<div class=\"row align-items-start\">\r\n<div class=\"col-xl-5 col-lg-6 position-relative wow tpfadeLeft\" data-wow-delay=\".4s\">\r\n<div class=\"about-one_leftbox pe-md-2 pb-md-2\">\r\n<div class=\"pbmit-image-wrapper\">\r\n<div class=\"about-image single_image-wrapper\"><img class=\"img-custom-anim-left wow tpfadeLeft\" src=\"../../../../UserFiles/mehtaprimewealth/about1.jpg\" alt=\"about-img\" width=\"429\" height=\"469\" data-wow-delay=\".7s\" /></div>\r\n</div>\r\n</div>\r\n</div>\r\n<div class=\"col-xl-7 col-lg-6 pt-md-5 wow tpfadeRight\" data-wow-delay=\".8s\">\r\n<div class=\"about-content pt-md-5 pb-md-1\">\r\n<div class=\"section-title-content mb-3\">\r\n<h2 class=\"style-strong-border-left img-custom-anim-left mb-4 wow\" data-wow-delay=\".7s\">Who We Are?</h2>\r\n</div>\r\n<p class=\"mb-3 wow tpfadeLeft\" data-wow-delay=\".8s\">Mehta Prime Wealth Ltd was incepted by the visionary Keyur Mehta, culminating his nearly three decades of experience in the financial services industry. With a humble origin of being a sub-broker, to accumulate a profound understanding of the evolving landscape of wealth creation and management, Mr Mehta created a legacy. Acknowledging the revolutionary potential of expert money management, he set out to redefine the industry norms. His professional journey has been marked with perseverance, innovation and an unshakable commitment to quality, right from the times when he established Mehta Investment alongside his father to the present times.</p>\r\n<p class=\"mb-3 wow tpfadeLeft\" data-wow-delay=\".8s\">Mehta Prime Wealth\'s mission goes beyond providing financial advice; it also facilitates and nurtures a prosperous and abundant ecosystem. At the heart of our business is a client-centric outlook that puts trust, openness, and customized service before everything. Our methods are synergised to enhance our clients\' financial well-being, align their investment plans to their objectives, and cultivate lasting connections. We maintain a keen eye on market developments and seize new opportunities, to aid our customers in confidently navigating the financial world\'s intricacies.</p>\r\n</div>\r\n</div>\r\n<div class=\"col-xl-12 col-lg-12 pb-5 position-relative wow tpfadeLeft\" data-wow-delay=\"1s\">\r\n<p class=\"mb-4 wow tpfadeLeft\" data-wow-delay=\".8s\">Our unwavering commitment to client satisfaction and post-sale connections is what defines and distinguishes Mehta Prime Wealth. We make sure that every client feels valued and understood by offering a range of tailored services including personalised reviews and meticulous documentation. Our commitment to transparency, integrity, and ideals serves as the cornerstone of our business. At Mehta Prime Wealth, we don\'t just close sales; we open relationships, forging enduring partnerships that stand the test of time.</p>\r\n</div>\r\n</div>\r\n</body>\r\n</html>'),
(6, 'About>Vision', 'Vision', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<div class=\"feature-items border-0 wow fadeInLeft\">\r\n<div class=\"icon\"><i class=\"pbmit-cleanfin-icon-think\">&nbsp;</i></div>\r\n<div class=\"content ps-md-4 pt-md-2\">\r\n<p style=\"font-size: 19px;\">To be the trusted partner in the financial journey of esteemed clients, enriching their lives through value-driven strategies that pave the way to genuine financial freedom for them and the generations to come.</p>\r\n</div>\r\n</div>\r\n</body>\r\n</html>'),
(7, 'About>Mission', 'Mission', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<div class=\"feature-items border-0 wow fadeInLeft\">\r\n<div class=\"icon\"><i class=\"pbmit-cleanfin-icon-globe\">&nbsp;</i></div>\r\n<div class=\"content ps-md-4 pt-md-2\">\r\n<p style=\"font-size: 19px;\">To simplify wealth creation and oversight for HNIs through transparent, holistic advisory and management services. We understand unique needs to deliver tailored solutions, unlocking opportunities for growth and financial well-being.</p>\r\n</div>\r\n</div>\r\n</body>\r\n</html>'),
(8, 'Footer>Follow Us', 'Follow Us', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>At Mehta Prime Wealth, we understand that you&rsquo;ve dedicated countless moments to building your wealth. Now, it&rsquo;s time to entrust it to the experts.</p>\r\n</body>\r\n</html>');

-- --------------------------------------------------------

--
-- Table structure for table `page_mst`
--

DROP TABLE IF EXISTS `page_mst`;
CREATE TABLE IF NOT EXISTS `page_mst` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `page_name` varchar(80) DEFAULT NULL,
  `page_url` varchar(30) NOT NULL,
  `isEditContent` tinyint(1) DEFAULT '1',
  `sortorder` int(11) DEFAULT '1',
  PRIMARY KEY (`id`),
  KEY `page_url` (`page_url`)
) ENGINE=MyISAM AUTO_INCREMENT=11 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `page_mst`
--

INSERT INTO `page_mst` (`id`, `page_name`, `page_url`, `isEditContent`, `sortorder`) VALUES
(1, 'Home', '', 1, 1),
(2, 'About Us', 'about-us', 1, 1),
(3, 'Media', 'media', 1, 1),
(4, 'Awards', 'awards', 1, 1),
(5, 'Contact Us', 'contact-us', 1, 1),
(6, 'Thank You', 'thanks', 1, 1),
(7, ' Page Not Found', 'page-error', 1, 1),
(9, 'Privacy Policy', 'privacy-policy', 1, 1),
(10, 'Gallery', 'gallery', 1, 1);

-- --------------------------------------------------------

--
-- Table structure for table `product_key_benefits_mst`
--

DROP TABLE IF EXISTS `product_key_benefits_mst`;
CREATE TABLE IF NOT EXISTS `product_key_benefits_mst` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `product_id` int(11) NOT NULL,
  `benefit` text NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '1',
  `sortorder` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=220 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `product_key_benefits_mst`
--

INSERT INTO `product_key_benefits_mst` (`id`, `product_id`, `benefit`, `status`, `sortorder`) VALUES
(218, 1, 'Active Risk Management', 1, 5),
(219, 1, 'Potential for Higher', 1, 6),
(217, 1, 'Greater Control', 1, 4),
(216, 1, 'Vigilant Monitoring and Rebalancing', 1, 3),
(215, 1, 'Enhanced Diversification', 1, 2),
(214, 1, 'Expert-Led Personalised Investment', 1, 1),
(155, 2, 'Potential for Higher Returns', 1, 4),
(156, 2, 'Enhanced Diversification', 1, 5),
(154, 2, 'Access to Unique Opportunities', 1, 3),
(153, 2, 'Reduced Market Correlation', 1, 2),
(162, 3, 'Tailored Financial Planning', 1, 5),
(161, 3, 'Expert Investment Strategy', 1, 4),
(160, 3, 'Proactive Tax Planning', 1, 3),
(159, 3, 'Objective Decision-Making', 1, 2),
(169, 4, 'Professional Management', 1, 6),
(168, 4, 'Tax Advantages', 1, 5),
(167, 4, 'Steady Income Stream', 1, 4),
(166, 4, 'Portfolio Diversification', 1, 3),
(173, 5, 'Capital Protection', 1, 4),
(174, 5, 'Flexibility', 1, 5),
(172, 5, 'Reduced Portfolio Volatility', 1, 3),
(179, 6, 'Promising Opportunities', 1, 5),
(180, 6, 'Long-Term Stability', 1, 6),
(178, 6, 'Currency Hedging', 1, 4),
(177, 6, 'High Growth Potential', 1, 3),
(186, 7, 'Expertise and Long-term Focus', 1, 6),
(185, 7, 'Diversification Benefits', 1, 5),
(184, 7, 'Active Ownership Approach', 1, 4),
(183, 7, 'Access to Exclusive Deals', 1, 3),
(182, 7, 'High-Profit Potential', 1, 2),
(138, 8, 'Supporting Entrepreneurship', 1, 5),
(137, 8, 'Investment Flexibility', 1, 4),
(136, 8, 'Direct Impact', 1, 3),
(135, 8, 'Exposure to Innovation', 1, 2),
(134, 8, 'High Growth Potential', 1, 1),
(144, 9, 'Tangible Asset', 1, 5),
(143, 9, 'High Liquidity', 1, 4),
(142, 9, 'Safe Haven Asset', 1, 3),
(141, 9, 'Portfolio Diversification', 1, 2),
(140, 9, 'Inflation Hedge', 1, 1),
(165, 4, 'High Liquidity', 1, 2),
(164, 4, 'Potential for Capital Appreciation', 1, 1),
(171, 5, 'Diversification', 1, 2),
(176, 6, 'Market Diversification', 1, 2),
(181, 7, 'Structured Exit Strategies', 1, 1),
(157, 2, 'Effective Portfolio Customisation', 1, 6),
(152, 2, 'Professional Management Expertise', 1, 1),
(158, 3, 'Peace of Mind', 1, 1),
(170, 5, 'Regular Income Stream', 1, 1),
(175, 6, 'Optimised Returns', 1, 1),
(139, 8, 'Early Investor Advantages', 1, 6),
(145, 9, 'Low Maintenance', 1, 6),
(163, 3, 'Access to a Network of Specialists', 1, 6),
(187, 10, 'Expert-Led Personalised Investment', 1, 1),
(188, 10, 'Active Risk Management', 1, 2),
(189, 10, 'Enhanced Diversification', 1, 3);

-- --------------------------------------------------------

--
-- Table structure for table `product_mst`
--

DROP TABLE IF EXISTS `product_mst`;
CREATE TABLE IF NOT EXISTS `product_mst` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(80) DEFAULT NULL,
  `home_description` text NOT NULL,
  `description` text,
  `path` varchar(80) NOT NULL,
  `breadcumb_img` varchar(255) NOT NULL,
  `showOnHome` tinyint(4) NOT NULL,
  `meta_prod_title` varchar(255) NOT NULL,
  `meta_prod_desc` varchar(255) NOT NULL,
  `meta_prod_keyword` varchar(255) NOT NULL,
  `og_title` text NOT NULL,
  `og_desc` text NOT NULL,
  `og_image` varchar(255) NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '0',
  `sortorder` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=12 DEFAULT CHARSET=latin1 PACK_KEYS=0;

--
-- Dumping data for table `product_mst`
--

INSERT INTO `product_mst` (`id`, `name`, `home_description`, `description`, `path`, `breadcumb_img`, `showOnHome`, `meta_prod_title`, `meta_prod_desc`, `meta_prod_keyword`, `og_title`, `og_desc`, `og_image`, `status`, `sortorder`) VALUES
(1, 'Portfolio Management Services (PMS)', 'Tailored fund-management solutions by licensed experts', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<h6>\"Managing Portfolio is the art of making choices today that will serve you well tomorrow.\"</h6>\r\n<p class=\"mt-4 mt-md-0\">Tailored to specific clients\' needs, Portfolio Management Services represent a different type of investment management approach that is created to look after the needs of individual clients, within the set parameters of risk tolerance, financial preferences and expected returns. It offers personalised solutions and a high degree of customisation that make it a great choice for high-net-worth individuals and businesses who are looking for a personalised approach.</p>\r\n<p class=\"mt-4\">The process begins with a detailed assessment of the investor\'s financial situation, investment goals, risk profile and time horizon. This initial consultation gives us a deep understanding of the client\'s needs and preferences, laying the foundation for a customised investment strategy.</p>\r\n<p class=\"mt-4\">Based on this assessment, we develop a personalised investment plan, outlining the asset allocation strategy, investment objectives and risk management approach. After the investment planning is completed, we start the implementation. To do this, we choose a diversified portfolio of securities for the client and manage them too. In addition to that, we keep consistent track of it and make any necessary changes that can help in maximising returns while managing risks well. Throughout the process, we communicate with our clients via regular reporting and updates.</p>\r\n</body>\r\n</html>', '1.jpg', '1.jpg', 1, 'Portfolio Management Services (PMS)', 'Portfolio Management Services (PMS)', 'Portfolio Management Services (PMS)', 'Portfolio Management Services (PMS)', 'Portfolio Management Services (PMS)', '', 1, 1),
(2, 'Alternative Investment Funds (AIF)', 'Diversify and fortify your portfolio with premium investment options', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<h6 class=\"mt-4 mt-md-0\">\"In investing, what is comfortable is rarely profitable.\" &mdash; Robert Arnott</h6>\r\n<p class=\"mt-4 mt-md-0\">Therefore, there has to be an investment avenue that potentially breaks the norm and builds an empire. For investors who wish to diversify their portfolios outside of conventional asset classes, investing in Alternative investment funds or AIFs is a good choice. From venture capital and real estate to hedge funds and private equity, alternative investment funds let you invest in a diverse range of investment alternatives. At Mehta Prime Wealth, we offer you access to an array of different investment strategies through AIFs and help them generate competitive risk-adjusted returns in today\'s dynamic market.</p>\r\n<p class=\"mt-4\">Our process starts with a thorough evaluation of your investment goals, risk tolerance, and liquidity requirements. This helps us tailor our AIF products to suit your specific needs and choose premier funds and managers to better the outcome. With transparency, integrity, and alignment of interests, we guarantee you access to the greatest investment opportunities available.</p>\r\n<p class=\"mt-4\">We strive to take care of our clients with constant support and proactive monitoring across the investment lifespan, with frequent updates on performance, risk mitigation, and portfolio optimisation. Beyond just helping with investments, our team is dedicated to providing exceptional client care and cultivating lasting relationships based on honesty and integrity.</p>\r\n</body>\r\n</html>', '2.jpg', '2.jpg', 1, 'Alternative Investment Funds (AIF)', 'Alternative Investment Funds (AIF)', 'Alternative Investment Funds (AIF)', 'Alternative Investment Funds (AIF)', 'Alternative Investment Funds (AIF)', '', 1, 2),
(3, 'Advisory Services', 'Tailored financial guidance and strategic planning to fulfil goals', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<h6>\"The fastest way to succeed is to take advice on it.\"</h6>\r\n<p class=\"mt-4 mt-md-0\">The role of advisory services is to help people build their wealth, providing them invaluable guidance and insight as they navigate the complicated terrain of the investment market. In this approach, we back investors in making well-informed decisions and realising their objectives by delivering specialised recommendations and expert counsel.</p>\r\n<p class=\"mt-4\">We always begin by assessing and understanding the objectives, vision and risk appetite of each client. This requires a detailed appraisal which may be conducted through extensive interviewing or gathering data by our team&rsquo;s professionals. Then we apply our knowledge coupled with innovation and critical analysis skills to come up with different strategies or options. At this stage, we work closely with the clients in investigating various alternatives before selecting the best path that leads to success.</p>\r\n<p class=\"mt-4\">The real work starts with implementation when we assist clients in carrying out their plans and missions. This often involves giving lasting assistance, keeping an eye on developments, and tweaking as necessary to guarantee the best possible results. The efficacy of our advisory services can be experienced in our drive to make a significant difference in our client\'s financial life, opening doors to new possibilities for growth and success.</p>\r\n</body>\r\n</html>', '3.jpg', '', 1, 'Advisory Services', 'Advisory Services', 'Advisory Services', 'Advisory Services', 'Advisory Services', '', 1, 3),
(4, 'Real Estate Investment Trusts (REIT)', 'Strategic asset management for portfolio expansion and growth', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<h6 class=\"mt-4 mt-md-0\">\'An investment in real estate is a surefire way to build wealth over time.\' &mdash; Sam Zell</h6>\r\n<p class=\"mt-4 mt-md-0\">Our team specialises in offering comprehensive guidance to our clients on Real Estate Investment Trusts (REITs) which is an asset class that is traded like a stock on major markets and possesses or manages income-producing real estate or associated assets. At Mehta Prime Wealth, we carefully consider each client\'s investment needs, risk tolerance, and liquidity expectations to determine which REIT option could be ideal for them. Then, our competent team does extensive due research, focusing on factors such as asset quality, management experience, and growth potential, to identify top-performing REITs. We subsequently assist clients by continuously reviewing their REIT investments and making modifications as needed to maximise returns.</p>\r\n</body>\r\n</html>', '4.jpg', '', 1, 'Real Estate Investment Trusts (REIT)', 'Real Estate Investment Trusts (REIT)', 'Real Estate Investment Trusts (REIT)', 'Real Estate Investment Trusts (REIT)', 'Real Estate Investment Trusts (REIT)', '', 1, 4),
(5, 'Fixed Income Investments', 'Preserve your capital and grow your income the right way', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<h6>\"An investment is deemed as investment only through its returns on investments.\" &mdash; Lamine Pearlheart</h6>\r\n<p class=\"mt-4 mt-md-0\">At Mehta Prime Wealth, we acknowledge and understand the value of fixed-income investments in a well-diversified portfolio. Therefore, we provide a wide range of fixed-income products, such as bonds, certificates of deposit (CDs), and treasury instruments, that are most suitable to our clients\' income requirements and risk tolerance. Our process begins with an in-depth analysis of each client\'s financial status and investing objectives. Our team of experts conducts extensive analysis to find and zero in high-quality fixed-return possibilities, taking into account credit quality, interest rate risk, and maturity profile. With regular monitoring and assistance, we ensure that our client\'s investments satisfy their long-term objectives with predecided outcomes.</p>\r\n</body>\r\n</html>', '5.jpg', '', 1, 'Fixed Income Investments', 'Fixed Income Investments', 'Fixed Income Investments', 'Fixed Income Investments', 'Fixed Income Investments', '', 1, 5),
(6, 'Global Investments', 'Explore diverse international investment opportunities for portfolio enhancement', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<h6>&ldquo;The secret to global investing is gaining an insight into the hopes and desires of the people who live and work in the countries you invest in.&rdquo; &mdash; Mark Mobius</h6>\r\n<p class=\"mt-4 mt-md-0\">Mehta Prime Wealth provides clients exposure to a wide assortment of global investment possibilities to capitalise on foreign market growth opportunities. As per each client\'s risk tolerance, investment goals, and timeline, we create a personalised global investing approach that strives to maximise their profits while successfully limiting the risk factor. Our team of analysts conducts an in-depth study to find promising prospects in a variety of regions and sectors, taking into account economic trends, geopolitical developments, and exchange rate variations. We provide continual monitoring and support, keeping customers updated on the performance of their global assets and making changes as needed to optimise returns.</p>\r\n</body>\r\n</html>', '6.jpg', '', 1, 'Global Investments', 'Global Investments', 'Global Investments', 'Global Investments', 'Global Investments', '', 1, 6),
(7, 'Private Equity Investments', 'Restructure and fortify your brand financially with private equity', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<h6 class=\"mt-4 mt-md-0\">\"Commodities tend to zig when the equity markets zag.\" - Jim Rogers</h6>\r\n<p class=\"mt-4 mt-md-0\">Mehta Prime Wealth specialises in guiding private equity investment, giving our clients a taste of rare opportunities in the private markets. With an in-depth analysis of each client\'s investment objectives, risk tolerance, and liquidity requirements, we locate potential private equity options that match their goals and interests. Our experienced team extensively studies to assess possible investments, concentrating on aspects such as industry dynamics, managerial expertise, and development prospects. We constantly track and support them, informing investors about the success of their private equity investments and advising on exit plans.</p>\r\n</body>\r\n</html>', '7.jpg', '', 1, 'Private Equity Investments', 'Private Equity Investments', 'Private Equity Investments', 'Private Equity Investments', 'Private Equity Investments', '', 1, 7),
(8, 'Start-up Investments', 'Enter the entrepreneurial realm with prudent investment strategies', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p class=\"mt-4 mt-md-0\">At Mehta Prime Wealth, we recognize the potential for outsized returns in the start-up ecosystem and offer guidance on investing in early-stage companies. Our process begins with a thorough evaluation of each client\'s risk tolerance, investment objectives, and time horizon. We then identify promising start-up opportunities that align with their goals and preferences. Our experienced team conducts extensive due diligence to assess the viability of potential investments, considering factors such as market opportunity, business model, and management team. We provide ongoing monitoring and support, helping clients navigate the unique challenges and opportunities of investing in start-ups and maximizing the potential for long-term growth.</p>\r\n</body>\r\n</html>', '8.jpg', '', 1, 'Start-up Investments', 'Start-up Investments', 'Start-up Investments', 'Start-up Investments', 'Start-up Investments', '', 1, 8),
(9, 'Gold Investments', 'Profit-oriented purchase, selling and management of gold assets', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p class=\"mt-4 mt-md-0\">Mehta Prime Wealth offers guidance on investing in gold, providing our clients with exposure to this valuable asset class as a hedge against inflation and geopolitical uncertainty. Our process begins with a comprehensive assessment of each client\'s investment goals, risk tolerance, and time horizon. We then develop a customized gold investment strategy tailored to their needs and preferences. Our experienced team conducts thorough research to identify the most suitable gold investment vehicles, including physical gold, gold ETFs, and gold mining stocks. We provide ongoing monitoring and support, keeping clients informed about the performance of their gold investments and making adjustments as needed to optimize returns.</p>\r\n</body>\r\n</html>', '9.jpg', '', 1, 'Gold Investments', 'Gold Investments', 'Gold Investments', 'Gold Investments', 'Gold Investments', '', 1, 9),
(10, 'Home Description\'\' ,!TEst\"\"\"?shs', 'Home Description\'\' ,!TEst\"\"\"?shs', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Home Description\'\' ,!TEst\"\"\"?shs</p>\r\n</body>\r\n</html>', '10.jpg', '', 1, 'Home Description\'\' ,!TEst\"\"\"?shs', 'Home Description\'\' ,!TEst\"\"\"?shs', 'Home Description\'\' ,!TEst\"\"\"?shs', 'Home Description\'\' ,!TEst\"\"\"?shs', 'Home Description\'\' ,!TEst\"\"\"?shs', '', 0, 10),
(11, 'Test', 'tytyu thjis are', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n\r\n</body>\r\n</html>', '11.jpg', '', 1, '', '', '', '', '', '', 1, 11);

-- --------------------------------------------------------

--
-- Table structure for table `setting_mst`
--

DROP TABLE IF EXISTS `setting_mst`;
CREATE TABLE IF NOT EXISTS `setting_mst` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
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
  `login_link` text NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `setting_mst`
--

INSERT INTO `setting_mst` (`id`, `use_mail`, `smtp_host_mail`, `smtp_usr_nm_mail`, `smtp_pswrd_mail`, `use_ssl_mail`, `sender_email_id_mail`, `sender_nm_mail`, `meta_title`, `meta_desc`, `meta_keyword`, `meta_keyword_show`, `meta_robots`, `og_show`, `og_title`, `og_desc`, `og_image`, `og_url`, `workspace_video`, `login_link`) VALUES
(1, 1, 'smtp.gmail.com', 'Inquiry.mpwl@gmail.com', 'rtyh watv jmuw jejj', 1, 'info@mehtaprimewealth.com', 'Mehta Prime Wealth - Where Money Works For You', 'Mehta Prime Wealth - Where Money Works For You', 'Mehta Prime Wealth - Where Money Works For You', 'Mehta Prime Wealth - Where Money Works For You', 0, 'Index, Follow', 0, 'Mehta Prime Wealth - Where Money Works For You', 'Mehta Prime Wealth - Where Money Works For You', 'image-1.jpg', 'mehtaprimewealth.com', 'https://www.youtube.com/watch?v=IS8r08EceMY', 'https://mehtaprimewealth.investwell.app/app/#/login');

-- --------------------------------------------------------

--
-- Table structure for table `social_media_mst`
--

DROP TABLE IF EXISTS `social_media_mst`;
CREATE TABLE IF NOT EXISTS `social_media_mst` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `icon_code` varchar(50) NOT NULL,
  `social_link` text NOT NULL,
  `target_blank` tinyint(1) NOT NULL,
  `status` tinyint(1) NOT NULL,
  `sortorder` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=6 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `social_media_mst`
--

INSERT INTO `social_media_mst` (`id`, `name`, `icon_code`, `social_link`, `target_blank`, `status`, `sortorder`) VALUES
(1, 'Instagram', 'ri-instagram-line', 'https://www.instagram.com/mehta_prime_wealth/', 1, 1, 3),
(2, 'Linkedin', 'ri-linkedin-line', 'https://www.linkedin.com/in/mehta-prime-wealth-599613241/', 1, 1, 1),
(3, 'Facebook', 'ri-facebook-fill', 'https://www.facebook.com/profile.php?id=61557358598193', 1, 1, 2),
(4, 'Twitter', 'ri-twitter-x-fill', 'https://twitter.com/mehta_prime', 1, 1, 4),
(5, 'Youtube', 'ri-youtube-fill', 'https://www.youtube.com/@mehtaprimewealthltd.', 1, 1, 5);

-- --------------------------------------------------------

--
-- Table structure for table `sysadmin`
--

DROP TABLE IF EXISTS `sysadmin`;
CREATE TABLE IF NOT EXISTS `sysadmin` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(80) DEFAULT NULL,
  `email_id` varchar(255) NOT NULL,
  `login_id` varchar(16) DEFAULT NULL,
  `password` varchar(255) CHARACTER SET latin1 COLLATE latin1_bin DEFAULT NULL,
  `user_type` enum('U','S') DEFAULT 'U',
  `user_permission` varchar(255) NOT NULL,
  `last_loggedin` datetime NOT NULL,
  `token` varchar(30) NOT NULL,
  `status` tinyint(1) NOT NULL,
  `date_created` date NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `sysadmin`
--

INSERT INTO `sysadmin` (`id`, `name`, `email_id`, `login_id`, `password`, `user_type`, `user_permission`, `last_loggedin`, `token`, `status`, `date_created`) VALUES
(1, 'Admin', 'info@mehtaprimewealth.com', 'admin', '21232f297a57a5a743894a0e4a801fc3', 'U', '1', '2023-10-28 06:32:36', '', 1, '2023-10-28');

-- --------------------------------------------------------

--
-- Table structure for table `team_category_mst`
--

DROP TABLE IF EXISTS `team_category_mst`;
CREATE TABLE IF NOT EXISTS `team_category_mst` (
  `id` int(10) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '0',
  `sortorder` int(10) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `sortorder` (`sortorder`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `team_category_mst`
--

INSERT INTO `team_category_mst` (`id`, `title`, `status`, `sortorder`) VALUES
(1, 'Key Management', 1, 1),
(2, 'Core Team', 1, 2),
(3, 'Support Staff', 1, 3);

-- --------------------------------------------------------

--
-- Table structure for table `team_mst`
--

DROP TABLE IF EXISTS `team_mst`;
CREATE TABLE IF NOT EXISTS `team_mst` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `team_cat_id` int(11) NOT NULL,
  `name` varchar(160) NOT NULL,
  `designation` varchar(255) NOT NULL,
  `education` text NOT NULL,
  `path` varchar(160) NOT NULL,
  `description` text NOT NULL,
  `status` tinyint(1) NOT NULL,
  `sortorder` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `status` (`status`),
  KEY `sortorder` (`sortorder`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `team_mst`
--

INSERT INTO `team_mst` (`id`, `team_cat_id`, `name`, `designation`, `education`, `path`, `description`, `status`, `sortorder`) VALUES
(1, 1, 'Mr. Jeevan Mehta', 'Chairman Emeritus', '', '1.jpg', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Mr Jeevan Mehta\'s roots in the financial market for offering resource management services go back to the times when the industry was at a nascent stage. His visionary approach revolutionised the management of personal resources, championing transparency amidst a landscape marred by mis-selling. His decades of dedicated work in the same direction paved the virtuous path before passing the torch to Mr Keyur Mehta, making this cause almost noble.</p>\r\n<p>Today, Mr Jeevan Mehta holds the esteemed position of chairman emeritus at Mehta Prime Wealth. Added to this, his stewardship extends to the role of trustee spanning over a decade at a prominent educational institution in Nashik. Even within the community, he remains an influential figure, actively contributing as a member of the Rotary Club, embodying the essence of service and leadership.</p>\r\n</body>\r\n</html>', 1, 1),
(2, 1, 'Mr. Keyur Mehta', 'Founder Chairman, Mehta Prime Wealth Ltd', '', '2.jpg', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>With over 27 years of dedicated service in the financial industry, Mr Keyur Mehta, as the Founder Chairman of Mehta Prime Wealth Ltd, has steered the company from its modest beginnings in a 150-square-foot space to a thriving 4000-square-foot establishment driven by corporate ethos and advanced infrastructure. Commencing with sub-broking, he has elevated Mehta Prime Wealth Ltd to the pinnacle of Gujarat\'s wealth management landscape, catering to discerning HNI and Ultra HNI clientele across diverse profiles. Recognizing the imperative nature of wealth management for his clients spearheaded tailored investment strategies known for their transparency and a proven performance history. Unmatched retention record is a testament to his dedication to client satisfaction and the friendly client connections he fostered. He has been a member of the Southern Gujarat Chamber of Commerce and Industry\'s Capital Market Committee for more than 10 years as an appreciation for his services.</p>\r\n</body>\r\n</html>', 1, 2),
(3, 1, 'Ms. Chaitry Desai', 'Director', '', '3.jpg', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Ten years ago, Ms Chaitry Desai embarked on her journey in the financial industry, with Mehta Prime Wealth as a junior relationship manager. Through steadfast dedication and unwavering commitment, she has ascended the corporate ladder to the esteemed position of Director. Renowned for her unparalleled client engagement prowess, she has earned the coveted title of Employee of the Year for three consecutive years, a testament to her exceptional skills and dedication. Ms Desai\'s illustrious career serves as a beacon of inspiration for aspiring women in her field, both in their professional pursuits and personal endeavours. With a wealth of experience in nurturing relationships with Ultra High Net Worth Individuals, she has emerged as a preeminent expert in resource management within the vibrant landscape of South Gujarat.</p>\r\n</body>\r\n</html>', 1, 3),
(4, 2, 'Mr. Nirag Shah', 'Equity Research Analyst', '', '4.jpg', '', 1, 1),
(5, 2, 'Mr. Mehul Patel', 'Senior Wealth Manager', '', '5.jpg', '', 1, 2),
(6, 2, 'Mr. Pravin Samala', 'Head of Research & IT', '', '6.jpg', '', 1, 3),
(7, 2, 'Ms. Sejal Modi', 'Head of Operations & Complience', '', '7.jpg', '', 1, 4),
(8, 2, 'Ms. Riva Shah', 'Assitant Manager - Operations', '', '8.jpg', '', 1, 5),
(9, 3, 'Mr. Kartik Rathva', 'Support Staff', '', '9.jpg', '', 0, 1),
(10, 3, 'Mr. Vikas Khemnani', 'Support Staff', '', '10.jpg', '', 0, 2);

-- --------------------------------------------------------

--
-- Table structure for table `tracking_code_mst`
--

DROP TABLE IF EXISTS `tracking_code_mst`;
CREATE TABLE IF NOT EXISTS `tracking_code_mst` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `track_code_name` varchar(255) NOT NULL,
  `track_code` longtext NOT NULL,
  `display_position` tinytext NOT NULL,
  `status` tinyint(1) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `tracking_code_mst`
--

INSERT INTO `tracking_code_mst` (`id`, `track_code_name`, `track_code`, `display_position`, `status`) VALUES
(1, 'Whatsapp', '<a href=\"https://api.whatsapp.com/send?phone=917575006069&text=Hi\" class=\"wp-float d-none d-md-block\" target=\"_blank\">\r\n         <i class=\"ri-whatsapp-line my-wp-float\"></i>\r\n</a>', '1', 1);

-- --------------------------------------------------------

--
-- Table structure for table `unique_features`
--

DROP TABLE IF EXISTS `unique_features`;
CREATE TABLE IF NOT EXISTS `unique_features` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `icon` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `background` varchar(255) NOT NULL,
  `status` tinyint(1) NOT NULL,
  `sortorder` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=7 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `unique_features`
--

INSERT INTO `unique_features` (`id`, `title`, `icon`, `description`, `background`, `status`, `sortorder`) VALUES
(1, 'Needs Evaluation', '1.png', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Foremost, your life needs and desires are thoroughly studied to gain insights into your priorities.</p>\r\n</body>\r\n</html>', '#ffeee8', 1, 1),
(2, 'Resource Analysis', '2.jpg', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>A comprehensive analysis is conducted to estimate the resources required to realise those goals.</p>\r\n</body>\r\n</html>', '#ffe9e8', 1, 2),
(3, 'Asset Allocation', '3.jpg', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Opportunities for streamlining the existing financial resources are identified, prioritised, and implemented.</p>\r\n</body>\r\n</html>', '#f8f9fa', 1, 3),
(4, 'Personalised Guidance', '4.jpg', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Tailored investment recommendations are provided per your long-term needs and risk propensity.</p>\r\n</body>\r\n</html>', '#ffeee8', 1, 4),
(5, 'Assessment & Adjustments', '5.jpg', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Your investments&rsquo; performance is consistently monitored and proactively adjusted to align with your goals.</p>\r\n</body>\r\n</html>', '#fff3ee', 1, 5),
(6, 'Test West', '6.jpg', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>A comprehensive analysis is conducted to estimate the resources required to realise those goals.</p>\r\n</body>\r\n</html>', '#ffe9e8', 0, 6);

-- --------------------------------------------------------

--
-- Table structure for table `url_mst`
--

DROP TABLE IF EXISTS `url_mst`;
CREATE TABLE IF NOT EXISTS `url_mst` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `ref_id` int(11) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `module` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `ref_id` (`ref_id`),
  KEY `slug` (`slug`),
  KEY `module` (`module`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `url_mst`
--

INSERT INTO `url_mst` (`id`, `ref_id`, `slug`, `module`) VALUES
(1, 1, '', 'page'),
(2, 2, 'about-us', 'page'),
(3, 3, 'media', 'page'),
(4, 4, 'awards', 'page'),
(5, 5, 'contact-us', 'page'),
(6, 1, 'portfolio-management-services-pms', 'product'),
(7, 2, 'alternative-investment-funds-aif', 'product'),
(8, 3, 'advisory-services', 'product'),
(9, 4, 'real-estate-investment-trusts-reit', 'product'),
(10, 5, 'fixed-income-investments', 'product'),
(11, 6, 'global-investments', 'product'),
(12, 7, 'private-equity-investments', 'product'),
(13, 8, 'start-up-investments', 'product'),
(14, 9, 'gold-investments', 'product'),
(15, 6, 'thanks', 'page'),
(16, 7, 'page-error', 'page'),
(17, 8, '', 'page'),
(18, 9, 'privacy-policy', 'page'),
(19, 10, 'home-description-test-shs', 'product'),
(20, 11, 'test', 'product'),
(21, 10, 'gallery', 'page');

-- --------------------------------------------------------

--
-- Table structure for table `why_us`
--

DROP TABLE IF EXISTS `why_us`;
CREATE TABLE IF NOT EXISTS `why_us` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `icon` varchar(50) NOT NULL,
  `description` text NOT NULL,
  `status` tinyint(1) NOT NULL,
  `sortorder` int(11) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=4 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `why_us`
--

INSERT INTO `why_us` (`id`, `title`, `icon`, `description`, `status`, `sortorder`) VALUES
(1, 'Domain Expertise', '1.png', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>Our team of professionals brings a wealth of experience to the table. Leverage their deep understanding of financial markets, investment strategies, and risk management to navigate complex market conditions and unlock sustainable, long-term growth for your investment.</p>\r\n</body>\r\n</html>', 1, 1),
(2, 'Sharp Focus on HNI & UHNI', '2.png', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>We understand the unique needs of High Net Worth Individuals (HNWIs) and Ultra High Net Worth Individuals (UHNIs) are driven by their complex financial landscape and significant assets. We leverage growth-oriented strategies and personalised offerings to guide them towards achieving their financial goals and attaining peace of mind.</p>\r\n</body>\r\n</html>', 1, 2),
(3, 'Ethics and Trust', '3.png', '<!DOCTYPE html>\r\n<html>\r\n<head>\r\n</head>\r\n<body>\r\n<p>By prioritising transparency, acting with fiduciary responsibility, and keeping your interests at the forefront, we establish trust and become your valued, long-term partner. Our data-driven approach, built on in-depth research, ensures we uphold high ethical standards and we guide you with confidence.</p>\r\n</body>\r\n</html>', 1, 3);

-- --------------------------------------------------------

--
-- Table structure for table `workspace_mst`
--

DROP TABLE IF EXISTS `workspace_mst`;
CREATE TABLE IF NOT EXISTS `workspace_mst` (
  `id` int(10) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `path` varchar(255) DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT '0',
  `sortorder` int(10) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `sortorder` (`sortorder`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `workspace_mst`
--

INSERT INTO `workspace_mst` (`id`, `title`, `path`, `status`, `sortorder`) VALUES
(1, '', '1.jpg', 1, 2),
(2, '', '2.jpg', 1, 3),
(3, '', '3.jpg', 1, 4),
(4, '', '4.jpg', 1, 1),
(5, '', '5.jpg', 1, 5),
(6, '', '6.jpg', 1, 6),
(7, '', '7.jpg', 1, 7),
(8, '', '8.jpg', 1, 8),
(9, '', '9.jpg', 1, 9),
(10, '', '10.jpg', 1, 10),
(11, '', '11.jpg', 1, 11),
(12, '', '12.jpg', 1, 12),
(13, '', '13.jpg', 1, 13),
(14, '', '14.jpg', 1, 14),
(15, '', '15.jpg', 1, 15),
(16, '', '16.jpg', 1, 16);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
