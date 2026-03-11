import Joi from 'joi';

/**
 * Authentication Validation Schemas
 */

// Signup validation schema
export const signupSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
    }),
    password: Joi.string()
        .min(6)
        .max(128)
        .required()
        .messages({
            'string.min': 'Password must be at least 6 characters',
            'string.max': 'Password must not exceed 128 characters',
            'any.required': 'Password is required'
        }),
    name: Joi.string().min(2).max(100).required().messages({
        'string.min': 'Name must be at least 2 characters',
        'string.max': 'Name must not exceed 100 characters',
        'any.required': 'Name is required'
    }),
    role: Joi.string().valid('user', 'admin').default('user'),
    phone: Joi.string().pattern(/^[0-9]{10,15}$/).optional(),
    address: Joi.string().max(500).optional()
});

// Signin validation schema
export const signinSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
    }),
    password: Joi.string().required().messages({
        'any.required': 'Password is required'
    })
});

// OTP verification schema
export const verifyOtpSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
    }),
    otp: Joi.string().length(5).pattern(/^[0-9]+$/).required().messages({
        'string.length': 'OTP must be 5 digits',
        'string.pattern.base': 'OTP must contain only numbers',
        'any.required': 'OTP is required'
    })
});

// Change password schema
export const changePasswordSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
    }),
    oldPassword: Joi.string().required().messages({
        'any.required': 'Old password is required'
    }),
    newPassword: Joi.string()
        .min(8)
        .max(128)
        .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
        .required()
        .messages({
            'string.min': 'Password must be at least 8 characters',
            'string.pattern.base': 'Password must contain at least one uppercase, one lowercase, one number and one special character',
            'any.required': 'New password is required'
        })
});

// Forget password schema
export const forgetPasswordSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
    })
});

// Reset password schema (forgot password flow)
export const resetPasswordSchema = Joi.object({
    email: Joi.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
    }),
    password: Joi.string()
        .min(8)
        .max(128)
        .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
        .required()
        .messages({
            'string.min': 'Password must be at least 8 characters',
            'string.pattern.base': 'Password must contain at least one uppercase, one lowercase, one number and one special character',
            'any.required': 'Password is required'
        }),
    otp: Joi.string().length(5).pattern(/^[0-9]+$/).required().messages({
        'string.length': 'OTP must be 5 digits',
        'string.pattern.base': 'OTP must contain only numbers',
        'any.required': 'OTP is required'
    })
});

/**
 * Movie Validation Schemas
 */

// Add movie schema
export const addMovieSchema = Joi.object({
    title: Joi.string().min(1).max(200).required().messages({
        'string.min': 'Title cannot be empty',
        'string.max': 'Title must not exceed 200 characters',
        'any.required': 'Title is required'
    }),
    description: Joi.string().max(5000).optional().messages({
        'string.max': 'Description must not exceed 5000 characters'
    }),
    genre: Joi.array().items(Joi.string()).min(1).required().messages({
        'array.min': 'At least one genre is required',
        'any.required': 'Genre is required'
    }),
    releaseYear: Joi.number().integer().min(1888).max(new Date().getFullYear() + 5).required().messages({
        'number.min': 'Invalid release year',
        'number.max': 'Release year cannot be too far in the future',
        'any.required': 'Release year is required'
    }),
    director: Joi.string().max(100).optional().messages({
        'string.max': 'Director name must not exceed 100 characters'
    }),
    cast: Joi.array().items(Joi.string()).optional(),
    duration: Joi.number().integer().min(1).max(600).required().messages({
        'number.min': 'Duration must be at least 1 minute',
        'number.max': 'Duration must not exceed 600 minutes (10 hours)',
        'any.required': 'Duration is required'
    }),
    poster: Joi.string().uri().optional().allow('', null).messages({
        'string.uri': 'Poster must be a valid URL'
    }),
    trailer: Joi.string().uri().optional().allow('', null).messages({
        'string.uri': 'Trailer must be a valid URL'
    }),
    language: Joi.string().max(50).optional(),
    country: Joi.string().max(100).optional(),
    rating: Joi.number().min(0).max(10).optional()
});

// Update movie schema
export const updateMovieSchema = Joi.object({
    title: Joi.string().min(1).max(200).messages({
        'string.min': 'Title cannot be empty',
        'string.max': 'Title must not exceed 200 characters'
    }),
    description: Joi.string().max(5000).messages({
        'string.max': 'Description must not exceed 5000 characters'
    }),
    genre: Joi.array().items(Joi.string()).min(1).messages({
        'array.min': 'At least one genre is required'
    }),
    releaseYear: Joi.number().integer().min(1888).max(new Date().getFullYear() + 5).messages({
        'number.min': 'Invalid release year',
        'number.max': 'Release year cannot be too far in the future'
    }),
    director: Joi.string().max(100).messages({
        'string.max': 'Director name must not exceed 100 characters'
    }),
    cast: Joi.array().items(Joi.string()),
    duration: Joi.number().integer().min(1).max(600).messages({
        'number.min': 'Duration must be at least 1 minute',
        'number.max': 'Duration must not exceed 600 minutes'
    }),
    poster: Joi.string().uri().optional().allow('', null).messages({
        'string.uri': 'Poster must be a valid URL'
    }),
    trailer: Joi.string().uri().optional().allow('', null).messages({
        'string.uri': 'Trailer must be a valid URL'
    }),
    language: Joi.string().max(50),
    country: Joi.string().max(100),
    rating: Joi.number().min(0).max(10)
}).min(1).messages({
    'object.min': 'At least one field must be provided for update'
});

// Movie query schema
export const movieQuerySchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    search: Joi.string().max(100).allow(''),
    genre: Joi.string(),
    year: Joi.number().integer().min(1888).max(new Date().getFullYear() + 5),
    sort: Joi.string().valid('rating', 'newest', 'oldest', 'title'),
    language: Joi.string(),
    country: Joi.string(),
    fromYear: Joi.number().integer().min(1888).max(new Date().getFullYear() + 5),
    toYear: Joi.number().integer().min(1888).max(new Date().getFullYear() + 5)
});

/**
 * Review Validation Schemas
 */

// Add review schema
export const addReviewSchema = Joi.object({
    movieId: Joi.string().required().messages({
        'any.required': 'Movie ID is required'
    }),
    rating: Joi.number().min(0).max(10).precision(1).required().messages({
        'number.min': 'Rating must be at least 0',
        'number.max': 'Rating must not exceed 10',
        'any.required': 'Rating is required'
    }),
    comment: Joi.string().max(2000).optional().messages({
        'string.max': 'Comment must not exceed 2000 characters'
    })
});

// Update review schema
export const updateReviewSchema = Joi.object({
    rating: Joi.number().min(0).max(10).precision(1).required().messages({
        'number.min': 'Rating must be at least 0',
        'number.max': 'Rating must not exceed 10',
        'any.required': 'Rating is required'
    }),
    comment: Joi.string().max(2000).optional().messages({
        'string.max': 'Comment must not exceed 2000 characters'
    })
});

/**
 * User Validation Schemas
 */

// Update user profile schema
export const updateUserSchema = Joi.object({
    name: Joi.string().min(2).max(100).messages({
        'string.min': 'Name must be at least 2 characters',
        'string.max': 'Name must not exceed 100 characters'
    }),
    phone: Joi.string().pattern(/^[0-9]{10,15}$/).messages({
        'string.pattern': 'Invalid phone number format'
    }),
    address: Joi.string().max(500).messages({
        'string.max': 'Address must not exceed 500 characters'
    }),
    education: Joi.string().max(200).messages({
        'string.max': 'Education must not exceed 200 characters'
    }),
    age: Joi.number().integer().min(1).max(150).messages({
        'number.min': 'Invalid age',
        'number.max': 'Invalid age'
    }),
    exp: Joi.string().max(200).messages({
        'string.max': 'Experience must not exceed 200 characters'
    }),
    image: Joi.string().uri().optional().allow('', null).messages({
        'string.uri': 'Image must be a valid URL'
    })
});

// ID parameter schema
export const idParamSchema = Joi.object({
    id: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required().messages({
        'string.pattern.base': 'Invalid ID format',
        'any.required': 'ID is required'
    })
});

/**
 * Pagination Schema
 */
export const paginationSchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10)
});

