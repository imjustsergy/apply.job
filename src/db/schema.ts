import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

// Placeholder schema (will be expanded in PHASE 2)
export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});
