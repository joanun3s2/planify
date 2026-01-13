import { users } from '@/db/schema/user';
import { BaseRepository } from './base/base.repository';
import { database } from '@/db';

export class UserRepository extends BaseRepository<typeof users> {
  constructor(db: typeof database) {
    super(db, users);
  }
}
