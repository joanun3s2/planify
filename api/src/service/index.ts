import { TenantService } from './tenant.service';
import { UserService } from './user.service';
import { Repositories } from '@/repository';

export function createServices(repositories: Repositories) {
  return {
    user: new UserService(repositories.user),
    tenant: new TenantService(repositories.tenant),
  };
}

export type Services = ReturnType<typeof createServices>;
