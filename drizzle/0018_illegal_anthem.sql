CREATE TABLE `bookingReminders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`bookingId` int NOT NULL,
	`userId` int NOT NULL,
	`bookingType` enum('itinerary','hotel','tour') NOT NULL,
	`bookingDate` date NOT NULL,
	`bookingTitle` varchar(255) NOT NULL,
	`reminderType` enum('one_week','three_days','one_day','same_day','custom') NOT NULL,
	`reminderTime` varchar(8),
	`daysBeforeBooking` int,
	`isActive` boolean NOT NULL DEFAULT true,
	`remindersSent` int NOT NULL DEFAULT 0,
	`lastReminderSent` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `bookingReminders_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `inAppNotifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`message` text NOT NULL,
	`type` enum('reminder','alert','info','success','warning') NOT NULL DEFAULT 'info',
	`relatedBookingId` int,
	`relatedBookingType` varchar(50),
	`actionUrl` varchar(500),
	`isRead` boolean NOT NULL DEFAULT false,
	`readAt` timestamp,
	`expiresAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `inAppNotifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `reminderHistory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`reminderId` int NOT NULL,
	`userId` int NOT NULL,
	`bookingId` int NOT NULL,
	`bookingType` varchar(50) NOT NULL,
	`reminderType` varchar(50) NOT NULL,
	`notificationMethod` enum('email','sms','push','in_app') NOT NULL,
	`subject` varchar(255),
	`message` text,
	`status` enum('sent','failed','pending','bounced') NOT NULL DEFAULT 'pending',
	`sentAt` timestamp,
	`failureReason` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `reminderHistory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `reminderPreferences` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`emailReminders` boolean NOT NULL DEFAULT true,
	`smsReminders` boolean NOT NULL DEFAULT false,
	`pushReminders` boolean NOT NULL DEFAULT true,
	`inAppReminders` boolean NOT NULL DEFAULT true,
	`oneWeekBefore` boolean NOT NULL DEFAULT true,
	`threeDaysBefore` boolean NOT NULL DEFAULT true,
	`oneDayBefore` boolean NOT NULL DEFAULT true,
	`sameDayReminder` boolean NOT NULL DEFAULT false,
	`quietHoursEnabled` boolean NOT NULL DEFAULT false,
	`quietHoursStart` varchar(8),
	`quietHoursEnd` varchar(8),
	`combineReminders` boolean NOT NULL DEFAULT true,
	`includeItinerary` boolean NOT NULL DEFAULT true,
	`includeWeatherInfo` boolean NOT NULL DEFAULT true,
	`includeTravelTips` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `reminderPreferences_id` PRIMARY KEY(`id`),
	CONSTRAINT `reminderPreferences_userId_unique` UNIQUE(`userId`)
);
