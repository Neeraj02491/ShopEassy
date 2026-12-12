import express from "express"
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/adminMiddleware.js";
import {
    createProduct,
    getAllProducts,
    updateProduct,
    deleteProduct
    
} from "../controllers/productController.js";
import multer from "multer";


const upload = multer({ dest: "uploads/" });

const router = express.Router();

// Add product - Admin only
router.post("/add", protect, isAdmin, upload.single("image"), createProduct);

// Get all products - Everyone
router.get("/", getAllProducts);

// Update product - Admin only
router.put("/update/:id", protect, isAdmin, upload.single("image"), updateProduct);

// Delete product - Admin only
router.delete("/delete/:id", protect, isAdmin, deleteProduct);

export default router;
