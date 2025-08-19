# Cleaning Marketplace

Welcome to the Cleaning Marketplace project! This is a full-stack web application designed to connect customers with cleaning professionals. Below you will find instructions on how to set up and run the application, as well as an overview of its structure and features.

## Project Structure

The project is organized into several packages, each serving a specific purpose:

- **packages**
  - **frontend**: Contains the React application for the client-side interface.
  - **backend**: Contains the Express application for the server-side logic and API.
  - **shared**: Contains shared types, constants, and utilities used by both frontend and backend.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- Docker (for containerized deployment)
- PostgreSQL (or any other database supported by Prisma)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd cleaning-marketplace
   ```

2. Install dependencies for each package:
   - For the frontend:
     ```
     cd packages/frontend
     npm install
     ```

   - For the backend:
     ```
     cd ../backend
     npm install
     ```

   - For shared code:
     ```
     cd ../shared
     npm install
     ```

### Environment Variables

Create a `.env` file in both the `frontend` and `backend` directories based on the provided `.env.example` files. Ensure to set the necessary environment variables for database connections, API keys, and other configurations.

### Running the Application

You can run the application in development mode using Docker:

1. Navigate to the `docker` directory:
   ```
   cd docker
   ```

2. Start the application using Docker Compose:
   ```
   docker-compose up
   ```

This command will build and run the frontend and backend services, along with a PostgreSQL database.

### Accessing the Application

- The frontend application will be accessible at `http://localhost:3000`.
- The backend API will be accessible at `http://localhost:5000/api`.

## Features

- User authentication (login and registration)
- Customer dashboard for managing bookings and profiles
- Provider dashboard for managing bookings and profiles
- Booking management system
- Payment processing integration

## Testing

To run tests for the frontend and backend applications, navigate to the respective directories and run:

- For the frontend:
  ```
  cd packages/frontend
  npm test
  ```

- For the backend:
  ```
  cd ../backend
  npm test
  ```

## Deployment

For production deployment, you can use the provided `docker-compose.prod.yml` file. Make sure to configure your production environment variables accordingly.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.

## Acknowledgments

Thank you for using the Cleaning Marketplace project! We hope it serves your needs well. If you have any questions or feedback, feel free to reach out.