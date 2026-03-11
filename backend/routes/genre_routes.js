import express from 'express';
import { 
    getGenres, 
    getGenreById, 
    createGenre, 
    updateGenre, 
    deleteGenre,
    getAllGenresAdmin
} from '../controller/genre_controller.js';
import { authMiddleware, adminMiddleware } from '../middlewares/auth_middleware.js';
import { validate } from '../middlewares/validate.js';
import { addGenreSchema, updateGenreSchema, idParamSchema } from '../utils/genreValidations.js';

const router = express.Router();

// Validation middleware
const validateAddGenre = validate(addGenreSchema);
const validateUpdateGenre = validate(updateGenreSchema);
const validateIdParam = validate(idParamSchema);

// Public routes
router.get("/", getGenres);
router.get("/admin", authMiddleware, adminMiddleware, getAllGenresAdmin);
router.get("/:identifier", getGenreById);

// Admin routes (protected)
router.post("/", authMiddleware, adminMiddleware, validateAddGenre, createGenre);
router.put("/:id", authMiddleware, adminMiddleware, validateIdParam, validateUpdateGenre, updateGenre);
router.delete("/:id", authMiddleware, adminMiddleware, validateIdParam, deleteGenre);

export default router;

