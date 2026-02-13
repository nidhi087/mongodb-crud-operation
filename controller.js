// Fake in-memory data for Task-1
let products = [
  { id: 1, name: 'Laptop', price: 50000 },
  { id: 2, name: 'Mobile', price: 20000 }
];

let users = [
  { id: 1, name: 'Nidhi', email: 'nidhi@example.com' }
];

let cart = [];
let orders = [];


// ================= PRODUCT APIs =================

// GET /products
exports.getAllProducts = (req, res) => {
  res.json(products);
};


// POST /products
exports.createProduct = (req, res, next) => {
  try {

    if (!req.body.name) {
      throw new Error("Product name is missing");
    }

    if (!req.body.price) {
      throw new Error("Product price is missing");
    }

    const newProduct = {
      id: products.length + 1,
      name: req.body.name,
      price: req.body.price
    };

    products.push(newProduct);

    res.status(201).json(newProduct);

  } catch (error) {
    next(error);
  }
};



// ================= USER APIs =================

// GET /users
exports.getAllUsers = (req, res) => {
  res.json(users);
};


// POST /users
exports.createUser = (req, res, next) => {
  try {

    if (!req.body.name) {
      throw new Error("User name is missing");
    }

    if (!req.body.email) {
      throw new Error("User email is missing");
    }

    const newUser = {
      id: users.length + 1,
      name: req.body.name,
      email: req.body.email
    };

    users.push(newUser);

    res.status(201).json(newUser);

  } catch (error) {
    next(error);
  }
};



// ================= CART APIs =================

// GET /cart
exports.getCartItems = (req, res) => {
  res.json(cart);
};


// POST /cart
exports.addToCart = (req, res, next) => {
  try {

    if (!req.body.productId) {
      throw new Error("Product ID is missing");
    }

    if (!req.body.quantity) {
      throw new Error("Quantity is missing");
    }

    const item = {
      id: cart.length + 1,
      productId: req.body.productId,
      quantity: req.body.quantity
    };

    cart.push(item);

    res.status(201).json(item);

  } catch (error) {
    next(error);
  }
};



// ================= ORDER APIs =================

// GET /orders
exports.getAllOrders = (req, res) => {
  res.json(orders);
};


// POST /orders
exports.placeOrder = (req, res, next) => {
  try {

    if (!req.body.userId) {
      throw new Error("User ID is missing");
    }

    if (!req.body.total) {
      throw new Error("Total amount is missing");
    }

    const newOrder = {
      id: orders.length + 1,
      userId: req.body.userId,
      total: req.body.total,
      status: 'Pending'
    };

    orders.push(newOrder);

    res.status(201).json(newOrder);

  } catch (error) {
    next(error);
  }
};
