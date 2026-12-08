CREATE TABLE `attempts` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`module_id` text NOT NULL,
	`mode` text NOT NULL,
	`correct` integer NOT NULL,
	`total` integer NOT NULL,
	`elapsed_ms` integer NOT NULL,
	`completed_at` integer NOT NULL,
	`eligible` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `attempts_owner` ON `attempts` (`user_id`);--> statement-breakpoint
CREATE INDEX `attempts_rank` ON `attempts` (`module_id`,`eligible`);--> statement-breakpoint
CREATE TABLE `bookmarks` (
	`user_id` text NOT NULL,
	`question_id` text NOT NULL,
	`module_id` text NOT NULL,
	`snapshot` text NOT NULL,
	`created_at` integer NOT NULL,
	PRIMARY KEY(`user_id`, `question_id`)
);
--> statement-breakpoint
CREATE TABLE `profiles` (
	`user_id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`avatar` integer NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `quiz_sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text,
	`guest_id` text,
	`module_id` text NOT NULL,
	`mode` text NOT NULL,
	`payload` text NOT NULL,
	`started_at` integer NOT NULL,
	`deadline` integer,
	`completed_at` integer
);
--> statement-breakpoint
CREATE INDEX `sessions_owner` ON `quiz_sessions` (`user_id`);--> statement-breakpoint
CREATE INDEX `sessions_guest` ON `quiz_sessions` (`guest_id`);