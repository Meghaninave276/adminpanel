import AppError from '../utils/AppError.js';

/**
 * Validation Middleware Factory
 * Creates middleware that validates request against a Joi schema
 */
export const validate = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true
        });

        if (error) {
            const errorMessage = error.details.map(detail => detail.message).join(', ');
            return res.status(400).json({
                status: false,
                message: errorMessage
            });
        }

        next();
    };
};

/**
 * Query Parameter Validator
 * Validates query parameters for search, filter, pagination
 */
export const validateQuery = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.query, {
            abortEarly: false,
            stripUnknown: true
        });

        if (error) {
            const errorMessage = error.details.map(detail => detail.message).join(', ');
            return res.status(400).json({
                status: false,
                message: errorMessage
            });
        }

        next();
    };
};

/**
 * Parameter Validator
 * Validates route parameters (id, etc.)
 */
export const validateParams = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.params, {
            abortEarly: false,
            stripUnknown: true
        });

        if (error) {
            const errorMessage = error.details.map(detail => detail.message).join(', ');
            return res.status(400).json({
                status: false,
                message: errorMessage
            });
        }

        next();
    };
};

