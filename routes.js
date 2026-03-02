const express = require('express');
const router = express.Router();
const {
    validateProduct,
    validateUser,
    validateCart,
    validateOrder
} = require('./middleware/validationMiddleware');

// Import controllers
const productController = require('./controllers/productController');
const userController = require('./controllers/userController');
const cartController = require('./controllers/cartController');
const orderController = require('./controllers/orderController');


// --- Product Routes ---
router.get('/products', productController.getAllProducts);
router.get('/products/:id', productController.getProductById);
router.post('/products', validateProduct, productController.createProduct);
router.put('/products/:id', productController.updateProduct);
router.delete('/products/:id', productController.deleteProduct);

// --- User Routes ---
router.get('/users', userController.getAllUsers);
router.get('/users/:id', userController.getUserById);
router.post('/users', validateUser, userController.createUser);
router.put('/users/:id', userController.updateUser);
router.delete('/users/:id', userController.deleteUser);

// --- Cart Routes ---
router.get('/cart', cartController.getCartItems);
router.post('/cart', validateCart, cartController.addToCart);
router.put('/cart/:id', cartController.updateCartItem);
router.delete('/cart/:id', cartController.removeFromCart);

// --- Order Routes ---
router.get('/orders', orderController.getAllOrders);
router.get('/orders/:id', orderController.getOrderById);
router.post('/orders', validateOrder, orderController.placeOrder);
router.put('/orders/:id', orderController.updateOrderStatus);
router.delete('/orders/:id', orderController.deleteOrder);


module.exports = router;