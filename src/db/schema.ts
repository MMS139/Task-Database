import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core"

export const todo = sqliteTable("tasks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  task: text("task").notNull(),
  createdAt: integer("created_at").notNull(),
  priority: integer("priority").notNull().default(5),
  fulfilled: integer("fulfilled").notNull().default(0),
  notes: text("notes"),
})