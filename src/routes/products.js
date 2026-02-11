import express from 'express';
import {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
} from '../controllers/productController.js';

const router = express.Router();

router.route('/')
    .get(getProducts)
    .post(createProduct); // For now public for seeding, should be admin only

router.route('/:id')
    .get(getProduct)
    .put(updateProduct) // Should be admin only
    .delete(deleteProduct); // Should be admin only

export default router;
