import { pgTable } from 'drizzle-orm/pg-core';
import { baseSchema } from './base/baseSchema';
import { text } from 'drizzle-orm/pg-core';
import { service } from './service';
import { profile } from './profile';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';

export const serviceProvider = pgTable('serviceProviders', {
  ...baseSchema,
  serviceId: text()
    .notNull()
    .references(() => service.id),
  profileId: text()
    .notNull()
    .references(() => profile.id),
});

export type InsertServiceProvider = typeof serviceProvider.$inferInsert;
export type ServiceProvider = typeof serviceProvider.$inferSelect;
export const serviceProviderSelectSchema = createSelectSchema(serviceProvider);
export const serviceProviderBodySchema = createInsertSchema(serviceProvider);
