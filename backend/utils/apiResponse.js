/**
 * API Response Formatter
 * Standardizes all API responses across the application
 */

export class ApiResponse {
    /**
     * Success response
     * @param {Object} res - Express response object
     * @param {number} statusCode - HTTP status code
     * @param {string} message - Success message
     * @param {*} data - Response data
     * @param {Object} meta - Additional metadata (pagination, etc.)
     */
    static success(res, statusCode = 200, message = 'Success', data = null, meta = null) {
        const response = {
            status: true,
            message
        };

        if (data !== null) {
            response.data = data;
        }

        if (meta) {
            response.meta = meta;
        }

        return res.status(statusCode).json(response);
    }

    /**
     * Created response (201)
     */
    static created(res, message = 'Resource created successfully', data = null) {
        return this.success(res, 201, message, data);
    }

    /**
     * Ok response (200)
     */
    static ok(res, message = 'Success', data = null) {
        return this.success(res, 200, message, data);
    }

    /**
     * Paginated response
     */
    static paginated(res, message = 'Success', data = [], pagination = {}) {
        return this.success(res, 200, message, data, { pagination });
    }

    /**
     * Error response
     * @param {Object} res - Express response object
     * @param {number} statusCode - HTTP status code
     * @param {string} message - Error message
     * @param {Object} errors - Additional error details
     */
    static error(res, statusCode = 500, message = 'Internal server error', errors = null) {
        const response = {
            status: false,
            message
        };

        if (errors && process.env.NODE_ENV === 'development') {
            response.errors = errors;
        }

        return res.status(statusCode).json(response);
    }

    /**
     * Bad request response (400)
     */
    static badRequest(res, message = 'Bad request', errors = null) {
        return this.error(res, 400, message, errors);
    }

    /**
     * Unauthorized response (401)
     */
    static unauthorized(res, message = 'Unauthorized') {
        return this.error(res, 401, message);
    }

    /**
     * Forbidden response (403)
     */
    static forbidden(res, message = 'Forbidden') {
        return this.error(res, 403, message);
    }

    /**
     * Not found response (404)
     */
    static notFound(res, message = 'Resource not found') {
        return this.error(res, 404, message);
    }

    /**
     * Conflict response (409)
     */
    static conflict(res, message = 'Conflict') {
        return this.error(res, 409, message);
    }

    /**
     * Too many requests response (429)
     */
    static tooManyRequests(res, message = 'Too many requests') {
        return this.error(res, 429, message);
    }

    /**
     * Validation error response (422)
     */
    static validationError(res, message = 'Validation failed', errors = null) {
        return this.error(res, 422, message, errors);
    }
}

export default ApiResponse;

