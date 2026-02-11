import CartItem from '../models/CartItem.js';
import Product from '../models/Product.js';

// @desc    Get user's cart
// @route   GET /api/cart
// @access  Private
export const getCart = async (req, res) => {
    try {
        const cartItems = await CartItem.findAll({
            where: { userId: req.user.id },
            include: [{
                model: Product,
                attributes: ['id', 'title', 'price', 'originalPrice', 'image', 'source']
            }]
        });
        
        res.json({
            success: true,
            data: cartItems
        });
    } catch (error) {
        console.error('Get cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching cart'
        });
    }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
export const addToCart = async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;
        
        // Check if product exists
        const product = await Product.findByPk(productId);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        
        // Check if item already in cart
        let cartItem = await CartItem.findOne({
            where: {
                userId: req.user.id,
                productId
            }
        });
        
        if (cartItem) {
            // Update quantity
            cartItem.quantity += quantity;
            await cartItem.save();
        } else {
            // Create new cart item
            cartItem = await CartItem.create({
                userId: req.user.id,
                productId,
                quantity
            });
        }
        
        // Fetch with product details
        cartItem = await CartItem.findByPk(cartItem.id, {
            include: [Product]
        });
        
        res.status(201).json({
            success: true,
            data: cartItem
        });
    } catch (error) {
        console.error('Add to cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Error adding to cart'
        });
    }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:id
// @access  Private
export const updateCartItem = async (req, res) => {
    try {
        const { quantity } = req.body;
        
        const cartItem = await CartItem.findOne({
            where: {
                id: req.params.id,
                userId: req.user.id
            }
        });
        
        if (!cartItem) {
            return res.status(404).json({
                success: false,
                message: 'Cart item not found'
            });
        }
        
        if (quantity <= 0) {
            await cartItem.destroy();
            return res.json({
                success: true,
                message: 'Item removed from cart'
            });
        }
        
        cartItem.quantity = quantity;
        await cartItem.save();
        
        res.json({
            success: true,
            data: cartItem
        });
    } catch (error) {
        console.error('Update cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating cart'
        });
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
export const removeFromCart = async (req, res) => {
    try {
        const cartItem = await CartItem.findOne({
            where: {
                id: req.params.id,
                userId: req.user.id
            }
        });
        
        if (!cartItem) {
            return res.status(404).json({
                success: false,
                message: 'Cart item not found'
            });
        }
        
        await cartItem.destroy();
        
        res.json({
            success: true,
            message: 'Item removed from cart'
        });
    } catch (error) {
        console.error('Remove from cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Error removing from cart'
        });
    }
};

// @desc    Clear entire cart
// @route   DELETE /api/cart
// @access  Private
export const clearCart = async (req, res) => {
    try {
        await CartItem.destroy({
            where: { userId: req.user.id }
        });
        
        res.json({
            success: true,
            message: 'Cart cleared successfully'
        });
    } catch (error) {
        console.error('Clear cart error:', error);
        res.status(500).json({
            success: false,
            message: 'Error clearing cart'
        });
    }
};
