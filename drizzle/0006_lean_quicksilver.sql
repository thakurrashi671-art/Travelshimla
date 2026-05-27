CREATE TABLE `hotelBookings` (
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
	CONSTRAINT `hotelBookings_id` PRIMARY KEY(`id`)
);
