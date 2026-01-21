import {
  serviceProviderBodySchema,
  serviceProviderSelectSchema,
} from '@/db/schema/serviceProvider';
import { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';

export const serviceProviderController: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/service-providers',
    {
      schema: {
        summary: 'Create a new service provider',
        tags: ['Service Providers'],
        body: serviceProviderBodySchema,
        response: {
          201: serviceProviderSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const newServiceProvider = request.body;
      const createdServiceProvider = await app.service.serviceProvider.create(
        newServiceProvider
      );

      return reply.send(createdServiceProvider);
    }
  );

  app.get(
    '/service-providers',
    {
      schema: {
        summary: 'Get all service providers',
        tags: ['Service Providers'],
        response: {
          200: z.array(serviceProviderSelectSchema),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (_request, reply) => {
      const serviceProviders = await app.service.serviceProvider.findAll();

      return reply.send(serviceProviders);
    }
  );

  app.get(
    '/service-providers/:id',
    {
      schema: {
        summary: 'Get a service provider by id',
        tags: ['Service Providers'],
        params: z.object({ id: z.uuidv7() }),
        response: {
          200: serviceProviderSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      const foundServiceProvider = await app.service.serviceProvider.findById(
        id
      );

      return reply.send(foundServiceProvider);
    }
  );

  app.patch(
    '/service-providers/:id',
    {
      schema: {
        summary: 'Update a service provider by id',
        tags: ['Service Providers'],
        params: z.object({ id: z.uuidv7() }),
        body: serviceProviderBodySchema.partial().strict(),
        response: {
          200: serviceProviderSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const data = request.body;

      const updatedServiceProvider =
        await app.service.serviceProvider.updateById(id, data);

      return reply.send(updatedServiceProvider);
    }
  );

  app.delete(
    '/service-providers/:id',
    {
      schema: {
        summary: 'Delete a service provider by id',
        tags: ['Service Providers'],
        params: z.object({ id: z.uuidv7() }),
        response: {
          200: z.void(),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      await app.service.serviceProvider.deleteById(id);

      return reply.send();
    }
  );
};
