import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const plans = sqliteTable("plans", {
  slot: integer("slot").primaryKey(),
  rev: integer("rev").notNull(),
  plan: text("plan").notNull(),
  saved: integer("saved").notNull()
});
