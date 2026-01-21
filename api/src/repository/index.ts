import { database } from '@/db';
import { UserRepository } from './user.repository';
import { TenantRepository } from './tenant.repository';

export function createRepositories(db: typeof database) {
  return {
    user: new UserRepository(db),
    tenant: new TenantRepository(db),
  };
}

export type Repositories = ReturnType<typeof createRepositories>;
