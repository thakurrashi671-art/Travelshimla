CREATE TABLE `weatherAlertLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`alertId` int NOT NULL,
	`userId` int NOT NULL,
	`attractionId` varchar(100) NOT NULL,
	`attractionName` varchar(255) NOT NULL,
	`alertType` varchar(50) NOT NULL,
	`condition` varchar(100) NOT NULL,
	`currentValue` decimal(5,2),
	`threshold` decimal(5,2),
	`notificationSent` boolean NOT NULL DEFAULT false,
	`notificationMethod` varchar(50),
	`message` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `weatherAlertLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `weatherAlerts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`attractionId` varchar(100) NOT NULL,
	`attractionName` varchar(255) NOT NULL,
	`alertType` enum('temperature','rain','wind','visibility','all') NOT NULL,
	`condition` varchar(100) NOT NULL,
	`threshold` decimal(5,2),
	`isActive` boolean NOT NULL DEFAULT true,
	`notificationMethod` enum('email','push','both') NOT NULL DEFAULT 'both',
	`lastAlertSent` timestamp,
	`alertCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `weatherAlerts_id` PRIMARY KEY(`id`)
);
