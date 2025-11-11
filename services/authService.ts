import * as api from './api';

/**
 * Simulates a Google login request via the mock backend.
 * @returns A promise that resolves on successful login or rejects on failure.
 */
export const login = async (): Promise<void> => {
  try {
    await api.login();
  } catch (error) {
    console.error("API login failed", error);
    throw error;
  }
};

/**
 * Simulates logging out by invalidating the token via the mock backend.
 */
export const logout = (): void => {
  api.logout();
};

/**
 * Checks if a user session token exists locally.
 * @returns `true` if a token is found, `false` otherwise.
 */
export const checkSession = (): boolean => {
  return api.hasToken();
};
