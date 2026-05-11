# 🚀 Development Setup Guide

## Prerequisites

Before starting, ensure you have the following installed:

- **Node.js** >= 20.0.0
- **npm** >= 10.0.0
- **Docker** & **Docker Compose** (for database and services)
- **Git**

## Quick Start

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# This will also install dependencies for all workspaces (api, web, worker, packages)
```

### 2. Set Up Environment Variables

```bash
# Copy environment template
cp apps/api/.env.example apps/api/.env

# Edit apps/api/.env if needed (defaults work for local development)
```

### 3. Start Infrastructure Services

```bash
# Start PostgreSQL and Redis using Docker
npm run docker:up

# Verify services are running
docker ps
```

### 4. Set Up Database

```bash
# Generate Prisma Client
npm run db:generate --workspace=apps/api

# Run database migrations
npm run db:migrate --workspace=apps/api

# Seed database with demo data
npm run db:seed --workspace=apps/api
```

### 5. Start Development Servers

```bash
# Start both API and Web applications
npm run dev

# Or start individually:
npm run dev:api   # API on http://localhost:4000
npm run dev:web   # Web on http://localhost:3000
```

## Demo Credentials

After seeding, use these credentials to log in:

| Role | Email | Password |
|------|-------|----------|
| Super Admin | admin@smslms.com | Demo@123456 |
| Teacher | teacher@smslms.com | Demo@123456 |
| Student | student@smslms.com | Demo@123456 |
| Parent | parent@smslms.com | Demo@123456 |

## Available Scripts

### Root Level

```bash
npm run dev              # Start all applications
npm run build            # Build all applications
npm run test             # Run tests
npm run lint             # Lint code
npm run format           # Format code with Prettier
npm run docker:up        # Start infrastructure
npm run docker:down      # Stop infrastructure
```

### API (`apps/api`)

```bash
npm run dev              # Start API in watch mode
npm run build            # Build API
npm run start:prod       # Start production build
npm run db:migrate       # Run migrations
npm run db:seed          # Seed database
npm run db:generate      # Generate Prisma Client
npm run db:studio        # Open Prisma Studio
npm run test             # Run tests
npm run test:e2e         # Run E2E tests
```

### Web (`apps/web`)

```bash
npm run dev              # Start Next.js in development
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
```

## Project Structure

```
sms-lms-platform/
├── apps/
│   ├── api/                  # NestJS Backend
│   │   ├── prisma/           # Database schema & migrations
│   │   ├── src/
│   │   │   ├── modules/      # Feature modules
│   │   │   ├── common/       # Shared utilities
│   │   │   └── config/       # Configuration
│   │   └── test/             # Tests
│   ├── web/                  # Next.js Frontend
│   │   └── src/
│   │       ├── app/          # App Router pages
│   │       ├── components/   # React components
│   │       ├── hooks/        # Custom hooks
│   │       ├── stores/       # State management
│   │       └── types/        # TypeScript types
│   └── worker/               # Background jobs processor
├── packages/
│   ├── shared/               # Shared code
│   ├── ui/                   # UI components library
│   └── config/               # Shared configurations
├── infrastructure/
│   ├── docker/               # Docker configurations
│   ├── k8s/                  # Kubernetes manifests
│   └── scripts/              # Deployment scripts
└── docs/                     # Documentation
```

## Database Management

### View Database

```bash
# Open Prisma Studio (GUI for database)
npm run db:studio --workspace=apps/api
```

### Create New Migration

```bash
# After modifying schema.prisma
npx prisma migrate dev --name migration_name
```

### Reset Database

```bash
# WARNING: Deletes all data
npx prisma migrate reset
```

## Testing

```bash
# Run all tests
npm run test

# Run API tests
npm run test --workspace=apps/api

# Run E2E tests
npm run test:e2e --workspace=apps/api

# Run with coverage
npm run test:cov --workspace=apps/api
```

## API Documentation

Once the API is running, access:

- **Swagger UI**: http://localhost:4000/api/docs
- **GraphQL Playground**: http://localhost:4000/graphql

## Common Issues

### Port Already in Use

If ports 3000, 4000, 5432, or 6379 are in use:

```bash
# Find and kill process on port
lsof -ti:3000 | xargs kill -9
```

### Docker Issues

```bash
# Clean restart
npm run docker:down
docker system prune -a
npm run docker:up
```

### Database Connection Errors

```bash
# Check if PostgreSQL is running
docker ps | grep postgres

# Restart database container
docker restart sms_lms_postgres
```

## Next Steps

1. ✅ Database schema created
2. ✅ Prisma ORM configured
3. ⏳ Implement authentication module
4. ⏳ Build core SMS features
5. ⏳ Develop LMS functionality
6. ⏳ Create frontend dashboards
7. ⏳ Add bilingual support (Arabic/English)
8. ⏳ Implement role-based access control
9. ⏳ Set up testing suite
10. ⏳ Configure CI/CD pipeline

## Additional Resources

- [Architecture Documentation](./ARCHITECTURE.md)
- [API Documentation](http://localhost:4000/api/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NestJS Documentation](https://docs.nestjs.com)
- [Next.js Documentation](https://nextjs.org/docs)

---

**Happy Coding! 🎓📚**
