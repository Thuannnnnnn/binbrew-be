# Binbrew Backend - Docker Setup Guide

## Prerequisites

- Docker & Docker Compose installed
- Copy `.env.example` to `.env` and configure values if needed

## Quick Start

### 1. Build and run all services

```bash
docker-compose up -d
```

This will start:
- **PostgreSQL** on port 5432
- **pgAdmin** on port 5050
- **NestJS App** on port 3000

### 2. View logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f app
docker-compose logs -f postgres
docker-compose logs -f pgadmin
```

### 3. Stop all services

```bash
docker-compose down
```

### 4. Stop and remove volumes (clean reset)

```bash
docker-compose down -v
```

## Services Access

### NestJS Backend
- **URL**: http://localhost:3000
- **API Documentation**: http://localhost:3000/api (if Swagger is configured)

### pgAdmin
- **URL**: http://localhost:5050
- **Email**: admin@binbrew.local
- **Password**: admin_password

### PostgreSQL Direct Access
```bash
# From host machine
psql -h localhost -U binbrew -d binbrew_db -p 5432

# From inside Docker container
docker exec -it binbrew_postgres psql -U binbrew -d binbrew_db
```

## Development with Hot Reload

To enable development mode with watch:

1. Uncomment the volumes section in `docker-compose.yml`:

```yaml
app:
  # ...
  volumes:
    - .:/app
    - /app/node_modules
  command: npm run start:dev
```

2. Restart services:

```bash
docker-compose up -d
```

## Database Configuration

Database credentials in `.env`:
- **User**: binbrew
- **Password**: binbrew_password
- **Database**: binbrew_db
- **Host**: postgres (when accessed from Docker container)
- **Host**: localhost (when accessed from host machine)

## Connecting from NestJS

Your NestJS database configuration should use:

```typescript
// In your database module
{
  host: process.env.DATABASE_HOST || 'postgres',
  port: parseInt(process.env.DATABASE_PORT) || 5432,
  username: process.env.DATABASE_USER || 'binbrew',
  password: process.env.DATABASE_PASSWORD || 'binbrew_password',
  database: process.env.DATABASE_NAME || 'binbrew_db',
}
```

## Adding pgAdmin Connection

1. Open pgAdmin at http://localhost:5050
2. Login with admin@binbrew.local / admin_password
3. Right-click "Servers" → "Register" → "Server"
4. Fill in:
   - **Name**: binbrew_postgres
   - **Host**: postgres
   - **Port**: 5432
   - **Username**: binbrew
   - **Password**: binbrew_password
   - **Save password**: Yes

## Troubleshooting

### Port already in use
```bash
# Change port in .env file or docker-compose.yml
# Example: APP_PORT=3001
```

### Database connection refused
```bash
# Wait for PostgreSQL to be ready
docker-compose logs postgres

# Check if postgres service is healthy
docker-compose ps
```

### Reset everything
```bash
docker-compose down -v
docker system prune -a
docker-compose up -d
```

## Building for Production

```bash
# Build without starting
docker-compose build

# Run specific image
docker run -p 3000:3000 \
  -e DATABASE_HOST=your_db_host \
  -e DATABASE_USER=your_db_user \
  -e DATABASE_PASSWORD=your_db_password \
  -e DATABASE_NAME=your_db_name \
  binbrew-be_app
```

## File Structure

```
binbrew-be/
├── Dockerfile           # Production multi-stage build
├── docker-compose.yml   # Docker Compose configuration
├── .dockerignore        # Files to exclude from Docker image
├── .env.example         # Environment variables template
├── init-db.sql          # Database initialization script
├── src/                 # Source code
├── package.json         # Dependencies
└── ...
```

## Notes

- The PostgreSQL data is persisted in a Docker volume `postgres_data`
- pgAdmin data is persisted in `pgadmin_data` volume
- All services communicate via `binbrew_network` bridge network
- Health checks are configured for PostgreSQL and the app
- Non-root user is used for security in production image
