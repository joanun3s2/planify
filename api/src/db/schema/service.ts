import { pgTable, text } from 'drizzle-orm/pg-core';
import { baseTenantSchema } from './base/baseTenantSchema';

export const service = pgTable('service', {
  ...baseTenantSchema,
  name: text(),
  description: text(),
  type: text(),
});

export type InsertService = typeof service.$inferInsert;
export type Service = typeof service.$inferSelect;
