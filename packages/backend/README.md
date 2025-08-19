# Backend README for Cleaning Marketplace

# Cleaning Marketplace Backend

This is the backend service for the Cleaning Marketplace application, which connects customers with cleaning professionals. This service is built using TypeScript and Express, and it provides RESTful APIs for user authentication, booking management, and payment processing.

## Table of Contents

- [Getting Started](#getting-started)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## Getting Started

To get started with the backend service, follow the instructions below to set up your development environment.

## Prerequisites

- Node.js (version 14 or higher)
- npm (version 6 or higher)
- PostgreSQL (or your preferred database)
- Docker (optional, for containerization)

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/cleaning-marketplace.git
   cd cleaning-marketplace/packages/backend
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

## Configuration

1. Create a `.env` file based on the provided `.env.example` file:

   ```bash
   cp .env.example .env
   ```

2. Update the `.env` file with your database connection details and other environment variables.

## Running the Application

To start the backend server, run the following command:

```bash
npm run dev
```

This will start the server in development mode. You can access the API at `http://localhost:3000`.

## API Documentation

API endpoints are documented in the `docs/openapi.yaml` file. You can use tools like Swagger UI to visualize and test the API.

## Testing

To run the tests, use the following command:

```bash
npm test
```

This will execute the unit and integration tests defined in the `tests` directory.

## Deployment

For deployment, you can use Docker. Build the Docker image with the following command:

```bash
docker build -t cleaning-marketplace-backend .
```

Then run the container:

```bash
docker run -p 3000:3000 --env-file .env cleaning-marketplace-backend
```

## Contributing

Contributions are welcome! Please read the [CONTRIBUTING.md](../CONTRIBUTING.md) for details on our code of conduct, and the process for submitting pull requests.

## License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.