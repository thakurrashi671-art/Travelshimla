CREATE TABLE `productReviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`productId` varchar(100) NOT NULL,
	`productType` enum('hotel','tour','restaurant','guide','transport','activity') NOT NULL,
	`rating` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`verified` boolean NOT NULL DEFAULT false,
	`helpful` int NOT NULL DEFAULT 0,
	`unhelpful` int NOT NULL DEFAULT 0,
	`status` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
	`moderatedBy` int,
	`moderationNotes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `productReviews_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `bookingReschedulings` MODIFY COLUMN `rescheduleFee` decimal(10,2) NOT NULL DEFAULT '0';--> statement-breakpoint
ALTER TABLE `paymentTransactions` MODIFY COLUMN `refundedAmount` decimal(10,2) NOT NULL DEFAULT '0';