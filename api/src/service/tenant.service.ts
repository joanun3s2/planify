import { tenant } from '@/db/schema';
import { BaseService } from './base/base.service';
import { TenantRepository } from '@/repository/tenant.repository';

export class TenantService extends BaseService<typeof tenant> {
  constructor(repository: TenantRepository) {
    super(repository, tenant);
  }
}
