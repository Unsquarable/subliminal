# Deploying Subliminal Eye on Aruba Linux Server

This guide provides step-by-step instructions for deploying the **Subliminal Eye** web application to an **Aruba Cloud VPS / Dedicated Linux Server** (Ubuntu 22.04/24.04 or Debian).

---

## ⚠️ Critical Prerequisite: HTTPS (SSL) is Mandatory

Subliminal Eye relies on real-time webcam video (`navigator.mediaDevices.getUserMedia`) and MediaPipe WebAssembly. 
* **Browsers strictly restrict camera access to Secure Contexts (`https://` or `localhost`).**
* If you host the site on a plain HTTP IP (e.g., `http://<ARUBA_IP>:8080`), browser camera permissions **will fail**.
* **You need a domain or subdomain** (e.g., `subliminal.example.com`) pointing its DNS `A` record to your Aruba Server IP before setting up SSL.

---

## 📁 Standard Aruba Linux Hosting (FTP Upload)

If you are using standard **Aruba Linux Shared Hosting** (Hosting Linux con cPanel/Pannello Aruba), you simply upload the generated **`dist-app/`** folder contents via FTP.

### Step 1: Generate the Production Files
In your project directory, run:
```bash
npm run build:app
```
This generates the ready-to-upload folder: **`dist-app/`**.

### Step 2: Upload via FTP (FileZilla, Cyberduck, etc.)
1. Connect to your Aruba FTP using your Aruba credentials:
   - **Host / Server**: `ftp.yourdomain.com` (or the IP provided by Aruba)
   - **Username**: Your Aruba FTP username
   - **Password**: Your Aruba FTP password
   - **Port**: `21` (or SFTP port `22` if available)
2. In the remote server window, open your website root folder (usually named after your domain, e.g., `www.yourdomain.com/` or `public_html/` or `/`).
3. Upload **ALL contents of the `dist-app/` folder**:
   - `.htaccess` *(make sure your FTP client shows hidden dotfiles!)*
   - `index.html`
   - `assets/` (contains CSS and JS bundles)
   - `mediapipe/` (contains WASM runtime and ML models)
   - `vite.svg`

> [!IMPORTANT]
> Upload the **contents** inside `dist-app/`, so that `index.html` is directly in your root web folder on Aruba (e.g. `/www.yourdomain.com/index.html`), not inside a subfolder `/dist-app/`.

### Step 3: Activate Free SSL on Aruba Control Panel
Camera tracking **requires HTTPS**:
1. Log into your [Aruba Customer Area](https://admin.aruba.it/).
2. Go to **Pannello di Controllo** (Control Panel) > **Hosting Linux** > **Gestione Certificati SSL**.
3. Enable the **Certificato SSL Gratuito (Let's Encrypt / DV)**.
4. Once activated (usually takes a few minutes), your `.htaccess` will automatically redirect all traffic to `https://`.

---

Because Subliminal Eye is a client-side WebAssembly application, serving it via host Nginx requires minimal RAM and CPU on your Aruba VPS.

### 1. Connect to your Aruba VPS
```bash
ssh root@<YOUR_ARUBA_IP>
```

### 2. Install Nginx and Certbot
```bash
sudo apt update
sudo apt install -y nginx certbot python3-certbot-nginx
```

### 3. Build and Copy Application Files
On your local machine (or inside a CI/CD workflow):
```bash
# Build the production web application
npm run build:app

# Copy the dist-app folder to your Aruba server
rsync -avz --delete ./dist-app/ root@<YOUR_ARUBA_IP>:/var/www/subliminal/
```

### 4. Configure Nginx
On your Aruba server, create `/etc/nginx/sites-available/subliminal`:
```bash
sudo nano /etc/nginx/sites-available/subliminal
```

Paste the following configuration (replace `subliminal.example.com` with your actual domain):
```nginx
server {
    listen 80;
    server_name subliminal.example.com;

    root /var/www/subliminal;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css application/javascript application/json application/wasm image/svg+xml;

    # MediaPipe WASM and .task Models
    location ~* \.wasm$ {
        types { application/wasm wasm; }
        default_type application/wasm;
        add_header Cache-Control "public, max-age=31536000, immutable";
        add_header Access-Control-Allow-Origin *;
    }

    location ~* \.task$ {
        types { application/octet-stream task; }
        default_type application/octet-stream;
        add_header Cache-Control "public, max-age=31536000, immutable";
        add_header Access-Control-Allow-Origin *;
    }

    # Static assets cache
    location ~* \.(?:css|js|woff2?|svg|png|jpg|jpeg|gif|ico)$ {
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
        try_files $uri =404;
    }

    # SPA routing fallback
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Security headers
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/subliminal /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 5. Obtain Free SSL Certificate with Certbot
```bash
sudo certbot --nginx -d subliminal.example.com
```
Follow the interactive prompt. Certbot will automatically configure HTTPS on port 443 and setup automatic certificate renewals.

---

## Deployment Option B: Docker & Docker Compose

If you prefer containerized deployment on Aruba:

### 1. Install Docker & Docker Compose on Aruba
```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo apt install -y docker-compose-plugin
```

### 2. Clone Repository and Start Container
On the Aruba server:
```bash
git clone https://github.com/modellingDH/subliminal.git
cd subliminal
docker compose up -d --build
```
This builds and starts the container on `http://localhost:8080`.

### 3. Setup Host Nginx Reverse Proxy with SSL
To expose port 8080 securely via HTTPS, install Nginx and Certbot on the host:
```bash
sudo apt install -y nginx certbot python3-certbot-nginx
```

Create `/etc/nginx/sites-available/subliminal`:
```nginx
server {
    listen 80;
    server_name subliminal.example.com;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable and apply SSL:
```bash
sudo ln -s /etc/nginx/sites-available/subliminal /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
sudo certbot --nginx -d subliminal.example.com
```

---

## Verification & Testing

Once published:
1. Open `https://subliminal.example.com` in Chrome/Firefox/Safari.
2. Grant camera permissions when prompted.
3. Open Developer Tools (F12) > Network tab and verify:
   * `vision_wasm_internal.wasm` loads with HTTP 200 (type: `wasm`).
   * `face_landmarker.task` loads with HTTP 200.
4. Verify landmark tracking and gesture recognition are functioning at 30-60 FPS.
