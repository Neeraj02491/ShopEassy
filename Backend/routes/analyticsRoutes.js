
import express from 'express';
import { getAdminStats } from '../controllers/analyticsController.js';
import { protect } from '../middleware/authMiddleware.js';
import { isAdmin  } from '../middleware/adminMiddleware.js';

const router = express.Router();

router.get('/', protect, isAdmin , getAdminStats);

export default router;
