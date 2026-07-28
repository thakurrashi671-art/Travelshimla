CREATE TABLE `phonepeConfig` (
	`id` int AUTO_INCREMENT NOT NULL,
	`qrCodeImage` text NOT NULL,
	`upiId` varchar(255) NOT NULL,
	`merchantName` varchar(255) NOT NULL,
	`isActive` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `phonepeConfig_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tourBookingParticipants` (
	`id` int AUTO_INCREMENT NOT NULL,
	`bookingId` int NOT NULL,
	`participantName` varchar(255) NOT NULL,
	`participantEmail` varchar(320),
	`participantPhone` varchar(20),
	`participantAge` int,
	`specialRequirements` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `tourBookingParticipants_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tourBookings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`tourId` int NOT NULL,
	`bookingCode` varchar(50) NOT NULL,
	`bookingDate` date NOT NULL,
	`groupSize` int NOT NULL,
	`basePrice` decimal(10,2) NOT NULL,
	`totalPrice` decimal(10,2) NOT NULL,
	`taxAmount` decimal(10,2) DEFAULT '0',
	`discountAmount` decimal(10,2) DEFAULT '0',
	`paymentStatus` enum('pending','completed','failed','refunded') DEFAULT 'pending',
	`bookingStatus` enum('confirmed','cancelled','completed') DEFAULT 'confirmed',
	`specialRequests` text,
	`cancellationReason` text,
	`cancelledAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `tourBookings_id` PRIMARY KEY(`id`),
	CONSTRAINT `tourBookings_bookingCode_unique` UNIQUE(`bookingCode`)
);
--> statement-breakpoint
CREATE TABLE `tourPayments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`bookingId` int NOT NULL,
	`amount` decimal(10,2) NOT NULL,
	`paymentMethod` enum('phonepe','stripe','manual') NOT NULL,
	`transactionId` varchar(255),
	`phonepeQrCode` text,
	`paymentStatus` enum('pending','completed','failed') DEFAULT 'pending',
	`verificationCode` varchar(100),
	`verifiedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `tourPayments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tourReviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`bookingId` int NOT NULL,
	`userId` int NOT NULL,
	`tourId` int NOT NULL,
	`rating` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`comment` text,
	`helpful` int DEFAULT 0,
	`notHelpful` int DEFAULT 0,
	`verified` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `tourReviews_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tours` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`shortDescription` varchar(500),
	`category` enum('adventure','cultural','nature','heritage') NOT NULL,
	`difficulty` enum('easy','moderate','challenging') NOT NULL,
	`duration` int NOT NULL,
	`groupSizeMin` int NOT NULL DEFAULT 2,
	`groupSizeMax` int NOT NULL DEFAULT 10,
	`basePrice` decimal(10,2) NOT NULL,
	`rating` decimal(3,1) DEFAULT '0',
	`reviewCount` int DEFAULT 0,
	`imageUrl` text,
	`highlights` text,
	`itinerary` text,
	`includedServices` text,
	`excludedServices` text,
	`languages` varchar(255),
	`meetingPoint` varchar(255),
	`emergencyContact` varchar(20),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `tours_id` PRIMARY KEY(`id`)
);
