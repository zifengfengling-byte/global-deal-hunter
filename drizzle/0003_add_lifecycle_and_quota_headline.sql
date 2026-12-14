ALTER TABLE `deals` ADD COLUMN `lifecycle_status` text DEFAULT '在架' NOT NULL;
--> statement-breakpoint
ALTER TABLE `deals` ADD COLUMN `quota_headline` text DEFAULT '' NOT NULL;
