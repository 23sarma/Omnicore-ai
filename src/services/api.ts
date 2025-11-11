// This is a mock API service to simulate a full-stack application.
// It manages a fake JWT and simulates network latency.

const TOKEN_KEY = 'omnicore_auth_token';
let apiToken: string | null = localStorage.getItem(TOKEN_KEY);
let isServerOnline = true;

// Simulate occasional server downtime
setInterval(() => {
    isServerOnline = Math.random() > 0.1; // 90% chance of being online
}, 10000);

const simulateDelay = (delay = 500) => new Promise(res => setTimeout(res, delay));

/**
 * Simulates a Google login endpoint.
 * On success, it creates and stores a fake JWT.
 */
export const login = async (): Promise<{ token: string }> => {
  await simulateDelay(1000);
  if (!isServerOnline) {
      throw new Error("Authentication service is temporarily unavailable.");
  }
  const token = `fake-jwt-${Date.now()}`;
  apiToken = token;
  localStorage.setItem(TOKEN_KEY, token);
  return { token };
};

/**
 * Simulates a logout endpoint.
 * Clears the stored JWT.
 */
export const logout = (): void => {
  apiToken = null;
  localStorage.removeItem(TOKEN_KEY);
};

/**
 * Checks for the existence of an auth token.
 */
export const hasToken = (): boolean => {
  return !!apiToken;
};

/**
 * Simulates a protected API status endpoint.
 */
export const getStatus = async (): Promise<{ status: 'ok' | 'error' }> => {
    await simulateDelay(200);
    if (!isServerOnline) {
        return { status: 'error' };
    }
    // In a real app, you'd verify the token on the server.
    if (!apiToken) {
        throw new Error("Unauthorized: No token provided.");
    }
    return { status: 'ok' };
};
