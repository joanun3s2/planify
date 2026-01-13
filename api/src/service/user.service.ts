import { users } from '@/db/schema';
import { BaseService } from './base/base.service';
import { UserRepository } from '@/repository/user.repository';

export class UserService extends BaseService<typeof users> {
  constructor(repository: UserRepository) {
    super(repository, users);
  }
}
