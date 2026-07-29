CREATE TABLE `hotelCartItems` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`hotelName` varchar(255) NOT NULL,
	`pricePerNight` int NOT NULL,
	`nights` int NOT NULL DEFAULT 1,
	`totalPrice` int NOT NULL,
	`itineraryType` varchar(100) NOT NULL,
	`checkInDate` timestamp,
	`checkOutDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `hotelCartItems_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `itineraryCartItems` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`itineraryType` varchar(100) NOT NULL,
	`itineraryName` varchar(255) NOT NULL,
	`price` int NOT NULL,
	`duration` varchar(100) NOT NULL,
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `itineraryCartItems_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `phonePePayments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`orderId` int,
	`amount` int NOT NULL,
	`paymentStatus` enum('pending','completed','failed','cancelled') NOT NULL DEFAULT 'pending',
	`transactionId` varchar(255),
	`upiTransactionId` varchar(255),
	`verificationCode` varchar(100),
	`verifiedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `phonePePayments_id` PRIMARY KEY(`id`),
	CONSTRAINT `phonePePayments_transactionId_unique` UNIQUE(`transactionId`)
);
