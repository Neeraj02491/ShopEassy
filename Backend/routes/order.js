import express from 'express'
import { placeOrder, getOrders,getMyOrders } from '../controllers/orderController.js'
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/adminMiddleware.js";

const router =express.Router();

router.post('/place', placeOrder);

router.get('/my', protect, getMyOrders);

router.get('/all', protect, isAdmin, getOrders);

export default router;
