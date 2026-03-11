import express from 'express';
import { 
    authMiddleware, 
    adminMiddleware 
} from '../middlewares/auth_middleware.js';
import { 
    validate, 
    validateQuery, 
    validateParams 
} from '../middlewares/validate.js';
import { 
    addMovie, 
    deleteMovie, 
    getMovieById, 
    getMovies, 
    toggleFavorite, 
    updateMovie,
    getMovieStats,
    searchMovies,
    getFavorites
} from '../controller/movie_controller.js';
import { 
    addMovieSchema, 
    updateMovieSchema, 
    movieQuerySchema,
    idParamSchema 
} from '../utils/validations.js';

const router = express.Router();

// Validation middleware
const validateAddMovie = validate(addMovieSchema);
const validateUpdateMovie = validate(updateMovieSchema);
const validateMovieQuery = validateQuery(movieQuerySchema);
const validateIdParam = validateParams(idParamSchema);

// Public Routes
router.get("/", validateMovieQuery, getMovies);
router.get("/search", validateMovieQuery, searchMovies);
router.get("/stats", getMovieStats);

// User Routes (authenticated)
router.get("/favorites", authMiddleware, getFavorites);
router.post("/:id/favorite", authMiddleware, validateIdParam, toggleFavorite);

// Movie by ID (must be last)
router.get("/:id", validateIdParam, getMovieById);

// Admin Routes (authenticated + admin role)
router.post("/", authMiddleware, adminMiddleware, validateAddMovie, addMovie);
router.put("/:id", authMiddleware, adminMiddleware, validateIdParam, validateUpdateMovie, updateMovie);
router.delete("/:id", authMiddleware, adminMiddleware, validateIdParam, deleteMovie);

export default router;

