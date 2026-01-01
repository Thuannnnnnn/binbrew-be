# Docker Compose Helper Scripts

## Windows PowerShell Scripts

### docker-compose-up.ps1
```powershell
# Start all services
Write-Host "Starting Binbrew services..." -ForegroundColor Green
docker-compose up -d
Write-Host "Services started!" -ForegroundColor Green
Write-Host ""
Write-Host "Access points:" -ForegroundColor Yellow
Write-Host "  NestJS App: http://localhost:3000" -ForegroundColor Cyan
Write-Host "  pgAdmin: http://localhost:5050" -ForegroundColor Cyan
Write-Host "  PostgreSQL: localhost:5432" -ForegroundColor Cyan
```

### docker-compose-down.ps1
```powershell
# Stop all services
Write-Host "Stopping Binbrew services..." -ForegroundColor Yellow
docker-compose down
Write-Host "Services stopped!" -ForegroundColor Green
```

### docker-compose-logs.ps1
```powershell
# View logs from all services
Write-Host "Showing logs from all services..." -ForegroundColor Green
docker-compose logs -f
```

### docker-compose-reset.ps1
```powershell
# Reset everything (WARNING: Deletes all data)
Write-Host "CAUTION: This will delete all volumes and data!" -ForegroundColor Red
$confirm = Read-Host "Type 'yes' to confirm"
if ($confirm -eq 'yes') {
    Write-Host "Resetting Binbrew services..." -ForegroundColor Yellow
    docker-compose down -v
    Write-Host "Services reset! Run docker-compose up -d to start fresh." -ForegroundColor Green
} else {
    Write-Host "Reset cancelled." -ForegroundColor Green
}
```

## Linux/macOS Bash Scripts

Create these in a `scripts/` directory:

### scripts/docker-up.sh
```bash
#!/bin/bash
echo "Starting Binbrew services..."
docker-compose up -d
echo "Services started!"
echo ""
echo "Access points:"
echo "  NestJS App: http://localhost:3000"
echo "  pgAdmin: http://localhost:5050"
echo "  PostgreSQL: localhost:5432"
```

### scripts/docker-down.sh
```bash
#!/bin/bash
echo "Stopping Binbrew services..."
docker-compose down
echo "Services stopped!"
```

### scripts/docker-reset.sh
```bash
#!/bin/bash
echo "CAUTION: This will delete all volumes and data!"
read -p "Type 'yes' to confirm: " confirm
if [ "$confirm" = "yes" ]; then
    echo "Resetting Binbrew services..."
    docker-compose down -v
    echo "Services reset! Run docker-compose up -d to start fresh."
else
    echo "Reset cancelled."
fi
```

Make scripts executable:
```bash
chmod +x scripts/docker-*.sh
```

## Usage

### Windows PowerShell
```powershell
.\docker-compose-up.ps1
.\docker-compose-down.ps1
.\docker-compose-logs.ps1
.\docker-compose-reset.ps1
```

### Linux/macOS
```bash
./scripts/docker-up.sh
./scripts/docker-down.sh
./scripts/docker-reset.sh
```

## Direct Docker Compose Commands

### Start services in background
```bash
docker-compose up -d
```

### Stop services
```bash
docker-compose down
```

### View logs (all services)
```bash
docker-compose logs -f
```

### View logs (specific service)
```bash
docker-compose logs -f app
docker-compose logs -f postgres
docker-compose logs -f pgadmin
```

### Rebuild images
```bash
docker-compose build --no-cache
```

### Run command in container
```bash
# NestJS App
docker-compose exec app npm run lint

# PostgreSQL
docker-compose exec postgres psql -U binbrew -d binbrew_db
```

### Remove everything (including volumes)
```bash
docker-compose down -v
```

### Check service status
```bash
docker-compose ps
```
