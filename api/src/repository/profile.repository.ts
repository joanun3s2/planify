import { BaseRepository } from './base/base.repository';
import { database } from '@/db';
import { profile } from '@/db/schema';

export class ProfileRepository extends BaseRepository<typeof profile> {
  constructor(db: typeof database) {
    super(db, profile);
  }
}
