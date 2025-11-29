const DEFAULT_API_BASE_URL = 'http://localhost:3000';
const DEFAULT_FRONTEND_PORTS = ['4200', '4201', '4202', '80', '443'];

const resolveEnvValue = (key, fallback) => {
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key] !== undefined) {
    return import.meta.env[key];
  }
  if (typeof process !== 'undefined' && process.env && process.env[key] !== undefined) {
    return process.env[key];
  }
  return fallback;
};

export const API_BASE_URL = resolveEnvValue('VITE_API_BASE_URL', DEFAULT_API_BASE_URL);
export const CREATOR_ROLE = 'creador';
export const VALID_FRONTEND_PORTS = DEFAULT_FRONTEND_PORTS;
