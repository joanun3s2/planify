import { database } from '.';
import { InsertTenant, tenant } from './schema';
import { event, InsertEvent } from './schema/event';
import { InsertProfile, profile, Profile, profileType } from './schema/profile';
import { InsertService, service } from './schema/service';
import {
  InsertServiceProvider,
  serviceProvider,
} from './schema/serviceProvider';
import { InsertUser, users } from './schema/user';

async function seed() {
  const tenantSeed: InsertTenant[] = [
    { name: 'Barbershop' },
    { name: 'Petshop' },
  ];

  const userSeed: InsertUser[] = [
    {
      username: 'joa',
      email: 'joa@barbershop.com',
      password: '123456',
      phone: '123456789',
    },
    { username: 'leo', email: 'leo@barbershop.com', password: '123456' },
    {
      username: 'brito',
      email: 'brito@barbershop.com',
      password: '123456',
      phone: '123456789',
    },
    {
      username: 'ney',
      email: 'ney@petshop.com',
      password: '123456',
      phone: '123456789',
    },
  ];

  const profileSeed: InsertProfile[] = [
    {
      name: 'João',
      address: 'Rua 1',
      type: profileType.Client,
      userId: '0',
      tenantId: '0',
    },
    {
      name: 'Leonardo',
      address: 'Rua 2',
      type: profileType.Admin,
      userId: '1',
      tenantId: '0',
    },
    {
      name: 'Brito',
      address: 'Rua 3',
      type: profileType.ServiceProvider,
      userId: '2',
      tenantId: '0',
    },
    {
      name: 'Neizy',
      address: 'Rua 4',
      type: profileType.Admin,
      userId: '3',
      tenantId: '1',
    },
  ];

  const serviceSeed: InsertService[] = [
    {
      name: 'Corte',
      description: 'Corte de cabelo',
      type: 'corte',
      tenantId: '0',
    },
    {
      name: 'Luzes',
      description: 'Pintura de cabelo',
      type: 'luzes',
      tenantId: '0',
    },
    { name: 'Tosa', description: 'Tosa cachorro', type: 'tosa', tenantId: '1' },
  ];

  const serviceProviderSeed: InsertServiceProvider[] = [
    { serviceId: '0', profileId: '2' },
    { serviceId: '1', profileId: '2' },
    { serviceId: '2', profileId: '4' },
  ];

  const eventSeed: InsertEvent[] = [
    {
      date: new Date('2025-06-29'),
      clientId: '0',
      serviceProviderId: '2',
      name: 'Corte de cabelo',
      serviceId: '0',
      description: 'Corte de cabelo',
      tenantId: '0',
      finishedAt: new Date('2025-06-30'),
    },
    {
      date: new Date('2025-06-30'),
      clientId: '0',
      serviceProviderId: '2',
      name: 'Luzes',
      serviceId: '1',
      description: 'Pintura de cabelo',
      tenantId: '0',
    },
  ];

  try {
    const tenants = await database
      .insert(tenant)
      .values(tenantSeed)
      .returning();

    const userList = await database.insert(users).values(userSeed).returning();

    const linkedProfileSeed = profileSeed.map((profile) => ({
      ...profile,
      userId: userList[parseInt(profile.userId)].id,
      tenantId: tenants[parseInt(profile.tenantId)].id,
    }));
    const profiles = await database
      .insert(profile)
      .values(linkedProfileSeed)
      .returning();

    const linkedServiceSeed = serviceSeed.map((service) => ({
      ...service,
      tenantId: tenants[parseInt(service.tenantId)].id,
    }));
    const services = await database
      .insert(service)
      .values(linkedServiceSeed)
      .returning();

    const linkedServiceProviderSeed = serviceProviderSeed.map(
      (serviceProvider) => ({
        serviceId: services[parseInt(serviceProvider.serviceId)].id,
        profileId: profiles[parseInt(serviceProvider.profileId)].id,
      })
    );
    await database
      .insert(serviceProvider)
      .values(linkedServiceProviderSeed)
      .returning();

    const linkedEventSeed = eventSeed.map((event) => ({
      ...event,
      clientId: profiles[parseInt(event.clientId)].id,
      serviceProviderId: profiles[parseInt(event.serviceProviderId)].id,
      serviceId: services[parseInt(event.serviceId)].id,
      tenantId: tenants[parseInt(event.tenantId)].id,
    }));
    await database.insert(event).values(linkedEventSeed).returning();
  } catch (error) {
    console.log(error);
  }

  console.log('Database seeded!');
  process.exit(0);
}

seed();
