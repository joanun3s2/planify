import { timestamp } from 'drizzle-orm/pg-core';
import { boolean } from 'drizzle-orm/pg-core';
import { pgTable, text } from 'drizzle-orm/pg-core';
import { createSelectSchema } from 'drizzle-zod';
import { uuidv7 } from 'uuidv7';

export const tenant = pgTable('tenant', {
  id: text()
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  name: text().notNull(),
  isActive: boolean().notNull().default(true),
  createdAt: timestamp().notNull().defaultNow(),
  updatedAt: timestamp().notNull().defaultNow(),
});

export type InsertTenant = typeof tenant.$inferInsert;
export type Tenant = typeof tenant.$inferSelect;
export const tenantSelectSchema = createSelectSchema(tenant);
export const tenantInsertSchema = createSelectSchema(tenant);
