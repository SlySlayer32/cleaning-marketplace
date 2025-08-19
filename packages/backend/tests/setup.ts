import { setupServer } from 'msw/node';
import { rest } from 'msw';

// Define request handlers for mocking API responses
const handlers = [
  // Example handler for user authentication
  rest.post('/api/auth/login', (req, res, ctx) => {
    const { username, password } = req.body;

    // Mock successful login response
    if (username === 'testuser' && password === 'password') {
      return res(
        ctx.status(200),
        ctx.json({ token: 'mocked-token', user: { id: 1, username: 'testuser' } })
      );
    }

    // Mock failed login response
    return res(ctx.status(401), ctx.json({ message: 'Invalid credentials' }));
  }),

  // Additional handlers can be defined here
];

// Set up the server
const server = setupServer(...handlers);

// Establish API mocking before all tests
beforeAll(() => server.listen());

// Reset any request handlers that are declared as a part of tests
afterEach(() => server.resetHandlers());

// Clean up after the tests are finished
afterAll(() => server.close());