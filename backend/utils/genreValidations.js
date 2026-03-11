import Joi from 'joi';

/**
 * Genre Validation Schemas
 */

// Add genre schema
export const addGenreSchema = Joi.object({
    name: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
            'string.min': 'Genre name must be at least 2 characters',
            'string.max': 'Genre name must not exceed 50 characters',
            'any.required': 'Genre name is required'
        }),
    description: Joi.string()
        .max(500)
        .messages({
            'string.max': 'Description must not exceed 500 characters'
        }),
    icon: Joi.string().max(100).messages({
        'string.max': 'Icon must not exceed 100 characters'
    }),
    color: Joi.string()
        .pattern(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
        .messages({
            'string.pattern.base': 'Color must be a valid hex code (e.g., #FF0000)'
        }),
    displayOrder: Joi.number().integer().min(0).default(0),
    parentGenre: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).messages({
        'string.pattern.base': 'Invalid parent genre ID'
    }),
    metaTitle: Joi.string().max(100).messages({
        'string.max': 'Meta title must not exceed 100 characters'
    }),
    metaDescription: Joi.string().max(200).messages({
        'string.max': 'Meta description must not exceed 200 characters'
    })
});

// Update genre schema
export const updateGenreSchema = Joi.object({
    name: Joi.string()
        .min(2)
        .max(50)
        .messages({
            'string.min': 'Genre name must be at least 2 characters',
            'string.max': 'Genre name must not exceed 50 characters'
        }),
    description: Joi.string()
        .max(500)
        .messages({
            'string.max': 'Description must not exceed 500 characters'
        }),
    icon: Joi.string().max(100).messages({
        'string.max': 'Icon must not exceed 100 characters'
    }),
    color: Joi.string()
        .pattern(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/)
        .messages({
            'string.pattern.base': 'Color must be a valid hex code'
        }),
    isActive: Joi.boolean(),
    displayOrder: Joi.number().integer().min(0),
    parentGenre: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).messages({
        'string.pattern.base': 'Invalid parent genre ID'
    }),
    metaTitle: Joi.string().max(100).messages({
        'string.max': 'Meta title must not exceed 100 characters'
    }),
    metaDescription: Joi.string().max(200).messages({
        'string.max': 'Meta description must not exceed 200 characters'
    })
}).min(1).messages({
    'object.min': 'At least one field must be provided for update'
});

// ID parameter schema (reused from main validations)
export const idParamSchema = Joi.object({
    id: Joi.string().pattern(/^[0-9a-fA-F]{24}$/).required().messages({
        'string.pattern.base': 'Invalid ID format',
        'any.required': 'ID is required'
    }),
    identifier: Joi.string().min(1).required().messages({
        'any.required': 'Identifier is required'
    })
});

