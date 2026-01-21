import { profile } from '@/db/schema';
import { ProfileRepository } from '@/repository/profile.repository';
import { BaseService } from './base/base.service';

export class ProfileService extends BaseService<typeof profile> {
  constructor(repository: ProfileRepository) {
    super(repository, profile);
  }
}
