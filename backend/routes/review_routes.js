import express from 'express';

import { addReview, updateReview, deleteReview } from '../controller/review_controller.js';
import { authMiddleware } from '../middlewares/auth_middleware.js';

const router = express.Router();

// User routes
router.post("/", authMiddleware, addReview);
router.put("/:id", authMiddleware, updateReview);
router.delete("/:id", authMiddleware, deleteReview);

// Example admin route
// router.post("/admin", authMiddleware, adminMiddleware, someAdminController);

export default router;