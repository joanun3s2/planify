import { BaseRepository } from './base/base.repository';
import { database } from '@/db';
import { event } from '@/db/schema';

export class EventRepository extends BaseRepository<typeof event> {
  constructor(db: typeof database) {
    super(db, event);
  }
}
