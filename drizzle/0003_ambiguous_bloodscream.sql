CREATE TABLE `notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`title` varchar(255) NOT NULL,
	`message` text NOT NULL,
	`type` enum('info','success','warning','error','promotional','booking','alert') NOT NULL DEFAULT 'info',
	`isRead` int NOT NULL DEFAULT 0,
	`actionUrl` varchar(500),
	`actionText` varchar(100),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`expiresAt` timestamp,
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
