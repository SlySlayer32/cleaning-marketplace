#!/bin/bash

# This script deploys the cleaning marketplace application to the production environment.

# Exit immediately if a command exits with a non-zero status
set -e

# Define environment variables
export NODE_ENV=production

# Build the frontend application
echo "Building frontend application..."
cd packages/frontend
npm install --production
npm run build

# Build the backend application
echo "Building backend application..."
cd ../backend
npm install --production
npm run build

# Deploy the application using Docker
echo "Deploying application using Docker..."
cd ../../docker
docker-compose -f docker-compose.prod.yml up -d --build

# Print deployment success message
echo "Deployment completed successfully!"