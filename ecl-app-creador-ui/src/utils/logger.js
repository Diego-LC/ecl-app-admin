import log from 'loglevel';

/**
 * Logger Configuration
 * 
 * Environment Variables (optional):
 * - VITE_LOG_LEVEL: trace | debug | info | warn | error | silent
 * - VITE_LOG_REDACT_SENSITIVE: true | false (default: true in production)
 * 
 * Built-in Vite Variables (automatic):
 * - import.meta.env.PROD: true in production build
 * - import.meta.env.DEV: true in development mode
 * - import.meta.env.MODE: 'production' | 'development'
 */

// Determinar si estamos en producción (variable built-in de Vite)
const isProduction = import.meta.env.PROD;
const isDevelopment = import.meta.env.DEV;

// Configurar nivel de logging
// Prioridad: variable de entorno > default según ambiente
const defaultLogLevel = isProduction ? 'warn' : 'debug';
const logLevel = import.meta.env.VITE_LOG_LEVEL || defaultLogLevel;

// Configurar redacción de datos sensibles
const shouldRedactSensitiveData = import.meta.env.VITE_LOG_REDACT_SENSITIVE !== 'false';

// Establecer nivel de log
log.setLevel(logLevel);

/**
 * Redacta datos sensibles de objetos
 * @param {any} data - Datos a sanitizar
 * @returns {any} Datos sanitizados
 */
function redactSensitiveData(data) {
  // Si no debemos redactar o no es un objeto, retornar tal cual
  if (!shouldRedactSensitiveData || typeof data !== 'object' || data === null) {
    return data;
  }
  
  // Lista de palabras clave que indican datos sensibles
  const sensitiveKeywords = [
    'password',
    'passwd',
    'pwd',
    'token',
    'authorization',
    'auth',
    'cookie',
    'secret',
    'api_key',
    'apikey',
    'access_token',
    'refresh_token',
    'private_key',
    'privatekey'
  ];
  
  // Clonar el objeto para no mutar el original
  const sanitized = Array.isArray(data) ? [...data] : { ...data };
  
  // Iterar sobre las propiedades
  for (const key in sanitized) {
    const lowerKey = key.toLowerCase();
    
    // Si la clave contiene palabras sensibles, redactar
    if (sensitiveKeywords.some(keyword => lowerKey.includes(keyword))) {
      sanitized[key] = '[REDACTED]';
    } 
    // Si es un objeto anidado, aplicar recursivamente
    else if (typeof sanitized[key] === 'object' && sanitized[key] !== null) {
      sanitized[key] = redactSensitiveData(sanitized[key]);
    }
  }
  
  return sanitized;
}

/**
 * Serializa errores para no perder mensaje/stack
 * @param {any} value
 * @returns {any}
 */
function serializeError(value) {
  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
      stack: value.stack,
      cause: value.cause ?? undefined
    };
  }
  return value;
}

/**
 * Formatea timestamp en formato ISO
 * @returns {string} Timestamp ISO
 */
function getISOTimestamp() {
  return new Date().toISOString();
}

// Mejorar el método factory para agregar timestamps y contexto
const originalMethodFactory = log.methodFactory;

log.methodFactory = function (methodName, logLevel, loggerName) {
  const rawMethod = originalMethodFactory(methodName, logLevel, loggerName);
  
  return function (...args) {
    const timestamp = getISOTimestamp();
    const levelLabel = methodName.toUpperCase();
    const appPrefix = '[CREADOR]';
    
    // Formato: [timestamp] [APP] [LEVEL] mensaje
    const logPrefix = `[${timestamp}] ${appPrefix} [${levelLabel}]`;
    
    // Sanitizar argumentos si es necesario
    const processedArgs = args.map(arg => redactSensitiveData(serializeError(arg)));
    
    // Llamar al método original con el prefijo y argumentos procesados
    rawMethod(logPrefix, ...processedArgs);
  };
};

// Aplicar la configuración del método factory
log.setLevel(log.getLevel());

// Log inicial de configuración (solo en desarrollo)
if (isDevelopment) {
  log.debug('Logger initialized', {
    environment: import.meta.env.MODE,
    logLevel: logLevel,
    isProduction: isProduction,
    redactSensitive: shouldRedactSensitiveData
  });
}

export default log;
