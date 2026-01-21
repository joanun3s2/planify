import { service } from '@/db/schema';
import { ServiceRepository } from '@/repository/service.repository';
import { BaseService } from './base/base.service';

export class ServiceService extends BaseService<typeof service> {
  constructor(repository: ServiceRepository) {
    super(repository, service);
  }
}
