CREATE TABLE `favoriteHotels` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`hotelId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`location` varchar(255),
	`pricePerNight` decimal(10,2),
	`rating` decimal(3,1),
	`imageUrl` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `favoriteHotels_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `favoriteItineraries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`itineraryId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text,
	`price` decimal(10,2),
	`duration` varchar(100),
	`imageUrl` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `favoriteItineraries_id` PRIMARY KEY(`id`)
);
