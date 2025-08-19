#!/bin/bash

# This script sets up the development environment for the Cleaning Marketplace application.

# Exit immediately if a command exits with a non-zero status.
set -e

# Function to install dependencies for the frontend
setup_frontend() {
  echo "Setting up frontend..."
  cd packages/frontend
  npm install
  echo "Frontend setup complete."
}

# Function to install dependencies for the backend
setup_backend() {
  echo "Setting up backend..."
  cd packages/backend
  npm install
  echo "Backend setup complete."
}

# Function to set up the database
setup_database() {
  echo "Setting up the database..."
  cd packages/backend/prisma
  npx prisma migrate deploy
  echo "Database setup complete."
}

# Function to copy environment variables
copy_env() {
  echo "Copying environment variables..."
  cp .env.example .env
  echo "Environment variables copied."
}

# Main setup function
main() {
  copy_env
  setup_frontend
  setup_backend
  setup_database
  echo "Development environment setup complete."
}

# Execute the main function
main