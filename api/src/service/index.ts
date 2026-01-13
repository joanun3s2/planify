import { UserService } from './user.service';
import { Repositories } from '@/repository';

export function createServices(repositories: Repositories) {
  return {
    user: new UserService(repositories.user),
  };
}

export type Services = ReturnType<typeof createServices>;
