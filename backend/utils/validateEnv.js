import dotenv from 'dotenv';
import AppError from './AppError.js';

// Load environment variables
dotenv.config();

/**
 * Required environment variables for the application
 */
const requiredEnvVars = [
    'NODE_ENV',
    'PORT',
    'MONGO_URI',
    'SECRET_KEY',
    'JWT_EXPIRE',
    'JWT_COOKIE_EXPIRE',
    'EMAIL',
    'PASS'
];

/**
 * Optional environment variables with defaults
 */
const optionalEnvVars = {
    'NODE_ENV': 'development',
    'PORT': '5000',
    'JWT_EXPIRE': '1h',
    'JWT_COOKIE_EXPIRE': '1',
    'RATE_LIMIT_WINDOW': '15',
    'RATE_LIMIT_MAX': '100',
    'LOG_LEVEL': 'info'
};

/**
 * Validates all required environment variables are present
 * @throws {AppError} If any required variable is missing
 */
export const validateEnv = () => {
    const missing = [];
    
    requiredEnvVars.forEach(envVar => {
        if (!process.env[envVar]) {
            missing.push(envVar);
        }
    });

    if (missing.length > 0) {
        throw new AppError(
            `Missing required environment variables: ${missing.join(', ')}`,
            500
        );
    }

    // Set defaults for optional variables
    Object.keys(optionalEnvVars).forEach(key => {
        if (!process.env[key]) {
            process.env[key] = optionalEnvVars[key];
        }
    });

    // Validate specific values
    if (!['development', 'production', 'test'].includes(process.env.NODE_ENV)) {
        throw new AppError(
            'NODE_ENV must be development, production, or test',
            500
        );
    }

    const port = parseInt(process.env.PORT);
    if (isNaN(port) || port < 1 || port > 65535) {
        throw new AppError(
            'PORT must be a valid port number',
            500
        );
    }

    console.log('✅ Environment variables validated successfully');
    console.log(`📦 Node Environment: ${process.env.NODE_ENV}`);
    console.log(`🚀 Server Port: ${process.env.PORT}`);
    
    return true;
};

/**
 * Get environment variable with fallback
 */
export const getEnv = (key, defaultValue = null) => {
    return process.env[key] || defaultValue;
};

/**
 * Check if running in production
 */
export const isProduction = () => process.env.NODE_ENV === 'production';

/**
 * Check if running in development
 */
export const isDevelopment = () => process.env.NODE_ENV === 'development';

/**
 * Check if running in test mode
 */
export const isTest = () => process.env.NODE_ENV === 'test';

export default { validateEnv, getEnv, isProduction, isDevelopment, isTest };

