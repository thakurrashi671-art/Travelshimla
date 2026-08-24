CREATE TABLE `communityComments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`threadKey` varchar(100) NOT NULL,
	`parentId` int,
	`authorName` varchar(80) NOT NULL,
	`authorToken` varchar(128) NOT NULL,
	`body` text NOT NULL,
	`likes` int NOT NULL DEFAULT 0,
	`deleted` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `communityComments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
INSERT INTO `communityComments` (`threadKey`, `parentId`, `authorName`, `authorToken`, `body`, `likes`, `deleted`)
SELECT 'community-gallery', NULL, 'Travel Shimla Team', 'travel-shimla-starter-root-v1', 'Welcome to the community discussion. Share practical questions and tips to help fellow visitors plan their Shimla time.', 0, false
WHERE NOT EXISTS (
  SELECT 1 FROM `communityComments` WHERE `authorToken` = 'travel-shimla-starter-root-v1'
);
--> statement-breakpoint
SET @starter_comment_id = (
  SELECT `id` FROM `communityComments` WHERE `authorToken` = 'travel-shimla-starter-root-v1' LIMIT 1
);
--> statement-breakpoint
INSERT INTO `communityComments` (`threadKey`, `parentId`, `authorName`, `authorToken`, `body`, `likes`, `deleted`)
SELECT 'community-gallery', @starter_comment_id, 'Travel Shimla Team', 'travel-shimla-starter-reply-v1', 'Use Reply to keep related tips together. You can also like helpful notes and manage comments you post from this browser.', 0, false
WHERE NOT EXISTS (
  SELECT 1 FROM `communityComments` WHERE `authorToken` = 'travel-shimla-starter-reply-v1'
);
