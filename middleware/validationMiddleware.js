// Product Validation
exports.validateProduct = (req, res, next) => {
    const { name, price } = req.body;

    if (!name || name.trim() === "") {
        return res.status(400).json({ error: "Product name is required" });
    }

    if (!price || price <= 0) {
        return res.status(400).json({ error: "Price must be greater than 0" });
    }

    next();
};

// User Validation
exports.validateUser = (req, res, next) => {
    const { name, email } = req.body;

    if (!name) {
        return res.status(400).json({ error: "User name required" });
    }

    if (!email || !email.includes("@")) {
        return res.status(400).json({ error: "Valid email required" });
    }

    next();
};

// Cart Validation
exports.validateCart = (req, res, next) => {
    const { productId, quantity } = req.body;

    if (!productId) {
        return res.status(400).json({ error: "Product ID required" });
    }

    if (!quantity || quantity <= 0) {
        return res.status(400).json({ error: "Quantity must be greater than 0" });
    }

    next();
};

// Order Validation
exports.validateOrder = (req, res, next) => {
    const { userId, total } = req.body;

    if (!userId) {
        return res.status(400).json({ error: "User ID required" });
    }

    if (!total || total <= 0) {
        return res.status(400).json({ error: "Total amount must be valid" });
    }

    next();
};
