const express = require('express');
const router = express.Router();
const { validateCart } = require('../middleware/validationMiddleware');
const cartController = require('../controllers/cartController');

// GET    /api/cart        → Get all cart items
router.get('/', cartController.getCartItems);

// POST   /api/cart        → Add item to cart
router.post('/', validateCart, cartController.addToCart);

// PUT    /api/cart/:id    → Update cart item quantity
router.put('/:id', cartController.updateCartItem);

// DELETE /api/cart/:id    → Remove item from cart
router.delete('/:id', cartController.removeFromCart);

module.exports = router;
