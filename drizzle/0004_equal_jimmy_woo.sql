CREATE TABLE `ai_study_requests` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`session_id` text NOT NULL,
	`created_at` integer NOT NULL,
	`state` text NOT NULL,
	`reply` text
);
--> statement-breakpoint
CREATE INDEX `ai_study_owner_time` ON `ai_study_requests` (`user_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `ai_study_session` ON `ai_study_requests` (`session_id`);--> statement-breakpoint
CREATE INDEX `ai_study_time` ON `ai_study_requests` (`created_at`);