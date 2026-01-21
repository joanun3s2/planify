import { profileBodySchema, profileSelectSchema } from '@/db/schema/profile';
import { FastifyPluginAsyncZod } from 'fastify-type-provider-zod';
import { z } from 'zod';

export const profileController: FastifyPluginAsyncZod = async (app) => {
  app.post(
    '/profiles',
    {
      schema: {
        summary: 'Create a new profile',
        tags: ['Profiles'],
        body: profileBodySchema,
        response: {
          201: profileSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const newProfile = request.body;
      const createdProfile = await app.service.profile.create(newProfile);

      return reply.send(createdProfile);
    }
  );

  app.get(
    '/profiles',
    {
      schema: {
        summary: 'Get all profiles',
        tags: ['Profiles'],
        response: {
          200: z.array(profileSelectSchema),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (_request, reply) => {
      const profiles = await app.service.profile.findAll();

      return reply.send(profiles);
    }
  );

  app.get(
    '/profiles/:id',
    {
      schema: {
        summary: 'Get a profile by id',
        tags: ['Profiles'],
        params: z.object({ id: z.uuidv7() }),
        response: {
          200: profileSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      const foundProfile = await app.service.profile.findById(id);

      return reply.send(foundProfile);
    }
  );

  app.patch(
    '/profiles/:id',
    {
      schema: {
        summary: 'Update a profile by id',
        tags: ['Profiles'],
        params: z.object({ id: z.uuidv7() }),
        body: profileBodySchema.partial().strict(),
        response: {
          200: profileSelectSchema,
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const data = request.body;

      const updatedProfile = await app.service.profile.updateById(id, data);

      return reply.send(updatedProfile);
    }
  );

  app.delete(
    '/profiles/:id',
    {
      schema: {
        summary: 'Delete a profile by id',
        tags: ['Profiles'],
        params: z.object({ id: z.uuidv7() }),
        response: {
          200: z.void(),
          500: z.object({ message: z.string() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      await app.service.profile.deleteById(id);

      return reply.send();
    }
  );
};
