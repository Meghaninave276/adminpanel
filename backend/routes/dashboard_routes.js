import express from 'express';

import { adminMiddleware, authMiddleware } from '../middlewares/auth_middleware.js';
import { getDashboardStats } from '../controller/dashboard_controller.js';


const router = express.Router();

router.get("/stats", authMiddleware, adminMiddleware, getDashboardStats);

export default router;