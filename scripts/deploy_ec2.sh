# ...existing code...
#!/bin/bash
# Deploy helper: either SSH to EC2 and run remote Docker commands,
# or run Docker locally if EC2_HOST is "localhost".

EC2_USER="ec2-user"                # change as needed (ubuntu, ec2-user)
EC2_HOST="localhost"               # set to 'localhost' for local deploy or EC2 public IP/DNS for remote
SSH_KEY="/c/path/to/your-key.pem"  # path to .pem for EC2 SSH (only used for remote)
DOCKER_IMAGE="yourdockerhubuser/gov-contract-monitor:latest"

if [ -z "$EC2_HOST" ]; then
  echo "Edit script: set EC2_HOST (or 'localhost' for local Docker)."
  exit 1
fi

if [ "$EC2_HOST" = "localhost" ] || [ "$EC2_HOST" = "127.0.0.1" ]; then
  echo "Deploying locally with Docker..."
  docker pull "$DOCKER_IMAGE" || true
  docker stop gov-contract-monitor || true
  docker rm gov-contract-monitor || true
  docker run -d --name gov-contract-monitor -p 5000:5000 --restart unless-stopped "$DOCKER_IMAGE"
  echo "Local deploy finished. Service should be at http://localhost:5000"
  exit 0
fi

# Remote deploy via SSH (EC2)
if [ ! -f "$SSH_KEY" ]; then
  echo "SSH key not found at $SSH_KEY. Create/download a key pair from AWS console or use Session Manager."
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

echo "Remote deploy finished."
# ...existing code...