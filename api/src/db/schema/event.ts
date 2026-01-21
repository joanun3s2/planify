import { pgTable, text } from 'drizzle-orm/pg-core';
import { baseTenantSchema } from './base/baseTenantSchema';
import { profile } from './profile';
import { timestamp } from 'drizzle-orm/pg-core';
import { service } from './service';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';

export const event = pgTable('event', {
  ...baseTenantSchema,
  name: text(),
  serviceId: text()
    .notNull()
    .references(() => service.id),
  serviceProviderId: text()
    .notNull()
    .references(() => profile.id),
  clientId: text()
    .notNull()
    .references(() => profile.id),
  description: text(),
  date: timestamp().notNull(),
  finishedAt: timestamp(),
});

export type InsertEvent = typeof event.$inferInsert;
export type Event = typeof event.$inferSelect;
export const eventSelectSchema = createSelectSchema(event);
export const eventBodySchema = createInsertSchema(event);
