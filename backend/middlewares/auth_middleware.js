import jwt from "jsonwebtoken";
import { usercollection } from "../model/user_model.js";
import AppError from "../utils/AppError.js";

/**
 * Authentication Middleware
 * Validates JWT token from cookies or Authorization header
 */
export const authMiddleware = async (req, res, next) => {
    try {
        let token;

        // Check for token in cookies first
        if (req.cookies.auth_token) {
            token = req.cookies.auth_token;
        }
        // Also check Authorization header (Bearer token)
        else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({
                status: false,
                message: "Please login to access this resource"
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        
        // Check if user still exists
        const user = await usercollection.findById(decoded._id);
        
        if (!user) {
            return res.status(401).json({
                status: false,
                message: "User no longer exists"
            });
        }

        // Attach user to request object
        req.user = {
            _id: decoded._id,
            email: decoded.email,
            role: decoded.role
        };
        
        // Attach full user object for controllers that need it
        req.userFull = user;

        next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                status: false,
                message: "Invalid token. Please login again"
            });
        }
        
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                status: false,
                message: "Your session has expired. Please login again"
            });
        }

        return res.status(500).json({
            status: false,
            message: "Authentication error"
        });
    }
};

/**
 * Admin Middleware
 * Checks if the authenticated user has admin role
 * Must be used after authMiddleware
 */
export const adminMiddleware = async (req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                status: false,
                message: "Please login first"
            });
        }

        if (req.user.role !== 'admin') {
            return res.status(403).json({
                status: false,
                message: "Access denied. Admin privileges required"
            });
        }

        next();
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Authorization error"
        });
    }
};

/**
 * Optional Auth Middleware
 * Attaches user to request if token exists, but doesn't require authentication
 * Useful for routes that behave differently for authenticated vs anonymous users
 */
export const optionalAuth = async (req, res, next) => {
    try {
        let token;

        if (req.cookies.auth_token) {
            token = req.cookies.auth_token;
        } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (token) {
            const decoded = jwt.verify(token, process.env.SECRET_KEY);
            const user = await usercollection.findById(decoded._id);
            
            if (user) {
                req.user = {
                    _id: decoded._id,
                    email: decoded.email,
                    role: decoded.role
                };
                req.userFull = user;
            }
        }

        next();
    } catch (error) {
        // Silently continue without authentication
        next();
    }
};

/**
 * Role-based Access Control (RBAC) Middleware Factory
 * @param {...string} allowedRoles - Roles that are allowed to access the route
 */
export const checkRole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                status: false,
                message: "Please login first"
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                status: false,
                message: `Access denied. This action requires ${allowedRoles.join(' or ')} role`
            });
        }

        next();
    };
};

