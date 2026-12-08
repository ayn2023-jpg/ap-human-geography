CREATE TABLE `progress_archives` (
	`reset_id` text NOT NULL,
	`kind` text NOT NULL,
	`record_id` text NOT NULL,
	`owner_id` text,
	`snapshot` text NOT NULL,
	`archived_at` integer NOT NULL,
	PRIMARY KEY(`reset_id`, `kind`, `record_id`)
);
--> statement-breakpoint
CREATE INDEX `progress_archive_owner` ON `progress_archives` (`owner_id`);--> statement-breakpoint
CREATE TABLE `progress_resets` (
	`id` text PRIMARY KEY NOT NULL,
	`cutoff` integer NOT NULL,
	`created_at` integer NOT NULL,
	`session_count` integer NOT NULL,
	`attempt_count` integer NOT NULL
);
