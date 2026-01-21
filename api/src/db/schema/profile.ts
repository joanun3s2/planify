import { boolean } from 'drizzle-orm/pg-core';
import { pgTable, text } from 'drizzle-orm/pg-core';
import { baseTenantSchema } from './base/baseTenantSchema';
import { users } from './user';
import { createSelectSchema, createInsertSchema } from 'drizzle-zod';

export enum profileType {
  Admin = 'admin',
  ServiceProvider = 'serviceProvider',
  Client = 'client',
}

export const profile = pgTable('profile', {
  ...baseTenantSchema,
  userId: text()
    .notNull()
    .references(() => users.id),
  name: text().notNull(),
  address: text(),
  // TODO: optimize the enum parameter
  type: text({
    enum: [profileType.Admin, profileType.ServiceProvider, profileType.Client],
  })
    .notNull()
    .default(profileType.Client),
  isActive: boolean().notNull().default(true),
});

export type InsertProfile = typeof profile.$inferInsert;
export type Profile = typeof profile.$inferSelect;
export const profileSelectSchema = createSelectSchema(profile);
export const profileBodySchema = createInsertSchema(profile);
