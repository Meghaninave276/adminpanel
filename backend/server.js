import express from "express";
import dotenv from "dotenv";
import cookieParser from 'cookie-parser';
import cors from 'cors';

// Import configurations and utilities
import { connectdb } from "./config/db.js";
import { validateEnv } from "./utils/validateEnv.js";
import { globalErrorHandler, notFoundHandler } from "./middlewares/errorMiddleware.js";
import { securityHeaders, corsOptions, authLimiter, devLogger, requestLogger } from "./middlewares/security.js";

// Import routes
import auth_routes from "./routes/auth_routes.js";
import admin_routes from "./routes/admin_routes.js";
import movie_routes from "./routes/movie_routes.js";
import review_routes from "./routes/review_routes.js";
import dashboard_routes from "./routes/dashboard_routes.js";
import genre_routes from "./routes/genre_routes.js";

// Load environment variables
dotenv.config();

// Validate environment variables
try {
    validateEnv();
} catch (error) {
    console.error('❌ Environment validation failed:', error.message);
    process.exit(1);
}

const app = express();

// Body parser - Parse JSON bodies with size limit
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Cookie parser
app.use(cookieParser());

// Security: CORS
app.use(cors(corsOptions));

// Security: Helmet headers
app.use(securityHeaders);

// Logging: Morgan
if (process.env.NODE_ENV === 'development') {
    app.use(devLogger);
} else {
    app.use(requestLogger);
}

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Server is running',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV
    });
});

// API Routes - Skip rate limiting for user status check endpoint
const authRateLimiterMiddleware = (req, res, next) => {
    // Skip rate limiting for currentuser, loginstatus, and logout endpoints
    if (req.path === '/currentuser' || req.path === '/loginstatus' || req.path === '/logout') {
        return next();
    }
    // Apply rate limiter for other auth routes
    authLimiter(req, res, next);
};

app.use("/api/auth", authRateLimiterMiddleware, auth_routes);
app.use("/api/admin", admin_routes);
app.use("/api/movies", movie_routes);
app.use("/api/reviews", review_routes);
app.use("/api/dashboard", dashboard_routes);
app.use("/api/genres", genre_routes);

// Base route
app.get('/api', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Welcome to Movie Management API',
        version: '1.0.0',
        documentation: '/api/docs'
    });
});

// Error Handling
app.use(notFoundHandler);
app.use(globalErrorHandler);

// Connect to database and start server
const startServer = async () => {
    try {
        await connectdb();
        console.log('✅ Database connected successfully');
        
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🎬  Movie Management System - Enterprise Edition         ║
║                                                            ║
║   Server running on port: ${PORT}                           ║
║   Environment: ${process.env.NODE_ENV}                                  ║
║   API Base URL: http://localhost:${PORT}/api                ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
            `);
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();

export default app;

