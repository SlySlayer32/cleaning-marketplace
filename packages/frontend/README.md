# Frontend Marketplace Application

Welcome to the Cleaning Marketplace frontend application! This document provides an overview of the project, setup instructions, and usage guidelines.

## Table of Contents

- [Project Overview](#project-overview)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [Folder Structure](#folder-structure)
- [Running the Application](#running-the-application)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## Project Overview

The Cleaning Marketplace is a web application that connects customers with cleaning professionals. The frontend is built using Next.js and TypeScript, providing a responsive and user-friendly interface for both customers and service providers.

## Technologies Used

- **Next.js**: A React framework for server-side rendering and static site generation.
- **TypeScript**: A superset of JavaScript that adds static types.
- **React**: A JavaScript library for building user interfaces.
- **ESLint**: A tool for identifying and fixing problems in JavaScript code.
- **Jest**: A testing framework for JavaScript.

## Getting Started

To get started with the frontend application, follow these steps:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/cleaning-marketplace.git
   cd cleaning-marketplace/packages/frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Copy the `.env.example` file to `.env` and update the variables as needed.

## Folder Structure

The folder structure of the frontend application is as follows:

```
frontend/
├── public/                # Static assets (images, icons)
├── src/                   # Source code
│   ├── app/               # Application pages and layouts
│   ├── components/        # Reusable UI components
│   ├── hooks/             # Custom React hooks
│   ├── services/          # API service functions
│   ├── types/             # TypeScript types
│   ├── utils/             # Utility functions
│   └── context/           # Context providers
├── tests/                 # Test files
├── .env.example           # Example environment variables
├── .eslintrc.js           # ESLint configuration
├── jest.config.js         # Jest configuration
├── next.config.js         # Next.js configuration
├── package.json           # NPM package configuration
└── tsconfig.json          # TypeScript configuration
```

## Running the Application

To run the application in development mode, use the following command:

```bash
npm run dev
```

This will start the development server, and you can access the application at `http://localhost:3000`.

## Testing

To run tests for the application, use the following command:

```bash
npm test
```

This will execute the test suite using Jest.

## Deployment

For deployment, you can build the application using:

```bash
npm run build
```

This will create an optimized production build in the `.next` directory. You can then serve the application using a Node.js server or deploy it to a platform like Vercel or Netlify.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.