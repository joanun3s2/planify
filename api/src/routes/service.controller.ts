import { serviceBodySchema, serviceSelectSchema } from '@/db/schema/service';
import { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';

export const serviceController: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/services',
    {
      schema: {
        summary: 'Create a new service',
        tags: ['Services'],
        body: serviceBodySchema,
        response: {
          201: serviceSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const newService = request.body;
      const createdService = await app.service.service.create(newService);

      return reply.send(createdService);
    }
  );

  app.get(
    '/services',
    {
      schema: {
        summary: 'Get all services',
        tags: ['Services'],
        response: {
          200: z.array(serviceSelectSchema),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (_request, reply) => {
      const services = await app.service.service.findAll();

      return reply.send(services);
    }
  );

  app.get(
    '/services/:id',
    {
      schema: {
        summary: 'Get a service by id',
        tags: ['Services'],
        params: z.object({ id: z.uuidv7() }),
        response: {
          200: serviceSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      const foundService = await app.service.service.findById(id);

      return reply.send(foundService);
    }
  );

  app.patch(
    '/services/:id',
    {
      schema: {
        summary: 'Update a service by id',
        tags: ['Services'],
        params: z.object({ id: z.uuidv7() }),
        body: serviceBodySchema.partial().strict(),
        response: {
          200: serviceSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const data = request.body;

      const updatedService = await app.service.service.updateById(id, data);

      return reply.send(updatedService);
    }
  );

  app.delete(
    '/services/:id',
    {
      schema: {
        summary: 'Delete a service by id',
        tags: ['Services'],
        params: z.object({ id: z.uuidv7() }),
        response: {
          200: z.void(),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      await app.service.service.deleteById(id);

      return reply.send();
    }
  );
};
