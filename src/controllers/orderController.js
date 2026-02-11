import Order from '../models/Order.js';
import OrderItem from '../models/OrderItem.js';
import CartItem from '../models/CartItem.js';
import Product from '../models/Product.js';
import sequelize from '../config/database.js';

// @desc    Get user's orders
// @route   GET /api/orders
// @access  Private
export const getOrders = async (req, res) => {
    try {
        const orders = await Order.findAll({
            where: { userId: req.user.id },
            include: [{
                model: OrderItem,
                include: [Product]
            }],
            order: [['created_at', 'DESC']]
        });
        
        res.json({
            success: true,
            data: orders
        });
    } catch (error) {
        console.error('Get orders error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching orders'
        });
    }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
export const getOrder = async (req, res) => {
    try {
        const order = await Order.findOne({
            where: {
                id: req.params.id,
                userId: req.user.id
            },
            include: [{
                model: OrderItem,
                include: [Product]
            }]
        });
        
        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }
        
        res.json({
            success: true,
            data: order
        });
    } catch (error) {
        console.error('Get order error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching order'
        });
    }
};

// @desc    Create order from cart
// @route   POST /api/orders
// @access  Private
export const createOrder = async (req, res) => {
    const transaction = await sequelize.transaction();
    
    try {
        // Get user's cart
        const cartItems = await CartItem.findAll({
            where: { userId: req.user.id },
            include: [Product],
            transaction
        });
        
        if (cartItems.length === 0) {
            await transaction.rollback();
            return res.status(400).json({
                success: false,
                message: 'Cart is empty'
            });
        }
        
        // Calculate total
        const totalAmount = cartItems.reduce((sum, item) => {
            return sum + (item.Product.price * item.quantity);
        }, 0);
        
        // Create order
        const order = await Order.create({
            userId: req.user.id,
            totalAmount,
            status: 'pending'
        }, { transaction });
        
        // Create order items
        const orderItems = await Promise.all(
            cartItems.map(item => 
                OrderItem.create({
                    orderId: order.id,
                    productId: item.productId,
                    quantity: item.quantity,
                    price: item.Product.price
                }, { transaction })
            )
        );
        
        // Clear cart
        await CartItem.destroy({
            where: { userId: req.user.id },
            transaction
        });
        
        await transaction.commit();
        
        // Fetch order with items
        const completeOrder = await Order.findByPk(order.id, {
            include: [{
                model: OrderItem,
                include: [Product]
            }]
        });
        
        res.status(201).json({
            success: true,
            data: completeOrder
        });
    } catch (error) {
        await transaction.rollback();
        console.error('Create order error:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating order'
        });
    }
};
