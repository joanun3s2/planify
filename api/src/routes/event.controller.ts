import { eventBodySchema, eventSelectSchema } from '@/db/schema/event';
import { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';

export const eventController: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/events',
    {
      schema: {
        summary: 'Create a new event',
        tags: ['Events'],
        body: eventBodySchema,
        response: {
          201: eventSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const newEvent = request.body;
      const createdEvent = await app.service.event.create(newEvent);

      return reply.send(createdEvent);
    }
  );

  app.get(
    '/events',
    {
      schema: {
        summary: 'Get all events',
        tags: ['Events'],
        response: {
          200: z.array(eventSelectSchema),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (_request, reply) => {
      const events = await app.service.event.findAll();

      return reply.send(events);
    }
  );

  app.get(
    '/events/:id',
    {
      schema: {
        summary: 'Get an event by id',
        tags: ['Events'],
        params: z.object({ id: z.uuidv7() }),
        response: {
          200: eventSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      const foundEvent = await app.service.event.findById(id);

      return reply.send(foundEvent);
    }
  );

  app.patch(
    '/events/:id',
    {
      schema: {
        summary: 'Update an event by id',
        tags: ['Events'],
        params: z.object({ id: z.uuidv7() }),
        body: eventBodySchema.partial().strict(),
        response: {
          200: eventSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const data = request.body;

      const updatedEvent = await app.service.event.updateById(id, data);

      return reply.send(updatedEvent);
    }
  );

  app.delete(
    '/events/:id',
    {
      schema: {
        summary: 'Delete an event by id',
        tags: ['Events'],
        params: z.object({ id: z.uuidv7() }),
        response: {
          200: z.void(),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      await app.service.event.deleteById(id);

      return reply.send();
    }
  );
};
