// Funciones de validación

export const validateLogin = (username, password) => {
  const errors = {};
  
  if (!username || username.trim() === '') {
    errors.username = 'El usuario es requerido';
  }
  
  if (!password || password.trim() === '') {
    errors.password = 'La contraseña es requerida';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateStockUpdate = (currentStock, quantity) => {
  if (!quantity || quantity <= 0) {
    return {
      isValid: false,
      message: 'La cantidad debe ser mayor a 0',
    };
  }
  
  if (currentStock - quantity < 0) {
    return {
      isValid: false,
      message: `Stock insuficiente. Solo hay ${currentStock} unidades`,
    };
  }
  
  return {
    isValid: true,
    message: null,
  };
};