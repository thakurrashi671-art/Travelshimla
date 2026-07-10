CREATE TABLE `notificationPreferences` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`infoEnabled` int NOT NULL DEFAULT 1,
	`successEnabled` int NOT NULL DEFAULT 1,
	`warningEnabled` int NOT NULL DEFAULT 1,
	`errorEnabled` int NOT NULL DEFAULT 1,
	`promotionalEnabled` int NOT NULL DEFAULT 1,
	`bookingEnabled` int NOT NULL DEFAULT 1,
	`alertEnabled` int NOT NULL DEFAULT 1,
	`emailNotificationsEnabled` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `notificationPreferences_id` PRIMARY KEY(`id`),
	CONSTRAINT `notificationPreferences_userId_unique` UNIQUE(`userId`)
);
