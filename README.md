# Planify

Planify is a plan and schedule system where users can schedule services with specific service providers of a company/tenant. Administrators can check the schedule and view insights about bookings and appointments.

## Technologies & Libraries

### Monorepo (Source)

- **pnpm** - Package manager and workspace management
- **Node.js v22** - Runtime environment

### API

- **Fastify** - Web framework
- **Drizzle ORM** - TypeScript ORM for PostgreSQL
- **PostgreSQL** - Relational database
- **Docker** - Containerization (currently for database, API containerization planned for the future)
- **TypeScript** - Type-safe JavaScript
- **Zod** - Schema validation
- **tsx** - TypeScript execution for development

#### API Dependencies

- `@fastify/cors` - CORS support
- `@fastify/swagger` - API documentation
- `@scalar/fastify-api-reference` - Interactive API reference
- `fastify-type-provider-zod` - Zod type provider for Fastify
- `drizzle-zod` - Drizzle ORM and Zod integration
- `pg` - PostgreSQL client
- `uuidv7` - UUID v7 generation

## Initial Setup

### Quick Setup

To set up the API quickly, run the setup script:

```bash
./api/bin/setup.sh
```

This script will:

1. Create a `.env` file from `.env.example`
2. Stop any existing Docker containers
3. Start the PostgreSQL database container
4. Generate database migrations
5. Run database migrations
6. Seed the database with initial data
7. Start the development server

### Manual Setup

Alternatively, you can set up the API manually by executing the following scripts from the `api` directory:

#### 1. Install Dependencies

```bash
pnpm install
```

#### 2. Environment Configuration

Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

#### 3. Start Database

The database runs in a Docker container. Start it with:

```bash
docker compose up -d postgres
```

#### 4. Generate Database Migrations

```bash
pnpm run db:generate
```

Generates migration files based on your Drizzle schema definitions.

#### 5. Run Database Migrations

```bash
pnpm run db:migrate
```

Applies the generated migrations to the database, creating the necessary tables and schema.

#### 6. Seed Database

```bash
pnpm run db:seed
```

Populates the database with initial/seed data for development and testing.

#### 7. Start Development Server

```bash
pnpm run dev
```

Starts the development server with hot-reload using `tsx watch`.

### Available Scripts

- `dev` - Start the development server with hot-reload
- `start` - Start the production server (requires build)
- `format` - Format code using Biome
- `db:generate` - Generate database migration files from schema
- `db:migrate` - Apply database migrations
- `db:studio` - Open Drizzle Studio (database GUI)
- `db:seed` - Seed the database with initial data
- `setup` - Run the automated setup script

## Database

The PostgreSQL database runs in a Docker container. The container configuration is defined in `api/docker-compose.yaml`. The database is accessible on port `5432` by default.

## Future Plans

- Containerize the API application (currently only the database runs in Docker)

## Features To Work On

- Login
- Tenant based operations
- Whatsapp integration
- Automated tests
