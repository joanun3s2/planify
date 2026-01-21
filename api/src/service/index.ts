import { TenantService } from './tenant.service';
import { UserService } from './user.service';
import { EventService } from './event.service';
import { ProfileService } from './profile.service';
import { ServiceService } from './service.service';
import { ServiceProviderService } from './serviceProvider.service';
import { Repositories } from '@/repository';

export function createServices(repositories: Repositories) {
  return {
    event: new EventService(repositories.event),
    profile: new ProfileService(repositories.profile),
    service: new ServiceService(repositories.service),
    serviceProvider: new ServiceProviderService(repositories.serviceProvider),
    user: new UserService(repositories.user),
    tenant: new TenantService(repositories.tenant),
  };
}

export type Services = ReturnType<typeof createServices>;
