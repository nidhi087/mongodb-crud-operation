const Cart = require('../models/Cart');

// GET /api/cart
exports.getCartItems = async (req, res, next) => {
    try {
        const items = await Cart.find().populate('productId', 'name price');
        res.json(items);
    } catch (error) {
        next(error);
    }
};

// POST /api/cart
exports.addToCart = async (req, res, next) => {
    try {
        const item = new Cart(req.body);
        const saved = await item.save();
        res.status(201).json(saved);
    } catch (error) {
        next(error);
    }
};

// PUT /api/cart/:id
exports.updateCartItem = async (req, res, next) => {
    try {
        const updated = await Cart.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updated) {
            return res.status(404).json({ message: 'Cart item not found' });
        }
        res.json(updated);
    } catch (error) {
        next(error);
    }
};

// DELETE /api/cart/:id
exports.removeFromCart = async (req, res, next) => {
    try {
        const deleted = await Cart.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Cart item not found' });
        }
        res.json({ message: 'Item removed from cart' });
    } catch (error) {
        next(error);
    }
};
