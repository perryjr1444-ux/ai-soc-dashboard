# Deployment Guide

Complete deployment guide for the AI-Powered Security Operations Center (AI-SOC).

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Development Setup](#development-setup)
- [Docker Deployment](#docker-deployment)
- [Production Deployment](#production-deployment)
- [Monitoring](#monitoring)
- [Troubleshooting](#troubleshooting)
- [Security Considerations](#security-considerations)

---

## Prerequisites

### System Requirements

**Hardware:**
- CPU: 2+ cores (4+ recommended)
- RAM: 4GB minimum (8GB recommended)
- Storage: 10GB available space

**Operating System:**
- Linux (Ubuntu 20.04+, Debian 11+, RHEL 8+)
- macOS 11+ (Big Sur or later)
- Windows 10+ with WSL2

### Required Software

**Docker Deployment (Recommended):**
```bash
# Docker Engine 20.10+
docker --version

# Docker Compose 2.0+
docker-compose --version
```

**Local Development:**
```bash
# Python 3.11+
python3 --version

# Node.js 20+
node --version

# npm 9+
npm --version
```

### Port Requirements

Ensure the following ports are available:

| Port | Service | Description |
|------|---------|-------------|
| 3000 | Frontend | React Dashboard |
| 8000 | Backend | FastAPI Server |
| 6379 | Redis | Cache (optional) |

**Check port availability:**
```bash
# Linux/macOS
lsof -i :3000
lsof -i :8000
lsof -i :6379

# Windows (PowerShell)
Get-NetTCPConnection -LocalPort 3000,8000,6379
```

---

## Quick Start

### One-Command Deployment

Clone the repository and start all services:

```bash
# Clone the repository
git clone https://github.com/yourusername/ai-soc.git
cd ai-soc

# Copy environment configuration
cp .env.example .env

# Start all services
./start.sh
```

Or manually with Docker Compose:

```bash
docker-compose up --build -d
```

### Verify Deployment

**Check service health:**
```bash
# View running containers
docker-compose ps

# Check backend health
curl http://localhost:8000/api/health

# Expected response: {"status":"healthy","timestamp":"..."}
```

**Access the application:**
- Dashboard: http://localhost:3000
- API Documentation: http://localhost:8000/docs
- API Root: http://localhost:8000

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f redis
```

### Stop Services

```bash
# Stop and remove containers
docker-compose down

# Stop and remove containers + volumes
docker-compose down -v
```

---

## Development Setup

### Backend Development

**1. Create virtual environment:**
```bash
cd backend
python3 -m venv venv
```

**2. Activate virtual environment:**
```bash
# Linux/macOS
source venv/bin/activate

# Windows
venv\Scripts\activate
```

**3. Install dependencies:**
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

**4. Configure environment:**
```bash
# Copy example environment file
cp ../.env.example .env

# Edit .env with your configuration
# Key settings:
#   - SECRET_KEY: Generate secure key for production
#   - LOG_LEVEL: debug, info, warning, error
#   - DATABASE_URL: SQLite by default
```

**5. Run development server:**
```bash
uvicorn app.main:app --reload --port 8000
```

**Backend will be available at:**
- API: http://localhost:8000
- Interactive docs: http://localhost:8000/docs
- Alternative docs: http://localhost:8000/redoc

### Frontend Development

**1. Install dependencies:**
```bash
cd frontend
npm install
```

**2. Configure environment (optional):**
```bash
# Create .env.local for custom settings
cat > .env.local << EOF
VITE_API_URL=http://localhost:8000
VITE_WS_URL=ws://localhost:8000/ws
EOF
```

**3. Run development server:**
```bash
npm run dev
```

**Frontend will be available at:** http://localhost:3000

**Development features:**
- Hot module replacement (HMR)
- Fast refresh
- Error overlay
- Source maps

### Database Setup

**SQLite (Default):**
```bash
# Database file created automatically at:
# backend/ai_soc.db
```

**PostgreSQL (Production):**
```bash
# Update .env file
DATABASE_URL=postgresql://user:password@localhost:5432/ai_soc

# Run migrations (if using Alembic)
cd backend
alembic upgrade head
```

---

## Docker Deployment

### Building Containers

**Build all services:**
```bash
docker-compose build
```

**Build specific service:**
```bash
docker-compose build backend
docker-compose build frontend
```

**Build with no cache (clean build):**
```bash
docker-compose build --no-cache
```

### Starting Services

**Start in foreground (see logs):**
```bash
docker-compose up
```

**Start in background (detached):**
```bash
docker-compose up -d
```

**Start specific services:**
```bash
docker-compose up -d backend redis
```

**Rebuild and start:**
```bash
docker-compose up --build -d
```

### Managing Services

**View service status:**
```bash
docker-compose ps
```

**View resource usage:**
```bash
docker stats
```

**Execute commands in containers:**
```bash
# Backend shell
docker-compose exec backend bash

# Frontend shell
docker-compose exec frontend sh

# Redis CLI
docker-compose exec redis redis-cli
```

**Restart services:**
```bash
# All services
docker-compose restart

# Specific service
docker-compose restart backend
```

### Viewing Logs

**Follow all logs:**
```bash
docker-compose logs -f
```

**Follow specific service:**
```bash
docker-compose logs -f backend
```

**View last N lines:**
```bash
docker-compose logs --tail=100 backend
```

**View logs with timestamps:**
```bash
docker-compose logs -f -t
```

### Stopping Services

**Stop without removing:**
```bash
docker-compose stop
```

**Stop and remove containers:**
```bash
docker-compose down
```

**Remove containers and volumes:**
```bash
docker-compose down -v
```

**Remove containers, volumes, and images:**
```bash
docker-compose down -v --rmi all
```

---

## Production Deployment

### Environment Configuration

**1. Generate secure secrets:**
```bash
# Generate SECRET_KEY
python3 -c "import secrets; print(secrets.token_urlsafe(32))"

# Update .env file
SECRET_KEY=<generated-secret-key>
```

**2. Configure production environment:**
```env
# .env file
PYTHONUNBUFFERED=1
LOG_LEVEL=warning
SECRET_KEY=<your-secure-secret-key>

# Database
DATABASE_URL=postgresql://user:password@db-host:5432/ai_soc

# Redis
REDIS_URL=redis://redis-host:6379/0

# MCP Integration
MANTIS_MCP_URL=http://mantis-host:8126
LANGGRAPH_MCP_URL=http://langgraph-host:8124

# CORS (update with your domain)
CORS_ORIGINS=https://soc.yourdomain.com

# WebSocket
WS_HEARTBEAT_INTERVAL=30
WS_MAX_CONNECTIONS=100
```

**3. Update docker-compose for production:**
```yaml
# docker-compose.prod.yml
version: '3.8'

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    command: uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
    environment:
      - PYTHONUNBUFFERED=1
      - LOG_LEVEL=warning
    env_file:
      - .env
    restart: always

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    environment:
      - NODE_ENV=production
    restart: always

  redis:
    image: redis:7-alpine
    command: redis-server --appendonly yes
    volumes:
      - redis_data:/data
    restart: always

volumes:
  redis_data:
```

### Reverse Proxy Setup

**Nginx Configuration:**

Create `/etc/nginx/sites-available/ai-soc`:

```nginx
# HTTP to HTTPS redirect
server {
    listen 80;
    listen [::]:80;
    server_name soc.yourdomain.com;

    location / {
        return 301 https://$server_name$request_uri;
    }
}

# HTTPS server
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name soc.yourdomain.com;

    # SSL Configuration
    ssl_certificate /etc/ssl/certs/ai-soc.crt;
    ssl_certificate_key /etc/ssl/private/ai-soc.key;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Security Headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options "DENY" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self' ws: wss:;" always;

    # Frontend (React App)
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # WebSocket
    location /ws {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # WebSocket timeouts
        proxy_connect_timeout 7d;
        proxy_send_timeout 7d;
        proxy_read_timeout 7d;
    }

    # API Documentation
    location /docs {
        proxy_pass http://localhost:8000/docs;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

**Enable and restart Nginx:**
```bash
sudo ln -s /etc/nginx/sites-available/ai-soc /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### HTTPS/TLS Setup

**Option 1: Let's Encrypt (Free):**
```bash
# Install Certbot
sudo apt-get update
sudo apt-get install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d soc.yourdomain.com

# Auto-renewal (already configured)
sudo certbot renew --dry-run
```

**Option 2: Self-Signed Certificate (Development):**
```bash
# Generate certificate
sudo openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout /etc/ssl/private/ai-soc.key \
  -out /etc/ssl/certs/ai-soc.crt \
  -subj "/CN=soc.yourdomain.com"
```

### Systemd Service

Create `/etc/systemd/system/ai-soc.service`:

```ini
[Unit]
Description=AI-SOC Docker Compose Application
Requires=docker.service
After=docker.service

[Service]
Type=oneshot
RemainAfterExit=yes
WorkingDirectory=/path/to/ai-soc
ExecStart=/usr/local/bin/docker-compose up -d
ExecStop=/usr/local/bin/docker-compose down
TimeoutStartSec=0

[Install]
WantedBy=multi-user.target
```

**Note:** Replace `/path/to/ai-soc` with your actual installation directory.

**Enable and start service:**
```bash
sudo systemctl daemon-reload
sudo systemctl enable ai-soc
sudo systemctl start ai-soc
sudo systemctl status ai-soc
```

---

## Monitoring

### Health Check Endpoints

**Backend Health:**
```bash
curl http://localhost:8000/api/health

# Expected response
{
  "status": "healthy",
  "timestamp": "2025-10-31T12:00:00Z",
  "version": "1.0.0",
  "services": {
    "database": "healthy",
    "redis": "healthy",
    "websocket": "healthy"
  }
}
```

**Container Health:**
```bash
# Check health status
docker-compose ps

# Detailed health check
docker inspect --format='{{.State.Health.Status}}' ai-soc-backend-1
```

### Log Aggregation

**Centralized Logging with Logrotate:**

Create `/etc/logrotate.d/ai-soc`:

```
/var/log/ai-soc/*.log {
    daily
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 www-data www-data
    sharedscripts
    postrotate
        docker-compose -f ${AI_SOC_HOME}/docker-compose.yml restart > /dev/null 2>&1 || true
    endscript
}
```

**Note:** Set `AI_SOC_HOME` environment variable or replace with your installation path.

**Export Docker logs:**
```bash
# Export to file
docker-compose logs --no-color > logs/ai-soc-$(date +%Y%m%d).log

# Stream to external system
docker-compose logs -f | your-log-aggregator
```

### Performance Metrics

**Monitor resource usage:**
```bash
# Real-time stats
docker stats

# Export metrics
docker stats --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}"
```

**Application metrics:**
```bash
# API response time
curl -w "@curl-format.txt" -o /dev/null -s http://localhost:8000/api/health

# Create curl-format.txt:
cat > curl-format.txt << EOF
time_namelookup:  %{time_namelookup}s\n
time_connect:     %{time_connect}s\n
time_starttransfer: %{time_starttransfer}s\n
time_total:       %{time_total}s\n
EOF
```

### Monitoring Tools

**Prometheus + Grafana (Advanced):**

Add to `docker-compose.yml`:

```yaml
services:
  prometheus:
    image: prom/prometheus:latest
    ports:
      - "9090:9090"
    volumes:
      - ./monitoring/prometheus.yml:/etc/prometheus/prometheus.yml
      - prometheus_data:/prometheus
    command:
      - '--config.file=/etc/prometheus/prometheus.yml'
    restart: always

  grafana:
    image: grafana/grafana:latest
    ports:
      - "3001:3000"
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin
    volumes:
      - grafana_data:/var/lib/grafana
    restart: always

volumes:
  prometheus_data:
  grafana_data:
```

---

## Troubleshooting

### Common Issues

#### Port Already in Use

**Problem:** `Error: bind: address already in use`

**Solution:**
```bash
# Find process using port
sudo lsof -i :8000
# or
sudo netstat -tulpn | grep :8000

# Kill process
sudo kill -9 <PID>

# Or change port in docker-compose.yml
ports:
  - "8001:8000"  # External:Internal
```

#### Docker Permission Denied

**Problem:** `permission denied while trying to connect to the Docker daemon socket`

**Solution:**
```bash
# Add user to docker group
sudo usermod -aG docker $USER

# Re-login or run
newgrp docker

# Verify
docker ps
```

#### Container Build Fails

**Problem:** `ERROR [internal] load metadata`

**Solution:**
```bash
# Clear Docker cache
docker system prune -a

# Rebuild with no cache
docker-compose build --no-cache

# Check disk space
df -h
```

#### WebSocket Connection Failed

**Problem:** `WebSocket connection failed`

**Solution:**
```bash
# Check backend logs
docker-compose logs backend | grep -i websocket

# Verify backend is running
curl http://localhost:8000/api/health

# Check CORS settings in .env
CORS_ORIGINS=http://localhost:3000

# Check nginx websocket config (if using reverse proxy)
# Ensure Upgrade and Connection headers are set
```

#### Database Connection Error

**Problem:** `could not connect to database`

**Solution:**
```bash
# Check DATABASE_URL in .env
# SQLite (default)
DATABASE_URL=sqlite:///./ai_soc.db

# PostgreSQL
DATABASE_URL=postgresql://user:pass@host:5432/dbname

# Verify database file permissions
ls -la backend/ai_soc.db

# Reset database (development only)
rm backend/ai_soc.db
docker-compose restart backend
```

#### Out of Memory

**Problem:** Container crashes with OOM error

**Solution:**
```bash
# Increase Docker memory limit
# Docker Desktop: Settings > Resources > Memory

# Or limit container memory in docker-compose.yml
services:
  backend:
    deploy:
      resources:
        limits:
          memory: 512M
```

#### Frontend Build Fails

**Problem:** `npm install` or `npm run build` fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and package-lock
cd frontend
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Check Node version
node --version  # Should be 20+
```

#### Slow Performance

**Problem:** Application is slow or unresponsive

**Solution:**
```bash
# Check resource usage
docker stats

# Increase worker processes (backend)
# In docker-compose.yml or Dockerfile
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]

# Enable Redis caching
docker-compose up -d redis

# Optimize database queries
# Check backend logs for slow queries
```

### Debugging Tips

**Enable debug logging:**
```bash
# Update .env
LOG_LEVEL=debug

# Restart services
docker-compose restart backend
```

**Interactive debugging:**
```bash
# Attach to running container
docker-compose exec backend bash

# Check Python environment
python -c "import sys; print(sys.path)"

# Test imports
python -c "from app.main import app; print(app)"
```

**Network debugging:**
```bash
# Test connectivity between containers
docker-compose exec frontend ping backend
docker-compose exec backend ping redis

# Check DNS resolution
docker-compose exec backend nslookup redis
```

---

## Security Considerations

### Production Checklist

- [ ] **Change default SECRET_KEY** in `.env`
- [ ] **Disable debug mode** (`LOG_LEVEL=warning`)
- [ ] **Configure CORS** with specific origins (no wildcards)
- [ ] **Enable HTTPS/TLS** with valid certificates
- [ ] **Set up firewall** (only allow 80/443 externally)
- [ ] **Use PostgreSQL** instead of SQLite
- [ ] **Enable rate limiting** on API endpoints
- [ ] **Configure security headers** in nginx
- [ ] **Set up log monitoring** and alerting
- [ ] **Enable automated backups** for database
- [ ] **Use Docker secrets** for sensitive data
- [ ] **Keep dependencies updated** (regular security patches)
- [ ] **Implement authentication** (OAuth2/JWT)
- [ ] **Set up intrusion detection** (fail2ban, etc.)
- [ ] **Use non-root users** in containers

### Secrets Management

**Docker Secrets (Swarm mode):**
```bash
# Create secret
echo "my-secret-key" | docker secret create api_secret_key -

# Use in docker-compose.yml
secrets:
  api_secret_key:
    external: true

services:
  backend:
    secrets:
      - api_secret_key
```

**Environment Variables (Basic):**
```bash
# Never commit .env to git
echo ".env" >> .gitignore

# Use .env.example as template
cp .env.example .env
# Edit .env with actual secrets
```

### Firewall Configuration

**UFW (Ubuntu):**
```bash
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status
```

**iptables:**
```bash
sudo iptables -A INPUT -p tcp --dport 80 -j ACCEPT
sudo iptables -A INPUT -p tcp --dport 443 -j ACCEPT
sudo iptables-save | sudo tee /etc/iptables/rules.v4
```

### Backup Strategy

**Database backup script:**
```bash
#!/bin/bash
# backup.sh

# Configuration - adjust these paths for your environment
PROJECT_DIR="${AI_SOC_HOME:-$(dirname "$0")}"
BACKUP_DIR="${BACKUP_DIR:-${PROJECT_DIR}/backups}"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

# Create backup directory
mkdir -p "$BACKUP_DIR"

# Backup SQLite database
docker-compose exec -T backend cat /app/ai_soc.db > "$BACKUP_DIR/ai_soc_$TIMESTAMP.db"

# Backup configuration
cp "$PROJECT_DIR/.env" "$BACKUP_DIR/.env_$TIMESTAMP"

# Compress
tar -czf "$BACKUP_DIR/backup_$TIMESTAMP.tar.gz" -C "$BACKUP_DIR" ai_soc_$TIMESTAMP.db .env_$TIMESTAMP

# Remove old backups (keep 30 days)
find "$BACKUP_DIR" -name "backup_*.tar.gz" -mtime +30 -delete

echo "Backup completed: $BACKUP_DIR/backup_$TIMESTAMP.tar.gz"
```

**Automate with cron:**
```bash
# Add to crontab
crontab -e

# Daily backup at 2 AM (adjust path to your installation)
0 2 * * * /path/to/ai-soc/backup.sh >> /var/log/ai-soc-backup.log 2>&1
```

**Note:**
- Set `AI_SOC_HOME` environment variable or the script will use its own directory
- Set `BACKUP_DIR` to customize backup location (defaults to `./backups`)
- Replace `/path/to/ai-soc` with your actual installation directory

---

## Additional Resources

### Documentation
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Docker Documentation](https://docs.docker.com/)
- [Nginx Documentation](https://nginx.org/en/docs/)

### Support
- GitHub Issues: https://github.com/yourusername/ai-soc/issues
- Security Reports: security@yourdomain.com

### License
MIT License - See LICENSE file for details

---

**Last Updated:** 2025-10-31

**Version:** 1.0.0
