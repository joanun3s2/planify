import { serviceProvider } from '@/db/schema';
import { ServiceProviderRepository } from '@/repository/serviceProvider.repository';
import { BaseService } from './base/base.service';

export class ServiceProviderService extends BaseService<typeof serviceProvider> {
  constructor(repository: ServiceProviderRepository) {
    super(repository, serviceProvider);
  }
}
