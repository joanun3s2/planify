import { boolean } from 'drizzle-orm/pg-core';
import { pgTable, text } from 'drizzle-orm/pg-core';
import { baseSchema } from './base/baseSchema';
import { createSelectSchema } from 'drizzle-zod';

export const users = pgTable('users', {
  ...baseSchema,
  username: text().notNull(),
  email: text(),
  phone: text(),
  password: text(),
  isActive: boolean().notNull().default(true),
});

export type InsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export const userSelectSchema = createSelectSchema(users);
export const userInsertSchema = createSelectSchema(users);
