import { BaseRepository } from './base/base.repository';
import { database } from '@/db';
import { tenant } from '@/db/schema';

export class TenantRepository extends BaseRepository<typeof tenant> {
  constructor(db: typeof database) {
    super(db, tenant);
  }
}
