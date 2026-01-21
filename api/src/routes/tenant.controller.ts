import { tenantInsertSchema, tenantSelectSchema } from '@/db/schema';
import { users, userSelectSchema, userInsertSchema } from '@/db/schema/user';
import { createInsertSchema } from 'drizzle-zod';
import { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';

export const tenantController: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/tenants',
    {
      schema: {
        summary: 'Create a new tenant into the system',
        tags: ['Tenants'],
        body: tenantInsertSchema,
        response: {
          201: tenantSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const newTenant = request.body;

      const tenant = await app.service.tenant.create(newTenant);

      return reply.send(tenant);
    }
  );

  app.get(
    '/tenants',
    {
      schema: {
        summary: 'Get all tenants from the system',
        tags: ['Tenants'],
        response: {
          200: z.array(tenantSelectSchema),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const tenants = await app.service.tenant.findAll();

      return reply.send(tenants);
    }
  );

  app.get(
    '/tenants/:id',
    {
      schema: {
        summary: 'Get a tenant by id',
        tags: ['Tenants'],
        params: z.object({ id: z.uuidv7() }),
        response: {
          200: tenantSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      const tenant = await app.service.tenant.findById(id);

      return reply.send(tenant);
    }
  );

  app.patch(
    '/tenants/:id',
    {
      schema: {
        summary: 'Update a tenant by id',
        tags: ['Tenants'],
        params: z.object({ id: z.uuidv7() }),
        body: tenantInsertSchema.partial().strict(),
        response: {
          200: tenantSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const data = request.body;

      const tenant = await app.service.tenant.updateById(id, data);

      return reply.send(tenant);
    }
  );

  app.delete(
    '/tenants/:id',
    {
      schema: {
        summary: 'Delete a tenant by id',
        tags: ['Tenants'],
        params: z.object({ id: z.uuidv7() }),
        response: {
          200: z.void(),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      await app.service.tenant.deleteById(id);

      return reply.send();
    }
  );
};
