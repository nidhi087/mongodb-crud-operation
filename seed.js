const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
const Order = require('./models/Order');

const connectDB = require('./config/db');

const seedData = async () => {
    await connectDB();

    // Clear existing data
    await Product.deleteMany();
    await Order.deleteMany();
    await User.deleteMany();
    console.log('Cleared existing data.');

    // Seed Products
    const products = await Product.insertMany([
        { name: 'Laptop', price: 55000, description: '15-inch HD display laptop', stock: 10 },
        { name: 'Smartphone', price: 22000, description: 'Android 5G phone', stock: 25 },
        { name: 'Headphones', price: 3500, description: 'Noise-cancelling headset', stock: 50 },
        { name: 'Keyboard', price: 1800, description: 'Mechanical gaming keyboard', stock: 30 },
        { name: 'Mouse', price: 999, description: 'Wireless ergonomic mouse', stock: 40 },
    ]);
    console.log(`Inserted ${products.length} products.`);

    // Seed a User (needed for Order reference)
    const users = await User.insertMany([
        { name: 'Nidhi Tak', email: 'nidhi@example.com' },
        { name: 'Raj Sharma', email: 'raj@example.com' },
    ]);
    console.log(`Inserted ${users.length} users.`);

    // Seed Orders referencing the seeded users
    const orders = await Order.insertMany([
        { userId: users[0]._id, total: 58500, status: 'Pending' },
        { userId: users[1]._id, total: 22999, status: 'Processing' },
        { userId: users[0]._id, total: 4499, status: 'Delivered' },
    ]);
    console.log(`Inserted ${orders.length} orders.`);

    console.log('Seeding complete!');
    process.exit(0);
};

seedData().catch(err => {
    console.error('Seeding failed:', err);
    process.exit(1);
});
