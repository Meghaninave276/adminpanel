import express from 'express';

import { authMiddleware } from '../middlewares/auth_middleware.js';
import { adminMiddleware } from '../middlewares/auth_middleware.js';
import { addMovie, deleteMovie, getMovieById, getMovies, toggleFavorite, updateMovie } from '../controller/movie_controller.js';

const router = express.Router();

// Public Routes
router.get("/", getMovies);
router.get("/:id", getMovieById);

// User Routes
router.post("/:id/favorite", authMiddleware, toggleFavorite);

// Admin Routes
router.post("/", authMiddleware, adminMiddleware, addMovie);
router.put("/:id", authMiddleware, adminMiddleware, updateMovie);
router.delete("/:id", authMiddleware, adminMiddleware, deleteMovie);

export default router;