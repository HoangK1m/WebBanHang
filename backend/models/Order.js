const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        items: [
            {
                productId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product"
                },
                name: String,
                price: Number,
                quantity: {
                    type: Number,
                    default: 1
                }
            }
        ],
        totalPrice: {
            type: Number,
            required: true
        },
        customerName: {
            type: String,
            required: true
        },
        phone: String,
        address: {
            type: String,
            required: true
        },
        paymentMethod: {
            type: String,
            enum: ["cod", "bank_transfer"],
            default: "cod"
        },
        status: {
            type: String,
            enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
            default: "pending"
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
