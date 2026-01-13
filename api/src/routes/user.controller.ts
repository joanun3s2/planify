import { users, userSelectSchema, userInsertSchema } from '@/db/schema/user';
import { createInsertSchema } from 'drizzle-zod';
import { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';

export const userController: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/users',
    {
      schema: {
        summary: 'Create a new user into the system',
        tags: ['Users'],
        body: createInsertSchema(users),
        response: {
          201: userSelectSchema.omit({ password: true }),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const newUser = request.body;

      const user = await app.service.user.create(newUser);

      return reply.send(user);
    }
  );

  app.get(
    '/users',
    {
      schema: {
        summary: 'Get all users from the system',
        tags: ['Users'],
        response: {
          200: z.array(userSelectSchema.omit({ password: true })),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const users = await app.service.user.findAll();

      return reply.send(users);
    }
  );

  app.get(
    '/users/:id',
    {
      schema: {
        summary: 'Get a user by id',
        tags: ['Users'],
        params: z.object({ id: z.uuidv7() }),
        response: {
          200: userSelectSchema.omit({ password: true }),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      const user = await app.service.user.findById(id);

      return reply.send(user);
    }
  );

  app.patch(
    '/users/:id',
    {
      schema: {
        summary: 'Update a user by id',
        tags: ['Users'],
        params: z.object({ id: z.uuidv7() }),
        body: userInsertSchema.partial().strict(),
        response: {
          200: userSelectSchema.omit({ password: true }),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const data = request.body;

      const user = await app.service.user.updateById(id, data);

      return reply.send(user);
    }
  );

  app.delete(
    '/users/:id',
    {
      schema: {
        summary: 'Delete a user by id',
        tags: ['Users'],
        params: z.object({ id: z.uuidv7() }),
        response: {
          200: z.void(),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      await app.service.user.deleteById(id);

      return reply.send();
    }
  );
};
