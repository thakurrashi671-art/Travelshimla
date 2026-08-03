CREATE TABLE `attractionReviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`attractionId` varchar(100) NOT NULL,
	`attractionName` varchar(255) NOT NULL,
	`rating` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`review` text NOT NULL,
	`visitDate` date,
	`helpful` int NOT NULL DEFAULT 0,
	`unhelpful` int NOT NULL DEFAULT 0,
	`status` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
	`moderatedBy` int,
	`moderationNotes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `attractionReviews_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `bookingCancellations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`bookingId` int NOT NULL,
	`userId` int NOT NULL,
	`cancellationReason` text,
	`cancellationPolicy` varchar(50) NOT NULL,
	`refundAmount` decimal(10,2) NOT NULL,
	`refundStatus` enum('pending','processed','failed') NOT NULL DEFAULT 'pending',
	`refundDate` timestamp,
	`cancellationDate` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `bookingCancellations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `bookingReschedulings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`bookingId` int NOT NULL,
	`userId` int NOT NULL,
	`originalStartDate` date NOT NULL,
	`originalEndDate` date NOT NULL,
	`newStartDate` date NOT NULL,
	`newEndDate` date NOT NULL,
	`rescheduleReason` text,
	`rescheduleFee` decimal(10,2) NOT NULL DEFAULT 0,
	`status` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
	`approvedBy` int,
	`approvalNotes` text,
	`rescheduleDate` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `bookingReschedulings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `paymentTransactions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`bookingId` int NOT NULL,
	`userId` int NOT NULL,
	`amount` decimal(10,2) NOT NULL,
	`currency` varchar(3) NOT NULL DEFAULT 'INR',
	`paymentMethod` enum('stripe','phonepe','upi','card','wallet') NOT NULL,
	`transactionId` varchar(255) NOT NULL,
	`status` enum('pending','success','failed','refunded') NOT NULL DEFAULT 'pending',
	`receiptUrl` varchar(500),
	`refundedAmount` decimal(10,2) NOT NULL DEFAULT 0,
	`refundDate` timestamp,
	`paymentDate` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `paymentTransactions_id` PRIMARY KEY(`id`),
	CONSTRAINT `paymentTransactions_transactionId_unique` UNIQUE(`transactionId`)
);
--> statement-breakpoint
CREATE TABLE `seasonalInformation` (
	`id` int AUTO_INCREMENT NOT NULL,
	`attractionId` varchar(100) NOT NULL,
	`attractionName` varchar(255) NOT NULL,
	`season` enum('spring','summer','autumn','winter') NOT NULL,
	`temperature` varchar(50),
	`rainfall` varchar(50),
	`bestActivities` text,
	`weatherDescription` text,
	`clothingRecommendations` text,
	`crowdLevel` enum('low','moderate','high','very_high') NOT NULL,
	`priceLevel` enum('budget','moderate','premium') NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `seasonalInformation_id` PRIMARY KEY(`id`),
	CONSTRAINT `seasonalInformation_attractionId_unique` UNIQUE(`attractionId`)
);
