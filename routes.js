const express = require('express');
const router = express.Router();
const {
    validateProduct,
    validateUser,
    validateCart,
    validateOrder
} = require("./middleware/validationMiddleware");

// Import your controller
const controller = require('./controller');


// --- Product Routes ---
router.get('/products', controller.getAllProducts);
router.post('/products', validateProduct, controller.createProduct);

// --- User Routes ---
router.get('/users', controller.getAllUsers);
router.post('/users', validateUser, controller.createUser);


// --- Cart Routes ---
router.get('/cart', controller.getCartItems);
router.post('/cart', validateCart, controller.addToCart);


// --- Order Routes ---
router.get('/orders', controller.getAllOrders);
router.post('/orders', validateOrder, controller.placeOrder);


module.exports = router;