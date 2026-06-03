CREATE TABLE `itineraryBookings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`itineraryName` varchar(255) NOT NULL,
	`itineraryType` varchar(100) NOT NULL,
	`price` int NOT NULL,
	`duration` varchar(100) NOT NULL,
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `itineraryBookings_id` PRIMARY KEY(`id`)
);
