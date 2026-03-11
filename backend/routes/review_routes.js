import express from 'express';
import { 
    addReview, 
    updateReview, 
    deleteReview, 
    getMovieReviews,
    getUserReviews 
} from '../controller/review_controller.js';
import { authMiddleware } from '../middlewares/auth_middleware.js';
import { validate, validateParams } from '../middlewares/validate.js';
import { 
    addReviewSchema, 
    updateReviewSchema,
    idParamSchema,
    paginationSchema 
} from '../utils/validations.js';

const router = express.Router();

// Validation middleware
const validateAddReview = validate(addReviewSchema);
const validateUpdateReview = validate(updateReviewSchema);
const validateIdParam = validateParams(idParamSchema);
const validatePagination = validateQuery(paginationSchema);

// Note: validateQuery needs to be imported from validate middleware
import { validateQuery } from '../middlewares/validate.js';

// Public routes - Get reviews for a movie
router.get("/movie/:movieId", validateIdParam, getMovieReviews);

// User routes (authenticated)
router.post("/", authMiddleware, validateAddReview, addReview);
router.put("/:id", authMiddleware, validateIdParam, validateUpdateReview, updateReview);
router.delete("/:id", authMiddleware, validateIdParam, deleteReview);
router.get("/my-reviews", authMiddleware, validatePagination, getUserReviews);

export default router;

