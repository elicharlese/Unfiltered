# Installation Guides

This section provides detailed installation instructions for different environments.

## Local Development Installation

Follow these steps to install and run the project on your local machine for development purposes.

### Prerequisites

- Node.js 18+ 
- pnpm 10+ (recommended) or npm/yarn

### Step-by-Step Installation

```bash
# 1. Clone the repository
git clone https://github.com/elicharlese/unfiltered-consulting.git
cd unfiltered-consulting

# 2. Install dependencies
pnpm install

# 3. Start development server
pnpm dev

# 4. Open your browser
# Navigate to http://localhost:3000
```

## Production Installation

### Vercel Deployment (Recommended)

Vercel is the recommended platform for deploying Next.js applications.

1. **Connect your repository to Vercel**
   - Go to https://vercel.com/
   - Click "New Project"
   - Import your GitHub repository
   - Follow the prompts

2. **Configure deployment settings**
   - Framework Preset: Next.js (automatically detected)
   - Build Command: `pnpm build`
   - Output Directory: `.next`
   - Install Command: `pnpm install`

3. **Set environment variables** (if needed)
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add any required variables (see [Configuration](../configuration/index.md))

4. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy your application

### Docker Installation

#### Option 1: Docker Compose (Recommended)

1. Create a `docker-compose.yml` file:
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

2. Create a `Dockerfile`:
```dockerfile
# Use official Node.js image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json pnpm-lock.yaml* ./

# Install dependencies
RUN npm install -g pnpm && pnpm install --frozen-lockfile

# Copy application code
COPY . .

# Build the application
RUN pnpm build

# Expose port
EXPOSE 3000

# Start the application
CMD ["pnpm", "start"]
```

3. Build and run:
```bash
# Build the Docker image
docker build -t unfiltered-consulting .

# Run the container
docker run -p 3000:3000 --name unfiltered-consulting-app unfiltered-consulting
```

#### Option 2: Docker Compose with Database

For full functionality, you may need a database:

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://user:password@db:5432/unfiltered_consulting
    depends_on:
      - db
    restart: unless-stopped

  db:
    image: postgres:15-alpine
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=unfiltered_consulting
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

volumes:
  postgres_data:
```

## AWS Deployment

### Option 1: EC2 Instance

1. Launch an EC2 instance (Amazon Linux 2 or Ubuntu)
2. Connect to your instance
3. Install Node.js and pnpm:
```bash
# For Amazon Linux 2
sudo yum update -y
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs
npm install -g pnpm

# For Ubuntu
sudo apt update
sudo apt install -y nodejs npm
npm install -g pnpm
```

4. Clone and install:
```bash
git clone https://github.com/elicharlese/unfiltered-consulting.git
cd unfiltered-consulting
pnpm install
pnpm build
pnpm start
```

### Option 2: Elastic Beanstalk

1. Create a new Elastic Beanstalk application
2. Select "Node.js" as the platform
3. Configure your application
4. Upload your code or connect to GitHub
5. Elastic Beanstalk will automatically deploy your application

## Heroku Deployment

1. Install the Heroku CLI
2. Log in to Heroku: `heroku login`
3. Create a new app: `heroku create your-app-name`
4. Deploy:
```bash
git add .
git commit -m "Initial commit"
git push heroku main
```

## Netlify Deployment

1. Connect your repository to Netlify
2. Configure build settings:
   - Build command: `pnpm build`
   - Publish directory: `out` (or `.next` depending on configuration)
3. Set environment variables
4. Deploy

## Installation Verification

After installation, verify the application is running correctly:

```bash
# Check if the server is running
curl -I http://localhost:3000

# You should see a response like this:
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
```

## Post-Installation Steps

1. **Configure environment variables** (see [Configuration](../configuration/index.md))
2. **Set up databases** (if required)
3. **Test functionality**:
   - Navigate through pages
   - Test forms
   - Verify booking system
4. **Set up monitoring and analytics**

## Troubleshooting

If you encounter any issues during installation, check the [Troubleshooting](../troubleshooting/index.md) section.
