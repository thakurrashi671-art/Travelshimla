CREATE TABLE `bookingConfirmations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`itineraryType` varchar(100) NOT NULL,
	`itineraryName` varchar(255) NOT NULL,
	`slotId` int NOT NULL,
	`bookingDate` date NOT NULL,
	`startTime` varchar(10) NOT NULL,
	`endTime` varchar(10) NOT NULL,
	`hotelName` varchar(255),
	`numberOfGuests` int NOT NULL DEFAULT 1,
	`totalPrice` int NOT NULL,
	`guestName` varchar(255) NOT NULL,
	`guestEmail` varchar(320) NOT NULL,
	`guestPhone` varchar(20) NOT NULL,
	`specialRequests` text,
	`bookingStatus` enum('pending','confirmed','cancelled','completed') NOT NULL DEFAULT 'pending',
	`paymentStatus` enum('pending','completed','failed') NOT NULL DEFAULT 'pending',
	`confirmationCode` varchar(50),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `bookingConfirmations_id` PRIMARY KEY(`id`),
	CONSTRAINT `bookingConfirmations_confirmationCode_unique` UNIQUE(`confirmationCode`)
);
--> statement-breakpoint
CREATE TABLE `bookingTimeSlots` (
	`id` int AUTO_INCREMENT NOT NULL,
	`itineraryType` varchar(100) NOT NULL,
	`date` date NOT NULL,
	`startTime` varchar(10) NOT NULL,
	`endTime` varchar(10) NOT NULL,
	`maxCapacity` int NOT NULL DEFAULT 10,
	`currentBookings` int NOT NULL DEFAULT 0,
	`price` int NOT NULL,
	`isAvailable` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `bookingTimeSlots_id` PRIMARY KEY(`id`)
);
