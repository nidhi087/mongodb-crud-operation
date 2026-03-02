const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User ID is required']
        },
        total: {
            type: Number,
            required: [true, 'Total amount is required'],
            min: [0, 'Total cannot be negative']
        },
        status: {
            type: String,
            enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
            default: 'Pending'
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
