CREATE TABLE `plans` (
	`slot` integer PRIMARY KEY NOT NULL,
	`rev` integer NOT NULL,
	`plan` text NOT NULL,
	`saved` integer NOT NULL
);
