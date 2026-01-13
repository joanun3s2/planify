import { database } from '@/db';
import { UserRepository } from './user.repository';

export function createRepositories(db: typeof database) {
  return {
    user: new UserRepository(db),
  };
}

export type Repositories = ReturnType<typeof createRepositories>;
