import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';

/**
 * Security Headers Configuration using Helmet
 * Sets various HTTP headers for security
 */
export const securityHeaders = helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
            imgSrc: ["'self'", "data:", "https:", "http:"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            connectSrc: ["'self'", "https://api.cloudinary.com"],
            frameAncestors: ["'none'"]
        }
    },
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: "cross-origin" }
});

/**
 * CORS Configuration
 */
export const corsOptions = {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    exposedHeaders: ['Content-Range', 'X-Total-Count'],
    maxAge: 86400 // 24 hours
};

/**
 * General API Rate Limiter
 * Limits requests from a single IP
 */
export const apiLimiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW || '15') * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX || '100'), // limit each IP to 100 requests per windowMs
    message: {
        status: false,
        message: 'Too many requests from this IP, please try again later.'
    },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        res.status(429).json({
            status: false,
            message: 'Too many requests from this IP, please try again later.'
        });
    }
});

/**
 * Strict Rate Limiter for Authentication Routes
 * Prevents brute force attacks on login/signup
 */
export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // limit each IP to 5 requests per windowMs
    message: {
        status: false,
        message: 'Too many authentication attempts, please try again later.'
    },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        res.status(429).json({
            status: false,
            message: 'Too many authentication attempts, please try again later.'
        });
    }
});

/**
 * Rate Limiter for Password Reset
 */
export const passwordResetLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 3, // 3 attempts per hour
    message: {
        status: false,
        message: 'Too many password reset attempts, please try again later.'
    },
    standardHeaders: true,
    legacyHeaders: false
});

/**
 * Request Logger Configuration using Morgan
 */
export const requestLogger = morgan((tokens, req, res) => {
    const logFormat = [
        tokens.method(req, res),
        tokens.url(req, res),
        tokens.status(req, res),
        tokens['response-time'](req, res), 'ms',
        '-',
        tokens.res['content-length'] || '0',
        '-',
        req.ip,
        '-',
        req.headers['user-agent']
    ].join(' ');

    return logFormat;
});

/**
 * Development Logger - More detailed logging
 */
export const devLogger = morgan((tokens, req, res) => {
    const colors = {
        method: {
            GET: '\x1b[32m',    // Green
            POST: '\x1b[33m',   // Yellow
            PUT: '\x1b[34m',    // Blue
            DELETE: '\x1b[31m', // Red
            PATCH: '\x1b[35m'   // Magenta
        },
        reset: '\x1b[0m',
        status: {
            200: '\x1b[32m',    // Green
            201: '\x1b[32m',    // Green
            400: '\x1b[33m',    // Yellow
            401: '\x1b[31m',    // Red
            403: '\x1b[31m',    // Red
            404: '\x1b[31m',    // Red
            500: '\x1b[31m'     // Red
        }
    };

    const method = tokens.method(req, res);
    const status = tokens.status(req, res);
    const methodColor = colors.method[method] || '';
    const statusColor = colors.status[status] || '';

    return [
        `${methodColor}${method}${colors.reset}`,
        tokens.url(req, res),
        `${statusColor}${status}${colors.reset}`,
        tokens['response-time'](req, res), 'ms',
        '-',
        tokens.res['content-length'] || '0'
    ].join(' ');
});

/**
 * Security Middleware that combines all security measures
 */
export const securityMiddleware = [
    securityHeaders,
    cors(corsOptions),
    apiLimiter,
    process.env.NODE_ENV === 'development' ? devLogger : requestLogger
];

