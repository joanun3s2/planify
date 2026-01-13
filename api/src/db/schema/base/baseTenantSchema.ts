import { text } from 'drizzle-orm/pg-core';
import { baseSchema } from './baseSchema';
import { tenant } from '../tenant';

export const baseTenantSchema = {
  ...baseSchema,
  tenantId: text()
    .notNull()
    .references(() => tenant.id),
};
