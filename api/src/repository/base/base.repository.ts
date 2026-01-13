import { database } from '@/db';
import { baseSchema } from '@/db/schema/base/baseSchema';
import { and, eq, isNull } from 'drizzle-orm';
import {
  AnyPgTable,
  PgDatabase,
  PgTableWithColumns,
} from 'drizzle-orm/pg-core';
import { CreateSelectSchema } from 'drizzle-zod';
import { UUID } from 'uuidv7';
import * as schema from '@/db/schema';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';

export abstract class BaseRepository<TTable extends PgTableWithColumns<any>> {
  protected constructor(
    protected readonly db: PostgresJsDatabase<typeof schema>,
    protected readonly table: TTable
  ) {}

  async findById(id: string): Promise<TTable['$inferSelect'] | null> {
    const result = await this.db
      .select()
      .from(this.table)
      .where(eq(this.table.id, id))
      .limit(1);

    return result[0] ?? null;
  }

  async findAll(): Promise<TTable['$inferSelect'][] | null> {
    return await this.db.select().from(this.table);
  }

  // TODO: check the possibility of creating a generic find function with queries
  // async find(query: typeof this.table.$inferSelect) {
  //     return await this.db.select().from(this.table).where(query);
  // }

  async create(
    data: typeof this.table.$inferInsert
  ): Promise<TTable['$inferSelect'] | null> {
    const result = await this.db.insert(this.table).values(data).returning();

    return result[0];
  }

  async updateById(
    id: string,
    data: typeof this.table.$inferInsert
  ): Promise<TTable['$inferSelect'] | null> {
    const result = await this.db
      .update(this.table)
      .set(data)
      .where(eq(this.table.id, id))
      .returning();

    return result[0];
  }

  async deleteById(id: string) {
    await this.db
      .update(this.table)
      .set({ deletedAt: new Date() })
      .where(and(eq(this.table.id, id), isNull(this.table.deletedAt)));
  }
}
