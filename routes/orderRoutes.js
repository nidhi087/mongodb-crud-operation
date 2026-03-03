const express = require('express');
const router = express.Router();
const { validateOrder } = require('../middleware/validationMiddleware');
const orderController = require('../controllers/orderController');

// GET    /api/orders        → Get all orders
router.get('/', orderController.getAllOrders);

// GET    /api/orders/:id    → Get single order
router.get('/:id', orderController.getOrderById);

// POST   /api/orders        → Place a new order
router.post('/', validateOrder, orderController.placeOrder);

// PUT    /api/orders/:id    → Update order status
router.put('/:id', orderController.updateOrderStatus);

// DELETE /api/orders/:id    → Delete an order
router.delete('/:id', orderController.deleteOrder);

module.exports = router;
