import { BaseRepository } from './base/base.repository';
import { database } from '@/db';
import { serviceProvider } from '@/db/schema';

export class ServiceProviderRepository extends BaseRepository<typeof serviceProvider> {
  constructor(db: typeof database) {
    super(db, serviceProvider);
  }
}
