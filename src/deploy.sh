#!/bin/bash

# Pull latest code
git clone https://github.com/your-repo/contract-monitoring-app.git
cd contract-monitoring-app

# Build Docker image
docker build -t contract-app .

# Run container
docker run -d -p 80:3000 --name contract-app contract-app

# Optional: Set up EC2 restart script
echo "@reboot docker start contract-app" | crontab -