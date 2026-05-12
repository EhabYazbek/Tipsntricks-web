# Tips & Tricks VPS Deployment

This guide deploys the Next.js app to a Linux VPS with Docker Compose and Nginx as a reverse proxy for `tipsntricks.ae`.

## 1. Server Prerequisites

Install Docker, Docker Compose plugin, Nginx, Git, and Certbot:

```bash
sudo apt update
sudo apt install -y ca-certificates curl git nginx certbot python3-certbot-nginx
```

Install Docker using the official Docker instructions for your Linux distribution, then verify:

```bash
docker --version
docker compose version
```

## 2. Clone The App

Use a dedicated directory:

```bash
sudo mkdir -p /opt/tipsntricks-web
sudo chown "$USER":"$USER" /opt/tipsntricks-web
git clone <YOUR_REPOSITORY_URL> /opt/tipsntricks-web
cd /opt/tipsntricks-web
```

## 3. Environment Variables

Create the production `.env` from the example:

```bash
cp .env.example .env
nano .env
```

Required values:

```bash
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public
NEXT_PUBLIC_SITE_URL=https://tipsntricks.ae
SUPPLIER_MODE=mock
XML_SUPPLIER_BASE_URL=
XML_SUPPLIER_USERNAME=
XML_SUPPLIER_PASSWORD=
WHATSAPP_NUMBER=
CONTACT_EMAIL=
```

Do not commit `.env`. Do not place real supplier secrets in source code. Supplier credentials should be supplied only through environment variables.

## 4. Build And Run

Build and start the container:

```bash
docker compose build
docker compose up -d
```

The app runs internally on port `3000` and is bound to localhost only:

```bash
curl http://127.0.0.1:3000/api/health
```

Expected response:

```json
{
  "status": "ok",
  "service": "tipsntricks-web",
  "timestamp": "..."
}
```

## 5. Nginx Reverse Proxy

Copy the example config:

```bash
sudo cp nginx/tipsntricks.ae.conf.example /etc/nginx/sites-available/tipsntricks.ae
sudo ln -s /etc/nginx/sites-available/tipsntricks.ae /etc/nginx/sites-enabled/tipsntricks.ae
sudo nginx -t
sudo systemctl reload nginx
```

DNS should point both records to the VPS IP:

- `tipsntricks.ae`
- `www.tipsntricks.ae`

The provided Nginx config redirects `www.tipsntricks.ae` to `tipsntricks.ae`.

## 6. SSL With Certbot

After DNS is live and Nginx works over HTTP:

```bash
sudo certbot --nginx -d tipsntricks.ae -d www.tipsntricks.ae
```

Choose the redirect option when prompted. Then verify renewal:

```bash
sudo certbot renew --dry-run
```

## 7. Safe Deployments

The included script avoids blind production overwrites. It stops if `.env` is missing or the working tree has uncommitted changes, shows incoming commits, and requires confirmation.

```bash
chmod +x scripts/deploy.sh
APP_DIR=/opt/tipsntricks-web BRANCH=main ./scripts/deploy.sh
```

## 8. Restart Commands

Restart the app:

```bash
docker compose restart tipsntricks-web
```

Rebuild and restart:

```bash
docker compose build
docker compose up -d
```

View logs:

```bash
docker compose logs -f tipsntricks-web
```

Check status:

```bash
docker compose ps
curl -fsS http://127.0.0.1:3000/api/health
```

## 9. PM2 Alternative

Docker Compose is the recommended production path for this project. If you later choose PM2 instead, use the same `.env` variables and run:

```bash
npm ci
npx prisma generate
npm run build
pm2 start npm --name tipsntricks-web -- run start -- --hostname 127.0.0.1 --port 3000
pm2 save
```

Keep Nginx proxying to `127.0.0.1:3000`.
