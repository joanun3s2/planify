import { database } from '@/db';
import { Repositories } from '@/repository';

declare module 'fastify' {
  interface FastifyInstance {
    db: typeof database;
    repository: Repositories;
    service: Services;
  }
}
