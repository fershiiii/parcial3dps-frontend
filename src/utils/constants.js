// Constantes globales de la aplicación

export const API_CONFIG = {
  // Cambia esta IP por la de tu computadora
  BASE_URL: 'http://192.168.1.100:3000',
  TIMEOUT: 10000,
};

export const STORAGE_KEYS = {
  TOKEN: '@Inventario:token',
  USER: '@Inventario:user',
};

export const STOCK_LIMITS = {
  MIN_STOCK: 0,
  LOW_STOCK_THRESHOLD: 10,
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Error de conexión. Verifica tu red.',
  UNAUTHORIZED: 'Sesión expirada. Inicia sesión nuevamente.',
  SERVER_ERROR: 'Error en el servidor. Intenta más tarde.',
  INVALID_CREDENTIALS: 'Usuario o contraseña incorrectos.',
  PRODUCT_NOT_FOUND: 'Producto no encontrado.',
  INSUFFICIENT_STOCK: 'Stock insuficiente para completar la operación.',
};