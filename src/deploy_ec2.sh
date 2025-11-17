#!/bin/bash
# Simple deploy: SSH to EC2, install Docker, pull image, run container.
EC2_USER="ec2-user"                # change as needed (ubuntu, ec2-user)
EC2_HOST="localhost" # change
SSH_KEY="/c/path/to/your-key.pem"  # Windows path, e.g. /c/Users/you/.ssh/key.pem
DOCKER_IMAGE="yourdockerhubuser/gov-contract-monitor:latest"

if [ -z "$EC2_HOST" ] || [ "$EC2_HOST" = "YOUR_EC2_IP_OR_HOSTNAME" ]; then
  echo "Edit script: set EC2_HOST and other variables."
  exit 1
fi

ssh -i "$SSH_KEY" -o StrictHostKeyChecking=no "$EC2_USER@$EC2_HOST" <<EOF
set -e
sudo apt-get update -y || true
sudo apt-get install -y docker.io
sudo systemctl enable --now docker
sudo docker pull $DOCKER_IMAGE || true
sudo docker stop gov-contract-monitor || true
sudo docker rm gov-contract-monitor || true
sudo docker run -d --name gov-contract-monitor -p 80:5000 --restart unless-stopped $DOCKER_IMAGE
EOF

echo "Deploy script finished."