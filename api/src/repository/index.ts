import { database } from '@/db';
import { EventRepository } from './event.repository';
import { ProfileRepository } from './profile.repository';
import { ServiceRepository } from './service.repository';
import { ServiceProviderRepository } from './serviceProvider.repository';
import { UserRepository } from './user.repository';
import { TenantRepository } from './tenant.repository';

export function createRepositories(db: typeof database) {
  return {
    event: new EventRepository(db),
    profile: new ProfileRepository(db),
    service: new ServiceRepository(db),
    serviceProvider: new ServiceProviderRepository(db),
    user: new UserRepository(db),
    tenant: new TenantRepository(db),
  };
}

export type Repositories = ReturnType<typeof createRepositories>;
