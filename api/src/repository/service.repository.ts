import { BaseRepository } from './base/base.repository';
import { database } from '@/db';
import { service } from '@/db/schema';

export class ServiceRepository extends BaseRepository<typeof service> {
  constructor(db: typeof database) {
    super(db, service);
  }
}
